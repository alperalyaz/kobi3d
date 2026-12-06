# Kobi3D: Windows Explorer thumbnail handler(COM DLL), see src/thumbnail
if(NOT (WIN32 AND OpenCASCADE_FOUND))
    return()
endif()

set(Kobi3DThumb_OccLibs TKernel TKMath TKG2d TKG3d TKGeomBase TKBRep TKGeomAlgo TKTopAlgo TKMesh TKXSBase)
if(OpenCASCADE_VERSION VERSION_GREATER_EQUAL 7.8.0)
    list(APPEND Kobi3DThumb_OccLibs TKDESTEP TKDEIGES TKDESTL)
else()
    list(APPEND Kobi3DThumb_OccLibs TKSTEP TKIGES TKSTL)
endif()

add_library(
    Kobi3DThumbnail SHARED
    ${PROJECT_SOURCE_DIR}/src/thumbnail/thumb_core.cpp
    ${PROJECT_SOURCE_DIR}/src/thumbnail/thumb_provider_win.cpp
    ${PROJECT_SOURCE_DIR}/src/thumbnail/kobi3d_thumbnail.def
)
target_include_directories(Kobi3DThumbnail PRIVATE ${Mayo_IncludeDirectories})
target_compile_definitions(Kobi3DThumbnail PRIVATE ${Mayo_CompileDefinitions} UNICODE _UNICODE)
target_compile_options(Kobi3DThumbnail PRIVATE ${Mayo_CompileOptions})
target_link_directories(Kobi3DThumbnail PRIVATE ${OpenCASCADE_LIBRARY_DIR})
target_link_libraries(Kobi3DThumbnail PRIVATE ${Kobi3DThumb_OccLibs} shlwapi ole32 delayimp)
foreach(lib ${Kobi3DThumb_OccLibs})
    target_link_options(Kobi3DThumbnail PRIVATE "/DELAYLOAD:${lib}.dll")
endforeach()

# Smoke test executable used by CI(not shipped)
add_executable(kobi3d-thumbtest ${PROJECT_SOURCE_DIR}/src/thumbnail/thumb_test_win.cpp)
target_compile_definitions(kobi3d-thumbtest PRIVATE UNICODE _UNICODE)
target_link_libraries(kobi3d-thumbtest PRIVATE shlwapi ole32)
