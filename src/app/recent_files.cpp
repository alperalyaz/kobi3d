/****************************************************************************
** Copyright (c) 2016, Fougue SAS <https://www.fougue.pro>
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#include "recent_files.h"

#include "../qtcommon/filepath_conv.h"

#include <fmt/format.h>
#include <QtCore/QtDebug>
#include <QtCore/QCryptographicHash>
#include <QtCore/QDir>
#include <QtCore/QFileInfo>
#include <QtCore/QStandardPaths>
#include <QtCore/QString>

namespace Mayo {

bool RecentFile::isThumbnailOutOfSync() const
{
    if (this->thumbnailTimestamp != RecentFile::timestampLastModified(this->filepath))
        return true;

    // Kobi3D: thumbnails recorded before the turning frames existed get recorded again
    return !QFileInfo::exists(kobi3dTurntableFramesPath(this->filepath));
}

int64_t RecentFile::timestampLastModified(const FilePath& fp)
{
    // Qt: QFileInfo(filepath).lastModified().toSecsSinceEpoch();
    try {
        const auto lastModifiedTime = filepathLastWriteTime(fp).time_since_epoch();
        return std::chrono::duration_cast<std::chrono::seconds>(lastModifiedTime).count();
    } catch (const std::exception& err) {
        qDebug() << fmt::format("Exception caught\n    Function {}\n    Filepath: {}\n    Error: {}",
                                Q_FUNC_INFO, fp.u8string(), err.what())
                    .c_str();
        return -1;
    }
}

bool operator==(const RecentFile& lhs, const RecentFile& rhs)
{
    if (lhs.filepath != rhs.filepath)
        return false;

    if (lhs.thumbnail.imageCacheKey >= 0 && rhs.thumbnail.imageCacheKey >= 0) {
        if (lhs.thumbnail.imageCacheKey != rhs.thumbnail.imageCacheKey)
            return false;
    }
    else if (lhs.thumbnail.imageData != rhs.thumbnail.imageData) {
        return false;
    }

    if (lhs.thumbnailTimestamp != rhs.thumbnailTimestamp)
        return false;

    return true;
}

QString kobi3dTurntableFramesPath(const FilePath& filepath)
{
    const QString cacheDir = QStandardPaths::writableLocation(QStandardPaths::CacheLocation);
    // Same key whatever the separators: a document path comes with '/', a recent file read back from
    // settings with '\'
    const QString normalized = QDir::cleanPath(QDir::fromNativeSeparators(filepathTo<QString>(filepath)));
    const QByteArray key = QCryptographicHash::hash(normalized.toLower().toUtf8(), QCryptographicHash::Sha1);
    return cacheDir + "/turntable/" + QString::fromLatin1(key.toHex()) + ".png";
}

template<> const char PropertyRecentFiles::TypeName[] = "Mayo::PropertyRecentFiles";

} // namespace Mayo
