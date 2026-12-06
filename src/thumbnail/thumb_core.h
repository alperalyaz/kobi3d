/****************************************************************************
** Kobi3D thumbnail renderer: CAD file -> small RGBA image, no GPU needed
** Copyright (c) 2026, Hidroteknik
** SPDX-License-Identifier: BSD-2-Clause
****************************************************************************/

#pragma once

#include <cstdint>
#include <string>
#include <vector>

namespace Kobi3D {

enum class ThumbFormat { Unknown, Step, Iges, Stl };

struct ThumbImage {
    int width = 0;
    int height = 0;
    // Premultiplied BGRA pixels(0xAARRGGBB in little-endian uint32), top-down rows
    std::vector<uint32_t> pixels;
};

// Guess format from file extension, then from file contents
ThumbFormat thumbFormatFromPath(const std::string& utf8Path);
ThumbFormat thumbFormatFromHeader(const char* data, size_t len);
const char* thumbFormatExtension(ThumbFormat format);

// Reads 'utf8Path', meshes it coarsely and draws it with a software rasterizer.
// Gives up(returns false) when 'timeoutSeconds' is exceeded
bool renderThumbnail(
    const std::string& utf8Path, ThumbFormat format, int size, double timeoutSeconds, ThumbImage* out
);

} // namespace Kobi3D
