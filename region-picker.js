// Selection state only; weather requests and search ranking remain in their existing modules.
const RegionPicker = (() => {
  const provinces = RegionsData.provinces;
  const clean = name => CitySearch.normalize(name || '').replace(/(?:特别行政区|维吾尔自治区|壮族自治区|回族自治区|自治区|省|市)$/, '');
  const distance = (a, b) => Math.hypot((a.lat - b.lat) * 111, (a.lon - b.lon) * 111 * Math.cos(a.lat * Math.PI / 180));
  const flat = provinces.flatMap(p => p.cities.map(c => ({...c, regionId:p.id, regionCityId:c.id})));
  let onSelect;

  function optionsFor(id) { return provinces.find(p => p.id === id)?.cities || []; }
  function populate(id) {
    const select = document.querySelector('#region-city-select');
    select.replaceChildren(...optionsFor(id).map(city => new Option(city.name, city.id)));
  }
  function sync(city) {
    const provinceSelect = document.querySelector('#province-select');
    const citySelect = document.querySelector('#region-city-select');
    const countryRegion = {TW:'71',HK:'81',MO:'82'}[city.country_code];
    let province = provinces.find(p => p.id === (city.regionId || countryRegion));
    if (!province && city.admin1) province = provinces.find(p => [p.name,...p.aliases].some(n => clean(n) === clean(city.admin1)));
    if (!province) province = provinces.find(p => clean(p.name) === clean(city.name));
    const matches = flat.filter(c => (!province || c.regionId === province.id) && clean(c.name) === clean(city.name) && distance(c,city) < 120);
    const matched = flat.find(c => c.id === city.regionCityId) || matches.sort((a,b) => distance(a,city)-distance(b,city))[0];
    if (!province && matched) province = provinces.find(p => p.id === matched.regionId);
    if (!province && city.name === '目前位置') {
      const nearest = [...flat].sort((a,b) => distance(a,city)-distance(b,city))[0];
      if (distance(nearest,city) < 25) province = provinces.find(p => p.id === nearest.regionId);
    }
    if (!province) {
      provinceSelect.selectedIndex = -1;
      citySelect.replaceChildren(new Option(city.name + '（搜尋／定位）','current'));
      return;
    }
    provinceSelect.value = province.id;
    populate(province.id);
    if (matched && matched.regionId === province.id) citySelect.value = matched.id;
    else {
      // Province-wide quick cities, district-level searches, and GPS retain their own coordinates.
      const option = new Option(city.name + '（目前城市）','current',true,true);
      citySelect.prepend(option);
      citySelect.value = 'current';
    }
  }
  function init(callback) {
    onSelect = callback;
    const provinceSelect = document.querySelector('#province-select');
    provinceSelect.replaceChildren(...provinces.map(p => new Option(p.name,p.id)));
    const choose = () => {
      const city = flat.find(c => c.id === document.querySelector('#region-city-select').value);
      if (city) onSelect({...city});
    };
    provinceSelect.addEventListener('change', () => {populate(provinceSelect.value);choose();});
    document.querySelector('#region-city-select').addEventListener('change',choose);
  }
  return {init,sync,optionsFor};
})();
