"""Render the post diagram with unmodified AWS Architecture Icons, release 2026-07-31."""

from base64 import b64encode
from html import escape
from math import hypot
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
SCALE = 2
WIDTH, HEIGHT = 1920, 1080
INK = '#232F3E'
MUTED = '#526172'
REGION = '#147EBA'
image = Image.new('RGB', (WIDTH * SCALE, HEIGHT * SCALE), 'white')
draw = ImageDraw.Draw(image)
svg = [
    f'<svg xmlns="http://www.w3.org/2000/svg" width="3840" height="2160" viewBox="0 0 {WIDTH} {HEIGHT}">',
    '<title>JD Match CV — kiến trúc theo code và AWS SAM</title>',
    '<desc>Trình duyệt gọi Lambda Function URL. Lambda phục vụ web và API, '
    'truy cập DynamoDB, S3 private và ghi log tới CloudWatch. Singapore là region dự kiến.</desc>',
    f'<rect width="{WIDTH}" height="{HEIGHT}" fill="white"/>',
]


def scaled(point):
    return tuple(round(value * SCALE) for value in point)


def text(x, y, content, size=22, bold=False, color=INK, anchor='middle'):
    font_file = 'arialbd.ttf' if bold else 'arial.ttf'
    font = ImageFont.truetype('C:/Windows/Fonts/' + font_file, size * SCALE)
    pil_anchor = 'mm' if anchor == 'middle' else 'lm'
    draw.text(scaled((x, y)), content, font=font, fill=color, anchor=pil_anchor)
    svg.append(
        f'<text x="{x}" y="{y}" font-family="Arial, sans-serif" font-size="{size}" '
        f'font-weight="{700 if bold else 400}" fill="{color}" text-anchor="{anchor}" '
        f'dominant-baseline="central">{escape(content)}</text>'
    )


def line(points, color=INK, width=2, dashed=False):
    for start, end in zip(points, points[1:]):
        if not dashed:
            draw.line([scaled(start), scaled(end)], fill=color, width=width * SCALE)
            continue
        distance = hypot(end[0] - start[0], end[1] - start[1])
        for offset in range(0, round(distance), 16):
            section = [
                (start[0] + (end[0] - start[0]) * step / distance,
                 start[1] + (end[1] - start[1]) * step / distance)
                for step in (offset, min(offset + 9, distance))
            ]
            draw.line([scaled(point) for point in section], fill=color, width=width * SCALE)
    coordinates = ' '.join(f'{x},{y}' for x, y in points)
    dash = ' stroke-dasharray="9 7"' if dashed else ''
    svg.append(f'<polyline points="{coordinates}" fill="none" stroke="{color}" stroke-width="{width}"{dash}/>')


def box(x, y, width, height, color=INK, dashed=False):
    line([(x, y), (x + width, y), (x + width, y + height), (x, y + height), (x, y)], color, dashed=dashed)


def arrow(points, color=INK, dashed=False):
    line(points, color, dashed=dashed)
    start, end = points[-2:]
    length = hypot(end[0] - start[0], end[1] - start[1])
    ux, uy = (end[0] - start[0]) / length, (end[1] - start[1]) / length
    triangle = [end, (end[0] - 12 * ux - 5 * uy, end[1] - 12 * uy + 5 * ux),
                (end[0] - 12 * ux + 5 * uy, end[1] - 12 * uy - 5 * ux)]
    draw.polygon([scaled(point) for point in triangle], fill=color)
    coordinates = ' '.join(f'{x},{y}' for x, y in triangle)
    svg.append(f'<polygon points="{coordinates}" fill="{color}"/>')


def icon(filename, x, y, size=96):
    path = ROOT / 'aws-icons' / filename
    original = Image.open(path).convert('RGBA')
    glyph = original.resize((size * SCALE, size * SCALE), Image.Resampling.LANCZOS)
    image.paste(glyph, scaled((x - size / 2, y - size / 2)), glyph)
    encoded = b64encode(path.read_bytes()).decode('ascii')
    svg.append(f'<image x="{x-size/2}" y="{y-size/2}" width="{size}" height="{size}" href="data:image/png;base64,{encoded}"/>')


text(64, 65, 'JD Match CV', 44, True, anchor='start')
text(64, 121, 'Kiến trúc theo code và AWS SAM · Region Singapore dự kiến · Chưa thực nghiệm AWS',
     25, color=MUTED, anchor='start')

box(335, 180, 1545, 800, '#707C8A')
icon('AWS-Cloud-logo_32.png', 367, 214, 32)
text(395, 214, 'AWS Cloud', 24, True, anchor='start')
box(375, 258, 1465, 687, REGION, True)
icon('Region_32.png', 403, 287, 26)
text(430, 287, 'ap-southeast-1 (dự kiến)', 21, color=REGION, anchor='start')

# Generic browser artwork. AWS service icons below come directly from the official package.
box(95, 415, 120, 90, MUTED)
line([(95, 438), (215, 438)], MUTED)
line([(111, 456), (197, 456)], MUTED)
line([(111, 474), (178, 474)], MUTED)
text(155, 546, 'Trình duyệt', 28, True)
text(155, 583, 'Ứng viên / HR', 22, color=MUTED)
text(155, 618, 'React · TypeScript · CSS', 19, color=MUTED)

arrow([(225, 460), (705, 460)])
text(520, 412, 'HTTPS · Function URL', 23)
text(490, 497, 'AuthType NONE', 21, color=MUTED)
text(505, 530, 'Session và phân quyền', 21, color=MUTED)

icon('Arch_AWS-Lambda_64@5x.png', 775, 460)
text(775, 541, 'AWS Lambda', 30, True)
text(775, 579, 'Web + API + trích văn bản PDF', 22, color=MUTED)
text(775, 613, 'Node.js 22 · 512 MB · 30 s · x86_64', 20, color=MUTED)

arrow([(836, 460), (1100, 460), (1100, 400), (1407, 400)])
text(1238, 352, 'Đọc / ghi dữ liệu', 22)
icon('Arch_Amazon-DynamoDB_64@5x.png', 1480, 400)
text(1480, 480, 'Amazon DynamoDB', 30, True)
text(1480, 519, 'Tin, hồ sơ, tài khoản và phiên', 22, color=MUTED)
text(1480, 553, 'On-demand · GSI scope / secondary · TTL', 20, color=MUTED)

arrow([(836, 478), (1100, 478), (1100, 725), (1407, 725)])
text(1240, 681, 'Lưu / tải CV qua IAM role', 21)
icon('Arch_Amazon-Simple-Storage-Service_64@5x.png', 1480, 725)
text(1480, 806, 'Amazon S3', 30, True)
text(1480, 844, 'Private · Block Public Access', 22, color=MUTED)
text(1480, 879, 'SSE-S3 · cv/*.pdf', 22, color=MUTED)

arrow([(775, 646), (775, 750)], MUTED, True)
text(924, 686, 'Logs / metrics', 21, color=MUTED)
text(942, 720, 'REPORT và log sử dụng', 20, color=MUTED)
icon('Arch_Amazon-CloudWatch_64@5x.png', 775, 811, 82)
text(775, 883, 'Amazon CloudWatch', 28, True)
text(775, 920, 'Theo dõi và thu thập phép đo', 21, color=MUTED)

text(64, 1033, 'CV nằm trong S3. Frontend assets nằm trong gói Lambda. Icon chính thức AWS, bản 31/07/2026.',
     22, color=MUTED, anchor='start')

image.save(ROOT / 'jd-match-cv-architecture.png', optimize=True)
svg.append('</svg>')
(ROOT / 'jd-match-cv-architecture.svg').write_text('\n'.join(svg), encoding='utf-8')
print('Rendered PNG 3840 x 2160 and self-contained SVG.')
