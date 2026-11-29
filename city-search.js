// Offline character table for common Chinese place names. No CDN or credentials.
const CitySearch = (() => {
  const pairs = '廣广 爾尔 濱滨 薩萨 烏乌 魯鲁 齊齐 臺台 灣湾 門门 慶庆 陽阳 陰阴 寧宁 長长 瀋沈 莊庄 鄭郑 濟济 漢汉 貴贵 蘭兰 銀银 龍龙 東东 雲云 遼辽 陝陕 蘇苏 贛赣 閩闽 瓊琼 縣县 區区 鎮镇 鄉乡 義义 興兴 樂乐 華华 麗丽 達达 連连 遷迁 撫抚 順顺 錦锦 營营 壽寿 豐丰 寶宝 雞鸡 銅铜 蕪芜 馬马 揚扬 錫锡 鹽盐 滬沪 滄沧 濰潍 臨临 棗枣 煙烟 鄒邹 廈厦 巖岩 關关 羅罗 陸陆 欽钦 賀贺 畢毕 綿绵 瀘泸 內内 資资 壩坝 涼凉 紅红 壯壮 維维 納纳 張张 隴陇 吳吴 圖图 機机 場场 國国 際际';
  const table = new Map(pairs.split(' ').map(pair => [...pair]));
  function normalize(value) {
    return [...value.trim().normalize('NFKC')].map(char => table.get(char) || char).join('');
  }
  const capitals = {
    北京: '北京', 天津: '天津', 上海: '上海', 重庆: '重庆', 石家庄: '河北', 太原: '山西',
    呼和浩特: '内蒙古', 沈阳: '辽宁', 长春: '吉林', 哈尔滨: '黑龙江', 南京: '江苏', 杭州: '浙江',
    合肥: '安徽', 福州: '福建', 南昌: '江西', 济南: '山东', 郑州: '河南', 武汉: '湖北',
    长沙: '湖南', 广州: '广东', 南宁: '广西', 海口: '海南', 成都: '四川', 贵阳: '贵州',
    昆明: '云南', 拉萨: '西藏', 西安: '陕西', 兰州: '甘肃', 西宁: '青海', 银川: '宁夏', 乌鲁木齐: '新疆',
  };
  const bare = value => normalize(value || '').replace(/市$/, '');
  const isPOI = place => /机场|機場|国际机场|國際機場|airport/i.test(place.name || '') || !/^PPL/.test(place.feature_code || '');
  const isUrban = place => !isPOI(place) && /^PPL/.test(place.feature_code || '');
  function rank(results, query) {
    const wanted = bare(query), province = capitals[wanted];
    const unique = new Map();
    for (const place of results) {
      if (!Number.isFinite(place.latitude) || !Number.isFinite(place.longitude)) continue;
      const id = place.id ?? [normalize(place.name), place.latitude, place.longitude].join(':');
      if (!unique.has(id)) unique.set(id, { ...place, isUrban: isUrban(place) });
    }
    const score = place => {
      const exact = bare(place.name) === wanted;
      const capital = exact && place.isUrban && place.country_code === 'CN' && province && normalize(place.admin1 || '').includes(province);
      return [place.isUrban ? 1 : 0, capital ? 1 : 0, exact ? 1 : 0,
        exact && bare(place.admin2) === wanted ? 1 : 0, place.population || 0];
    };
    return [...unique.values()].sort((a, b) => {
      const left = score(a), right = score(b);
      for (let i = 0; i < left.length; i++) if (left[i] !== right[i]) return right[i] - left[i];
      return String(a.id ?? a.name).localeCompare(String(b.id ?? b.name));
    });
  }
  async function search(input, signal) {
    const query = normalize(input);
    // The short-name query omits Hainan's capital in upstream results.
    const queries = [...new Set([query, ...(bare(query) === '海口' ? ['海口市'] : [])])];
    const outcomes = await Promise.allSettled(queries.map(async name => {
      const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
      url.search = new URLSearchParams({ name, language: 'zh', count: '100' });
      const response = await fetch(url, { signal: AbortSignal.any([signal, AbortSignal.timeout(20000)]), credentials: 'omit' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return (await response.json()).results || [];
    }));
    if (signal.aborted) throw signal.reason;
    if (outcomes.every(outcome => outcome.status === 'rejected')) throw outcomes[0].reason;
    const results = rank(outcomes.flatMap(outcome => outcome.status === 'fulfilled' ? outcome.value : []), query);
    return { results, queries, partial: outcomes.some(outcome => outcome.status === 'rejected') };
  }
  return { normalize, rank, search, isUrban };
})();
