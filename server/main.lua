local function getFallbackForecast()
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

local function getForecastData()
    if pr_lib and pr_lib.weather and type(pr_lib.weather.GetWeeklyForecast) == 'function' then
        local callOk, bridgeOk, data = pcall(pr_lib.weather.GetWeeklyForecast)
        if callOk and bridgeOk == true and type(data) == 'table' and next(data) then
            return data
        end
    end

    return getFallbackForecast()
end

local function getWeatherList()
    if pr_lib and pr_lib.weather and type(pr_lib.weather.GetWeatherList) == 'function' then
        local callOk, bridgeOk, list = pcall(pr_lib.weather.GetWeatherList)
        if callOk and bridgeOk == true and type(list) == 'table' then
            return list
        end
    end

    return {}
end

-- Callbacks do PR Bridge
if pr_lib and pr_lib.callback and type(pr_lib.callback.register) == 'function' then
    pr_lib.callback.register('forge-npwd:weather:getForecast', function(source)
        return getForecastData()
    end)

    pr_lib.callback.register('npwd_renewed_weather:callback:getWeatherList', function(source)
        return getWeatherList()
    end)
end

exports('GetForecast', getForecastData)
exports('GetWeatherList', getWeatherList)
