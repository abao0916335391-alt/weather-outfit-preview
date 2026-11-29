// Browser-only providers. No credentials, proxy, or background polling.
const WeatherService = (() => {
  const TTL = 30 * 60 * 1000;
  const PREFIX = 'wear-weather-v2:';
  const names = { openmeteo: 'Open-Meteo', visualcrossing: 'Visual Crossing' };
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const key = city => PREFIX + Number(city.lat).toFixed(4) + ',' + Number(city.lon).toFixed(4);
  function validate(data) {
    if (!data || !names[data.source] || !['temperature', 'feels', 'humidity', 'wind', 'time'].every(k => finite(data[k]))
      || !Array.isArray(data.points) || data.points.length < 2
      || !data.points.every(p => finite(p.time) && finite(p.temperature))) throw new Error('天氣資料不完整');
    return data;
  }
  function cached(city) {
    try {
      const entry = JSON.parse(localStorage.getItem(key(city)));
      if (entry && finite(entry.savedAt) && Date.now() >= entry.savedAt && Date.now() - entry.savedAt < TTL) return { ...validate(entry.data), savedAt: entry.savedAt, cache: true };
    } catch {}
    return null;
  }
  function save(city, data) {
    const savedAt = Date.now();
    try { localStorage.setItem(key(city), JSON.stringify({ savedAt, data })); } catch {}
    return { ...data, savedAt, cache: false };
  }
  async function json(url, signal) {
    const response = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(20000)]), credentials: 'omit' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.json();
  }
  function codeText(code) {
    if (code === 0) return '晴朗';
    if (code === 1) return '晴時多雲';
    if (code === 2) return '多雲';
    if (code === 3) return '陰天';
    if ([45, 48].includes(code)) return '有霧';
    if (code >= 95) return '雷雨';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return '降雪';
    if ([56, 57, 66, 67].includes(code)) return '凍雨';
    if ([51, 53, 55].includes(code)) return '毛毛雨';
    if ([61, 63, 65, 80, 81, 82].includes(code)) return '有雨';
    return '天氣預報';
  }
  async function openmeteo(city, signal) {
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.search = new URLSearchParams({ latitude: city.lat, longitude: city.lon,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
      hourly: 'temperature_2m,precipitation_probability,precipitation', wind_speed_unit: 'ms', timezone: 'auto', timeformat: 'unixtime', forecast_days: '3' });
    const raw = await json(url, signal), c = raw.current, h = raw.hourly;
    const start = Math.floor(c.time / 3600) * 3600;
    const points = h.time.map((time, i) => ({ time: time * 1000, temperature: h.temperature_2m[i] }))
      .filter(p => p.time >= start * 1000 && p.time <= (start + 86400) * 1000);
    const index = h.time.indexOf(start);
    const chance = h.precipitation_probability[index];
    return validate({ source: 'openmeteo', temperature: c.temperature_2m, feels: c.apparent_temperature,
      humidity: c.relative_humidity_2m, wind: c.wind_speed_10m, time: c.time * 1000,
      condition: codeText(c.weather_code), chance: finite(chance) ? chance : null, amount: c.precipitation,
      wet: (chance ?? 0) >= 40 || c.precipitation > .1 || c.weather_code >= 51, points });
  }
  async function visualcrossing(city, signal) {
    // Official no-key Timeline endpoint. Limit fields; never include key/apikey.
    const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const tomorrow = new Date(Date.parse(date + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10);
    const url = new URL('https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/' + city.lat + ',' + city.lon + '/' + date + '/' + tomorrow);
    url.search = new URLSearchParams({ unitGroup: 'metric', include: 'current,hours', contentType: 'json',
      elements: 'datetime,datetimeEpoch,temp,feelslike,humidity,windspeed,precip,precipprob,conditions,icon', lang: 'zh' });
    const raw = await json(url, signal), c = raw.currentConditions;
    const start = Math.floor(c.datetimeEpoch / 3600) * 3600;
    const points = raw.days.flatMap(day => day.hours || []).map(h => ({ time: h.datetimeEpoch * 1000, temperature: h.temp }))
      .filter(p => p.time >= start * 1000 && p.time <= (start + 86400) * 1000);
    return validate({ source: 'visualcrossing', temperature: c.temp, feels: c.feelslike, humidity: c.humidity,
      wind: c.windspeed / 3.6, time: c.datetimeEpoch * 1000, condition: c.conditions || '天氣預報',
      chance: finite(c.precipprob) ? c.precipprob : null, amount: c.precip,
      wet: (c.precipprob ?? 0) >= 40 || c.precip > .1 || /rain|snow|sleet/.test(c.icon || ''), points });
  }
  async function load(city, signal, onFallback) {
    const hit = cached(city);
    if (hit) return hit;
    try { return save(city, await openmeteo(city, signal)); }
    catch (primary) {
      if (signal.aborted) throw primary;
      onFallback(primary.message);
      try { return { ...save(city, await visualcrossing(city, signal)), fallbackReason: primary.message }; }
      catch (backup) {
        if (signal.aborted) throw backup;
        throw new Error('Open-Meteo：' + primary.message + '；Visual Crossing：' + backup.message);
      }
    }
  }
  return { load, names };
})();
