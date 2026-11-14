-- Studio 스크립트 전체의 서명 요약 한 줄을 낸다(읽기만 한다). ops/tools/sigs_digest.py 의 짝이다.
-- execute_luau(Edit)에 그대로 붙여 돌린다. 맨 아래 SHOW 를 true 로 바꾸면 줄 목록도 돌려준다(QAOwners 값은 가린다).
local SHOW = false
local T = table.create(256)
for i = 0, 255 do
	local c = i
	for _ = 1, 8 do
		if bit32.band(c, 1) == 1 then c = bit32.bxor(bit32.rshift(c, 1), 0xEDB88320) else c = bit32.rshift(c, 1) end
	end
	T[i] = c
end
local function crc32(s)
	local c = 0xFFFFFFFF
	for i = 1, #s do
		c = bit32.bxor(T[bit32.band(bit32.bxor(c, string.byte(s, i)), 0xFF)], bit32.rshift(c, 8))
	end
	return bit32.bxor(c, 0xFFFFFFFF)
end
local salt = game:GetService("ReplicatedStorage").Shared.Strings.Core.Source
local services = { "Workspace", "ReplicatedFirst", "ReplicatedStorage", "ServerScriptService", "ServerStorage", "StarterGui", "StarterPack", "StarterPlayer", "Lighting", "SoundService", "Teams", "TextChatService" }
local lines = {}
for _, sn in services do
	for _, d in game:GetService(sn):GetDescendants() do
		if d:IsA("LuaSourceContainer") then
			local p, src = d:GetFullName(), d.Source
			if string.sub(p, -9) == ".QAOwners" then
				table.insert(lines, string.format("%s|%s|BLIND|%03x", p, d.ClassName, crc32(src .. "|" .. salt) % 4096))
			else
				table.insert(lines, string.format("%s|%s|%d|%d|%08x", p, d.ClassName, #src, select(2, string.gsub(src, "\n", "")), crc32(src)))
			end
		end
	end
	task.wait()
end
table.sort(lines)
local joined = table.concat(lines, "\n")
local head = string.format("count=%d digest=%08x bytes=%d", #lines, crc32(joined), #joined)
if not SHOW then
	return head
end
for i, l in lines do
	if string.find(l, "|BLIND|", 1, true) then
		lines[i] = string.gsub(l, "|%x+$", "|<가림>")
	end
end
return head .. "\n" .. table.concat(lines, "\n")
