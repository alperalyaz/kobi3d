/****************************************************************************
** Copyright (c) 2016, Fougue SAS <https://www.fougue.pro>
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "widget_home_files.h"

#include "../base/settings.h"
#include "../qtcommon/filepath_conv.h"
#include "app_module.h"
#include "qstring_utils.h"
#include "qtgui_utils.h"
#include "theme.h"

#include <QtCore/QtDebug>
#include <QtCore/QDateTime>
#include <QtCore/QDir>
#include <QtCore/QFileInfo>
#include <QtCore/QPointer>
#include <QtCore/QTimer>
#include <QtGui/QCursor>
#include <QtGui/QHelpEvent>
#include <QtGui/QPainter>
#include <QtGui/QPixmapCache>
#include <QtWidgets/QAbstractItemView>
#include <QtWidgets/QFileIconProvider>
#include <QtWidgets/QLabel>
#include <QtWidgets/QToolTip>
#include <QtWidgets/QVBoxLayout>
#include <algorithm>

namespace Mayo {

namespace {

struct HomeFileItem : public ListHelper::ModelItem {
    enum class Type { None, New, Open, RecentFile };
    Type type = Type::None;
    FilePath filepath;
};

class HomeFilesModel : public ListHelper::Model {
public:
    explicit HomeFilesModel(QObject* parent)
        : ListHelper::Model(parent)
    {
        auto storage = std::make_unique<ListHelper::DefaultModelStorage<HomeFileItem>>();
        m_storage = storage.get();

        { // "New Document" item
            HomeFileItem item;
            item.name = WidgetHomeFiles::tr("New Document");
            item.description = WidgetHomeFiles::tr(
                        "\n\nCreate and add an empty document where you can import files"
            );
            item.imageUrl = ImageId_NewDocument;
            item.type = HomeFileItem::Type::New;
            item.textWrapMode = QTextOption::WordWrap;
            storage->m_items.push_back(std::move(item));
        }

        { // "Open Documents" item
            HomeFileItem item;
            item.name = WidgetHomeFiles::tr("Open Document(s)");
            item.description = WidgetHomeFiles::tr(
                        "\n\nSelect files to load and open as distinct documents"
            );
            item.imageUrl = ImageId_OpenDocuments;
            item.type = HomeFileItem::Type::Open;
            item.textWrapMode = QTextOption::WordWrap;
            storage->m_items.push_back(std::move(item));
        }

        this->reloadRecentFiles();
        this->setStorage(std::move(storage));
    }

    QPixmap findPixmap(const QString& url) const override
    {
        QPixmap pixmap;
        bool cachePixmap = true;
        auto fnPixmap = [](const QIcon& icon, int iconSize, int pixmapSize) {
            return icon
                    .pixmap(iconSize, iconSize)
                    .scaled(pixmapSize, pixmapSize, Qt::IgnoreAspectRatio, Qt::SmoothTransformation);
        };
        if (url == ImageId_NewDocument) {
            pixmap = fnPixmap(mayoTheme()->icon(Theme::Icon::AddFile), 128, 96);
        }
        else if (url == ImageId_OpenDocuments) {
            pixmap = fnPixmap(mayoTheme()->icon(Theme::Icon::OpenFiles), 128, 96);
        }
        else {
            const RecentFile* recentFile = AppModule::get()->findRecentFile(filepathFrom(url));
            if (recentFile)
                pixmap = QtGuiUtils::toQPixmap(recentFile->thumbnail.imageData);

            if (pixmap.isNull()) {
                const QIcon icon = m_fileIconProvider.icon(QFileInfo(url));
                pixmap = fnPixmap(icon, 64, 64);
                cachePixmap = false;
            }
        }

        if (cachePixmap)
            QPixmapCache::insert(url, pixmap);

        return pixmap;
    }

    void reload()
    {
        this->beginResetModel();
        this->reloadRecentFiles();
        this->endResetModel();
    }

private:
    void reloadRecentFiles()
    {
        auto appModule = AppModule::get();
        const RecentFiles& listRecentFile = appModule->properties()->recentFiles.value();
        if (m_cacheRecentFiles == listRecentFile)
            return;

        m_storage->m_items.erase(m_storage->m_items.begin() + 2, m_storage->m_items.end());
        auto fnToString = [=](const QDateTime& dateTime) {
            const QString strTime = dateTime.time().toString("HH:mm");
            const QDate date = dateTime.date();
            const QDate currentDate = QDate::currentDate();
            const int diffDays = date.daysTo(currentDate);
            if (diffDays == 0) {
                return WidgetHomeFiles::tr("today %1").arg(strTime);
            }
            else if (diffDays == 1) {
                return WidgetHomeFiles::tr("yesterday %1").arg(strTime);
            }
            else if (date.year() == currentDate.year() && date.weekNumber() == currentDate.weekNumber()) {
                const QString strDayName = date.toString("dddd");
                return WidgetHomeFiles::tr("%1 %2").arg(strDayName, strTime);
            }
            else if (diffDays < 5) {
                return WidgetHomeFiles::tr("%1 days ago %2").arg(diffDays).arg(strTime);
            }
            else {
                const QString strDate = appModule->qtLocale().toString(date, QLocale::ShortFormat);
                return WidgetHomeFiles::tr("%1 %2").arg(strDate, strTime);
            }
        };

        for (const RecentFile& recentFile : listRecentFile) {
            HomeFileItem item;
            const auto fi = filepathTo<QFileInfo>(recentFile.filepath);
            item.name = fi.fileName();
            item.type = HomeFileItem::Type::RecentFile;
            item.description =
                    WidgetHomeFiles::tr(
                        "%1\n\n"
                        "Size: %2\n\n"
                        "Created: %3\n"
                        "Modified: %4\n"
                        "Read: %5\n")
                    .arg(QDir::toNativeSeparators(fi.absolutePath()))
                    .arg(QStringUtils::bytesText(fi.size(), appModule->qtLocale()))
                    .arg(fnToString(fi.birthTime()))
                    .arg(fnToString(fi.lastModified()))
                    .arg(fnToString(fi.lastRead()))
                    ;
            item.textWrapMode = QTextOption::WrapAtWordBoundaryOrAnywhere;
            item.imageUrl = filepathTo<QString>(recentFile.filepath);
            item.filepath = recentFile.filepath;
            m_storage->m_items.push_back(std::move(item));
        }

        m_cacheRecentFiles = listRecentFile;
    }

    static constexpr const char ImageId_NewDocument[] = "NewDocument_beae5f60-78a5-4b4e-8875-2dcebdbb4c58";
    static constexpr const char ImageId_OpenDocuments[] = "OpenDocuments_945b1913-59fb-4150-9000-f66332f850fe";

    QFileIconProvider m_fileIconProvider;
    RecentFiles m_cacheRecentFiles;
    ListHelper::DefaultModelStorage<HomeFileItem>* m_storage = nullptr;
};

class HomeFilesDelegate : public ListHelper::ItemDelegate {
public:
    explicit HomeFilesDelegate(WidgetHomeFiles* widget)
        : ListHelper::ItemDelegate(widget),
          m_widget(widget)
    {
        m_spinTimer.setInterval(50); // 36 frames => one turn in 1.8s
        QObject::connect(&m_spinTimer, &QTimer::timeout, this, [=]{ this->spinStep(); });
    }

    // Kobi3D: recent files keep their picture when hovered(no sliding description). While the mouse is
    // over the card the model turns, like the Enter turntable in the 3D view
    void paint(QPainter* painter, const QStyleOptionViewItem& option, const QModelIndex& index) const override
    {
        const auto fileItem = static_cast<const HomeFileItem*>(ListHelper::Model::itemPtrAt(index));
        const bool hovered = option.state & QStyle::State_MouseOver;
        if (!fileItem || !hovered) {
            ListHelper::ItemDelegate::paint(painter, option, index);
            return;
        }

        // Every card keeps its picture when hovered: its description opens beside it(see helpEvent())
        QStyleOptionViewItem optionNoHover = option;
        optionNoHover.state &= ~QStyle::State_MouseOver;
        ListHelper::ItemDelegate::paint(painter, optionNoHover, index);

        const bool isRecentFile = fileItem->type == HomeFileItem::Type::RecentFile;
        if (isRecentFile && index != m_spinIndex)
            this->startSpin(index, option, fileItem->filepath);

        if (isRecentFile && index == m_spinIndex && !m_spinFrames.isNull()) {
            const int frameWidth = m_spinFrames.width() / Kobi3dTurntableFrameCount;
            const int frameHeight = m_spinFrames.height();
            const QRect area = option.rect;
            const int d = this->itemSpacing();
            const QRect inner({ area.x() + d + 11, area.y() + d }, this->itemPixmapSize());
            const QRect target(inner.center() - QPoint(frameWidth / 2, frameHeight / 2), QSize(frameWidth, frameHeight));
            const QRect source(frameWidth * m_spinFrame, 0, frameWidth, frameHeight);
            painter->drawPixmap(target, m_spinFrames, source);
        }

        // Hover frame around the picture and the name, inside the card: drawn on the card edges it was
        // partly painted over by the neighbor cards
        const int d = this->itemSpacing();
        const QRect area = option.rect;
        const QRect inner({ area.x() + d + 11, area.y() + d }, this->itemPixmapSize());
        const int nameBottom = area.y() + d + (this->itemSize().height() - d - 20) + 24;
        QRect frame(QPoint(inner.left() - 6, inner.top() - 6), QPoint(inner.right() + 6, nameBottom));
        frame = frame.intersected(area.adjusted(1, 1, -2, -2));
        painter->save();
        painter->setRenderHint(QPainter::Antialiasing, false);
        painter->setBrush(Qt::NoBrush);
        painter->setPen(QPen(QColor(220, 220, 220), 1));
        painter->drawRect(frame);
        painter->restore();
    }

    // Kobi3D: no tooltip over the cards, the details are shown above them(WidgetHomeFiles::updateDetails())
    bool helpEvent(
            QHelpEvent* event, QAbstractItemView* view, const QStyleOptionViewItem& option, const QModelIndex& index
        ) override
    {
        const auto fileItem = static_cast<const HomeFileItem*>(ListHelper::Model::itemPtrAt(index));
        if (event && event->type() == QEvent::ToolTip && fileItem) {
            QToolTip::hideText();
            return true;
        }

        return ListHelper::ItemDelegate::helpEvent(event, view, option, index);
    }

protected:
    void clickAction(const ListHelper::ModelItem* item) const override
    {
        auto fileItem = static_cast<const HomeFileItem*>(item);
        if (!fileItem)
            return;

        if (fileItem->type == HomeFileItem::Type::New)
            emit m_widget->newDocumentRequested();
        else if (fileItem->type == HomeFileItem::Type::Open)
            emit m_widget->openDocumentsRequested();
        else if (fileItem->type == HomeFileItem::Type::RecentFile)
            emit m_widget->recentFileOpenRequested(filepathTo<QFileInfo>(fileItem->filepath));
    }

private:
    void startSpin(const QModelIndex& index, const QStyleOptionViewItem& option, const FilePath& filepath) const
    {
        m_spinIndex = index;
        m_spinArea = option.rect;
        m_spinView = qobject_cast<QAbstractItemView*>(const_cast<QWidget*>(option.widget));
        m_spinFrame = 0;
        m_spinFrames = {};
        const QString framesPath = kobi3dTurntableFramesPath(filepath);
        const QFileInfo framesInfo(framesPath);
        // Frames older than the file belong to a previous version of it
        if (framesInfo.exists() && framesInfo.lastModified() >= filepathTo<QFileInfo>(filepath).lastModified())
            m_spinFrames.load(framesPath, "PNG");

        if (!m_spinFrames.isNull() && m_spinView)
            m_spinTimer.start();
        else
            m_spinTimer.stop();
    }

    void spinStep()
    {
        QAbstractItemView* view = m_spinView;
        const bool stillHovered =
            view && view->isVisible() && view->viewport()->underMouse()
            && view->indexAt(view->viewport()->mapFromGlobal(QCursor::pos())) == m_spinIndex;
        if (!stillHovered) {
            m_spinTimer.stop();
            m_spinIndex = {};
            m_spinFrames = {};
            if (view)
                view->viewport()->update(m_spinArea);

            return;
        }

        m_spinFrame = (m_spinFrame + 1) % Kobi3dTurntableFrameCount;
        view->viewport()->update(m_spinArea);
    }

    WidgetHomeFiles* m_widget = nullptr;
    mutable QTimer m_spinTimer;
    mutable QModelIndex m_spinIndex;
    mutable QRect m_spinArea;
    mutable QPointer<QAbstractItemView> m_spinView;
    mutable QPixmap m_spinFrames;
    mutable int m_spinFrame = 0;
};

} // namespace

WidgetHomeFiles::WidgetHomeFiles(QWidget* parent)
    : QWidget(parent)
{
    auto appModule = AppModule::get();

    auto layout = new QVBoxLayout(this);
    layout->setContentsMargins(0, 0, 0, 0);

    auto model = new HomeFilesModel(this);
    m_gridModel.setSourceModel(model);

    // Kobi3D: fixed line above the cards for the details of the hovered card. Its height doesn't change
    // so the cards never move
    m_labelDetails = new QLabel(this);
    m_labelDetails->setAlignment(Qt::AlignHCenter | Qt::AlignVCenter);
    m_labelDetails->setTextFormat(Qt::RichText);
    m_labelDetails->setWordWrap(true);
    m_labelDetails->setFixedHeight(3 * m_labelDetails->fontMetrics().lineSpacing() + 16);
    layout->addWidget(m_labelDetails);

    m_gridView = new GridHelper::View(this);
    m_gridView->setModel(&m_gridModel);
    m_gridView->setMouseTracking(true);
    m_gridView->viewport()->installEventFilter(this);
    layout->addWidget(m_gridView);

    m_gridDelegate = new HomeFilesDelegate(this);
    m_gridDelegate->setItemSize(m_gridView->itemSize());
    m_gridDelegate->setItemPixmapSize(appModule->recentFileThumbnailSize());
    m_gridView->setItemDelegate(m_gridDelegate);

    appModule->settings()->signalChanged.connectSlot([=](const Property* setting) {
        if (setting == &appModule->properties()->recentFiles)
            model->reload();
    });
}

void WidgetHomeFiles::resizeEvent(QResizeEvent* event)
{
    QWidget::resizeEvent(event);
    const int gridColumnCount = this->width() / m_gridView->itemSize().width();
    m_gridModel.setColumnCount(std::max(1, gridColumnCount));
}

void WidgetHomeFiles::showEvent(QShowEvent* event)
{
    QWidget::showEvent(event);
    auto homeFilesModel = static_cast<HomeFilesModel*>(m_gridModel.sourceModel());
    homeFilesModel->reload();
    this->updateDetails({});
}

bool WidgetHomeFiles::eventFilter(QObject* watched, QEvent* event)
{
    if (m_gridView && watched == m_gridView->viewport()) {
        if (event->type() == QEvent::MouseMove || event->type() == QEvent::HoverMove) {
            const QPoint pos = m_gridView->viewport()->mapFromGlobal(QCursor::pos());
            this->updateDetails(m_gridView->indexAt(pos));
        }
        else if (event->type() == QEvent::Leave) {
            this->updateDetails({});
        }
    }

    return QWidget::eventFilter(watched, event);
}

void WidgetHomeFiles::updateDetails(const QModelIndex& index)
{
    if (index == m_detailsIndex && !m_labelDetails->text().isEmpty())
        return;

    m_detailsIndex = index;
    const auto fileItem = index.isValid() ? static_cast<const HomeFileItem*>(ListHelper::Model::itemPtrAt(index)) : nullptr;
    if (!fileItem) {
        m_labelDetails->setText(QStringLiteral(" "));
        return;
    }

    // Description lines: first one alone(folder path or explanation), the others on one line
    QStringList lines;
    for (const QString& line : fileItem->description.split('\n')) {
        if (!line.trimmed().isEmpty())
            lines.push_back(line.trimmed().toHtmlEscaped());
    }

    QString html = QStringLiteral("<b>%1</b>").arg(fileItem->name.toHtmlEscaped());
    if (!lines.isEmpty())
        html += QStringLiteral("<br>") + lines.takeFirst();

    if (!lines.isEmpty())
        html += QStringLiteral("<br>") + lines.join(QStringLiteral("&nbsp;&nbsp;·&nbsp;&nbsp;"));

    m_labelDetails->setText(html);
}

} // namespace Mayo
