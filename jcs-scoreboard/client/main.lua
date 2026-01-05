local isOpen = false

RegisterKeyMapping(
    'serverstatus:toggle',
    Config.Keybind.label,
    'keyboard',
    Config.Keybind.key
)

RegisterCommand('serverstatus:toggle', function()
    isOpen = not isOpen
    NUI.SetVisibility(isOpen)
    if isOpen then
        TriggerServerEvent('jcs:server:getServerData')
    end
end, false)

RegisterNetEvent('jcs:client:serverData', function(serverData)
    NUI.SendMessage('updateServerData', serverData)
end)
