-- ServerScriptService/RebirthStars.server.lua
-- 환생 횟수(★)를 머리 위 이름표와 리더보드에 표시한다.
-- 데이터 로드 후 player:SetAttribute("Rebirths", profile.Data.Rebirths) 로 값을 넣어 주면 된다.

local Players = game:GetService("Players")

local function starName(player: Player): string
	local stars = player:GetAttribute("Rebirths") or 0
	if stars <= 0 then
		return player.DisplayName
	end
	return string.format("★%d %s", stars, player.DisplayName)
end

local function applyToCharacter(player: Player, character: Model)
	local humanoid = character:WaitForChild("Humanoid", 10)
	if humanoid then
		humanoid.DisplayName = starName(player)
	end
end

local function setupLeaderstats(player: Player): IntValue
	local leaderstats = player:FindFirstChild("leaderstats")
	if not leaderstats then
		leaderstats = Instance.new("Folder")
		leaderstats.Name = "leaderstats"
		leaderstats.Parent = player
	end

	local stat = leaderstats:FindFirstChild("환생")
	if not stat then
		stat = Instance.new("IntValue")
		stat.Name = "환생"
		stat.Parent = leaderstats
	end
	stat.Value = player:GetAttribute("Rebirths") or 0
	return stat
end

local function onPlayerAdded(player: Player)
	local stat = setupLeaderstats(player)

	player.CharacterAdded:Connect(function(character)
		applyToCharacter(player, character)
	end)
	if player.Character then
		applyToCharacter(player, player.Character)
	end

	player:GetAttributeChangedSignal("Rebirths"):Connect(function()
		stat.Value = player:GetAttribute("Rebirths") or 0
		if player.Character then
			applyToCharacter(player, player.Character)
		end
	end)
end

Players.PlayerAdded:Connect(onPlayerAdded)
for _, player in Players:GetPlayers() do
	task.spawn(onPlayerAdded, player)
end
