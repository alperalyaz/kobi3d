<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="tr_TR">
<context>
    <name>AppModule</name>
    </context>
<context>
    <name>AppModuleProperties</name>
    </context>
<context>
    <name>Mayo::AppModule</name>
    <message>
        <location filename="../src/app/app_module.cpp" line="124" />
        <source>en</source>
        <translation>İngilizce</translation>
    </message>
    <message>
        <location filename="../src/app/app_module.cpp" line="125" />
        <source>fr</source>
        <translation>Fransızca</translation>
    </message>
    <message>
        <location filename="../src/app/app_module.cpp" line="126" />
        <source>zh</source>
        <translation>Çince</translation>
    </message>
    <message>
        <source>tr</source>
        <translation>Türkçe</translation>
    </message>
    </context>
<context>
    <name>Mayo::AppModuleProperties</name>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="43" />
        <source>language</source>
        <translation>Dil</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="37" />
        <source>system</source>
        <translation>Sistem</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="25" />
        <source>TopLeft</source>
        <translation>Sol Üst</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="26" />
        <source>TopRight</source>
        <translation>Sağ Üst</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="27" />
        <source>BottomLeft</source>
        <translation>Sol Alt</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="28" />
        <source>BottomRight</source>
        <translation>Sağ Alt</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="38" />
        <source>application</source>
        <translation>Uygulama</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="39" />
        <source>meshing</source>
        <translation>BRep Ağ Oluşturma</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="40" />
        <source>graphics</source>
        <translation>Grafikler</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="44" />
        <source>viewCubeCorner</source>
        <translation>Görünüm Küpü Köşesi</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="47" />
        <source>units</source>
        <translation>Birimler</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="48" />
        <source>clipPlanes</source>
        <translation>Kesme düzlemleri</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="49" />
        <source>meshDefaults</source>
        <translation>Ağ Varsayılanları</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="41" />
        <source>import</source>
        <translation>İçe Aktarma</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="42" />
        <source>export</source>
        <translation>Dışa Aktarma</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="189" />
        <source>Language used for the application. Change will take effect after application restart</source>
        <translation>Uygulama için kullanılan dil. Değişiklik, uygulama yeniden başlatıldıktan sonra etkili olur</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="193" />
        <source>Action to be done after some opened document file is changed(modified) externally

Select options `{0}` or `{1}` so the application monitors changes made to opened files

When such a change is detected then the application proposes to reload(open again) the document

Select `{1}` to automatically reload documents without any user interaction</source>
        <translation>Açılmış bir belge dosyası harici olarak değiştirildiğinde gerçekleştirilecek eylem

Uygulamanın açılmış dosyalarda yapılan değişiklikleri izlemesi için `{0}` veya `{1}` seçeneklerini seçin

Böyle bir değişiklik algılandığında uygulama belgeyi yeniden yüklemeyi (yeniden açmayı) önerir

Belgeleri kullanıcı etkileşimi olmadan otomatik olarak yeniden yüklemek için `{1}` seçin</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="202" />
        <source>In case where multiple documents are opened, make sure the document displayed in the 3D view corresponds to what is selected in the model tree</source>
        <translation>Birden çok belge açık olduğunda, 3D görünümde gösterilen belgenin model ağacında seçili olanla eşleştiğinden emin olun</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="206" />
        <source>Force usage of the fallback Qt widget to display OpenGL graphics.

When `OFF` the application will try to use OpenGL framebuffer for rendering, this allows to display overlay widgets(eg measure tools panel) with translucid background. However using OpenGL framebuffer might cause troubles for some users(eg empty 3D window) especially on macOS.

When `ON` the application will use a regular Qt widget for rendering which proved to be more supported.

This option is applicable when OpenCascade ≥ 7.6 version. Change will take effect after application restart</source>
        <translation>OpenGL grafiklerini görüntülemek için yedek Qt widget'ının kullanımını zorla.

`OFF` olduğunda uygulama, işleme için OpenGL çerçeve arabelleğini kullanmayı dener; bu, bindirme widget'larının (örn. ölçüm araçları paneli) yarı saydam arka planla görüntülenmesini sağlar. Ancak OpenGL çerçeve arabelleği kullanımı, özellikle macOS'ta bazı kullanıcılar için sorunlara neden olabilir (örn. boş 3D pencere).

`ON` olduğunda uygulama, işleme için daha yaygın desteklenen normal bir Qt widget'ı kullanır.

Bu seçenek OpenCascade ≥ 7.6 sürümünde geçerlidir. Değişiklik, uygulama yeniden başlatıldıktan sonra etkili olur</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="220" />
        <source>Controls precision of the mesh to be computed from the BRep shape</source>
        <translation>BRep şeklinden hesaplanacak ağın hassasiyetini kontrol eder</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="223" />
        <source>For the tessellation of faces the chordal deflection limits the distance between a curve and its tessellation</source>
        <translation>Yüzlerin mozaiklenmesinde kiriş sapması, eğri ile mozaik yaklaşımı arasındaki mesafeyi sınırlar</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="227" />
        <source>For the tessellation of faces the angular deflection limits the angle between subsequent segments in a polyline</source>
        <translation>Yüzlerin mozaiklenmesinde açısal sapma, bir çoklu çizgideki ardışık segmentler arasındaki açıyı sınırlar</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="231" />
        <source>Relative computation of edge tolerance

If activated, deflection used for the polygonalisation of each edge will be `ChordalDeflection` &amp;#215; `SizeOfEdge`. The deflection used for the faces will be the maximum deflection of their edges.</source>
        <translation>Kenar toleransının göreli hesaplanması

Etkinleştirilirse, her kenarın poligonlaştırılması için kullanılan sapma `ChordalDeflection` &amp;#215; `SizeOfEdge` olur. Yüzler için kullanılan sapma, kenarlarının en büyük sapması olur.</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="239" />
        <source>3D view manipulation shortcuts configuration to mimic other common CAD applications</source>
        <translation>3D görünüm işleme kısayollarının, diğer yaygın CAD uygulamalarını taklit edecek şekilde yapılandırılması</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="242" />
        <source>Angle increment used to turn(rotate) the 3D view around the normal of the view plane(Z axis frame reference)</source>
        <translation>3D görünümü görünüm düzleminin normalinin etrafında döndürmek için kullanılan açı artışı (Z ekseni çerçeve referansı)</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="244" />
        <source>Corner where 3D view cube is located</source>
        <translation>3D görünüm küpünün bulunduğu köşe</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="248" />
        <source>Show or hide by default the trihedron centered at world origin. This doesn't affect 3D view of currently opened documents</source>
        <translation>Dünya orijininde merkezlenen trihedronu varsayılan olarak göster veya gizle. Bu, şu anda açık belgelerin 3D görünümünü etkilemez</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="252" />
        <source>Enable capping of currently clipped graphics</source>
        <translation>Şu anda kesilmiş grafiklerin kapaklamasını etkinleştir</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="255" />
        <source>Enable capping hatch texture of currently clipped graphics</source>
        <translation>Şu anda kesilmiş grafiklerin kapak tarama dokusunu etkinleştir</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.cpp" line="260" />
        <source>Automatically expand compound shapes to assemblies. For some input models this allows 3D exploding</source>
        <translation>Bileşik şekilleri otomatik olarak montajlara genişlet. Bazı giriş modellerinde bu, 3D patlatmaya olanak tanır</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="63" />
        <source>decimalCount</source>
        <translation>Ondalık Basamak Sayısı</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="64" />
        <source>schema</source>
        <translation>Şema</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="67" />
        <source>recentFiles</source>
        <translation>Son Dosyalar</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="68" />
        <source>lastOpenFolder</source>
        <translation>Son Açılan Klasör</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="69" />
        <source>lastSelectedFormatFilter</source>
        <translation>Son Seçilen Biçim Filtresi</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="70" />
        <source>actionOnDocumentFileChange</source>
        <translation>Belge Dosyası Değişikliğinden Sonraki Eylem</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="71" />
        <source>linkWithDocumentSelector</source>
        <translation>Belge Seçiciyle Bağlantı</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="72" />
        <source>forceOpenGlFallbackWidget</source>
        <translation>OpenGL Yedek Widget'ını Zorla</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="73" />
        <source>appUiState</source>
        <translation>Uygulama Arayüz Durumu</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="76" />
        <source>meshingQuality</source>
        <translation>Kalite</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="77" />
        <source>meshingChordalDeflection</source>
        <translation>Kiriş Sapması</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="78" />
        <source>meshingAngularDeflection</source>
        <translation>Açısal Sapma</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="79" />
        <source>meshingRelative</source>
        <translation>Göreli</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="81" />
        <source>navigationStyle</source>
        <translation>Görünüm Gezinme Stili</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="83" />
        <source>defaultShowOriginTrihedron</source>
        <translation>Orijin eksenlerini varsayılan olarak göster</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="84" />
        <source>instantZoomFactor</source>
        <translation>Anlık Yakınlaştırma Faktörü</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="85" />
        <source>turnViewAngleIncrement</source>
        <translation>Görünüm Döndürme Açı Artışı</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="87" />
        <source>cappingOn</source>
        <translation>Kapaklama</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="88" />
        <source>cappingHatchOn</source>
        <translation>Kapak Taraması</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="90" />
        <source>color</source>
        <translation>Renk</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="91" />
        <source>edgeColor</source>
        <translation>Kenar Rengi</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="92" />
        <source>material</source>
        <translation>Malzeme</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="93" />
        <source>showEgesOn</source>
        <translation>Kenarları Göster</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="94" />
        <source>showNodesOn</source>
        <translation>Düğümleri Göster</translation>
    </message>
    <message>
        <location filename="../src/app/app_module_properties.h" line="96" />
        <source>autoExpandCompoundToAssembly</source>
        <translation>Bileşiklerin Montajlara Otomatik Genişletilmesi</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="17" />
        <source>SI</source>
        <translation>SI</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="18" />
        <source>ImperialUK</source>
        <translation>İngiliz Ölçü Sistemi (UK)</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="20" />
        <source>VeryCoarse</source>
        <translation>Çok Kaba</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="21" />
        <source>Coarse</source>
        <translation>Kaba</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="22" />
        <source>Normal</source>
        <translation>Normal</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="23" />
        <source>Precise</source>
        <translation>Hassas</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="24" />
        <source>VeryPrecise</source>
        <translation>Çok Hassas</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="25" />
        <source>UserDefined</source>
        <translation>Kullanıcı Tanımlı</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="27" />
        <source>None</source>
        <translation>Yok</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="28" />
        <source>ReloadIfUserConfirm</source>
        <translation>Kullanıcı Onaylarsa Yeniden Yükle</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="29" />
        <source>ReloadSilently</source>
        <oldsource>SilentReload</oldsource>
        <translation>Sessizce Yeniden Yükle</translation>
    </message>
</context>
<context>
    <name>Mayo::Application</name>
    <message>
        <location filename="../src/base/application.cpp" line="164" />
        <source>Binary Mayo Document Format</source>
        <translation>İkili Mayo Belge Biçimi</translation>
    </message>
    <message>
        <location filename="../src/base/application.cpp" line="171" />
        <source>XML Mayo Document Format</source>
        <translation>XML Mayo Belge Biçimi</translation>
    </message>
</context>
<context>
    <name>Mayo::BRepMeasureError</name>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="79" />
        <source>Entity must be a vertex</source>
        <translation>Varlık bir tepe noktası olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="81" />
        <source>Entity must be a circular edge</source>
        <translation>Varlık bir dairesel kenar olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="83" />
        <source>Entity must be a shape(BREP)</source>
        <translation>Varlık bir şekil(BREP) olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="85" />
        <source>Entity must be a geometric or polygon edge</source>
        <translation>Varlık bir geometrik veya poligon kenarı olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="87" />
        <source>Entity must be a geometric or triangulation face</source>
        <translation>Varlık bir geometrik veya üçgenleme yüzü olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="89" />
        <source>Computation of minimum distance failed</source>
        <translation>Minimum mesafe hesaplaması başarısız</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="91" />
        <source>Unable to find center of the shape</source>
        <translation>Şeklin merkezi bulunamıyor</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="93" />
        <source>All entities must be edges</source>
        <translation>Tüm varlıklar kenar olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="95" />
        <source>Entity must be a linear edge</source>
        <translation>Varlık bir doğrusal kenar olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="97" />
        <source>All entities must be faces</source>
        <translation>Tüm varlıklar yüz olmalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="99" />
        <source>Entities must not be parallel</source>
        <translation>Varlıklar paralel olmamalı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="101" />
        <source>Bounding box computed is void</source>
        <translation>Hesaplanan sınırlama kutusu boş</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_tool_brep.cpp" line="103" />
        <source>Unknown error</source>
        <translation>Bilinmeyen hata</translation>
    </message>
</context>
<context>
    <name>Mayo::CliExport</name>
    <message>
        <location filename="../src/cli/cli_export.cpp" line="114" />
        <source>Mesh BRep shapes</source>
        <translation>BRep şekillerini ağla</translation>
    </message>
    <message>
        <location filename="../src/cli/cli_export.cpp" line="118" />
        <source>Imported</source>
        <translation>İçe aktarıldı</translation>
    </message>
    <message>
        <location filename="../src/cli/cli_export.cpp" line="142" />
        <source>Exported {}</source>
        <translation>{} dışa aktarıldı</translation>
    </message>
    <message>
        <location filename="../src/cli/cli_export.cpp" line="222" />
        <source>Importing...</source>
        <translation>İçe aktarılıyor...</translation>
    </message>
    <message>
        <location filename="../src/cli/cli_export.cpp" line="234" />
        <source>Exporting {}...</source>
        <translation>{} dışa aktarılıyor...</translation>
    </message>
</context>
<context>
    <name>Mayo::Command</name>
    <message>
        <source>Shadows</source>
        <translation>Gölgeler</translation>
    </message>
    <message>
        <source>Show/Hide shadows cast by the model</source>
        <translation>Modelin düşürdüğü gölgeleri göster/gizle</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="39" />
        <source>Orthographic</source>
        <translation>Ortografik</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="40" />
        <source>Perspective</source>
        <translation>Perspektif</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="54" />
        <source>Projection</source>
        <translation>Projeksiyon</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="102" />
        <source>Mode</source>
        <translation>Mod</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="149" />
        <source>[%1] %2</source>
        <translation>[%1] %2</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="173" />
        <source>Show Origin Trihedron</source>
        <translation>Orijin Eksenlerini Göster</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="174" />
        <source>Show/Hide Origin Trihedron</source>
        <translation>Orijin eksenlerini (X, Y, Z) göster/gizle</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="216" />
        <source>Show Performance Stats</source>
        <translation>Performans İstatistiklerini Göster</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="217" />
        <source>Show/Hide rendering performance statistics</source>
        <translation>İşleme performansı istatistiklerini göster/gizle</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="253" />
        <source>Zoom In</source>
        <translation>Yakınlaştır</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="269" />
        <source>Zoom Out</source>
        <translation>Uzaklaştır</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="285" />
        <source>Turn Counter Clockwise</source>
        <translation>Saat Yönünün Tersine Döndür</translation>
    </message>
    <message>
        <location filename="../src/app/commands_display.cpp" line="302" />
        <source>Turn Clockwise</source>
        <translation>Saat Yönünde Döndür</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="52" />
        <source>%1 files(%2)</source>
        <extracomment>%1 is the format identifier and %2 is the file filters string</extracomment>
        <translation>%1 dosya(%2)</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="94" />
        <source>All files(*.*)</source>
        <translation>Tüm dosyalar(*.*)</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="96" />
        <source>Select Part File</source>
        <translation>Parça Dosyası Seç</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="192" />
        <location filename="../src/app/commands_file.cpp" line="250" />
        <source>Mesh BRep shapes</source>
        <translation>BRep şekillerini ağla</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="197" />
        <location filename="../src/app/commands_file.cpp" line="255" />
        <source>Import time: {}ms</source>
        <translation>İçe aktarma süresi: {}ms</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="277" />
        <source>New</source>
        <translation>Yeni</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="278" />
        <source>New Document</source>
        <translation>Yeni Belge</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="286" />
        <source>Anonymous%1</source>
        <translation>Adsız%1</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="293" />
        <source>Open</source>
        <translation>Aç</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="294" />
        <source>Open Documents</source>
        <translation>Belgeleri Aç</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="337" />
        <source>Recent files</source>
        <translation>Son dosyalar</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="364" />
        <source>%1 | %2</source>
        <translation>%1 | %2</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="372" />
        <source>Clear menu</source>
        <translation>Menüyü temizle</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="259" />
        <location filename="../src/app/commands_file.cpp" line="385" />
        <source>Import</source>
        <translation>İçe Aktar</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="386" />
        <source>Import in current document</source>
        <translation>Geçerli belgeye içe aktar</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="413" />
        <location filename="../src/app/commands_file.cpp" line="414" />
        <source>Export selected items</source>
        <translation>Seçili öğeleri dışa aktar</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="422" />
        <source>No item selected for export</source>
        <translation>Dışa aktarma için öğe seçilmedi</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="434" />
        <source>Select Output File</source>
        <translation>Çıktı Dosyası Seç</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="461" />
        <source>Export time: {}ms</source>
        <translation>Dışa aktarma süresi: {}ms</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="478" />
        <source>Close "%1"</source>
        <translation>"%1" öğesini kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="511" />
        <source>Close %1</source>
        <translation>%1 öğesini kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="512" />
        <source>Close</source>
        <translation>Kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="522" />
        <source>Close all</source>
        <translation>Tümünü kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="523" />
        <source>Close all documents</source>
        <translation>Tüm belgeleri kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="540" />
        <location filename="../src/app/commands_file.cpp" line="580" />
        <source>Close all except current</source>
        <translation>Geçerli hariç tümünü kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="541" />
        <source>Close all except current document</source>
        <translation>Geçerli belge hariç tümünü kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="579" />
        <source>Close all except %1</source>
        <translation>%1 dışındakilerin tümünü kapat</translation>
    </message>
    <message>
        <location filename="../src/app/commands_file.cpp" line="590" />
        <source>Quit</source>
        <translation>Çık</translation>
    </message>
    <message>
        <location filename="../src/app/commands_help.cpp" line="24" />
        <source>Report Bug</source>
        <translation>Hata Bildir</translation>
    </message>
    <message>
        <location filename="../src/app/commands_help.cpp" line="37" />
        <source>About %1</source>
        <translation>%1 Hakkında</translation>
    </message>
    <message>
        <location filename="../src/app/commands_tools.cpp" line="27" />
        <location filename="../src/app/commands_tools.cpp" line="28" />
        <source>Save View to Image</source>
        <translation>Görünümü Görüntüye Kaydet</translation>
    </message>
    <message>
        <location filename="../src/app/commands_tools.cpp" line="49" />
        <location filename="../src/app/commands_tools.cpp" line="50" />
        <source>Inspect XDE</source>
        <translation>XDE'yi İncele</translation>
    </message>
    <message>
        <location filename="../src/app/commands_tools.cpp" line="88" />
        <location filename="../src/app/commands_tools.cpp" line="89" />
        <source>Options</source>
        <translation>Seçenekler</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="22" />
        <source>Fullscreen</source>
        <translation>Tam ekran</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="23" />
        <source>Switch Fullscreen/Normal</source>
        <translation>Tam ekran/Normal arasında geçiş yap</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="80" />
        <source>Hide Left Sidebar</source>
        <translation>Sol Kenar Çubuğunu Gizle</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="84" />
        <source>Show Left Sidebar</source>
        <translation>Sol Kenar Çubuğunu Göster</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="51" />
        <source>Show/Hide Left Sidebar</source>
        <translation>Sol Kenar Çubuğunu Göster/Gizle</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="95" />
        <location filename="../src/app/commands_window.cpp" line="145" />
        <source>Go To Home Page</source>
        <translation>Ana Sayfaya Git</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="142" />
        <source>Go To Documents</source>
        <translation>Belgelere Git</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="156" />
        <location filename="../src/app/commands_window.cpp" line="157" />
        <source>Previous Document</source>
        <translation>Önceki Belge</translation>
    </message>
    <message>
        <location filename="../src/app/commands_window.cpp" line="181" />
        <location filename="../src/app/commands_window.cpp" line="182" />
        <source>Next Document</source>
        <translation>Sonraki Belge</translation>
    </message>
    <message>
        <location filename="../src/app/command_system_information.cpp" line="51" />
        <source>System Information...</source>
        <translation>Sistem Bilgileri...</translation>
    </message>
    <message>
        <location filename="../src/app/command_system_information.cpp" line="69" />
        <source>Copy to Clipboard</source>
        <translation>Panoya Kopyala</translation>
    </message>
</context>
<context>
    <name>Mayo::DialogAbout</name>
    <message>
        <source>Free and open source 3D CAD viewer for STEP, IGES and STL files. A small contribution to the engineering ecosystem by Hidroteknik.</source>
        <translation>STEP, IGES ve STL dosyaları için ücretsiz ve açık kaynak 3D CAD görüntüleyici. Hidroteknik'ten mühendislik ekosistemine küçük bir katkı.</translation>
    </message>
    <message>
        <source>Hydraulic systems and machinery design and manufacturing.</source>
        <translation>Hidrolik sistemler ve makine tasarımı ve imalatı.</translation>
    </message>
    <message>
        <source>%1 is based on &lt;a href="https://github.com/fougue/mayo"&gt;Mayo&lt;/a&gt; by Fougue SAS (BSD-2-Clause license). Many thanks to the Mayo developers.</source>
        <translation>%1, Fougue SAS tarafından geliştirilen &lt;a href="https://github.com/fougue/mayo"&gt;Mayo&lt;/a&gt; üzerine kuruludur (BSD-2-Clause lisansı). Mayo geliştiricilerine çok teşekkür ederiz.</translation>
    </message>
    <message>
        <source>Uses OpenCascade (LGPL-2.1 with exception) and Qt (LGPL-3.0) as dynamically linked libraries. Source code: &lt;a href="https://github.com/alperalyaz/kobi3d"&gt;github.com/alperalyaz/kobi3d&lt;/a&gt;</source>
        <translation>OpenCascade (istisnalı LGPL-2.1) ve Qt (LGPL-3.0) kütüphanelerini dinamik bağlantıyla kullanır. Kaynak kodu: &lt;a href="https://github.com/alperalyaz/kobi3d"&gt;github.com/alperalyaz/kobi3d&lt;/a&gt;</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.ui" line="14" />
        <source>About</source>
        <translation>Hakkında</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.ui" line="53" />
        <source>Mayo By Fougue</source>
        <translation>Fougue tarafından Mayo</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.ui" line="60" />
        <source>Version %1 (%2bit)</source>
        <translation>Sürüm %1 (%2bit)</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.ui" line="67" />
        <source>Built on %1 at %2</source>
        <translation>%1 tarihinde %2 saatinde derlendi</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.ui" line="92" />
        <source>Qt %1</source>
        <translation>Qt %1</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.ui" line="99" />
        <source>OpenCascade %1</source>
        <translation>OpenCascade %1</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.cpp" line="22" />
        <source>%1 By %2</source>
        <translation>%2 tarafından %1</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_about.cpp" line="42" />
        <source>%1 %2</source>
        <translation>%1 %2</translation>
    </message>
</context>
<context>
    <name>Mayo::DialogInspectXde</name>
    <message>
        <location filename="../src/app/dialog_inspect_xde.ui" line="14" />
        <source>XDE</source>
        <translation>XDE</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="171" />
        <source>Yes</source>
        <translation>Evet</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="172" />
        <source>No</source>
        <translation>Hayır</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="378" />
        <source>File Size: %1&lt;br&gt;Dimensions: %2x%3 Depth: %4</source>
        <translation>Dosya Boyutu: %1&lt;br&gt;Boyutlar: %2x%3 Derinlik: %4</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="383" />
        <source>Error when loading texture file(invalid path?)</source>
        <translation>Doku dosyası yüklenirken hata (geçersiz yol?)</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="414" />
        <source>%1,offset:%2</source>
        <translation>%1,ofset:%2</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="430" />
        <source>&lt;data&gt;</source>
        <translation>&lt;data&gt;</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="861" />
        <source>Shape</source>
        <translation>Şekil</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="865" />
        <source>Color</source>
        <translation>Renk</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="869" />
        <source>Material</source>
        <translation>Malzeme</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="874" />
        <source>VisMaterial</source>
        <translation>VisMaterial</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="879" />
        <source>Dimension</source>
        <translation>Ölçü</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="882" />
        <source>Datum</source>
        <translation>Referans</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="885" />
        <source>GeomTolerance</source>
        <translation>Geometrik Tolerans</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="825" />
        <source>Error</source>
        <translation>Hata</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="126" />
        <source>ShapeType=%1, ShapeLocation=%2, Evolution=%3</source>
        <translation>ŞekilTürü=%1, ŞekilKonumu=%2, Gelişim=%3</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="825" />
        <source>This document is not suitable for XDE</source>
        <translation>Bu belge XDE için uygun değil</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_inspect_xde.cpp" line="847" />
        <source>Attributes</source>
        <translation>Öznitelikler</translation>
    </message>
</context>
<context>
    <name>Mayo::DialogOptions</name>
    <message>
        <location filename="../src/app/dialog_options.ui" line="14" />
        <source>Options</source>
        <translation>Seçenekler</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="148" />
        <source>Restore default values</source>
        <translation>Varsayılan değerleri geri yükle</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="183" />
        <source>%1 / %2</source>
        <translation>%1 / %2</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="267" />
        <source>Exchange</source>
        <translation>Değişim</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="270" />
        <source>Load from file...</source>
        <translation>Dosyadan yükle...</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="271" />
        <source>Save as...</source>
        <translation>Farklı kaydet...</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="350" />
        <location filename="../src/app/dialog_options.cpp" line="373" />
        <source>Choose INI file</source>
        <translation>INI dosyası seç</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="350" />
        <location filename="../src/app/dialog_options.cpp" line="373" />
        <source>INI files(*.ini)</source>
        <translation>INI dosyaları(*.ini)</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="357" />
        <location filename="../src/app/dialog_options.cpp" line="362" />
        <location filename="../src/app/dialog_options.cpp" line="382" />
        <source>Error</source>
        <translation>Hata</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="357" />
        <source>'%1' doesn't exist</source>
        <translation>'%1' mevcut değil</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="362" />
        <source>'%1' is not readable</source>
        <translation>'%1' okunamıyor</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="382" />
        <source>Error when writing to '%1'</source>
        <translation>'%1' yazılırken hata</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="408" />
        <source>Restore values for default section only</source>
        <translation>Yalnızca varsayılan bölüm değerlerini geri yükle</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_options.cpp" line="411" />
        <source>Restore values for the whole group</source>
        <translation>Tüm grup değerlerini geri yükle</translation>
    </message>
</context>
<context>
    <name>Mayo::DialogSaveImageView</name>
    <message>
        <location filename="../src/app/dialog_save_image_view.ui" line="14" />
        <source>Save View to Image</source>
        <translation>Görünümü Görüntüye Kaydet</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.ui" line="23" />
        <source>Options</source>
        <translation>Seçenekler</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.ui" line="29" />
        <source>Width</source>
        <translation>Genişlik</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.ui" line="36" />
        <location filename="../src/app/dialog_save_image_view.ui" line="56" />
        <source>px</source>
        <translation>px</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.ui" line="49" />
        <source>Height</source>
        <translation>Yükseklik</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.ui" line="69" />
        <location filename="../src/app/dialog_save_image_view.cpp" line="119" />
        <source>Keep ratio</source>
        <translation>Oranı koru</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="43" />
        <source>Save</source>
        <translation>Kaydet</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="44" />
        <source>Copy</source>
        <translation>Kopyala</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="45" />
        <source>Preview</source>
        <translation>Önizleme</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="68" />
        <source>%1 files(*.%2)</source>
        <translation>%1 dosyaları(*.%2)</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="75" />
        <source>Select image file</source>
        <translation>Görüntü dosyası seç</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="94" />
        <source>Error</source>
        <translation>Hata</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="94" />
        <source>Failed to save image '%1'</source>
        <translation>Görüntü '%1' kaydedilemedi</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="116" />
        <source>%1x%2 %3</source>
        <translation>%1x%2 %3</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_save_image_view.cpp" line="119" />
        <source>Free ratio</source>
        <translation>Serbest oran</translation>
    </message>
</context>
<context>
    <name>Mayo::DialogTaskManager</name>
    <message>
        <location filename="../src/app/dialog_task_manager.ui" line="14" />
        <source>Tasks</source>
        <translation>Görevler</translation>
    </message>
    <message>
        <location filename="../src/app/dialog_task_manager.cpp" line="189" />
        <source> / </source>
        <translation> / </translation>
    </message>
</context>
<context>
    <name>Mayo::DocumentPropertyGroup</name>
    <message>
        <location filename="../src/app/document_property_group.h" line="20" />
        <source>filepath</source>
        <translation>Dosya yolu</translation>
    </message>
    <message>
        <location filename="../src/app/document_property_group.h" line="21" />
        <source>fileSize</source>
        <translation>Dosya boyutu</translation>
    </message>
    <message>
        <location filename="../src/app/document_property_group.h" line="22" />
        <source>createdDateTime</source>
        <translation>Oluşturuldu</translation>
    </message>
    <message>
        <location filename="../src/app/document_property_group.h" line="23" />
        <source>modifiedDateTime</source>
        <translation>Değiştirildi</translation>
    </message>
    <message>
        <location filename="../src/app/document_property_group.h" line="24" />
        <source>owner</source>
        <translation>Sahip</translation>
    </message>
    <message>
        <location filename="../src/app/document_property_group.h" line="25" />
        <source>entityCount</source>
        <translation>Varlık sayısı</translation>
    </message>
</context>
<context>
    <name>Mayo::GraphicsMeshObjectDriver</name>
    <message>
        <location filename="../src/graphics/graphics_mesh_object_driver.cpp" line="36" />
        <source>Wireframe</source>
        <translation>Tel kafes</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_mesh_object_driver.cpp" line="37" />
        <source>Shaded</source>
        <translation>Gölgeli</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_mesh_object_driver.cpp" line="38" />
        <source>Shrink</source>
        <translation>Küçült</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_mesh_object_driver.cpp" line="200" />
        <source>color</source>
        <translation>Renk</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_mesh_object_driver.cpp" line="201" />
        <source>edgeColor</source>
        <translation>Kenar rengi</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_mesh_object_driver.cpp" line="202" />
        <source>showEdges</source>
        <translation>Kenarları göster</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_mesh_object_driver.cpp" line="203" />
        <source>showNodes</source>
        <translation>Düğümleri göster</translation>
    </message>
</context>
<context>
    <name>Mayo::GraphicsMeshObjectDriverI18N</name>
    </context>
<context>
    <name>Mayo::GraphicsMeshObjectDriver_ObjectProperties</name>
    </context>
<context>
    <name>Mayo::GraphicsObjectDriver</name>
    </context>
<context>
    <name>Mayo::GraphicsObjectDriverI18N</name>
    <message>
        <location filename="messages.cpp" line="36" />
        <source>GraphicsShapeObjectDriver</source>
        <translation>Şekil</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="37" />
        <source>GraphicsMeshObjectDriver</source>
        <translation>Ağ</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="38" />
        <source>GraphicsPointCloudObjectDriver</source>
        <translation>Nokta bulutu</translation>
    </message>
</context>
<context>
    <name>Mayo::GraphicsShapeObjectDriver</name>
    <message>
        <location filename="../src/graphics/graphics_shape_object_driver.cpp" line="32" />
        <source>Wireframe</source>
        <translation>Tel kafes</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_shape_object_driver.cpp" line="33" />
        <source>HiddenLineRemoval</source>
        <translation>Gizli çizgileri kaldırma</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_shape_object_driver.cpp" line="34" />
        <source>Shaded</source>
        <translation>Gölgeli</translation>
    </message>
    <message>
        <location filename="../src/graphics/graphics_shape_object_driver.cpp" line="35" />
        <source>ShadedWithFaceBoundary</source>
        <translation>Kenarlı gölgeli</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::AssimpReaderI18N</name>
    <message>
        <location filename="../src/io_assimp/io_assimp_reader.cpp" line="365" />
        <source>LINE primitives not supported yet</source>
        <translation>LINE ilkel öğeleri henüz desteklenmiyor</translation>
    </message>
    <message>
        <location filename="../src/io_assimp/io_assimp_reader.cpp" line="368" />
        <source>Some primitive not supported</source>
        <translation>Bir ilkel öğe desteklenmiyor</translation>
    </message>
    <message>
        <location filename="../src/io_assimp/io_assimp_reader.cpp" line="499" />
        <source>Texture not found: {}
Tried:</source>
        <translation>Doku bulunamadı: {}
Denenenler:</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::DxfReader::Properties</name>
    <message>
        <location filename="../src/io_dxf/io_dxf.cpp" line="543" />
        <source>Import text/dimension objects</source>
        <translation>Metin/ölçü nesnelerini içe aktar</translation>
    </message>
    <message>
        <location filename="../src/io_dxf/io_dxf.cpp" line="545" />
        <source>Group all objects within a layer into a single compound shape</source>
        <translation>Bir katmandaki tüm nesneleri tek bir bileşik şekilde grupla</translation>
    </message>
    <message>
        <location filename="../src/io_dxf/io_dxf.cpp" line="547" />
        <source>Name of the font to be used when creating shape for text objects</source>
        <translation>Metin nesneleri için şekil oluştururken kullanılacak yazı tipi adı</translation>
    </message>
    <message>
        <location filename="../src/io_dxf/io_dxf.cpp" line="557" />
        <source>importAnnotations</source>
        <translation>Ek açıklamaları içe aktar</translation>
    </message>
    <message>
        <location filename="../src/io_dxf/io_dxf.cpp" line="558" />
        <source>groupLayers</source>
        <translation>Nesneleri katmana göre grupla</translation>
    </message>
    <message>
        <location filename="../src/io_dxf/io_dxf.cpp" line="559" />
        <source>fontNameForTextObjects</source>
        <translation>TEXT nesneleri için yazı tipi</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::GmioAmfWriter::Properties</name>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="134" />
        <source>Decimal floating point(ex: 392.65)</source>
        <translation>Ondalıklı kayan nokta(örn: 392.65)</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="135" />
        <source>Scientific notation(ex: 3.9265E+2)</source>
        <translation>Bilimsel gösterim(örn: 3.9265E+2)</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="136" />
        <source>Use the shortest representation: decimal or scientific</source>
        <translation>En kısa gösterimi kullan: ondalık veya bilimsel</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="132" />
        <source>Format used when writing `double` values as strings</source>
        <translation>`double` değerleri dize olarak yazılırken kullanılan biçim</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="142" />
        <source>Maximum number of significant digits when writing `double` values</source>
        <translation>`double` değerleri yazılırken anlamlı basamakların azami sayısı</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="145" />
        <source>Write AMF document in ZIP archive containing one file entry</source>
        <translation>AMF belgesini tek dosya girdisi içeren ZIP arşivine yaz</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="148" />
        <source>Filename of the single AMF entry within the ZIP archive.
Only applicable if option `{}` is on</source>
        <translation>ZIP arşivindeki tek AMF girdisinin dosya adı.
Yalnızca `{}` seçeneği açıksa geçerlidir</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="153" />
        <source>Use the ZIP64 format extensions.
Only applicable if option `{}` is on</source>
        <translation>ZIP64 biçim uzantılarını kullan.
Yalnızca `{}` seçeneği açıksa geçerlidir</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="181" />
        <source>float64Format</source>
        <translation>64 bit Kayan Nokta Biçimi</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="182" />
        <source>float64Precision</source>
        <translation>64 bit Kayan Nokta Hassasiyeti</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="183" />
        <source>createZipArchive</source>
        <translation>ZIP Arşivi Oluştur</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="184" />
        <source>zipEntryFilename</source>
        <translation>ZIP Girdisi Dosya Adı</translation>
    </message>
    <message>
        <location filename="../src/io_gmio/io_gmio_amf_writer.cpp" line="185" />
        <source>useZip64</source>
        <translation>ZIP64 Uzantılarını Kullan</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="41" />
        <source>Decimal</source>
        <translation>Ondalık</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="42" />
        <source>Scientific</source>
        <translation>Bilimsel</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="43" />
        <source>Shortest</source>
        <translation>En Kısa</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::ImageWriter::Properties</name>
    </context>
<context>
    <name>Mayo::IO::ImageWriterI18N</name>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="51" />
        <source>Image width in pixels</source>
        <translation>Görüntü genişliği piksel cinsinden</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="55" />
        <source>Image height in pixels</source>
        <translation>Görüntü yüksekliği piksel cinsinden</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="59" />
        <source>Start color of the image background gradient</source>
        <translation>Görüntü arka plan gradyanının başlangıç rengi</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="62" />
        <source>End color of the image background gradient</source>
        <translation>Görüntü arka plan gradyanının bitiş rengi</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="65" />
        <source>Type of gradient fill for the image background</source>
        <translation>Görüntü arka planı için gradyan dolgu türü</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="69" />
        <source>No gadient fill, single color background</source>
        <translation>Gradyan dolgu yok, tek renkli arka plan</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="70" />
        <source>Gradient directed from left to right</source>
        <translation>Gradyan soldan sağa yönlendirilir</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="71" />
        <source>Gradient directed from top to bottom</source>
        <translation>Gradyan üstten alta yönlendirilir</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="72" />
        <source>Gradient directed from top left corner to bottom right</source>
        <translation>Gradyan sol üst köşeden sağ alta yönlendirilir</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="73" />
        <source>Gradient directed from top right corner to bottom left</source>
        <translation>Gradyan sağ üst köşeden sol alta yönlendirilir</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="74" />
        <source>Gradient directed from center in all directions forming concentric circles</source>
        <translation>Gradyan merkezden tüm yönlere, eş merkezli daireler oluşturacak şekilde yönlendirilir</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="78" />
        <source>Camera orientation expressed in Z-up convention as a unit vector</source>
        <translation>Kamera yönelimi, Z-yukarı düzeninde birim vektör olarak ifade edilir</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="81" />
        <source>Camera projection type, specifies how the 3D scene is projected onto a 2D image for display</source>
        <translation>Kamera projeksiyon türü, 3B sahnenin görüntüleme için 2B görüntüye nasıl projeleneceğini belirtir</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="101" />
        <source>Graphics display mode for the objects of type `{}`</source>
        <translation>`{}` türündeki nesneler için grafik görüntüleme modu</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="128" />
        <source>width</source>
        <translation>Genişlik</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="129" />
        <source>height</source>
        <translation>Yükseklik</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="130" />
        <source>backgroundColorStart</source>
        <translation>Arka Plan Rengi Başlangıcı</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="131" />
        <source>backgroundColorEnd</source>
        <translation>Arka Plan Rengi Bitişi</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="132" />
        <source>backgroundGradientFill</source>
        <translation>Arka Plan Gradyan Dolgusu</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="195" />
        <source>Background radial gradient fill is available since OpenCascade 7.6.
Default to background single color</source>
        <translation>Arka plan radyal gradyan dolgusu OpenCascade 7.6'dan beri kullanılabilir.
Varsayılan olarak tek renkli arka plan kullanılır</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="133" />
        <source>cameraOrientation</source>
        <translation>Kamera Yönelimi</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="134" />
        <source>cameraProjection</source>
        <translation>Kamera Projeksiyonu</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="183" />
        <source>No transferred application items</source>
        <translation>Aktarılan uygulama öğesi yok</translation>
    </message>
    <message>
        <location filename="../src/io_image/io_image.cpp" line="191" />
        <source>Camera orientation vector must not be null</source>
        <translation>Kamera yönelim vektörü sıfır olmamalıdır</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="68" />
        <source>Perspective</source>
        <translation>Perspektif</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="69" />
        <source>Orthographic</source>
        <translation>Ortografik</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="71" />
        <source>None</source>
        <translation>Yok</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="72" />
        <source>Horizontal</source>
        <translation>Yatay</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="73" />
        <source>Vertical</source>
        <translation>Dikey</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="74" />
        <source>DiagonalTopLeftBottomRight</source>
        <translation>Çapraz Sol Üst → Sağ Alt</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="75" />
        <source>DiagonalTopRightBottomLeft</source>
        <translation>Çapraz Sağ Üst → Sol Alt</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="76" />
        <source>Radial</source>
        <translation>Radyal</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="77" />
        <source>GraphicsShapeObjectDriver_displayMode</source>
        <translation>Şekil Nesneleri için Görüntüleme Modu</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="78" />
        <source>GraphicsMeshObjectDriver_displayMode</source>
        <translation>Mesh Nesneleri için Görüntüleme Modu</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccBaseMeshReaderProperties</name>
    <message>
        <location filename="../src/io_occ/io_occ_base_mesh.cpp" line="27" />
        <source>rootPrefix</source>
        <translation>Kök Öneki</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_base_mesh.cpp" line="28" />
        <source>systemCoordinatesConverter</source>
        <translation>Sistem Koordinatları Dönüştürücüsü</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_base_mesh.cpp" line="29" />
        <source>systemLengthUnit</source>
        <translation>Sistem Uzunluk Birimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_base_mesh.cpp" line="31" />
        <source>Prefix for generating root labels name</source>
        <translation>Kök etiket adlarını oluşturmak için önek</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_base_mesh.cpp" line="32" />
        <source>System length units to convert into while reading files</source>
        <translation>Dosyalar okunurken dönüştürülecek sistem uzunluk birimleri</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccCommon</name>
    <message>
        <location filename="messages.cpp" line="45" />
        <location filename="messages.cpp" line="49" />
        <source>Undefined</source>
        <translation>Tanımsız</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="46" />
        <source>posYfwd_posZup</source>
        <translation>+Z yukarı</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="47" />
        <source>negZfwd_posYup</source>
        <translation>+Y yukarı</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="50" />
        <source>Micrometer</source>
        <translation>Mikrometre</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="51" />
        <source>Millimeter</source>
        <translation>Milimetre</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="52" />
        <source>Centimeter</source>
        <translation>Santimetre</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="53" />
        <source>Meter</source>
        <translation>Metre</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="54" />
        <source>Kilometer</source>
        <translation>Kilometre</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="55" />
        <source>Inch</source>
        <translation>İnç</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="56" />
        <source>Foot</source>
        <translation>Fit</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="57" />
        <source>Mile</source>
        <translation>Mil</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccGltfReader::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_reader.cpp" line="32" />
        <source>skipEmptyNodes</source>
        <translation>Boş Düğümleri Atla</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_reader.cpp" line="33" />
        <source>useMeshNameAsFallback</source>
        <translation>Mesh Adını Yedek Olarak Kullan</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_reader.cpp" line="18" />
        <source>Ignore nodes without geometry(`Yes` by default)</source>
        <translation>Geometrisi olmayan düğümleri yoksay(varsayılan `Yes`)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_reader.cpp" line="21" />
        <source>Use mesh name in case if node name is empty(`Yes` by default)</source>
        <translation>Düğüm adı boşsa ağ adını kullan(varsayılan `Yes`)</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccGltfWriter::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="107" />
        <source>transformationFormat</source>
        <translation>Dönüşüm Biçimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="108" />
        <source>format</source>
        <translation>Hedef Biçim</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="109" />
        <source>forceExportUV</source>
        <translation>UV Dışa Aktarmayı Zorla</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="30" />
        <source>Source coordinate system transformation</source>
        <translation>Kaynak koordinat sistemi dönüşümü</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="32" />
        <source>Target coordinate system transformation</source>
        <translation>Hedef koordinat sistemi dönüşümü</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="34" />
        <source>Preferred transformation format for writing into glTF file</source>
        <translation>glTF dosyasına yazma için tercih edilen dönüşüm biçimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="36" />
        <source>Export UV coordinates even if there is no mapped texture</source>
        <translation>Eşlenmiş doku olmasa bile UV koordinatlarını dışa aktar</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="40" />
        <source>Automatically choose most compact representation between Mat4 and TRS</source>
        <translation>Mat4 ile TRS arasında en kompakt gösterimi otomatik seç</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="42" />
        <source>4x4 transformation matrix</source>
        <translation>4x4 dönüşüm matrisi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="43" />
        <source>Transformation decomposed into Translation vector, Rotation quaternion and Scale factor(T * R * S)</source>
        <translation>Dönüşüm, Öteleme vektörü, Döndürme kuaterniyonu ve Ölçek katsayısına ayrıştırılır(T * R * S)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="49" />
        <source>Name format for exporting nodes</source>
        <translation>Düğümleri dışa aktarmak için ad biçimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="50" />
        <source>Name format for exporting meshes</source>
        <translation>Ağları dışa aktarmak için ad biçimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="52" />
        <source>Write image textures into target file.

If set to `false` then texture images will be written as separate files.

Applicable only if option `{0}` is set to `{1}`</source>
        <translation>Görüntü dokularını hedef dosyaya yaz.

`false` olarak ayarlanırsa doku görüntüleri ayrı dosyalar olarak yazılır.

Yalnızca `{0}` seçeneği `{1}` olarak ayarlanmışsa geçerlidir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="60" />
        <source>Merge faces within a single part.

May reduce JSON size thanks to smaller number of primitive arrays</source>
        <translation>Tek bir parça içindeki yüzleri birleştir.

Daha az sayıda ilkel dizi sayesinde JSON boyutunu azaltabilir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="64" />
        <source>Prefer keeping 16-bit indexes while merging face.

May reduce binary data size thanks to smaller triangle indexes.

Applicable only if option `{}` is on</source>
        <translation>Yüz birleştirirken 16 bit indisleri korumayı tercih et.

Daha küçük üçgen indisleri sayesinde ikili veri boyutunu azaltabilir.

Yalnızca `{}` seçeneği açıksa geçerlidir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="105" />
        <source>inputCoordinateSystem</source>
        <translation>Giriş Koordinat Sistemi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="106" />
        <source>outputCoordinateSystem</source>
        <translation>Çıkış Koordinat Sistemi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="110" />
        <source>nodeNameFormat</source>
        <translation>Düğüm Adı Biçimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="111" />
        <source>meshNameFormat</source>
        <translation>Ağ Adı Biçimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="112" />
        <source>embedTextures</source>
        <translation>Dokuları Göm</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="113" />
        <source>mergeFaces</source>
        <translation>Yüzleri Birleştir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="114" />
        <source>keepIndices16b</source>
        <translation>16 bit İndisleri Koru</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_gltf_writer.cpp" line="170" />
        <source>Option supported from OpenCascade ≥ v7.6 [option={}, actual version={}]</source>
        <translation>Seçenek OpenCascade ≥ v7.6 sürümünden itibaren desteklenir [seçenek={}, gerçek sürüm={}]</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="62" />
        <source>Json</source>
        <translation>JSON</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="63" />
        <source>Binary</source>
        <translation>İkili</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccIgesReader::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="88" />
        <source>bsplineContinuity</source>
        <translation>BSpline Sürekliliği</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="89" />
        <source>surfaceCurveMode</source>
        <translation>Yüzey Eğrisi Modu</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="90" />
        <source>readFaultyEntities</source>
        <translation>Hatalı Varlıkları Oku</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="91" />
        <source>readOnlyVisibleEntities</source>
        <translation>Yalnızca Görünür Varlıkları Oku</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="26" />
        <source>Manages the continuity of BSpline curves (IGES entities 106, 112 and 126) after translation to Open CASCADE (it requires that the curves in a model be at least C1 continuous; no such requirement is made by IGES).This parameter does not change the continuity of curves that are used in the construction of IGES BRep entities. In this case, the parameter does not influence the continuity of the resulting Open CASCADE curves (it is ignored).</source>
        <translation>Open CASCADE'e dönüştürme sonrası BSpline eğrilerinin (IGES varlıkları 106, 112 ve 126) sürekliliğini yönetir (modeldeki eğrilerin en az C1 sürekli olmasını gerektirir; IGES böyle bir gereklilik koymaz).Bu parametre, IGES BRep varlıklarının oluşturulmasında kullanılan eğrilerin sürekliliğini değiştirmez. Bu durumda parametre, sonuçtaki Open CASCADE eğrilerinin sürekliliğini etkilemez (yoksayılır).</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="37" />
        <source>Preference for the computation of curves in case of 2D/3D inconsistency in an entity which has both 2D and 3D representations.

Concerned entity types are 141 (Boundary), 142 (CurveOnSurface) and 508 (Loop). These are entities representing a contour lying on a surface, which is translated to a TopoDS_Wire, formed by TopoDS_Edges. Each TopoDS_Edge must have a 3D curve and a 2D curve that reference the surface.

The processor also decides to re-compute either the 3D or the 2D curve even if both curves are translated successfully and seem to be correct, in case there is inconsistency between them. The processor considers that there is inconsistency if any of the following conditions is satisfied:
- the number of sub-curves in the 2D curve is different from the number of sub-curves in the 3D curve. This can be either due to different numbers of sub-curves given in the IGES file or because of splitting of curves during translation
- 3D or 2D curve is a Circular Arc (entity type 100) starting and ending in the same point (note that this case is incorrect according to the IGES standard)</source>
        <translation>Hem 2D hem de 3D gösterimleri olan bir varlıkta 2D/3D tutarsızlığı durumunda eğrilerin hesaplanması için tercih.

İlgili varlık türleri 141 (Boundary), 142 (CurveOnSurface) ve 508 (Loop) türleridir. Bunlar, bir yüzey üzerinde bulunan konturu temsil eden ve TopoDS_Edges tarafından oluşturulan bir TopoDS_Wire'a dönüştürülen varlıklardır. Her TopoDS_Edge, yüzeye referans veren bir 3D eğriye ve bir 2D eğriye sahip olmalıdır.

İşlemci, her iki eğri de başarıyla dönüştürülmüş ve doğru görünse bile aralarında tutarsızlık varsa 3D veya 2D eğriden birini yeniden hesaplamaya karar verir. Aşağıdaki koşullardan herhangi biri sağlanırsa işlemci tutarsızlık olduğunu kabul eder:
- 2D eğrideki alt eğri sayısı, 3D eğrideki alt eğri sayısından farklıdır. Bu, IGES dosyasında verilen alt eğri sayılarının farklı olmasından veya dönüştürme sırasında eğrilerin bölünmesinden kaynaklanabilir
- 3D veya 2D eğri, aynı noktada başlayıp biten bir Circular Arc'tır (varlık türü 100) (bu durumun IGES standardına göre hatalı olduğunu unutmayın)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="56" />
        <source>Read failed entities</source>
        <translation>Başarısız varlıkları oku</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="59" />
        <source>Curves are taken as they are in the IGES file. C0 entities of Open CASCADE may be produced</source>
        <translation>Eğriler IGES dosyasındaki halleriyle alınır. Open CASCADE'in C0 varlıkları üretilebilir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="62" />
        <source>If an IGES BSpline, Spline or CopiousData curve is C0 continuous, it is broken down into pieces of C1 continuous Geom_BSplineCurve</source>
        <translation>Bir IGES BSpline, Spline veya CopiousData eğrisi C0 sürekli ise C1 sürekli Geom_BSplineCurve parçalarına ayrılır</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="65" />
        <source>IGES Spline curves are broken down into pieces of C2 continuity. If C2 cannot be ensured, the Spline curves will be broken down into pieces of C1 continuity</source>
        <translation>IGES Spline eğrileri C2 sürekliliğe sahip parçalara ayrılır. C2 sağlanamazsa Spline eğrileri C1 sürekliliğe sahip parçalara ayrılır</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="72" />
        <source>Use the preference flag value in the entity's `Parameter Data` section</source>
        <translation>Varlığın `Parameter Data` bölümündeki tercih bayrağı değerini kullan</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="73" />
        <source>The 2D is used to rebuild the 3D in case of their inconsistency</source>
        <translation>Tutarsızlık durumunda 3D'yi yeniden oluşturmak için 2D kullanılır</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="74" />
        <source>The 2D is always used to rebuild the 3D (even if 3D is present in the file)</source>
        <translation>3D'yi yeniden oluşturmak için her zaman 2D kullanılır (dosyada 3D bulunsa bile)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="75" />
        <source>The 3D is used to rebuild the 2D in case of their inconsistency</source>
        <translation>Tutarsızlık durumunda 2D'yi yeniden oluşturmak için 3D kullanılır</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="76" />
        <source>The 3D is always used to rebuild the 2D (even if 2D is present in the file)</source>
        <translation>2D'yi yeniden oluşturmak için her zaman 3D kullanılır (dosyada 2D bulunsa bile)</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccIgesWriter::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="176" />
        <source>brepMode</source>
        <translation>BRep Modu</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="177" />
        <source>planeMode</source>
        <translation>Düzlem Modu</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="178" />
        <source>lengthUnit</source>
        <translation>Uzunluk Birimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="156" />
        <source>Indicates if planes should be saved as Bsplines or Planes (type 108). Writing p-curves on planes is disabled</source>
        <translation>Düzlemlerin BSpline'lar veya Düzlemler (tip 108) olarak kaydedilip kaydedilmeyeceğini belirtir. Düzlemler üzerine p-eğrileri yazma devre dışıdır</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="160" />
        <source>OpenCascade TopoDS_Faces will be translated into IGES 144 (Trimmed Surface) entities, no BRep entities will be written to the IGES file</source>
        <translation>OpenCascade TopoDS_Faces, IGES 144 (Trimmed Surface) varlıklarına dönüştürülür; IGES dosyasına BRep varlıkları yazılmaz</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_iges.cpp" line="163" />
        <source>OpenCascade TopoDS_Faces will be translated into IGES 510 (Face) entities, the IGES file will contain BRep entities</source>
        <translation>OpenCascade TopoDS_Faces, IGES 510 (Face) varlıklarına dönüştürülür; IGES dosyası BRep varlıkları içerir</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccObjReader::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_obj_reader.cpp" line="28" />
        <source>singlePrecisionVertexCoords</source>
        <translation>Tepe Noktası Koordinatları İçin Tek Hassasiyet</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_obj_reader.cpp" line="18" />
        <source>Single precision flag for reading vertex data(coordinates)</source>
        <translation>Tepe noktası verilerini(koordinatları) okumak için tek hassasiyet bayrağı</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccObjWriter::Properties</name>
    </context>
<context>
    <name>Mayo::IO::OccObjWriterI18N</name>
    <message>
        <location filename="../src/io_occ/io_occ_obj_writer.cpp" line="30" />
        <source>Source coordinate system transformation</source>
        <translation>Kaynak koordinat sistemi dönüşümü</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_obj_writer.cpp" line="33" />
        <source>Target coordinate system transformation</source>
        <translation>Hedef koordinat sistemi dönüşümü</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_obj_writer.cpp" line="43" />
        <source>inputCoordinateSystem</source>
        <translation>Giriş Koordinat Sistemi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_obj_writer.cpp" line="44" />
        <source>outputCoordinateSystem</source>
        <translation>Çıkış Koordinat Sistemi</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccStepReader::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="118" />
        <source>productContext</source>
        <translation>Ürün Bağlamı</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="119" />
        <source>assemblyLevel</source>
        <translation>Montaj Düzeyi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="120" />
        <source>preferredShapeRepresentation</source>
        <translation>Tercih Edilen Şekil Gösterimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="121" />
        <source>readShapeAspect</source>
        <translation>Şekil Niteliğini Oku</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="122" />
        <source>readSubShapesNames</source>
        <translation>Alt Şekillerin Adlarını Oku</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="123" />
        <source>encoding</source>
        <translation>Kodlama</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="35" />
        <source>When reading AP 209 STEP files, allows selecting either only `design` or `analysis`, or both types of products for translation
Note that in AP 203 and AP214 files all products should be marked as `design`, so if this mode is set to `analysis`, nothing will be read</source>
        <translation>AP 209 STEP dosyaları okunurken, çeviri için yalnızca `design` veya `analysis` ya da her iki ürün türünün seçilmesine izin verir
AP 203 ve AP214 dosyalarında tüm ürünlerin `design` olarak işaretlenmesi gerektiğini unutmayın; bu mod `analysis` olarak ayarlanırsa hiçbir şey okunmaz</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="42" />
        <source>Specifies which data should be read for the products found in the STEP file</source>
        <translation>STEP dosyasında bulunan ürünler için hangi verilerin okunacağını belirtir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="46" />
        <source>Specifies preferred type of representation of the shape of the product, in case if a STEP file contains more than one representation (i.e. multiple `PRODUCT_DEFINITION_SHAPE` entities) for a single product</source>
        <translation>Bir STEP dosyası tek bir ürün için birden fazla temsil (örn. birden çok `PRODUCT_DEFINITION_SHAPE` varlığı) içeriyorsa, ürün şeklinin tercih edilen temsil türünü belirtir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="52" />
        <source>Defines whether shapes associated with the `PRODUCT_DEFINITION_SHAPE` entity of the product via `SHAPE_ASPECT` should be translated.
This kind of association was used for the representation of hybrid models (i.e. models whose shape is composed of different types of representations) in AP 203 files before 1998, but it is also used to associate auxiliary information with the sub-shapes of the part. Though STEP translator tries to recognize such cases correctly, this parameter may be useful to avoid unconditionally translation of shapes associated via `SHAPE_ASPECT` entities.</source>
        <translation>Ürünün `PRODUCT_DEFINITION_SHAPE` varlığıyla `SHAPE_ASPECT` üzerinden ilişkili şekillerin çevrilip çevrilmeyeceğini tanımlar.
Bu tür ilişkilendirme, 1998 öncesi AP 203 dosyalarında hibrit modellerin (yani şekli farklı temsil türlerinden oluşan modellerin) temsili için kullanılıyordu; ayrıca parçanın alt şekilleriyle yardımcı bilgileri ilişkilendirmek için de kullanılır. STEP çeviricisi bu durumları doğru tanımaya çalışsa da, bu parametre `SHAPE_ASPECT` varlıklarıyla ilişkilendirilmiş şekillerin koşulsuz çevrilmesini önlemek için yararlı olabilir.</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="63" />
        <source>Indicates whether to read sub-shape names from 'Name' attributes of STEP Representation Items</source>
        <translation>Alt şekil adlarının STEP Temsil Öğelerinin 'Name' özniteliklerinden okunup okunmayacağını belirtir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="68" />
        <source>Translate only products that have `PRODUCT_DEFINITION_CONTEXT` with field `life_cycle_stage` set to `design`</source>
        <translation>Yalnızca `PRODUCT_DEFINITION_CONTEXT` içinde `life_cycle_stage` alanı `design` olarak ayarlanmış ürünleri çevir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="71" />
        <source>Translate only products that have `PRODUCT_DEFINITION_CONTEXT` with field `life_cycle_stage` set to `analysis`</source>
        <translation>Yalnızca `PRODUCT_DEFINITION_CONTEXT` içinde `life_cycle_stage` alanı `analysis` olarak ayarlanmış ürünleri çevir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="74" />
        <source>Translates all products</source>
        <translation>Tüm ürünleri çevir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="78" />
        <source>Translate the assembly structure and shapes associated with parts only(not with sub-assemblies)</source>
        <translation>Yalnızca montaj yapısını ve parçalarla ilişkili şekilleri çevir (alt montajlarla ilişkili olanları değil)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="81" />
        <source>Translate only the assembly structure without shapes(a structure of empty compounds). This mode can be useful as an intermediate step in applications requiring specialized processing of assembly parts</source>
        <translation>Yalnızca şekiller olmadan montaj yapısını çevir (boş bileşiklerden oluşan bir yapı). Bu mod, montaj parçalarının özel işlenmesini gerektiren uygulamalarda ara adım olarak yararlı olabilir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="85" />
        <source>Translate only shapes associated with the product, ignoring the assembly structure (if any). This can be useful to translate only a shape associated with specific product, as a complement to assembly mode</source>
        <translation>Montaj yapısını (varsa) yok sayarak yalnızca ürünle ilişkili şekilleri çevir. Bu, montaj moduna ek olarak belirli bir ürünle ilişkili yalnızca bir şekli çevirmek için yararlı olabilir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="89" />
        <source>Translate both the assembly structure and all associated shapes. If both shape and sub-assemblies are associated with the same product, all of them are read and put in a single compound</source>
        <translation>Hem montaj yapısını hem de ilişkili tüm şekilleri çevir. Aynı ürünle hem şekil hem de alt montajlar ilişkiliyse, hepsi okunur ve tek bir bileşiğe konur</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="97" />
        <source>Translate all representations(if more than one, put in compound)</source>
        <translation>Tüm temsilleri çevir (birden fazlaysa bileşiğe koy)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="101" />
        <source>Shift Japanese Industrial Standards</source>
        <translation>Shift Japon Endüstri Standartları</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="102" />
        <source>EUC(Extended Unix Code), multi-byte encoding primarily for Japanese, Korean, and simplified Chinese</source>
        <translation>EUC(Extended Unix Code), çoğunlukla Japonca, Korece ve basitleştirilmiş Çince için çok baytlı kodlama</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="104" />
        <source>GB(Guobiao) encoding for Simplified Chinese</source>
        <translation>GB(Guobiao) basitleştirilmiş Çince kodlaması</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccStepWriter::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="289" />
        <source>schema</source>
        <translation>Şema</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="290" />
        <source>lengthUnit</source>
        <translation>Uzunluk Birimi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="291" />
        <source>assemblyMode</source>
        <translation>Montaj Modu</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="292" />
        <source>freeVertexMode</source>
        <translation>Serbest Tepe Noktaları Modu</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="293" />
        <source>writeParametericCurves</source>
        <translation>Parametrik Eğrileri Yaz</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="294" />
        <source>writeSubShapesNames</source>
        <translation>Alt Şekillerin Adlarını Yaz</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="295" />
        <source>headerAuthor</source>
        <translation>Yazar(başlık)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="296" />
        <source>headerOrganization</source>
        <translation>Kuruluş(başlık)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="297" />
        <source>headerOriginatingSystem</source>
        <translation>Kaynak sistem(başlık)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="298" />
        <source>headerDescription</source>
        <translation>Açıklama(başlık)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="235" />
        <source>Version of schema used for the output STEP file</source>
        <translation>Çıktı STEP dosyası için kullanılan şema sürümü</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="238" />
        <source>Defines a unit in which the STEP file should be written. If set to unit other than millimeter, the model is converted to these units during the translation</source>
        <translation>STEP dosyasının hangi birimde yazılacağını tanımlar. Milimetre dışında bir birime ayarlanırsa, model çeviri sırasında bu birimlere dönüştürülür</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="244" />
        <source>Parameter to write all free vertices in one SDR (name and style of vertex are lost) or each vertex in its own SDR (name and style of vertex are exported)</source>
        <translation>Tüm serbest tepe noktalarını tek bir SDR içine yazma (tepe noktası adı ve stili kaybolur) veya her tepe noktasını kendi SDR'sine yazma (tepe noktası adı ve stili dışa aktarılır) parametresi</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="249" />
        <source>All free vertices are united into one compound and exported in one shape definition representation (vertex name and style are lost)</source>
        <translation>Tüm serbest tepe noktaları tek bir bileşikte birleştirilir ve tek bir şekil tanımı temsilinde dışa aktarılır (tepe noktası adı ve stili kaybolur)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="252" />
        <source>Each vertex is exported in its own `SHAPE DEFINITION REPRESENTATION`(vertex name and style are not lost, but the STEP file size increases)</source>
        <translation>Her tepe noktası kendi `SHAPE DEFINITION REPRESENTATION` içinde dışa aktarılır (tepe noktası adı ve stili kaybolmaz, ancak STEP dosya boyutu artar)</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="258" />
        <source>Indicates whether parametric curves (curves in parametric space of surface) should be written into the STEP file.
It can be disabled in order to minimize the size of the resulting file.</source>
        <translation>Parametrik eğrilerin (yüzeyin parametrik uzayındaki eğriler) STEP dosyasına yazılıp yazılmayacağını belirtir.
Sonuç dosyanın boyutunu küçültmek için devre dışı bırakılabilir.</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="264" />
        <source>Indicates whether to write sub-shape names to 'Name' attributes of STEP Representation Items</source>
        <translation>Alt şekil adlarının STEP Temsil Öğelerinin 'Name' özniteliklerine yazılıp yazılmayacağını belirtir</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="268" />
        <source>Author attribute in STEP header</source>
        <translation>STEP başlığındaki yazar özniteliği</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="269" />
        <source>Organization(of author) attribute in STEP header</source>
        <translation>STEP başlığındaki kuruluş(yazarın) özniteliği</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="270" />
        <source>Originating system attribute in STEP header</source>
        <translation>STEP başlığındaki kaynak sistem özniteliği</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_step.cpp" line="271" />
        <source>Description attribute in STEP header</source>
        <translation>STEP başlığındaki açıklama özniteliği</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccStlWriter::Properties</name>
    </context>
<context>
    <name>Mayo::IO::OccStlWriterI18N</name>
    <message>
        <location filename="../src/io_occ/io_occ_stl.cpp" line="68" />
        <source>targetFormat</source>
        <translation>Hedef Format</translation>
    </message>
    <message>
        <location filename="../src/io_occ/io_occ_stl.cpp" line="120" />
        <location filename="../src/io_occ/io_occ_stl.cpp" line="123" />
        <source>Not all BRep faces are meshed</source>
        <translation>Tüm BRep yüzleri ağlanmadı</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="59" />
        <source>Ascii</source>
        <translation>Metin</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="60" />
        <source>Binary</source>
        <translation>İkili</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OccVrmlWriter::Properties</name>
    <message>
        <location filename="../src/io_occ/io_occ_vrml_writer.cpp" line="41" />
        <source>shapeRepresentation</source>
        <translation>Şekil Temsili</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OffReaderI18N</name>
    <message>
        <location filename="../src/io_off/io_off_reader.cpp" line="164" />
        <source>Can't open input file</source>
        <translation>Girdi dosyası açılamıyor</translation>
    </message>
    <message>
        <location filename="../src/io_off/io_off_reader.cpp" line="172" />
        <location filename="../src/io_off/io_off_reader.cpp" line="192" />
        <source>Unexpected end of file</source>
        <translation>Beklenmeyen dosya sonu</translation>
    </message>
    <message>
        <location filename="../src/io_off/io_off_reader.cpp" line="176" />
        <source>Wrong header keyword(should be [C][N][4]OFF</source>
        <translation>Yanlış başlık anahtar sözcüğü([C][N][4]OFF olmalı</translation>
    </message>
    <message>
        <location filename="../src/io_off/io_off_reader.cpp" line="197" />
        <source>No vertex or face count</source>
        <translation>Tepe noktası veya yüz sayısı yok</translation>
    </message>
    <message>
        <location filename="../src/io_off/io_off_reader.cpp" line="218" />
        <source>No vertex coordinates at current line</source>
        <translation>Geçerli satırda tepe noktası koordinatları yok</translation>
    </message>
    <message>
        <location filename="../src/io_off/io_off_reader.cpp" line="243" />
        <source>Inconsistent vertex count of face</source>
        <translation>Yüzün tepe noktası sayısı tutarsız</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::OffWriterI18N</name>
    <message>
        <location filename="../src/io_off/io_off_writer.cpp" line="44" />
        <source>Failed to open file</source>
        <translation>Dosya açılamadı</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::PlyWriterI18N</name>
    <message>
        <location filename="messages.cpp" line="65" />
        <source>Ascii</source>
        <translation>Metin</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="66" />
        <source>Binary</source>
        <translation>İkili</translation>
    </message>
</context>
<context>
    <name>Mayo::IO::System</name>
    <message>
        <location filename="../src/base/io_system.cpp" line="234" />
        <source>Reading file</source>
        <translation>Dosya okunuyor</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="228" />
        <source>Unknown format</source>
        <translation>Bilinmeyen format</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="218" />
        <source>Error during import of '{}'
{}</source>
        <translation>'{}' içe aktarılırken hata oluştu
{}</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="237" />
        <source>No supporting reader</source>
        <translation>Desteklenen okuyucu yok</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="247" />
        <source>File read problem</source>
        <translation>Dosya okuma sorunu</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="256" />
        <source>Transferring file</source>
        <translation>Dosya aktarılıyor</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="260" />
        <location filename="../src/base/io_system.cpp" line="386" />
        <source>File transfer problem</source>
        <translation>Dosya aktarım sorunu</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="378" />
        <source>No supporting writer</source>
        <translation>Desteklenen yazıcı yok</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="383" />
        <source>Transfer</source>
        <translation>Aktarım</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="390" />
        <source>Write</source>
        <translation>Yaz</translation>
    </message>
    <message>
        <location filename="../src/base/io_system.cpp" line="393" />
        <source>File write problem</source>
        <translation>Dosya yazma sorunu</translation>
    </message>
</context>
<context>
    <name>Mayo::Main</name>
    <message>
        <source>%1, free STEP, IGES and STL viewer</source>
        <translation>%1, ücretsiz STEP, IGES ve STL görüntüleyici</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="99" />
        <source>Theme for the UI(classic|dark)</source>
        <translation>Arayüz teması(classic|dark)</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="100" />
        <source>name</source>
        <translation>ad</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="113" />
        <location filename="../src/cli/main.cpp" line="229" />
        <source>Writes log messages into output file</source>
        <translation>Günlük iletilerini çıktı dosyasına yazar</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="120" />
        <location filename="../src/cli/main.cpp" line="236" />
        <source>Don't filter out debug log messages in release build</source>
        <translation>Sürüm derlemesinde hata ayıklama günlük iletilerini filtreleme</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="126" />
        <location filename="../src/cli/main.cpp" line="248" />
        <source>Show detailed system information and quit</source>
        <translation>Ayrıntılı sistem bilgilerini göster ve çık</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="131" />
        <location filename="../src/cli/main.cpp" line="253" />
        <source>files</source>
        <translation>dosyalar</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="132" />
        <source>Files to open at startup, optionally</source>
        <translation>Başlangıçta açılacak dosyalar, isteğe bağlı</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="133" />
        <location filename="../src/cli/main.cpp" line="255" />
        <source>[files...]</source>
        <translation>[dosyalar...]</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="174" />
        <location filename="../src/cli/main.cpp" line="301" />
        <source>OpenCascade settings file doesn't exist or is not readable [path=%1]</source>
        <translation>OpenCascade ayarlar dosyası yok veya okunabilir değil [path=%1]</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="181" />
        <location filename="../src/cli/main.cpp" line="308" />
        <source>OpenCascade settings file could not be loaded with QSettings [path=%1]</source>
        <translation>OpenCascade ayarlar dosyası QSettings ile yüklenemedi [path=%1]</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="339" />
        <location filename="../src/cli/main.cpp" line="402" />
        <source>Failed to load translation file [path=%1]</source>
        <translation>Çeviri dosyası yüklenemedi [path=%1]</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="436" />
        <source>[%1] %2</source>
        <translation>[%1] %2</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="439" />
        <source>Unknown exception</source>
        <translation>Bilinmeyen istisna</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="106" />
        <source>Settings file(INI format) to load at startup</source>
        <translation>Başlangıçta yüklenecek ayarlar dosyası(INI formatı)</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="92" />
        <source>Mayo the opensource 3D CAD viewer and converter</source>
        <translation>Mayo açık kaynak 3D CAD görüntüleyici ve dönüştürücü</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="107" />
        <location filename="../src/app/main.cpp" line="114" />
        <location filename="../src/cli/main.cpp" line="202" />
        <location filename="../src/cli/main.cpp" line="215" />
        <location filename="../src/cli/main.cpp" line="223" />
        <location filename="../src/cli/main.cpp" line="230" />
        <source>filepath</source>
        <translation>Dosya Yolu</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="183" />
        <source>mayo-conv the opensource CAD converter</source>
        <translation>mayo-conv açık kaynak CAD dönüştürücü</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="188" />
        <source>Display help on commandline options</source>
        <translation>Komut satırı seçenekleri için yardımı göster</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="194" />
        <source>Display version information</source>
        <translation>Sürüm bilgilerini göster</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="200" />
        <source>Use settings file(INI format) for the conversion. When this option isn't specified then cached settings are used</source>
        <translation>Dönüştürme için ayarlar dosyasını(INI formatı) kullan. Bu seçenek belirtilmediğinde önbelleğe alınmış ayarlar kullanılır</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="208" />
        <source>Cache settings file provided with --use-settings for further use</source>
        <translation>Daha sonra kullanmak üzere --use-settings ile sağlanan ayarlar dosyasını önbelleğe al</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="214" />
        <source>Write settings cache to an output file(INI format)</source>
        <translation>Ayarlar önbelleğini bir çıktı dosyasına(INI formatı) yaz</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="221" />
        <source>Export opened files into an output file, can be repeated for different formats(eg. -e file.stp -e file.igs...)</source>
        <translation>Açılan dosyaları bir çıktı dosyasına dışa aktar, farklı formatlar için tekrarlanabilir(örn. -e file.stp -e file.igs...)</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="242" />
        <source>Disable progress reporting in console output</source>
        <translation>Konsol çıktısında ilerleme raporlamasını devre dışı bırak</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="254" />
        <source>Files to open(import)</source>
        <translation>Açılacak(içe aktarılacak) dosyalar</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="453" />
        <source>Error when writing to '%1'</source>
        <translation>'%1' dosyasına yazılırken hata</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="455" />
        <source>Settings cache written to %1</source>
        <translation>Ayarlar önbelleği %1 konumuna yazıldı</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="486" />
        <source>Settings '%1' cached</source>
        <translation>'%1' ayarları önbelleğe alındı</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="489" />
        <source>No supplied settings to cache</source>
        <translation>Önbelleğe alınacak ayar sağlanmadı</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="307" />
        <location filename="../src/cli/main.cpp" line="378" />
        <source>Failed to load application settings file [path=%1]</source>
        <translation>Uygulama ayarları dosyası yüklenemedi [path=%1]</translation>
    </message>
    <message>
        <location filename="../src/cli/main.cpp" line="468" />
        <source>No input files -&gt; nothing to export</source>
        <translation>Girdi dosyası yok -&gt; dışa aktarılacak bir şey yok</translation>
    </message>
    <message>
        <location filename="../src/app/main.cpp" line="395" />
        <source>Failed to load theme '%1'</source>
        <translation>'%1' teması yüklenemedi</translation>
    </message>
</context>
<context>
    <name>Mayo::MainWindow</name>
    <message>
        <location filename="../src/app/mainwindow.ui" line="14" />
        <source>Mayo</source>
        <translation>Mayo</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.ui" line="53" />
        <source>&amp;File</source>
        <translation>&amp;Dosya</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.ui" line="58" />
        <source>&amp;Help</source>
        <translation>&amp;Yardım</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.ui" line="63" />
        <source>&amp;Tools</source>
        <translation>&amp;Araçlar</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.ui" line="68" />
        <source>&amp;Window</source>
        <translation>&amp;Pencere</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.ui" line="73" />
        <source>&amp;Display</source>
        <translation>&amp;Görünüm</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.cpp" line="279" />
        <source>Information</source>
        <translation>Bilgi</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.cpp" line="283" />
        <source>Warning</source>
        <translation>Uyarı</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.cpp" line="291" />
        <source>Question</source>
        <translation>Soru</translation>
    </message>
    <message>
        <location filename="../src/app/mainwindow.cpp" line="221" />
        <location filename="../src/app/mainwindow.cpp" line="287" />
        <source>Error</source>
        <translation>Hata</translation>
    </message>
</context>
<context>
    <name>Mayo::MeasureDisplayI18N</name>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="104" />
        <source>Sum</source>
        <translation>Toplam</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="113" />
        <source>(&lt;font color="#FF5500"&gt;X&lt;/font&gt;{0} &lt;font color="#55FF00"&gt;Y&lt;/font&gt;{1} &lt;font color="#0077FF"&gt;Z&lt;/font&gt;{2}){3}</source>
        <translation>(&lt;font color="#FF5500"&gt;X&lt;/font&gt;{0} &lt;font color="#55FF00"&gt;Y&lt;/font&gt;{1} &lt;font color="#0077FF"&gt;Z&lt;/font&gt;{2}){3}</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="130" />
        <source> X{0} Y{1} Z{2}</source>
        <translation> X{0} Y{1} Z{2}</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="254" />
        <source>Diameter: {0}{1}</source>
        <translation>Çap: {0}{1}</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="257" />
        <source> Ø{0}</source>
        <translation> Ø{0}</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="313" />
        <location filename="../src/measure/measure_display.cpp" line="386" />
        <location filename="../src/measure/measure_display.cpp" line="436" />
        <location filename="../src/measure/measure_display.cpp" line="473" />
        <source>{0}: {1}{2}</source>
        <translation>{0}: {1}{2}</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="318" />
        <source>{0}: {1}{2}&lt;br&gt;Point1: {3}&lt;br&gt;Point2: {4}</source>
        <translation>{0}: {1}{2}&lt;br&gt;Nokta1: {3}&lt;br&gt;Nokta2: {4}</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="387" />
        <source>Angle</source>
        <translation>Açı</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="437" />
        <source>Length</source>
        <translation>Uzunluk</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="474" />
        <source>Area</source>
        <translation>Alan</translation>
    </message>
    <message>
        <location filename="../src/measure/measure_display.cpp" line="530" />
        <source>Min point: {0}&lt;br&gt;Max point: {1}&lt;br&gt;Size: {2} x {3} x {4}{5}&lt;br&gt;Volume: {6}{7}</source>
        <translation>Min nokta: {0}&lt;br&gt;Maks nokta: {1}&lt;br&gt;Boyut: {2} x {3} x {4}{5}&lt;br&gt;Hacim: {6}{7}</translation>
    </message>
</context>
<context>
    <name>Mayo::Mesh_DocumentTreeNodeProperties</name>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="389" />
        <source>NodeCount</source>
        <translation>Düğüm Sayısı</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="390" />
        <source>TriangleCount</source>
        <translation>Üçgen Sayısı</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="391" />
        <source>Area</source>
        <translation>Alan</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="392" />
        <source>Volume</source>
        <translation>Hacim</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="411" />
        <source>Data</source>
        <translation>Veri</translation>
    </message>
</context>
<context>
    <name>Mayo::PointCloud_DocumentTreeNodeProperties</name>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="442" />
        <source>PointCount</source>
        <translation>Nokta Sayısı</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="443" />
        <source>HasColors</source>
        <translation>Renkleri Var</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="444" />
        <source>CornerMin</source>
        <translation>Min Köşe</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="445" />
        <source>CornerMax</source>
        <translation>Maks Köşe</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="464" />
        <source>Data</source>
        <translation>Veri</translation>
    </message>
</context>
<context>
    <name>Mayo::PropertyEditorI18N</name>
    <message>
        <location filename="../src/app/property_editor_factory.cpp" line="193" />
        <source>Choose color ...</source>
        <translation>Renk seç ...</translation>
    </message>
</context>
<context>
    <name>Mayo::PropertyItemDelegate</name>
    <message>
        <location filename="../src/app/property_item_delegate.cpp" line="75" />
        <source>%1d </source>
        <translation>%1g </translation>
    </message>
    <message>
        <location filename="../src/app/property_item_delegate.cpp" line="78" />
        <source>%1h </source>
        <translation>%1sa </translation>
    </message>
    <message>
        <location filename="../src/app/property_item_delegate.cpp" line="81" />
        <source>%1min </source>
        <translation>%1dk </translation>
    </message>
    <message>
        <location filename="../src/app/property_item_delegate.cpp" line="84" />
        <source>%1s</source>
        <translation>%1sn</translation>
    </message>
    <message>
        <location filename="../src/app/property_item_delegate.cpp" line="144" />
        <location filename="../src/app/property_item_delegate.cpp" line="155" />
        <source>%1%2</source>
        <translation>%1%2</translation>
    </message>
    <message>
        <location filename="../src/app/property_item_delegate.cpp" line="287" />
        <source>ERROR no stringifier for property type '%1'</source>
        <translation>HATA '%1' özellik türü için metne dönüştürücü yok</translation>
    </message>
</context>
<context>
    <name>Mayo::QStringUtils</name>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="45" />
        <location filename="../src/app/qstring_utils.cpp" line="65" />
        <source>(%1 %2 %3)</source>
        <translation>(%1 %2 %3)</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="79" />
        <source>[%1; %2%3; %4]</source>
        <translation>[%1; %2%3; %4]</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="100" />
        <location filename="../src/app/qstring_utils.cpp" line="102" />
        <location filename="../src/app/qstring_utils.cpp" line="104" />
        <location filename="../src/app/qstring_utils.cpp" line="106" />
        <location filename="../src/app/qstring_utils.cpp" line="108" />
        <source>%1%2</source>
        <translation>%1%2</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="100" />
        <source>B</source>
        <translation>B</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="102" />
        <source>KB</source>
        <translation>KB</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="104" />
        <location filename="../src/app/qstring_utils.cpp" line="106" />
        <location filename="../src/app/qstring_utils.cpp" line="108" />
        <source>MB</source>
        <translation>MB</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="113" />
        <location filename="../src/app/qstring_utils.cpp" line="121" />
        <source>Yes</source>
        <translation>Evet</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="113" />
        <location filename="../src/app/qstring_utils.cpp" line="119" />
        <source>No</source>
        <translation>Hayır</translation>
    </message>
    <message>
        <location filename="../src/app/qstring_utils.cpp" line="120" />
        <source>Partially</source>
        <translation>Kısmen</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetClipPlanes</name>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="14" />
        <source>Edit clip planes</source>
        <translation>Kırpma düzlemlerini düzenle</translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="35" />
        <source>X plane</source>
        <translation>X düzlemi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="77" />
        <location filename="../src/app/widget_clip_planes.ui" line="132" />
        <location filename="../src/app/widget_clip_planes.ui" line="187" />
        <location filename="../src/app/widget_clip_planes.ui" line="225" />
        <source>Reverse plane</source>
        <translation>Düzlemi ters çevir</translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="80" />
        <location filename="../src/app/widget_clip_planes.ui" line="135" />
        <location filename="../src/app/widget_clip_planes.ui" line="190" />
        <location filename="../src/app/widget_clip_planes.ui" line="228" />
        <source>+/-</source>
        <translation>+/-</translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="90" />
        <source>Y plane</source>
        <translation>Y düzlemi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="145" />
        <source>Z plane</source>
        <translation>Z düzlemi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="200" />
        <source>Custom</source>
        <translation>Özel</translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="270" />
        <source>X </source>
        <translation>X </translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="289" />
        <source>Y </source>
        <translation>Y </translation>
    </message>
    <message>
        <location filename="../src/app/widget_clip_planes.ui" line="308" />
        <source>Z </source>
        <translation>Z </translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetExplodeAssembly</name>
    <message>
        <location filename="../src/app/widget_explode_assembly.ui" line="14" />
        <source>Form</source>
        <translation>Form</translation>
    </message>
    <message>
        <location filename="../src/app/widget_explode_assembly.ui" line="42" />
        <source>%</source>
        <translation>%</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetFileSystem</name>
    <message>
        <location filename="../src/app/widget_file_system.cpp" line="104" />
        <source>%1
Size: %2
Last modified: %3</source>
        <translation>%1
Boyut: %2
Son değiştirilme: %3</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetGrid</name>
    <message>
        <location filename="../src/app/widget_grid.ui" line="14" />
        <source>Form</source>
        <translation>Form</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="34" />
        <source>Show Grid</source>
        <translation>Izgarayı Göster</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="48" />
        <source>Plane: XOY</source>
        <translation>Düzlem: XOY</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="53" />
        <source>Plane: ZOX</source>
        <translation>Düzlem: ZOX</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="58" />
        <source>Plane: YOZ</source>
        <translation>Düzlem: YOZ</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="63" />
        <source>Plane: Custom</source>
        <translation>Düzlem: Özel</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="95" />
        <source>Configuration</source>
        <translation>Yapılandırma</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="147" />
        <source>Type</source>
        <translation>Tür</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="164" />
        <source>Rectangular</source>
        <translation>Dikdörtgensel</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="169" />
        <source>Circular</source>
        <translation>Dairesel</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="205" />
        <location filename="../src/app/widget_grid.ui" line="244" />
        <location filename="../src/app/widget_grid.ui" line="283" />
        <location filename="../src/app/widget_grid.ui" line="426" />
        <source>Y</source>
        <translation>Y</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="212" />
        <source>Step</source>
        <translation>Adım</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="228" />
        <location filename="../src/app/widget_grid.ui" line="270" />
        <location filename="../src/app/widget_grid.ui" line="361" />
        <location filename="../src/app/widget_grid.ui" line="413" />
        <source>X</source>
        <translation>X</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="254" />
        <source>Size</source>
        <translation>Boyut</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="290" />
        <location filename="../src/app/widget_grid.ui" line="503" />
        <source>Rotation</source>
        <translation>Döndürme</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="306" />
        <location filename="../src/app/widget_grid.ui" line="519" />
        <source>°</source>
        <translation>°</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="332" />
        <location filename="../src/app/widget_grid.ui" line="535" />
        <source>Offset</source>
        <translation>Ofset</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="368" />
        <location filename="../src/app/widget_grid.ui" line="397" />
        <source>Origin</source>
        <translation>Orijin</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="433" />
        <source>Radius</source>
        <translation>Yarıçap</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="463" />
        <source>Radius Step</source>
        <translation>Yarıçap Adımı</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="483" />
        <source>Division</source>
        <translation>Bölme</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="574" />
        <source>Graphics</source>
        <translation>Grafikler</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="626" />
        <location filename="../src/app/widget_grid.ui" line="643" />
        <source>...</source>
        <translation>...</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="633" />
        <source>Tenth Color</source>
        <translation>Onuncu Renk</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="650" />
        <source>Mode</source>
        <translation>Mod</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="661" />
        <source>Lines</source>
        <translation>Çizgiler</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="666" />
        <source>Points</source>
        <translation>Noktalar</translation>
    </message>
    <message>
        <location filename="../src/app/widget_grid.ui" line="674" />
        <source>Color</source>
        <translation>Renk</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetGuiDocument</name>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="92" />
        <source>Fit All</source>
        <translation>Tümünü Sığdır</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="94" />
        <source>Edit Grid</source>
        <translation>Izgarayı Düzenle</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="97" />
        <source>Edit clip planes</source>
        <translation>Kırpma düzlemlerini düzenle</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="100" />
        <source>Explode assemblies</source>
        <translation>Montajları patlat</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="103" />
        <source>Measure shapes</source>
        <translation>Şekilleri ölç</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="342" />
        <source>Isometric</source>
        <translation>İzometrik</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="343" />
        <source>Back</source>
        <translation>Arka</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="344" />
        <source>Front</source>
        <translation>Ön</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="345" />
        <source>Left</source>
        <translation>Sol</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="346" />
        <source>Right</source>
        <translation>Sağ</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="347" />
        <source>Top</source>
        <translation>Üst</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="348" />
        <source>Bottom</source>
        <translation>Alt</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="352" />
        <source>&lt;b&gt;Left-click&lt;/b&gt;: popup menu of pre-defined views
&lt;b&gt;CTRL+Left-click&lt;/b&gt;: apply '%1' view</source>
        <translation>&lt;b&gt;Sol tıklama&lt;/b&gt;: ön tanımlı görünümler açılır menüsü
&lt;b&gt;CTRL+Sol tıklama&lt;/b&gt;: '%1' görünümünü uygula</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="387" />
        <source>Show/hide items</source>
        <translation>Öğeleri göster/gizle</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="395" />
        <source>Show all</source>
        <translation>Tümünü göster</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="396" />
        <source>Show selection</source>
        <translation>Seçimi göster</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="397" />
        <source>Hide selection</source>
        <translation>Seçimi gizle</translation>
    </message>
    <message>
        <location filename="../src/app/widget_gui_document.cpp" line="398" />
        <source>Show only selection</source>
        <translation>Yalnızca seçimi göster</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetHomeFiles</name>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="44" />
        <source>New Document</source>
        <translation>Yeni Belge</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="45" />
        <source>

Create and add an empty document where you can import files</source>
        <translation>

Dosyaları içe aktarabileceğiniz boş bir belge oluşturup ekleyin</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="56" />
        <source>Open Document(s)</source>
        <translation>Belge(leri) Aç</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="57" />
        <source>

Select files to load and open as distinct documents</source>
        <translation>

Yüklenecek dosyaları seçin ve ayrı belgeler olarak açın</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="125" />
        <source>today %1</source>
        <translation>bugün %1</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="128" />
        <source>yesterday %1</source>
        <translation>dün %1</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="132" />
        <location filename="../src/app/widget_home_files.cpp" line="139" />
        <source>%1 %2</source>
        <translation>%1 %2</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="135" />
        <source>%1 days ago %2</source>
        <translation>%1 gün önce %2</translation>
    </message>
    <message>
        <location filename="../src/app/widget_home_files.cpp" line="149" />
        <source>%1

Size: %2

Created: %3
Modified: %4
Read: %5
</source>
        <translation>%1

Boyut: %2

Oluşturulma: %3
Değiştirilme: %4
Okunma: %5
</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetMainControl</name>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="14" />
        <source>Form</source>
        <translation>Form</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="106" />
        <source>Model tree</source>
        <translation>Model ağacı</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="111" />
        <source>Opened documents</source>
        <translation>Açık belgeler</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="116" />
        <source>File system</source>
        <translation>Dosya sistemi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="134" />
        <source>Close Left Side Bar</source>
        <translation>Sol Yan Çubuğu Kapat</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="392" />
        <source>X=</source>
        <translation>X=</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="399" />
        <location filename="../src/app/widget_main_control.ui" line="420" />
        <location filename="../src/app/widget_main_control.ui" line="441" />
        <source>?</source>
        <translation>?</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="413" />
        <source>Y=</source>
        <translation>Y=</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.ui" line="434" />
        <source>Z=</source>
        <translation>Z=</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.cpp" line="382" />
        <source>Data</source>
        <translation>Veri</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.cpp" line="363" />
        <source>Graphics</source>
        <translation>Grafikler</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.cpp" line="343" />
        <source>%1(%2)</source>
        <translation>%1(%2)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.cpp" line="412" />
        <source>Options</source>
        <translation>Seçenekler</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.cpp" line="461" />
        <source>Document file `%1` has been changed since it was opened

Do you want to reload that document?

File: `%2`</source>
        <translation>Belge dosyası `%1` açıldığından beri değiştirildi

Bu belgeyi yeniden yüklemek istiyor musunuz?

Dosya: `%2`</translation>
    </message>
    <message>
        <location filename="../src/app/widget_main_control.cpp" line="468" />
        <source>Question</source>
        <translation>Soru</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetMainHome</name>
    <message>
        <location filename="../src/app/widget_main_home.ui" line="14" />
        <source>Form</source>
        <translation>Form</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetMeasure</name>
    <message>
        <location filename="../src/app/widget_measure.ui" line="14" />
        <source>Form</source>
        <translation>Form</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="32" />
        <source>Area Unit</source>
        <translation>Alan Birimi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="80" />
        <source>Measure</source>
        <translation>Ölç</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="88" />
        <source>Millimeter(mm)</source>
        <translation>Milimetre(mm)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="93" />
        <source>Centimeter(cm)</source>
        <translation>Santimetre(cm)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="98" />
        <source>Meter(m)</source>
        <translation>Metre(m)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="103" />
        <source>Inch(in)</source>
        <translation>İnç(in)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="108" />
        <source>Foot(ft)</source>
        <translation>Fit(ft)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="113" />
        <source>Yard(yd)</source>
        <translation>Yarda(yd)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="122" />
        <source>Degree(°)</source>
        <translation>Derece(°)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="127" />
        <source>Radian(rad)</source>
        <translation>Radyan(rad)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="163" />
        <source>Volume Unit</source>
        <translation>Hacim Birimi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="171" />
        <source>Vertex Position</source>
        <translation>Köşe Konumu</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="176" />
        <source>Circle Center</source>
        <translation>Daire Merkezi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="181" />
        <source>Circle Diameter</source>
        <translation>Daire Çapı</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="186" />
        <source>Min Distance</source>
        <translation>Min Mesafe</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="191" />
        <source>Center-to-center Distance</source>
        <translation>Merkezden merkeze Mesafe</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="201" />
        <source>Length</source>
        <translation>Uzunluk</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="211" />
        <source>Bounding Box</source>
        <translation>Sınırlayıcı Kutu</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="220" />
        <source>Cubic Millimeter(mm³)</source>
        <translation>Kübik Milimetre(mm³)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="225" />
        <source>Cubic Centimeter(cm³)</source>
        <translation>Kübik Santimetre(cm³)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="230" />
        <source>Cubic Meter(m³)</source>
        <translation>Kübik Metre(m³)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="235" />
        <source>Cubic Inch(in³)</source>
        <translation>Kübik İnç(in³)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="240" />
        <source>Cubic Foot(ft³)</source>
        <translation>Kübik Fit(ft³)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="245" />
        <source>Liter(L)</source>
        <translation>Litre(L)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="250" />
        <source>Imperial Gallon(GBgal)</source>
        <translation>İngiliz Galonu(GBgal)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="255" />
        <source>US Gallon(USgal)</source>
        <translation>ABD Galonu(USgal)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="40" />
        <source>Square Millimeter(mm²)</source>
        <translation>Milimetrekare(mm²)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="45" />
        <source>Square Centimeter(cm²)</source>
        <translation>Santimetrekare(cm²)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="50" />
        <source>Square Meter(m²)</source>
        <translation>Metrekare(m²)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="55" />
        <source>Square Inch(in²)</source>
        <translation>İnç Kare(in²)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="60" />
        <source>Square Foot(ft²)</source>
        <translation>Fit Kare(ft²)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="65" />
        <source>Square Yard(yd²)</source>
        <translation>Yarda Kare(yd²)</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="196" />
        <source>Angle</source>
        <translation>Açı</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="206" />
        <source>Surface Area</source>
        <translation>Yüzey Alanı</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="73" />
        <source>Length Unit</source>
        <translation>Uzunluk Birimi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.ui" line="135" />
        <source>Angle Unit</source>
        <translation>Açı Birimi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_measure.cpp" line="424" />
        <source>Select entities to measure</source>
        <translation>Ölçülecek varlıkları seçin</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetModelTree</name>
    <message>
        <location filename="../src/app/widget_model_tree.ui" line="14" />
        <source>Form</source>
        <translation>Form</translation>
    </message>
    <message>
        <location filename="../src/app/widget_model_tree.cpp" line="152" />
        <source>Remove from document</source>
        <translation>Belgeden kaldır</translation>
    </message>
    <message>
        <location filename="../src/app/widget_model_tree_builder.cpp" line="64" />
        <source>&lt;unnamed&gt;</source>
        <translation>&lt;adsız&gt;</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetModelTreeBuilder_Xde</name>
    <message>
        <location filename="../src/app/widget_model_tree_builder_xde.cpp" line="70" />
        <source>instanceNameFormat</source>
        <translation>Montaj örneklerinin ad biçimi</translation>
    </message>
    <message>
        <location filename="../src/app/widget_model_tree_builder_xde.cpp" line="128" />
        <source>Show {}</source>
        <translation>{} öğesini göster</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="31" />
        <source>Instance</source>
        <translation>Örnek</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="32" />
        <source>Product</source>
        <translation>Ürün</translation>
    </message>
    <message>
        <location filename="messages.cpp" line="33" />
        <source>Both</source>
        <translation>İkisi de</translation>
    </message>
</context>
<context>
    <name>Mayo::WidgetPropertiesEditor</name>
    <message>
        <location filename="../src/app/widget_properties_editor.ui" line="14" />
        <source>Form</source>
        <translation>Form</translation>
    </message>
    <message>
        <location filename="../src/app/widget_properties_editor.ui" line="58" />
        <source>Property</source>
        <translation>Özellik</translation>
    </message>
    <message>
        <location filename="../src/app/widget_properties_editor.ui" line="63" />
        <source>Value</source>
        <translation>Değer</translation>
    </message>
</context>
<context>
    <name>Mayo::XCaf_DocumentTreeNodeProperties</name>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="58" />
        <source>Name</source>
        <translation>Ad</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="59" />
        <source>Shape</source>
        <translation>Şekil</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="60" />
        <source>XdeShape</source>
        <translation>XDE Şekil Türü</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="61" />
        <source>XdeLayer</source>
        <translation>Katman</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="62" />
        <source>Color</source>
        <translation>Renk</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="63" />
        <source>Location</source>
        <translation>Konum</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="64" />
        <source>Centroid</source>
        <translation>Ağırlık Merkezi</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="65" />
        <source>Area</source>
        <translation>Alan</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="66" />
        <source>Volume</source>
        <translation>Hacim</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="67" />
        <source>MaterialDensity</source>
        <translation>Malzeme Yoğunluğu</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="68" />
        <source>MaterialName</source>
        <translation>Malzeme Adı</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="70" />
        <source>ProductName</source>
        <translation>Ürün Adı</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="71" />
        <source>ProductColor</source>
        <translation>Ürün Rengi</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="72" />
        <source>ProductCentroid</source>
        <translation>Ürün Ağırlık Merkezi</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="73" />
        <source>ProductArea</source>
        <translation>Ürün Alanı</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="74" />
        <source>ProductVolume</source>
        <translation>Ürün Hacmi</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="302" />
        <source>Assembly</source>
        <translation>Montaj</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="305" />
        <source>Reference</source>
        <translation>Örnek</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="308" />
        <source>Component</source>
        <translation>Bileşen</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="311" />
        <source>Compound</source>
        <translation>Bileşik</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="314" />
        <source>Simple</source>
        <translation>Basit</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="317" />
        <source>Sub</source>
        <translation>Alt</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="359" />
        <source>Data</source>
        <translation>Veri</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="360" />
        <source>Validation</source>
        <translation>Doğrulama</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="361" />
        <source>MetaData</source>
        <translation>Meta Veri</translation>
    </message>
    <message>
        <location filename="../src/app/document_tree_node_properties_providers.cpp" line="362" />
        <source>ProductMetaData</source>
        <translation>Ürün meta verisi</translation>
    </message>
</context>
<context>
    <name>OccStlWriter::Properties</name>
    </context>
<context>
    <name>OccStlWriterI18N</name>
    </context>
<context>
    <name>OpenCascade::Aspect_HatchStyle</name>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="45" />
        <source>Solid</source>
        <translation>Dolu</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="46" />
        <source>Horizontal</source>
        <translation>Yatay</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="47" />
        <source>HorizontalSparse</source>
        <translation>Yatay Seyrek</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="48" />
        <source>Vertical</source>
        <translation>Dikey</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="49" />
        <source>VerticalSparse</source>
        <translation>Dikey Seyrek</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="50" />
        <source>Diagonal45</source>
        <translation>45° Diyagonal</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="51" />
        <source>Diagonal45Sparse</source>
        <translation>45° Diyagonal Seyrek</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="52" />
        <source>Diagonal135</source>
        <translation>135° Diyagonal</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="53" />
        <source>Diagonal135Sparse</source>
        <translation>135° Diyagonal Seyrek</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="54" />
        <source>Grid</source>
        <translation>Izgara</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="55" />
        <source>GridSparse</source>
        <translation>Seyrek Izgara</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="56" />
        <source>GridDiagonal</source>
        <translation>Diyagonal Izgara</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="57" />
        <source>GridDiagonalSparse</source>
        <translation>Seyrek Diyagonal Izgara</translation>
    </message>
</context>
<context>
    <name>OpenCascade::Graphic3d_NameOfMaterial</name>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="18" />
        <source>Brass</source>
        <translation>Pirinç</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="19" />
        <source>Bronze</source>
        <translation>Bronz</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="20" />
        <source>Copper</source>
        <translation>Bakır</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="21" />
        <source>Gold</source>
        <translation>Altın</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="22" />
        <source>Pewter</source>
        <translation>Kalay alaşımı</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="23" />
        <source>Plaster</source>
        <translation>Alçı</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="24" />
        <source>Plastic</source>
        <translation>Plastik</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="25" />
        <source>Silver</source>
        <translation>Gümüş</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="26" />
        <source>Steel</source>
        <translation>Çelik</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="27" />
        <source>Stone</source>
        <translation>Taş</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="28" />
        <source>ShinyPlastic</source>
        <translation>Parlak plastik</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="29" />
        <source>Satin</source>
        <translation>Saten</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="30" />
        <source>Metalized</source>
        <translation>Metalleştirilmiş</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="31" />
        <source>NeonGnc</source>
        <translation>NeonGnc</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="32" />
        <source>Chrome</source>
        <translation>Krom</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="33" />
        <source>Aluminium</source>
        <translation>Alüminyum</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="34" />
        <source>Obsidian</source>
        <translation>Obsidiyen</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="35" />
        <source>NeonPhc</source>
        <translation>NeonPhc</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="36" />
        <source>Jade</source>
        <translation>Yeşim</translation>
    </message>
    <message>
        <location filename="../src/base/occt_enums.cpp" line="37" />
        <source>Default</source>
        <translation>Varsayılan</translation>
    </message>
</context>
<context>
    <name>Mayo::ViewCube</name>
    <message>
        <source>FRONT</source>
        <translation>ÖN</translation>
    </message>
    <message>
        <source>BACK</source>
        <translation>ARKA</translation>
    </message>
    <message>
        <source>TOP</source>
        <translation>ÜST</translation>
    </message>
    <message>
        <source>BOTTOM</source>
        <translation>ALT</translation>
    </message>
    <message>
        <source>LEFT</source>
        <translation>SOL</translation>
    </message>
    <message>
        <source>RIGHT</source>
        <translation>SAĞ</translation>
    </message>
</context>
</TS>