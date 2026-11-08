-- StarterPlayer/StarterPlayerScripts/RebirthChatTag.client.lua
-- 채팅 메시지 앞에 [★N] 태그를 붙인다. 색은 ★ 구간별로 바뀐다.

local Players = game:GetService("Players")
local TextChatService = game:GetService("TextChatService")

local TIERS = {
	{ min = 10, color = "#B388FF" }, -- ★10 이상: 보라
	{ min = 5, color = "#F5C518" }, -- ★5~9: 골드
	{ min = 1, color = "#CD7F32" }, -- ★1~4: 브론즈
}

local function colorFor(stars: number): string?
	for _, tier in TIERS do
		if stars >= tier.min then
			return tier.color
		end
	end
	return nil
end

TextChatService.OnIncomingMessage = function(message: TextChatMessage)
	local props = Instance.new("TextChatMessageProperties")
	local source = message.TextSource
	if source then
		local player = Players:GetPlayerByUserId(source.UserId)
		local stars = (player and player:GetAttribute("Rebirths")) or 0
		local color = colorFor(stars)
		if color then
			props.PrefixText = string.format("<font color='%s'>[★%d]</font> %s", color, stars, message.PrefixText)
		end
	end
	return props
end
