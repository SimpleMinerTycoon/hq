# Studio 스크립트 전체와 dev 미러가 같은지 한 줄 요약으로 대조한다(W2-53에서 추가).
# 쓰는 법(레포 뿌리에서):
#   python -I ops/tools/sigs_digest.py departments/dev/src departments/dev/src/ReplicatedStorage/Shared/Strings/Core.luau \
#       "ServerScriptService.Server.Vendor.ProfileStore=departments/dev/vendor/ProfileStore/ProfileStore.luau" [show]
#   -> count=<스크립트 수> digest=<crc32> bytes=<줄 목록 길이>
# Studio 쪽은 ops/tools/sigs_digest_studio.luau 를 execute_luau(Edit)로 돌려 같은 한 줄을 얻는다. 두 줄이 같으면 전부 같다.
# 다르면 양쪽에 show 를 붙여 줄 목록을 비교한다. QAOwners 는 길이·crc32 를 쓰지 않고 소금 친 12비트 값만 쓴다(값은 출력하지 않는다).
import sys, os, zlib, glob
sys.stdout.reconfigure(encoding='utf-8')
src_root, salt_file = sys.argv[1], sys.argv[2]
extra = [a for a in sys.argv[3:] if '=' in a]
show = 'show' in sys.argv[3:]
salt = open(salt_file, 'rb').read()
local = {}
for fp in glob.glob(os.path.join(src_root, '**', '*.luau'), recursive=True):
    rel = os.path.relpath(fp, src_root).replace(os.sep, '/')
    parts = rel[:-len('.luau')].split('/')
    cls = 'ModuleScript'
    last = parts[-1]
    if last.endswith('.server'):
        parts[-1] = last[:-len('.server')]; cls = 'Script'
    elif last.endswith('.client'):
        parts[-1] = last[:-len('.client')]; cls = 'LocalScript'
    if parts[-1] == 'init':
        parts = parts[:-1]
    local['.'.join(parts)] = (cls, fp)
for pair in extra:
    p, f = pair.split('=', 1)
    local[p] = ('ModuleScript', f)
lines = []
for p in sorted(local):
    cls, fp = local[p]
    b = open(fp, 'rb').read()
    assert b.count(13) == 0, p
    if p.endswith('.QAOwners'):
        lines.append('%s|%s|BLIND|%03x' % (p, cls, zlib.crc32(b + b'|' + salt) % 4096))
    else:
        lines.append('%s|%s|%d|%d|%08x' % (p, cls, len(b), b.count(10), zlib.crc32(b) & 0xffffffff))
lines.sort()
joined = '\n'.join(lines).encode('utf-8')
print('count=%d digest=%08x bytes=%d' % (len(lines), zlib.crc32(joined) & 0xffffffff, len(joined)))
if show:
    for l in lines:
        print(l if '|BLIND|' not in l else l.rsplit('|', 1)[0] + '|<가림>')
