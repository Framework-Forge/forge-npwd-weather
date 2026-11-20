local APP_ID = 'forge-npwd-weather'
local PHONE_RESOURCE = 'forge-npwd'

local function phoneCall(method, ...)
    if GetResourceState(PHONE_RESOURCE) ~= 'started' then return false end
    return pcall(function(...)
        local phone = exports[PHONE_RESOURCE]
        return phone[method](phone, ...)
    end, ...)
end

local function getPlayerRegion()
    local ped = PlayerPedId()
    local coords = GetEntityCoords(ped)
    local regionId = 1

    -- A região é uma informação local do jogador. O clima vem exclusivamente
    -- pelo pr_bridge; a posição determina apenas qual região exibir.
    regionId = (coords.y >= 850.0) and 2 or 1
    local ok,providerRegion=pr_lib.weather.GetRegionFromCoords(coords)
    if ok and tonumber(providerRegion) then regionId=tonumber(providerRegion) end

    return {
        id = regionId,
        key = regionId == 2 and 'north' or 'south',
        label = regionId == 2 and 'Norte (Blaine County & Paleto)' or 'Sul (Los Santos)',
        coords = {
            x = math.floor(coords.x * 10) / 10,
            y = math.floor(coords.y * 10) / 10,
            z = math.floor(coords.z * 10) / 10,
        },
    }
end

local function getClientFallbackForecast()
    local ok,snapshot = pr_lib.weather.GetSnapshot()
    snapshot = ok and snapshot or {}
    local curWeather = snapshot.weather or {}
    local curTime = snapshot.currentTime or { hour = 12, minute = 0 }
    local isSplit = curWeather.splitRegions == true and curWeather.regions ~= nil
    local regions=curWeather.regions or {}
    local southW = isSplit and (regions[1] or {}).weather or (curWeather.weather or 'CLEAR')
    local northW = isSplit and (regions[2] or {}).weather or (curWeather.weather or 'CLEAR')

    return {
        splitRegions = isSplit,
        currentTime = curTime,
        currentDay = 'Hoje',
        current = {
            south = {
                weather = southW,
                label = southW,
                icon = 'sun',
                tempC = 22,
                tempF = 72,
                minC = 18,
                maxC = 26,
                minF = 64,
                maxF = 79,
                hasRain = southW == 'RAIN' or southW == 'THUNDER',
                hasSnow = southW == 'SNOW' or southW == 'BLIZZARD',
                windSpeed = 1.0,
                windDirection = 0,
            },
            north = {
                weather = northW,
                label = northW,
                icon = 'sun',
                tempC = 24,
                tempF = 75,
                minC = 17,
                maxC = 29,
                minF = 62,
                maxF = 84,
                hasRain = northW == 'RAIN' or northW == 'THUNDER',
                hasSnow = northW == 'SNOW' or northW == 'BLIZZARD',
                windSpeed = 1.5,
                windDirection = 0,
            },
        },
        days = {},
    }
end

local function fetchForecastFromServer()
    local forecastData = nil

    if pr_lib and pr_lib.callback and type(pr_lib.callback.await) == 'function' then
        local ok, res = pcall(function()
            return pr_lib.callback.await('forge-npwd:weather:getForecast', 5000)
        end)
        if ok and res then
            forecastData = res
        end
    end

    return forecastData or getClientFallbackForecast()
end

local function handleForecastRequest(_, cb)
    local forecastData = fetchForecastFromServer()
    local playerRegion = getPlayerRegion()

    cb({
        status = 'ok',
        data = forecastData,
        playerRegion = playerRegion,
    })
end

-- Callbacks NUI
RegisterNUICallback('getForecast', handleForecastRequest)
RegisterNUICallback('getForcast', handleForecastRequest)
RegisterNUICallback('forge-npwd:weather:getForecast', handleForecastRequest)

RegisterNUICallback('getPlayerLocation', function(_, cb)
    cb({
        status = 'ok',
        data = getPlayerRegion(),
    })
end)

RegisterNUICallback('closePhone', function(_, cb)
    phoneCall('setPhoneVisible', false)
    cb({ status = 'ok' })
end)

-- Sincronização em tempo real quando o cache climático publicado pelo bridge mudar.
local function notifyWeatherUpdated(value)
    phoneCall('sendForgeNPWDMessage', APP_ID, 'weatherUpdated', value)
    SendNUIMessage({
        app = APP_ID,
        method = 'weatherUpdated',
        action = 'weatherUpdated',
        data = value,
    })
end

pr_lib.weather.OnChange(function(key,value)
    if key == 'weather' then notifyWeatherUpdated(value) end
end)

exports('GetPlayerRegion', getPlayerRegion)
