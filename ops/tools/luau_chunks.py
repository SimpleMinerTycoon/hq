# 큰 파일을 Studio의 임시 ModuleScript에 조각으로 정확히 올리는 execute_luau 코드를 만든다.
#
# 쓰는 법:
#   python -I ops/tools/luau_chunks.py <파일> <단계 폴더 이름> <모듈 이름> <조각 최대 바이트> <출력 폴더>
#   예: python -I ops/tools/luau_chunks.py departments/design/build/lib/00_common.luau __Stage_T09 lib_00_common 8000 <스크래치>/pieces
#
# 만드는 것: <출력 폴더>/<모듈 이름>_<k>.luau. 파일 내용을 그대로 execute_luau(Edit)의 code로 넣는다(1번부터 차례로).
# 표준 출력: 조각마다 줄 범위와 기대 누적 서명 '길이 줄바꿈수 crc32'.
#
# 조각 코드가 하는 일:
#   - ServerStorage.<단계 폴더>.<모듈 이름>.Source 뒤에 줄을 붙인다. 1번 조각은 단계 폴더가 없으면 만들고, 같은 이름의 모듈이 있으면 지우고 새로 만든다.
#   - 붙이기 전 길이와 붙인 뒤 서명을 먼저 계산해 기대와 다르면 아무것도 쓰지 않고 "FAIL ..."을 돌려준다(틀린 조각이 들어가지 않는다).
#   - 돌려주는 값은 한 문자열이다(execute_luau는 return의 첫 값만 돌려준다): "OK k/n <길이> <줄바꿈 수> <crc32>".
#
# 규칙: 파일은 UTF-8, CR 없음(LF). 단계 폴더는 계획 8장 (5)의 `__Stage_<작업 ID>`를 쓰고 끝나면 지운다.
import os
import sys
import zlib

BS = chr(92)

CRC_LUA = (
    "local function crc32(s) local t = {} for i = 0, 255 do local c = i for _ = 1, 8 do "
    "c = bit32.bxor(bit32.rshift(c, 1), if bit32.band(c, 1) == 1 then 0xEDB88320 else 0) end t[i] = c end "
    "local r = 0xFFFFFFFF for i = 1, #s do r = bit32.bxor(t[bit32.bxor(bit32.band(r, 0xFF), string.byte(s, i))], bit32.rshift(r, 8)) end "
    "return bit32.bxor(r, 0xFFFFFFFF) end"
)


def esc_line(b):
    n = len(b)
    t = n
    while t > 0 and b[t - 1:t] == b" ":
        t -= 1
    out = []
    for ch in b[:t].decode("utf-8"):
        o = ord(ch)
        if ch == BS:
            out.append(BS + BS)
        elif ch == '"':
            out.append(BS + '"')
        elif ch == "\t":
            out.append(BS + "t")
        elif o < 0x20 or o == 0x7F:
            out.append(BS + "x%02x" % o)
        else:
            out.append(ch)
    out.append((BS + "x20") * (n - t))
    return '"' + "".join(out) + '"'


def sig(b):
    return "%d %d %08x" % (len(b), b.count(b"\n"), zlib.crc32(b) & 0xFFFFFFFF)


def main():
    if len(sys.argv) != 6:
        raise SystemExit("usage: luau_chunks.py <file> <stageFolder> <moduleName> <maxBytes> <outDir>")
    path, stage, mod, maxb, outdir = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5]
    for name in (stage, mod):
        assert name and all(c.isalnum() or c == "_" for c in name), "이름에는 영문·숫자·밑줄만 쓴다: " + name
    src = open(path, "rb").read()
    assert b"\r" not in src, "CR이 있다(LF만 허용)"
    src.decode("utf-8")
    trail = src.endswith(b"\n")
    lines = (src[:-1] if trail else src).split(b"\n")
    chunks, cur, size = [], [], 0
    for line in lines:
        if cur and size + len(line) + 1 > maxb:
            chunks.append(cur)
            cur, size = [], 0
        cur.append(line)
        size += len(line) + 1
    if cur:
        chunks.append(cur)
    os.makedirs(outdir, exist_ok=True)
    sys.stdout.reconfigure(encoding="utf-8", newline="\n")
    cum = b""
    lineno = 1
    total = len(chunks)
    for k, ch in enumerate(chunks, 1):
        last = k == total
        newline_after = trail or not last
        body = b"\n".join(ch) + (b"\n" if newline_after else b"")
        before_len = len(cum)
        cum += body
        code = ["local L = {"]
        code += [esc_line(line) + "," for line in ch]
        code += [
            "}",
            'local EXPECT_BEFORE, EXPECT_AFTER = %d, "%s"' % (before_len, sig(cum)),
            CRC_LUA,
            'local SS = game:GetService("ServerStorage")',
            'local stage = SS:FindFirstChild("%s")' % stage,
        ]
        if k == 1:
            code += [
                'if not stage then stage = Instance.new("Folder") stage.Name = "%s" stage.Parent = SS end' % stage,
                'local m = stage:FindFirstChild("%s")' % mod,
                "if m then m:Destroy() end",
                'm = Instance.new("ModuleScript") m.Name = "%s" m.Source = "" m.Parent = stage' % mod,
            ]
        else:
            code += [
                'if not stage then return "FAIL no stage folder" end',
                'local m = stage:FindFirstChild("%s")' % mod,
                'if not m then return "FAIL module missing" end',
            ]
        code += [
            "local before = m.Source",
            'if #before ~= EXPECT_BEFORE then return "FAIL length before " .. #before .. " expected " .. EXPECT_BEFORE .. " (nothing written)" end',
            'local s = before .. table.concat(L, "\\n")%s' % (' .. "\\n"' if newline_after else ""),
            'local got = string.format("%d %d %08x", #s, select(2, string.gsub(s, "\\n", "")), crc32(s))',
            'if got ~= EXPECT_AFTER then return "FAIL signature " .. got .. " expected " .. EXPECT_AFTER .. " (nothing written)" end',
            "m.Source = s",
            'if m.Source ~= s then return "FAIL readback differs" end',
            'return "OK %d/%d " .. got' % (k, total),
        ]
        text = "\n".join(code) + "\n"
        out = os.path.join(outdir, "%s_%d.luau" % (mod, k))
        open(out, "w", encoding="utf-8", newline="\n").write(text)
        print(
            "%s %d/%d lines %d-%d src %d B code %d B expect %s -> %s"
            % (mod, k, total, lineno, lineno + len(ch) - 1, len(body), len(text.encode("utf-8")), sig(cum), out)
        )
        lineno += len(ch)
    assert cum == src
    print("total %s" % sig(src))


main()
