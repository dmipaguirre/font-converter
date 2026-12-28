"""Regenera minimal.ttf con un glifo triangular original (requiere fontTools)."""

from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen


font = FontBuilder(1000, isTTF=True)
font.setupGlyphOrder([".notdef", "A"])
font.setupCharacterMap({65: "A"})

empty = TTGlyphPen(None)
triangle = TTGlyphPen(None)
triangle.moveTo((50, 0))
triangle.lineTo((300, 700))
triangle.lineTo((550, 0))
triangle.closePath()
font.setupGlyf({".notdef": empty.glyph(), "A": triangle.glyph()})
font.setupHorizontalMetrics({".notdef": (600, 0), "A": (600, 50)})
font.setupHorizontalHeader(ascent=800, descent=-200)
font.setupNameTable({
    "familyName": "ConverterTest",
    "styleName": "Regular",
    "uniqueFontIdentifier": "ConverterTest Regular",
    "fullName": "ConverterTest Regular",
    "psName": "ConverterTest-Regular",
    "version": "Version 1.0",
})
font.setupOS2(
    sTypoAscender=800,
    sTypoDescender=-200,
    usWinAscent=800,
    usWinDescent=200,
)
font.setupPost()
font.setupMaxp()
font.font["head"].created = 3786912000
font.font["head"].modified = 3786912000
font.font.recalcTimestamp = False
font.save(Path(__file__).with_name("minimal.ttf"))
