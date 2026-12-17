# uiautomator dökümünde metni ya da açıklaması verilen öğenin ortasını yazar: "x y"
import sys, re
xml = open(sys.argv[1], encoding='utf-8', errors='ignore').read()
aranan = sys.argv[2]
for m in re.finditer(r'<node [^>]*>', xml):
    n = m.group(0)
    t = re.search(r' text="([^"]*)"', n)
    c = re.search(r' content-desc="([^"]*)"', n)
    metin = (t.group(1) if t else '') + '|' + (c.group(1) if c else '')
    if aranan in metin:
        b = re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', n)
        if b:
            x1, y1, x2, y2 = map(int, b.groups())
            if x2 > x1 and y2 > y1:
                print((x1 + x2) // 2, (y1 + y2) // 2)
                sys.exit(0)
sys.exit(1)
