const cities = {
  shanghai: { name: '上海', lat: 31.2304, lon: 121.4737 },
  beijing: { name: '北京', lat: 39.9042, lon: 116.4074 },
  urumqi: { name: '烏魯木齊', lat: 43.80096, lon: 87.60046 },
  lhasa: { name: '拉薩', lat: 29.652, lon: 91.17211 },
  chengdu: { name: '成都', lat: 30.66667, lon: 104.06667 },
  guangzhou: { name: '廣州', lat: 23.11667, lon: 113.25 },
  harbin: { name: '哈爾濱', lat: 45.75, lon: 126.65 },
  haikou: { name: '海口', lat: 20.03421, lon: 110.34651 },
  taipei: { name: '台北', lat: 25.033, lon: 121.5654 },
  hongkong: { name: '香港', lat: 22.3193, lon: 114.1694 },
  tokyo: { name: '東京', lat: 35.6762, lon: 139.6503 },
};
const palette = {
  木: [['森綠', '#2FBF71'], ['青碧', '#00A6A6']],
  火: [['朱紅', '#FF3B30'], ['洋紅', '#FF2D87']],
  土: [['赭黃', '#D9A441'], ['駝棕', '#A67C52']],
  金: [['銀白', '#DADDE2'], ['香檳金', '#E6C97A']],
  水: [['墨藍', '#1E3A8A'], ['玄黑', '#111318']],
};
const $ = selector => document.querySelector(selector);
const set = (selector, value) => { $(selector).textContent = value; };
const clock = date => new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
let current = cities.shanghai;
let request;
let locationAttempt = 0;
let searchRequest;
let searchResults = [];

function calendar() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const value = type => Number(parts.find(part => part.type === type).value);
  const solar = Solar.fromYmd(value('year'), value('month'), value('day'));
  const lunar = solar.getLunar();
  // 日柱包含干支兩個五行，以日干（日主）決定單一配色，使用民用午夜換日。
  const element = LunarUtil.WU_XING_GAN[lunar.getDayGan()];
  set('#element', '今日屬 ' + element);
  set('#lunar-note', '僅供參考 · 日柱 ' + lunar.getDayInGanZhi());
  $('#colors').replaceChildren(...palette[element].map(([name, hex]) => {
    const block = document.createElement('div');
    block.className = 'swatch';
    const chip = document.createElement('i');
    chip.style.setProperty('--swatch', hex);
    chip.className = name === '銀白' ? 'silver' : name === '玄黑' ? 'ink' : '';
    const text = document.createElement('div');
    const label = document.createElement('strong');
    label.textContent = name;
    const code = document.createElement('code');
    code.textContent = hex;
    text.append(label, code);
    block.append(chip, text);
    return block;
  }));
  set('#date', new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Shanghai', month: 'numeric', day: 'numeric', weekday: 'short' }).format(now));
}

function outfit(temperature, wet, wind, range) {
  let items;
  let summary;
  if (temperature < 5) {
    items = ['保暖羽絨外套', '發熱衣加厚針織', '保暖長褲', '保暖防滑鞋', '圍巾與手套'];
    summary = '低溫明顯，分層保暖並遮住頸部';
  } else if (temperature < 15) {
    items = ['保暖外套', '長袖針織', '直筒長褲', '包覆式休閒鞋', '薄圍巾'];
    summary = '天氣偏涼，外套搭配長袖保暖';
  } else if (temperature < 22) {
    items = ['輕薄風衣', '長袖上衣', '透氣長褲', '休閒鞋', '輕便背包'];
    summary = '涼爽舒適，外層方便隨時增減';
  } else if (temperature < 28) {
    items = ['輕薄罩衫', '透氣短袖', '輕薄長褲', '透氣休閒鞋', '遮陽帽'];
    summary = '天氣溫暖，選擇輕薄透氣材質';
  } else {
    items = ['防曬薄外套', '吸濕排汗短袖', '寬鬆短褲', '透氣休閒鞋', '遮陽帽與水壺'];
    summary = '天氣炎熱，透氣穿搭並適時補水';
  }
  if (range >= 8) summary += '，早晚留意溫差';
  if (wind >= 8) { items[0] = '防風外套'; summary += '，風勢較強'; }
  if (wet) { items[3] = '防潑水防滑鞋'; items[4] = wind >= 10 ? '雨衣' : '折疊傘'; }
  $('#umbrella').hidden = !wet;
  set('#summary', summary);
  $('#layers').replaceChildren(...items.map((item, index) => {
    const row = document.createElement('li');
    const label = document.createElement('span');
    const text = document.createElement('strong');
    label.textContent = ['外層', '上身', '下身', '鞋', '配件'][index];
    text.textContent = item;
    row.append(label, text);
    return row;
  }));
}

function chart(points) {
  const temperatures = points.map(point => point.temperature);
  const low = Math.min(...temperatures) - 1;
  const high = Math.max(...temperatures) + 1;
  const coords = temperatures.map((temperature, index) => [12 + index / (Math.max(1, points.length - 1)) * 576, 100 - (temperature - low) / (high - low) * 80]);
  $('#chart').innerHTML = '<path class="chart-grid" d="M12 20H588M12 60H588M12 100H588"/><path class="chart-line" d="' + coords.map(([x,y], index) => (index ? 'L' : 'M') + x + ' ' + y).join(' ') + '"/><circle class="chart-point" cx="' + coords[0][0] + '" cy="' + coords[0][1] + '" r="4"/>';
  $('#chart').setAttribute('aria-label', '未來 24 小時溫度，最低 ' + Math.min(...temperatures) + ' 度，最高 ' + Math.max(...temperatures) + ' 度');
  $('#chart-labels').replaceChildren(...[0, Math.floor(points.length / 2), points.length - 1].map(index => {
    const label = document.createElement('span');
    label.textContent = clock(new Date(points[index].time)) + ' · ' + Math.round(temperatures[index]) + '°';
    return label;
  }));
}

async function load(city) {
  request?.abort();
  request = new AbortController();
  const active = request;
  current = city;
  document.body.dataset.state = 'loading';
  $('main').setAttribute('aria-busy', 'true');
  set('#city', city.name);
  RegionPicker.sync(city);
  if (!$('#city-select').value) $('#city-select option[value=""]').textContent = city.name + '（目前城市）';
  for (const field of ['temperature', 'feels', 'condition', 'wind', 'humidity', 'rain', 'updated']) {
    set('#' + field, '—');
  }
  set('#range', 'H — / L —');
  set('#rain-label', '降雨');
  $('#umbrella').hidden = true;
  $('#layers').replaceChildren();
  $('#chart').replaceChildren();
  $('#chart-labels').replaceChildren();
  $('#chart').setAttribute('aria-label', '目前無溫度預報');
  set('#summary', '取得天氣資料後，這裡會顯示穿搭建議。');
  delete document.body.dataset.temperature;
  delete document.body.dataset.source;
  delete document.body.dataset.cache;
  set('#active-source', '目前資料來源：尚未取得');
  $('#visual-credit').hidden = true;
  set('#status', '正在載入' + city.name + '天氣…');
  try {
    const data = await WeatherService.load(city, active.signal, reason => {
      if (active !== request) return;
      set('#status', 'Open-Meteo 暫時無法使用（' + reason + '），正在嘗試 Visual Crossing 備援…');
      set('#active-source', '目前資料來源：尚未取得 · 嘗試 Visual Crossing 備援');
      $('#visual-credit').hidden = false;
    });
    if (active !== request) return;
    const { temperature, feels, wind, humidity, chance, amount, points } = data;
    const values = points.map(point => point.temperature);
    const high = Math.max(...values), low = Math.min(...values);
    set('#temperature', Math.round(temperature));
    set('#feels', Math.round(feels) + '°');
    set('#range', 'H ' + Math.round(high) + '° / L ' + Math.round(low) + '°');
    set('#condition', data.condition);
    set('#wind', wind.toFixed(1) + ' m/s');
    set('#humidity', Math.round(humidity) + '%');
    set('#rain-label', chance == null ? '雨量' : '降雨');
    set('#rain', chance == null ? amount == null ? '—' : amount + ' mm' : Math.round(chance) + '%');
    outfit(feels, data.wet, wind, high - low);
    chart(points);
    set('#updated', clock(new Date(data.savedAt)));
    const source = WeatherService.names[data.source];
    set('#active-source', '目前資料來源：' + source + (data.source === 'visualcrossing' ? '（備援）' : ''));
    $('#visual-credit').hidden = data.source !== 'visualcrossing';
    set('#status', (data.cache ? '快取命中 · 30 分鐘內沿用 · ' : data.fallbackReason ? 'Open-Meteo 無法使用，已切換備援 · ' : '') + source + ' · 資料時間 ' + clock(new Date(data.time)) + ' · 高低溫為未來 24 小時');
    document.body.dataset.state = 'ready';
    document.body.dataset.source = data.source;
    document.body.dataset.cache = data.cache ? 'hit' : 'miss';
    document.body.dataset.temperature = temperature;
    calendar();
  } catch (error) {
    if (active !== request || active.signal.aborted) return;
    document.body.dataset.state = 'error';
    set('#active-source', '目前資料來源：無可用資料 · 主源及備援皆失敗');
    set('#status', '目前無法取得天氣。' + error.message + '。請稍後重試，或搜尋／選擇其他城市。');
  } finally {
    if (active === request) $('main').setAttribute('aria-busy', 'false');
  }
}
function cancelSearch() { searchRequest?.abort(); searchRequest = null; }
$('#city-select').addEventListener('change', event => {
  locationAttempt++; cancelSearch(); $('#search-results-group').hidden = true;
  set('#search-status', ''); load(cities[event.target.value]);
});
$('#city-search-form').addEventListener('submit', async event => {
  event.preventDefault();
  const name = $('#city-search').value.trim();
  if (name.length < 2) return set('#search-status', '請輸入至少兩個字的城市名。');
  locationAttempt++; cancelSearch();
  const active = new AbortController(); searchRequest = active;
  $('#search-results-group').hidden = true;
  set('#search-status', '正在搜尋城市…');
  try {
    const data = await CitySearch.search(name, active.signal);
    if (active !== searchRequest) return;
    searchResults = data.results;
    if (!searchResults.length) return set('#search-status', '找不到城市，請試完整名稱或拼音；也可用下方選單。');
    $('#search-results').replaceChildren(...searchResults.map((place, i) => {
      const option = document.createElement('option'); option.value = i;
      option.dataset.place = JSON.stringify({ name: place.name, admin1: place.admin1, admin2: place.admin2, lat: place.latitude, lon: place.longitude, isUrban: place.isUrban, feature: place.feature_code });
      option.textContent = [place.name, place.admin1, place.admin2, place.country].filter(Boolean).join(' · ') + '（人口 ' + (place.population ? place.population.toLocaleString('zh-TW') : '未提供') + '）';
      return option;
    }));
    $('#search-results-group').hidden = false;
    set('#search-status', '找到 ' + searchResults.length + ' 筆，優先同名省會／市區，再依人口排序；可依省份切換。' + (data.partial ? '（部分查詢失敗，結果可能不完整）' : ''));
    chooseResult(0);
  } catch (error) {
    if (active !== searchRequest || active.signal.aborted) return;
    set('#search-status', '城市搜尋失敗（' + error.message + '），請稍後再試或使用下方城市選單。');
  }
});
function chooseResult(index) {
  const place = searchResults[index];
  if (!place) return;
  locationAttempt++;
  $('#city-select').value = '';
  load({ name: place.name, lat: place.latitude, lon: place.longitude, admin1: place.admin1, country_code: place.country_code });
}
$('#search-results').addEventListener('change', event => chooseResult(Number(event.target.value)));
$('#refresh').addEventListener('click', () => load(current));
$('#locate').addEventListener('click', () => {
  cancelSearch();
  const attempt = ++locationAttempt;
  set('#status', '正在取得定位…');
  const failed = () => { if (attempt === locationAttempt) set('#status', '定位未取得，請搜尋城市或從城市選單選擇。'); };
  if (!navigator.geolocation) return failed();
  navigator.geolocation.getCurrentPosition(position => {
    if (attempt !== locationAttempt) return;
    $('#search-results-group').hidden = true;
    $('#city-select').value = '';
    set('#search-status', '');
    const { latitude: lat, longitude: lon } = position.coords;
    const nearby = RegionsData.provinces.flatMap(province => province.cities)
      .map(city => ({ name: city.name, distance: Math.hypot((lat - city.lat) * 111, (lon - city.lon) * 111 * Math.cos(lat * Math.PI / 180)) }))
      .sort((a, b) => a.distance - b.distance)[0];
    $('#city-search').value = nearby?.distance < 25 ? nearby.name : '';
    load({ name: '目前位置', lat: position.coords.latitude, lon: position.coords.longitude });
  }, failed, { timeout: 10000, maximumAge: 300000 });
});
RegionPicker.init(city => {
  locationAttempt++;
  cancelSearch();
  $('#search-results-group').hidden = true;
  $('#search-results').replaceChildren();
  searchResults = [];
  set('#search-status', '');
  $('#city-search').value = city.name;
  const quick = Object.entries(cities).find(([,entry]) => CitySearch.normalize(entry.name) === CitySearch.normalize(city.name).replace(/市$/, ''));
  $('#city-select').value = quick?.[0] || '';
  load(city);
});
calendar();
load(current);
setInterval(calendar, 60000);
