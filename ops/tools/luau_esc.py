# Emit a Luau table of escaped lines for a line range of a file, so the text can be copied exactly.
# Escapes: backslash, double quote, tab, control bytes, and trailing spaces (as \x20). UTF-8 text stays literal.
import sys

BS = chr(92)


def esc_line(b):
    n = len(b)
    t = n
    while t > 0 and b[t - 1:t] == b' ':
        t -= 1
    out = []
    for ch in b[:t].decode('utf-8'):
        o = ord(ch)
        if ch == BS:
            out.append(BS + BS)
        elif ch == '"':
            out.append(BS + '"')
        elif ch == '\t':
            out.append(BS + 't')
        elif o < 0x20 or o == 0x7f:
            out.append(BS + 'x%02x' % o)
        else:
            out.append(ch)
    out.append((BS + 'x20') * (n - t))
    return '"' + ''.join(out) + '"'


def main():
    src = open(sys.argv[1], 'rb').read()
    a, b = int(sys.argv[2]), int(sys.argv[3])
    lines = src.split(b'\n')
    sys.stdout.reconfigure(encoding='utf-8', newline='\n')
    print('local L = {')
    for l in lines[a - 1:b]:
        print(esc_line(l) + ',')
    print('}')


main()
