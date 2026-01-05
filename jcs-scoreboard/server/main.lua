local function getServerData()
    local totalPlayers = #GetPlayers()
    local emsCount = 0
    local policeCount = 0

    for _, playerId in ipairs(GetPlayers()) do
        local player = exports.qbx_core:GetPlayer(tonumber(playerId))
        if player and player.PlayerData and player.PlayerData.job then
            local job = player.PlayerData.job.name
            if job == 'ambulance' then
                emsCount = emsCount + 1
            elseif job == 'police' then
                policeCount = policeCount + 1
            end
        end
    end

    local heists = {}
    for _, heist in ipairs(Config.Heists) do
        table.insert(heists, {
            name = heist.name,
            available = policeCount >= heist.requiredPolice
        })
    end

    local result = {
        totalPlayers = totalPlayers,
        emsOnline = emsCount,
        policeOnline = policeCount,
        heists = heists
    }
    return result
end

RegisterNetEvent('jcs:server:getServerData', function()
    local src = source
    TriggerClientEvent('jcs:client:serverData', src, getServerData())
end)
