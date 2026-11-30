// Local weather-selection data. Attribution and snapshot: data/regions-sources.json
const RegionsData = {
  "provinceCount": 34,
  "cityCount": 499,
  "provinces": [
    {
      "id": "11",
      "name": "北京市",
      "aliases": [
        "北京市"
      ],
      "kind": "municipality",
      "cities": [
        {
          "id": "110101",
          "name": "东城区",
          "lat": 39.92528,
          "lon": 116.40411,
          "source": "GeoNames",
          "geonameId": 8389501,
          "feature": "PPLA3"
        },
        {
          "id": "110102",
          "name": "西城区",
          "lat": 39.91222,
          "lon": 116.35615,
          "source": "GeoNames",
          "geonameId": 8389504,
          "feature": "PPLA3"
        },
        {
          "id": "110105",
          "name": "朝阳区",
          "lat": 39.91812,
          "lon": 116.43242,
          "source": "GeoNames",
          "geonameId": 8389511,
          "feature": "PPLA3"
        },
        {
          "id": "110106",
          "name": "丰台区",
          "lat": 39.84757,
          "lon": 116.27227,
          "source": "GeoNames",
          "geonameId": 1811227,
          "feature": "PPLA3"
        },
        {
          "id": "110107",
          "name": "石景山区",
          "lat": 39.89672,
          "lon": 116.22037,
          "source": "GeoNames",
          "geonameId": 8389423,
          "feature": "PPLA3"
        },
        {
          "id": "110108",
          "name": "海淀区",
          "lat": 39.99064,
          "lon": 116.28868,
          "source": "GeoNames",
          "geonameId": 1809104,
          "feature": "PPLA3"
        },
        {
          "id": "110109",
          "name": "门头沟区",
          "lat": 39.9375,
          "lon": 116.09669,
          "source": "GeoNames",
          "geonameId": 8389413,
          "feature": "PPLA3"
        },
        {
          "id": "110111",
          "name": "房山区",
          "lat": 39.72796,
          "lon": 116.13756,
          "source": "GeoNames",
          "geonameId": 8389516,
          "feature": "PPLA3"
        },
        {
          "id": "110112",
          "name": "通州区",
          "lat": 39.90362,
          "lon": 116.64667,
          "source": "GeoNames",
          "geonameId": 8389517,
          "feature": "PPLA3"
        },
        {
          "id": "110113",
          "name": "顺义区",
          "lat": 40.11818,
          "lon": 116.64295,
          "source": "GeoNames",
          "geonameId": 8389518,
          "feature": "PPLA3"
        },
        {
          "id": "110114",
          "name": "昌平区",
          "lat": 40.22303,
          "lon": 116.24584,
          "source": "GeoNames",
          "geonameId": 8388017,
          "feature": "PPLA3"
        },
        {
          "id": "110115",
          "name": "大兴区",
          "lat": 39.72965,
          "lon": 116.33661,
          "source": "GeoNames",
          "geonameId": 8389519,
          "feature": "PPLA3"
        },
        {
          "id": "110116",
          "name": "怀柔区",
          "lat": 40.32015,
          "lon": 116.62909,
          "source": "GeoNames",
          "geonameId": 8388863,
          "feature": "PPLA3"
        },
        {
          "id": "110117",
          "name": "平谷区",
          "lat": 40.13347,
          "lon": 117.10852,
          "source": "GeoNames",
          "geonameId": 8389520,
          "feature": "PPLA3"
        },
        {
          "id": "110118",
          "name": "密云区",
          "lat": 40.36997,
          "lon": 116.83352,
          "source": "GeoNames",
          "geonameId": 8389521,
          "feature": "PPLA3"
        },
        {
          "id": "110119",
          "name": "延庆区",
          "lat": 40.46093,
          "lon": 115.9715,
          "source": "GeoNames",
          "geonameId": 2033458,
          "feature": "PPLA3"
        }
      ]
    },
    {
      "id": "12",
      "name": "天津市",
      "aliases": [
        "天津市"
      ],
      "kind": "municipality",
      "cities": [
        {
          "id": "120101",
          "name": "和平区",
          "lat": 39.11766,
          "lon": 117.20565,
          "source": "GeoNames",
          "geonameId": 8413242,
          "feature": "PPLA3"
        },
        {
          "id": "120102",
          "name": "河东区",
          "lat": 39.12703,
          "lon": 117.21618,
          "source": "GeoNames",
          "geonameId": 8413221,
          "feature": "PPLA3"
        },
        {
          "id": "120103",
          "name": "河西区",
          "lat": 39.10734,
          "lon": 117.20958,
          "source": "GeoNames",
          "geonameId": 8413225,
          "feature": "PPLA3"
        },
        {
          "id": "120104",
          "name": "南开区",
          "lat": 39.13727,
          "lon": 117.14748,
          "source": "GeoNames",
          "geonameId": 8411507,
          "feature": "PPLA3"
        },
        {
          "id": "120105",
          "name": "河北区",
          "lat": 39.15954,
          "lon": 117.20338,
          "source": "GeoNames",
          "geonameId": 8411565,
          "feature": "PPLA3"
        },
        {
          "id": "120106",
          "name": "红桥区",
          "lat": 39.16631,
          "lon": 117.15679,
          "source": "GeoNames",
          "geonameId": 8413208,
          "feature": "PPLA3"
        },
        {
          "id": "120110",
          "name": "东丽区",
          "lat": 39.0902,
          "lon": 117.30719,
          "source": "GeoNames",
          "geonameId": 1785249,
          "feature": "PPLA3"
        },
        {
          "id": "120111",
          "name": "西青区",
          "lat": 39.02314,
          "lon": 117.12672,
          "source": "GeoNames",
          "geonameId": 1789395,
          "feature": "ADM3"
        },
        {
          "id": "120112",
          "name": "津南区",
          "lat": 38.985,
          "lon": 117.38278,
          "source": "GeoNames",
          "geonameId": 1790379,
          "feature": "PPLA3"
        },
        {
          "id": "120113",
          "name": "北辰区",
          "lat": 39.22187,
          "lon": 117.13018,
          "source": "GeoNames",
          "geonameId": 8413255,
          "feature": "PPLA3"
        },
        {
          "id": "120114",
          "name": "武清区",
          "lat": 39.45,
          "lon": 117.05,
          "source": "GeoNames",
          "geonameId": 1791028,
          "feature": "ADM3"
        },
        {
          "id": "120115",
          "name": "宝坻区",
          "lat": 39.63029,
          "lon": 117.41432,
          "source": "GeoNames",
          "geonameId": 1816968,
          "feature": "ADM3"
        },
        {
          "id": "120116",
          "name": "滨海新区",
          "lat": 39.00878,
          "lon": 117.71061,
          "source": "GeoNames",
          "geonameId": 7626687,
          "feature": "ADM3"
        },
        {
          "id": "120117",
          "name": "宁河区",
          "lat": 39.36549,
          "lon": 117.63817,
          "source": "GeoNames",
          "geonameId": 1799380,
          "feature": "ADM3"
        },
        {
          "id": "120118",
          "name": "静海区",
          "lat": 38.93373,
          "lon": 116.92699,
          "source": "GeoNames",
          "geonameId": 1805657,
          "feature": "PPLA3"
        },
        {
          "id": "120119",
          "name": "蓟州区",
          "lat": 39.97635,
          "lon": 117.41452,
          "source": "GeoNames",
          "geonameId": 2036388,
          "feature": "ADM3"
        }
      ]
    },
    {
      "id": "13",
      "name": "河北省",
      "aliases": [
        "河北省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "1301",
          "name": "石家庄市",
          "lat": 38.04139,
          "lon": 114.47861,
          "source": "GeoNames",
          "geonameId": 1795270,
          "feature": "PPLA"
        },
        {
          "id": "1302",
          "name": "唐山市",
          "lat": 39.64381,
          "lon": 118.18319,
          "source": "GeoNames",
          "geonameId": 1793346,
          "feature": "PPLA2"
        },
        {
          "id": "1303",
          "name": "秦皇岛市",
          "lat": 39.94104,
          "lon": 119.58936,
          "source": "GeoNames",
          "geonameId": 1797595,
          "feature": "PPLA2"
        },
        {
          "id": "1304",
          "name": "邯郸市",
          "lat": 36.60999,
          "lon": 114.48764,
          "source": "GeoNames",
          "geonameId": 1808963,
          "feature": "PPLA2"
        },
        {
          "id": "1305",
          "name": "邢台市",
          "lat": 37.06217,
          "lon": 114.49272,
          "source": "GeoNames",
          "geonameId": 1788927,
          "feature": "PPLA2"
        },
        {
          "id": "1306",
          "name": "保定市",
          "lat": 38.87288,
          "lon": 115.46246,
          "source": "GeoNames",
          "geonameId": 1816971,
          "feature": "PPLA2"
        },
        {
          "id": "1307",
          "name": "张家口市",
          "lat": 40.78341,
          "lon": 114.87139,
          "source": "GeoNames",
          "geonameId": 2033196,
          "feature": "PPLA2"
        },
        {
          "id": "1308",
          "name": "承德市",
          "lat": 40.97,
          "lon": 117.93,
          "source": "GeoNames",
          "geonameId": 2038085,
          "feature": "ADM2"
        },
        {
          "id": "1309",
          "name": "沧州市",
          "lat": 38.31124,
          "lon": 116.85334,
          "source": "GeoNames",
          "geonameId": 1816080,
          "feature": "PPLA2"
        },
        {
          "id": "1310",
          "name": "廊坊市",
          "lat": 39.52079,
          "lon": 116.71471,
          "source": "GeoNames",
          "geonameId": 1804540,
          "feature": "PPLA2"
        },
        {
          "id": "1311",
          "name": "衡水市",
          "lat": 37.73908,
          "lon": 115.68348,
          "source": "GeoNames",
          "geonameId": 1808392,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "14",
      "name": "山西省",
      "aliases": [
        "山西省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "1401",
          "name": "太原市",
          "lat": 37.86944,
          "lon": 112.56028,
          "source": "GeoNames",
          "geonameId": 1793511,
          "feature": "PPLA"
        },
        {
          "id": "1402",
          "name": "大同市",
          "lat": 40.10484,
          "lon": 113.63334,
          "source": "GeoNames",
          "geonameId": 2037794,
          "feature": "ADM2"
        },
        {
          "id": "1403",
          "name": "阳泉市",
          "lat": 37.8575,
          "lon": 113.56333,
          "source": "GeoNames",
          "geonameId": 1787351,
          "feature": "PPLA2"
        },
        {
          "id": "1404",
          "name": "长治市",
          "lat": 36.18389,
          "lon": 113.10528,
          "source": "GeoNames",
          "geonameId": 1808956,
          "feature": "PPLA2"
        },
        {
          "id": "1405",
          "name": "晋城市",
          "lat": 35.50222,
          "lon": 112.83278,
          "source": "GeoNames",
          "geonameId": 1805741,
          "feature": "PPLA2"
        },
        {
          "id": "1406",
          "name": "朔州市",
          "lat": 39.31583,
          "lon": 112.4225,
          "source": "GeoNames",
          "geonameId": 1794328,
          "feature": "PPLA2"
        },
        {
          "id": "1407",
          "name": "晋中市",
          "lat": 37.68403,
          "lon": 112.75471,
          "source": "GeoNames",
          "geonameId": 10942283,
          "feature": "PPLA2"
        },
        {
          "id": "1408",
          "name": "运城市",
          "lat": 35.02306,
          "lon": 110.99278,
          "source": "GeoNames",
          "geonameId": 1785738,
          "feature": "PPLA2"
        },
        {
          "id": "1409",
          "name": "忻州市",
          "lat": 38.40917,
          "lon": 112.73333,
          "source": "GeoNames",
          "geonameId": 1788450,
          "feature": "PPLA2"
        },
        {
          "id": "1410",
          "name": "临汾市",
          "lat": 36.22996,
          "lon": 111.38177,
          "source": "GeoNames",
          "geonameId": 1803566,
          "feature": "ADM2"
        },
        {
          "id": "1411",
          "name": "吕梁市",
          "lat": 37.5192,
          "lon": 111.14436,
          "source": "GeoNames",
          "geonameId": 13512505,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "15",
      "name": "內蒙古自治區",
      "aliases": [
        "内蒙古自治区"
      ],
      "kind": "autonomous",
      "cities": [
        {
          "id": "1501",
          "name": "呼和浩特市",
          "lat": 40.81056,
          "lon": 111.65222,
          "source": "GeoNames",
          "geonameId": 2036892,
          "feature": "PPLA"
        },
        {
          "id": "1502",
          "name": "包头市",
          "lat": 41.65545,
          "lon": 110.23535,
          "source": "GeoNames",
          "geonameId": 2038431,
          "feature": "ADM2"
        },
        {
          "id": "1503",
          "name": "乌海市",
          "lat": 39.68442,
          "lon": 106.81583,
          "source": "GeoNames",
          "geonameId": 1791249,
          "feature": "PPLA2"
        },
        {
          "id": "1504",
          "name": "赤峰市",
          "lat": 42.26833,
          "lon": 118.96361,
          "source": "GeoNames",
          "geonameId": 2038067,
          "feature": "PPLA2"
        },
        {
          "id": "1505",
          "name": "通辽市",
          "lat": 43.6125,
          "lon": 122.26528,
          "source": "GeoNames",
          "geonameId": 2034400,
          "feature": "PPLA2"
        },
        {
          "id": "1506",
          "name": "鄂尔多斯市",
          "lat": 39.46142,
          "lon": 108.80946,
          "source": "GeoNames",
          "geonameId": 1806529,
          "feature": "ADM2"
        },
        {
          "id": "1507",
          "name": "呼伦贝尔市",
          "lat": 49.21141,
          "lon": 119.75582,
          "source": "GeoNames",
          "geonameId": 12548253,
          "feature": "PPLA2"
        },
        {
          "id": "1508",
          "name": "巴彦淖尔市",
          "lat": 41.56958,
          "lon": 107.49485,
          "source": "GeoNames",
          "geonameId": 2038392,
          "feature": "ADM2"
        },
        {
          "id": "1509",
          "name": "乌兰察布市",
          "lat": 40.993,
          "lon": 113.133,
          "source": "GeoNames",
          "geonameId": 8335361,
          "feature": "PPLA2"
        },
        {
          "id": "1522",
          "name": "兴安盟",
          "lat": 46.64839,
          "lon": 121.24169,
          "source": "GeoNames",
          "geonameId": 2036898,
          "feature": "ADM2"
        },
        {
          "id": "1525",
          "name": "锡林郭勒盟",
          "lat": 43.93889,
          "lon": 116.07021,
          "source": "GeoNames",
          "geonameId": 8054802,
          "feature": "PPLA2"
        },
        {
          "id": "1529",
          "name": "阿拉善盟",
          "lat": 40.48087,
          "lon": 102.84579,
          "source": "GeoNames",
          "geonameId": 1818128,
          "feature": "ADM2"
        }
      ]
    },
    {
      "id": "21",
      "name": "遼寧省",
      "aliases": [
        "辽宁省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "2101",
          "name": "沈阳市",
          "lat": 41.79222,
          "lon": 123.43278,
          "source": "GeoNames",
          "geonameId": 2034937,
          "feature": "PPLA"
        },
        {
          "id": "2102",
          "name": "大连市",
          "lat": 39.74028,
          "lon": 122.25583,
          "source": "GeoNames",
          "geonameId": 1814068,
          "feature": "ADM2"
        },
        {
          "id": "2103",
          "name": "鞍山市",
          "lat": 40.82222,
          "lon": 122.8275,
          "source": "GeoNames",
          "geonameId": 2038630,
          "feature": "ADM2"
        },
        {
          "id": "2104",
          "name": "抚顺市",
          "lat": 41.88669,
          "lon": 123.94363,
          "source": "GeoNames",
          "geonameId": 2037355,
          "feature": "PPLA2"
        },
        {
          "id": "2105",
          "name": "本溪市",
          "lat": 41.17694,
          "lon": 124.65667,
          "source": "GeoNames",
          "geonameId": 2038299,
          "feature": "ADM2"
        },
        {
          "id": "2106",
          "name": "丹东市",
          "lat": 40.59361,
          "lon": 124.38667,
          "source": "GeoNames",
          "geonameId": 2037885,
          "feature": "ADM2"
        },
        {
          "id": "2107",
          "name": "锦州市",
          "lat": 41.49444,
          "lon": 121.61528,
          "source": "GeoNames",
          "geonameId": 2036425,
          "feature": "ADM2"
        },
        {
          "id": "2108",
          "name": "营口市",
          "lat": 40.66472,
          "lon": 122.23176,
          "source": "GeoNames",
          "geonameId": 2033370,
          "feature": "PPLA2"
        },
        {
          "id": "2109",
          "name": "阜新市",
          "lat": 42.33028,
          "lon": 122.01528,
          "source": "GeoNames",
          "geonameId": 2037337,
          "feature": "ADM2"
        },
        {
          "id": "2110",
          "name": "辽阳市",
          "lat": 41.24806,
          "lon": 123.33,
          "source": "GeoNames",
          "geonameId": 2036112,
          "feature": "ADM2"
        },
        {
          "id": "2111",
          "name": "盘锦市",
          "lat": 41.121,
          "lon": 122.0739,
          "source": "GeoNames",
          "geonameId": 10794003,
          "feature": "PPLA2"
        },
        {
          "id": "2112",
          "name": "铁岭市",
          "lat": 42.62583,
          "lon": 124.32361,
          "source": "GeoNames",
          "geonameId": 2034437,
          "feature": "ADM2"
        },
        {
          "id": "2113",
          "name": "朝阳市",
          "lat": 41.57028,
          "lon": 120.45861,
          "source": "GeoNames",
          "geonameId": 2038120,
          "feature": "PPLA2"
        },
        {
          "id": "2114",
          "name": "葫芦岛市",
          "lat": 40.75243,
          "lon": 120.83552,
          "source": "GeoNames",
          "geonameId": 2036662,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "22",
      "name": "吉林省",
      "aliases": [
        "吉林省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "2201",
          "name": "长春市",
          "lat": 43.88,
          "lon": 125.32278,
          "source": "GeoNames",
          "geonameId": 2038180,
          "feature": "PPLA"
        },
        {
          "id": "2202",
          "name": "吉林市",
          "lat": 43.84652,
          "lon": 126.5608,
          "source": "GeoNames",
          "geonameId": 2036502,
          "feature": "PPLA2"
        },
        {
          "id": "2203",
          "name": "四平市",
          "lat": 43.62376,
          "lon": 124.43911,
          "source": "GeoNames",
          "geonameId": 2034711,
          "feature": "ADM2"
        },
        {
          "id": "2204",
          "name": "辽源市",
          "lat": 42.88545,
          "lon": 125.1367,
          "source": "GeoNames",
          "geonameId": 2036109,
          "feature": "PPLA2"
        },
        {
          "id": "2205",
          "name": "通化市",
          "lat": 41.71972,
          "lon": 125.92639,
          "source": "GeoNames",
          "geonameId": 2034414,
          "feature": "PPLA2"
        },
        {
          "id": "2206",
          "name": "白山市",
          "lat": 41.93853,
          "lon": 126.41965,
          "source": "GeoNames",
          "geonameId": 2038584,
          "feature": "PPLA2"
        },
        {
          "id": "2207",
          "name": "松原市",
          "lat": 45.12902,
          "lon": 124.82769,
          "source": "GeoNames",
          "geonameId": 2035399,
          "feature": "PPLA2"
        },
        {
          "id": "2208",
          "name": "白城市",
          "lat": 45.61751,
          "lon": 122.83302,
          "source": "GeoNames",
          "geonameId": 2038569,
          "feature": "PPLA2"
        },
        {
          "id": "2224",
          "name": "延边朝鲜族自治州",
          "lat": 42.88825,
          "lon": 129.50241,
          "source": "GeoNames",
          "geonameId": 2033467,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "23",
      "name": "黑龍江省",
      "aliases": [
        "黑龙江省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "2301",
          "name": "哈尔滨市",
          "lat": 45.75,
          "lon": 126.65,
          "source": "GeoNames",
          "geonameId": 2037013,
          "feature": "PPLA"
        },
        {
          "id": "2302",
          "name": "齐齐哈尔市",
          "lat": 47.33922,
          "lon": 123.96154,
          "source": "GeoNames",
          "geonameId": 2035265,
          "feature": "PPLA2"
        },
        {
          "id": "2303",
          "name": "鸡西市",
          "lat": 45.29322,
          "lon": 130.96217,
          "source": "GeoNames",
          "geonameId": 2036389,
          "feature": "PPLA2"
        },
        {
          "id": "2304",
          "name": "鹤岗市",
          "lat": 47.34727,
          "lon": 130.29033,
          "source": "GeoNames",
          "geonameId": 2036986,
          "feature": "PPLA2"
        },
        {
          "id": "2305",
          "name": "双鸭山市",
          "lat": 46.67686,
          "lon": 131.13273,
          "source": "GeoNames",
          "geonameId": 2034786,
          "feature": "PPLA2"
        },
        {
          "id": "2306",
          "name": "大庆市",
          "lat": 46.58333,
          "lon": 125.0,
          "source": "GeoNames",
          "geonameId": 2037860,
          "feature": "PPLA2"
        },
        {
          "id": "2307",
          "name": "伊春市",
          "lat": 47.8,
          "lon": 129.2,
          "source": "GeoNames",
          "geonameId": 2033412,
          "feature": "ADM2"
        },
        {
          "id": "2308",
          "name": "佳木斯市",
          "lat": 46.79711,
          "lon": 130.31118,
          "source": "GeoNames",
          "geonameId": 2036581,
          "feature": "PPLA2"
        },
        {
          "id": "2309",
          "name": "七台河市",
          "lat": 45.768,
          "lon": 130.9953,
          "source": "GeoNames",
          "geonameId": 2035261,
          "feature": "PPLA2"
        },
        {
          "id": "2310",
          "name": "牡丹江市",
          "lat": 44.54804,
          "lon": 129.62594,
          "source": "GeoNames",
          "geonameId": 2035715,
          "feature": "PPLA2"
        },
        {
          "id": "2311",
          "name": "黑河市",
          "lat": 50.24413,
          "lon": 127.49016,
          "source": "GeoNames",
          "geonameId": 2036973,
          "feature": "PPLA2"
        },
        {
          "id": "2312",
          "name": "绥化市",
          "lat": 46.64814,
          "lon": 126.96656,
          "source": "GeoNames",
          "geonameId": 2034655,
          "feature": "PPLA2"
        },
        {
          "id": "2327",
          "name": "大兴安岭地区",
          "lat": 52.54064,
          "lon": 124.26987,
          "source": "GeoNames",
          "geonameId": 2037961,
          "feature": "ADM2"
        }
      ]
    },
    {
      "id": "31",
      "name": "上海市",
      "aliases": [
        "上海市"
      ],
      "kind": "municipality",
      "cities": [
        {
          "id": "310101",
          "name": "黄浦区",
          "lat": 31.224,
          "lon": 121.47923,
          "source": "GeoNames",
          "geonameId": 1807293,
          "feature": "ADM3"
        },
        {
          "id": "310104",
          "name": "徐汇区",
          "lat": 31.1637,
          "lon": 121.42799,
          "source": "GeoNames",
          "geonameId": 1787956,
          "feature": "ADM3"
        },
        {
          "id": "310105",
          "name": "长宁区",
          "lat": 31.20927,
          "lon": 121.38999,
          "source": "GeoNames",
          "geonameId": 1815609,
          "feature": "ADM3"
        },
        {
          "id": "310106",
          "name": "静安区",
          "lat": 31.23333,
          "lon": 121.41667,
          "source": "GeoNames",
          "geonameId": 1805695,
          "feature": "ADM3"
        },
        {
          "id": "310107",
          "name": "普陀区",
          "lat": 31.25539,
          "lon": 121.39326,
          "source": "GeoNames",
          "geonameId": 1798438,
          "feature": "ADM3"
        },
        {
          "id": "310109",
          "name": "虹口区",
          "lat": 31.25,
          "lon": 121.48333,
          "source": "GeoNames",
          "geonameId": 1808089,
          "feature": "ADM3"
        },
        {
          "id": "310110",
          "name": "杨浦区",
          "lat": 31.29248,
          "lon": 121.5058,
          "source": "GeoNames",
          "geonameId": 1787372,
          "feature": "ADM3"
        },
        {
          "id": "310112",
          "name": "闵行区",
          "lat": 31.08147,
          "lon": 121.42481,
          "source": "GeoNames",
          "geonameId": 6569431,
          "feature": "ADM3"
        },
        {
          "id": "310113",
          "name": "宝山区",
          "lat": 31.3985,
          "lon": 121.39992,
          "source": "GeoNames",
          "geonameId": 1816914,
          "feature": "ADM3"
        },
        {
          "id": "310114",
          "name": "嘉定区",
          "lat": 31.38864,
          "lon": 121.26305,
          "source": "GeoNames",
          "geonameId": 7845524,
          "feature": "PPLA3"
        },
        {
          "id": "310115",
          "name": "浦东新区",
          "lat": 31.2246,
          "lon": 121.64131,
          "source": "GeoNames",
          "geonameId": 1814826,
          "feature": "ADM3"
        },
        {
          "id": "310116",
          "name": "金山区",
          "lat": 30.84234,
          "lon": 121.23048,
          "source": "GeoNames",
          "geonameId": 1805390,
          "feature": "ADM3"
        },
        {
          "id": "310117",
          "name": "松江区",
          "lat": 31.03443,
          "lon": 121.22326,
          "source": "GeoNames",
          "geonameId": 1794035,
          "feature": "PPLA3"
        },
        {
          "id": "310118",
          "name": "青浦区",
          "lat": 31.14967,
          "lon": 121.11588,
          "source": "GeoNames",
          "geonameId": 7845495,
          "feature": "PPLA3"
        },
        {
          "id": "310120",
          "name": "奉贤区",
          "lat": 30.92835,
          "lon": 121.58221,
          "source": "GeoNames",
          "geonameId": 1811193,
          "feature": "ADM3"
        },
        {
          "id": "310151",
          "name": "崇明区",
          "lat": 31.63134,
          "lon": 121.53378,
          "source": "GeoNames",
          "geonameId": 1814912,
          "feature": "ADM3"
        }
      ]
    },
    {
      "id": "32",
      "name": "江蘇省",
      "aliases": [
        "江苏省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "3201",
          "name": "南京市",
          "lat": 32.06167,
          "lon": 118.77778,
          "source": "GeoNames",
          "geonameId": 1799962,
          "feature": "PPLA"
        },
        {
          "id": "3202",
          "name": "无锡市",
          "lat": 31.56887,
          "lon": 120.28857,
          "source": "GeoNames",
          "geonameId": 1790923,
          "feature": "PPLA2"
        },
        {
          "id": "3203",
          "name": "徐州市",
          "lat": 34.20442,
          "lon": 117.28386,
          "source": "GeoNames",
          "geonameId": 10630003,
          "feature": "PPLA2"
        },
        {
          "id": "3204",
          "name": "常州市",
          "lat": 31.77359,
          "lon": 119.95401,
          "source": "GeoNames",
          "geonameId": 1815456,
          "feature": "PPLA2"
        },
        {
          "id": "3205",
          "name": "苏州市",
          "lat": 31.30408,
          "lon": 120.59538,
          "source": "GeoNames",
          "geonameId": 1886760,
          "feature": "PPLA2"
        },
        {
          "id": "3206",
          "name": "南通市",
          "lat": 32.03028,
          "lon": 120.87472,
          "source": "GeoNames",
          "geonameId": 1799722,
          "feature": "PPLA2"
        },
        {
          "id": "3207",
          "name": "连云港市",
          "lat": 34.59845,
          "lon": 119.21556,
          "source": "GeoNames",
          "geonameId": 10859300,
          "feature": "PPLA2"
        },
        {
          "id": "3208",
          "name": "淮安市",
          "lat": 33.31162,
          "lon": 119.04559,
          "source": "GeoNames",
          "geonameId": 1807649,
          "feature": "ADM2"
        },
        {
          "id": "3209",
          "name": "盐城市",
          "lat": 33.3575,
          "lon": 120.1573,
          "source": "GeoNames",
          "geonameId": 1787746,
          "feature": "PPLA2"
        },
        {
          "id": "3210",
          "name": "扬州市",
          "lat": 32.73198,
          "lon": 119.52527,
          "source": "GeoNames",
          "geonameId": 1787226,
          "feature": "ADM2"
        },
        {
          "id": "3211",
          "name": "镇江市",
          "lat": 32.21086,
          "lon": 119.45508,
          "source": "GeoNames",
          "geonameId": 1784642,
          "feature": "PPLA2"
        },
        {
          "id": "3212",
          "name": "泰州市",
          "lat": 32.56505,
          "lon": 120.09398,
          "source": "GeoNames",
          "geonameId": 1793502,
          "feature": "ADM2"
        },
        {
          "id": "3213",
          "name": "宿迁市",
          "lat": 33.94917,
          "lon": 118.29583,
          "source": "GeoNames",
          "geonameId": 1793771,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "33",
      "name": "浙江省",
      "aliases": [
        "浙江省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "3301",
          "name": "杭州市",
          "lat": 30.29365,
          "lon": 120.16142,
          "source": "GeoNames",
          "geonameId": 1808926,
          "feature": "PPLA"
        },
        {
          "id": "3302",
          "name": "宁波市",
          "lat": 29.87819,
          "lon": 121.54945,
          "source": "GeoNames",
          "geonameId": 1799397,
          "feature": "PPLA2"
        },
        {
          "id": "3303",
          "name": "温州市",
          "lat": 27.81496,
          "lon": 120.48519,
          "source": "GeoNames",
          "geonameId": 1791385,
          "feature": "ADM2"
        },
        {
          "id": "3304",
          "name": "嘉兴市",
          "lat": 30.7522,
          "lon": 120.75,
          "source": "GeoNames",
          "geonameId": 1805953,
          "feature": "PPLA2"
        },
        {
          "id": "3305",
          "name": "湖州市",
          "lat": 30.8703,
          "lon": 120.0933,
          "source": "GeoNames",
          "geonameId": 1806535,
          "feature": "PPLA2"
        },
        {
          "id": "3306",
          "name": "绍兴市",
          "lat": 29.70167,
          "lon": 120.6,
          "source": "GeoNames",
          "geonameId": 1795854,
          "feature": "ADM2"
        },
        {
          "id": "3307",
          "name": "金华市",
          "lat": 29.10678,
          "lon": 119.64421,
          "source": "GeoNames",
          "geonameId": 1805528,
          "feature": "PPLA2"
        },
        {
          "id": "3308",
          "name": "衢州市",
          "lat": 28.94273,
          "lon": 118.87185,
          "source": "GeoNames",
          "geonameId": 1797262,
          "feature": "ADM2"
        },
        {
          "id": "3309",
          "name": "舟山市",
          "lat": 30.02479,
          "lon": 122.21939,
          "source": "GeoNames",
          "geonameId": 1784107,
          "feature": "ADM2"
        },
        {
          "id": "3310",
          "name": "台州市",
          "lat": 28.66266,
          "lon": 121.43312,
          "source": "GeoNames",
          "geonameId": 8400694,
          "feature": "PPLA2"
        },
        {
          "id": "3311",
          "name": "丽水市",
          "lat": 28.46042,
          "lon": 119.91029,
          "source": "GeoNames",
          "geonameId": 1803245,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "34",
      "name": "安徽省",
      "aliases": [
        "安徽省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "3401",
          "name": "合肥市",
          "lat": 31.86389,
          "lon": 117.28083,
          "source": "GeoNames",
          "geonameId": 1808722,
          "feature": "PPLA"
        },
        {
          "id": "3402",
          "name": "芜湖市",
          "lat": 31.35259,
          "lon": 118.42947,
          "source": "GeoNames",
          "geonameId": 1791236,
          "feature": "PPLA2"
        },
        {
          "id": "3403",
          "name": "蚌埠市",
          "lat": 33.14786,
          "lon": 117.43558,
          "source": "GeoNames",
          "geonameId": 1816439,
          "feature": "ADM2"
        },
        {
          "id": "3404",
          "name": "淮南市",
          "lat": 32.73824,
          "lon": 116.78813,
          "source": "GeoNames",
          "geonameId": 1807680,
          "feature": "ADM2"
        },
        {
          "id": "3405",
          "name": "马鞍山市",
          "lat": 31.68579,
          "lon": 118.51008,
          "source": "GeoNames",
          "geonameId": 1801620,
          "feature": "PPLA2"
        },
        {
          "id": "3406",
          "name": "淮北市",
          "lat": 33.97444,
          "lon": 116.79167,
          "source": "GeoNames",
          "geonameId": 1807700,
          "feature": "PPLA2"
        },
        {
          "id": "3407",
          "name": "铜陵市",
          "lat": 30.93323,
          "lon": 117.90207,
          "source": "GeoNames",
          "geonameId": 1792619,
          "feature": "ADM2"
        },
        {
          "id": "3408",
          "name": "安庆市",
          "lat": 30.51365,
          "lon": 117.04723,
          "source": "GeoNames",
          "geonameId": 1817993,
          "feature": "PPLA2"
        },
        {
          "id": "3410",
          "name": "黄山市",
          "lat": 29.89195,
          "lon": 118.10553,
          "source": "GeoNames",
          "geonameId": 1806775,
          "feature": "ADM2"
        },
        {
          "id": "3411",
          "name": "滁州市",
          "lat": 32.32194,
          "lon": 118.29778,
          "source": "GeoNames",
          "geonameId": 1814757,
          "feature": "PPLA2"
        },
        {
          "id": "3412",
          "name": "阜阳市",
          "lat": 32.9,
          "lon": 115.81667,
          "source": "GeoNames",
          "geonameId": 1810845,
          "feature": "PPLA2"
        },
        {
          "id": "3413",
          "name": "宿州市",
          "lat": 33.63611,
          "lon": 116.97889,
          "source": "GeoNames",
          "geonameId": 1793743,
          "feature": "PPLA2"
        },
        {
          "id": "3415",
          "name": "六安市",
          "lat": 31.73561,
          "lon": 116.51688,
          "source": "GeoNames",
          "geonameId": 1802206,
          "feature": "PPLA2"
        },
        {
          "id": "3416",
          "name": "亳州市",
          "lat": 33.87722,
          "lon": 115.77028,
          "source": "GeoNames",
          "geonameId": 1816234,
          "feature": "PPLA2"
        },
        {
          "id": "3417",
          "name": "池州市",
          "lat": 30.66134,
          "lon": 117.47783,
          "source": "GeoNames",
          "geonameId": 1814934,
          "feature": "PPLA2"
        },
        {
          "id": "3418",
          "name": "宣城市",
          "lat": 30.9525,
          "lon": 118.75528,
          "source": "GeoNames",
          "geonameId": 1788081,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "35",
      "name": "福建省",
      "aliases": [
        "福建省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "3501",
          "name": "福州市",
          "lat": 26.06139,
          "lon": 119.30611,
          "source": "GeoNames",
          "geonameId": 1810821,
          "feature": "PPLA"
        },
        {
          "id": "3502",
          "name": "厦门市",
          "lat": 24.70209,
          "lon": 118.11566,
          "source": "GeoNames",
          "geonameId": 1790638,
          "feature": "ADM2"
        },
        {
          "id": "3503",
          "name": "莆田市",
          "lat": 25.43944,
          "lon": 119.01028,
          "source": "GeoNames",
          "geonameId": 1798449,
          "feature": "PPLA2"
        },
        {
          "id": "3504",
          "name": "三明市",
          "lat": 26.24861,
          "lon": 117.61861,
          "source": "GeoNames",
          "geonameId": 1796663,
          "feature": "PPLA2"
        },
        {
          "id": "3505",
          "name": "泉州市",
          "lat": 24.91389,
          "lon": 118.58583,
          "source": "GeoNames",
          "geonameId": 1797353,
          "feature": "PPLA2"
        },
        {
          "id": "3506",
          "name": "漳州市",
          "lat": 24.51333,
          "lon": 117.65556,
          "source": "GeoNames",
          "geonameId": 1785018,
          "feature": "PPLA2"
        },
        {
          "id": "3507",
          "name": "南平市",
          "lat": 26.645,
          "lon": 118.17361,
          "source": "GeoNames",
          "geonameId": 1799846,
          "feature": "PPLA2"
        },
        {
          "id": "3508",
          "name": "龙岩市",
          "lat": 25.07485,
          "lon": 117.01775,
          "source": "GeoNames",
          "geonameId": 1802276,
          "feature": "PPLA2"
        },
        {
          "id": "3509",
          "name": "宁德市",
          "lat": 26.66167,
          "lon": 119.52278,
          "source": "GeoNames",
          "geonameId": 1806097,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "36",
      "name": "江西省",
      "aliases": [
        "江西省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "3601",
          "name": "南昌市",
          "lat": 28.68396,
          "lon": 115.85306,
          "source": "GeoNames",
          "geonameId": 1800163,
          "feature": "PPLA"
        },
        {
          "id": "3602",
          "name": "景德镇市",
          "lat": 29.2947,
          "lon": 117.20789,
          "source": "GeoNames",
          "geonameId": 1805680,
          "feature": "PPLA2"
        },
        {
          "id": "3603",
          "name": "萍乡市",
          "lat": 27.61672,
          "lon": 113.85353,
          "source": "GeoNames",
          "geonameId": 1798654,
          "feature": "PPLA2"
        },
        {
          "id": "3604",
          "name": "九江市",
          "lat": 29.70475,
          "lon": 116.00206,
          "source": "GeoNames",
          "geonameId": 1805179,
          "feature": "PPLA2"
        },
        {
          "id": "3605",
          "name": "新余市",
          "lat": 27.80429,
          "lon": 114.93335,
          "source": "GeoNames",
          "geonameId": 1788508,
          "feature": "PPLA2"
        },
        {
          "id": "3606",
          "name": "鹰潭市",
          "lat": 28.23333,
          "lon": 117.0,
          "source": "GeoNames",
          "geonameId": 1786577,
          "feature": "PPLA2"
        },
        {
          "id": "3607",
          "name": "赣州市",
          "lat": 25.84664,
          "lon": 114.9326,
          "source": "GeoNames",
          "geonameId": 1810638,
          "feature": "PPLA2"
        },
        {
          "id": "3608",
          "name": "吉安市",
          "lat": 27.11716,
          "lon": 114.97927,
          "source": "GeoNames",
          "geonameId": 1806445,
          "feature": "PPLA2"
        },
        {
          "id": "3609",
          "name": "宜春市",
          "lat": 27.83333,
          "lon": 114.4,
          "source": "GeoNames",
          "geonameId": 1786746,
          "feature": "PPLA2"
        },
        {
          "id": "3610",
          "name": "抚州市",
          "lat": 27.95999,
          "lon": 116.33333,
          "source": "GeoNames",
          "geonameId": 1810820,
          "feature": "PPLA2"
        },
        {
          "id": "3611",
          "name": "上饶市",
          "lat": 28.45179,
          "lon": 117.94287,
          "source": "GeoNames",
          "geonameId": 1787858,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "37",
      "name": "山東省",
      "aliases": [
        "山东省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "3701",
          "name": "济南市",
          "lat": 36.66833,
          "lon": 116.99722,
          "source": "GeoNames",
          "geonameId": 1805753,
          "feature": "PPLA"
        },
        {
          "id": "3702",
          "name": "青岛市",
          "lat": 36.06488,
          "lon": 120.38042,
          "source": "GeoNames",
          "geonameId": 1797929,
          "feature": "PPLA2"
        },
        {
          "id": "3703",
          "name": "淄博市",
          "lat": 36.65028,
          "lon": 118.00167,
          "source": "GeoNames",
          "geonameId": 1783751,
          "feature": "ADM2"
        },
        {
          "id": "3704",
          "name": "枣庄市",
          "lat": 34.93417,
          "lon": 117.41083,
          "source": "GeoNames",
          "geonameId": 1785450,
          "feature": "ADM2"
        },
        {
          "id": "3705",
          "name": "东营市",
          "lat": 37.46271,
          "lon": 118.49165,
          "source": "GeoNames",
          "geonameId": 1812101,
          "feature": "PPLA2"
        },
        {
          "id": "3706",
          "name": "烟台市",
          "lat": 37.21696,
          "lon": 120.8153,
          "source": "GeoNames",
          "geonameId": 1787083,
          "feature": "ADM2"
        },
        {
          "id": "3707",
          "name": "潍坊市",
          "lat": 36.62583,
          "lon": 119.0625,
          "source": "GeoNames",
          "geonameId": 1791680,
          "feature": "ADM2"
        },
        {
          "id": "3708",
          "name": "济宁市",
          "lat": 35.48028,
          "lon": 116.73389,
          "source": "GeoNames",
          "geonameId": 1805517,
          "feature": "ADM2"
        },
        {
          "id": "3709",
          "name": "泰安市",
          "lat": 36.18528,
          "lon": 117.12,
          "source": "GeoNames",
          "geonameId": 1793724,
          "feature": "PPLA2"
        },
        {
          "id": "3710",
          "name": "威海市",
          "lat": 37.50914,
          "lon": 122.11356,
          "source": "GeoNames",
          "geonameId": 1791673,
          "feature": "PPLA2"
        },
        {
          "id": "3711",
          "name": "日照市",
          "lat": 35.41414,
          "lon": 119.52908,
          "source": "GeoNames",
          "geonameId": 9072919,
          "feature": "PPLA2"
        },
        {
          "id": "3713",
          "name": "临沂市",
          "lat": 35.06306,
          "lon": 118.34278,
          "source": "GeoNames",
          "geonameId": 1803318,
          "feature": "PPLA2"
        },
        {
          "id": "3714",
          "name": "德州市",
          "lat": 37.44661,
          "lon": 116.36706,
          "source": "GeoNames",
          "geonameId": 1812955,
          "feature": "PPLA2"
        },
        {
          "id": "3715",
          "name": "聊城市",
          "lat": 36.45064,
          "lon": 116.00247,
          "source": "GeoNames",
          "geonameId": 1803834,
          "feature": "PPLA2"
        },
        {
          "id": "3716",
          "name": "滨州市",
          "lat": 37.36667,
          "lon": 118.01667,
          "source": "GeoNames",
          "geonameId": 1816336,
          "feature": "PPLA2"
        },
        {
          "id": "3717",
          "name": "菏泽市",
          "lat": 35.23929,
          "lon": 115.47358,
          "source": "GeoNames",
          "geonameId": 1808198,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "41",
      "name": "河南省",
      "aliases": [
        "河南省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "4101",
          "name": "郑州市",
          "lat": 34.75778,
          "lon": 113.64861,
          "source": "GeoNames",
          "geonameId": 1784658,
          "feature": "PPLA"
        },
        {
          "id": "4102",
          "name": "开封市",
          "lat": 34.61521,
          "lon": 114.58848,
          "source": "GeoNames",
          "geonameId": 1804878,
          "feature": "ADM2"
        },
        {
          "id": "4103",
          "name": "洛阳市",
          "lat": 34.67345,
          "lon": 112.43684,
          "source": "GeoNames",
          "geonameId": 1801792,
          "feature": "PPLA2"
        },
        {
          "id": "4104",
          "name": "平顶山市",
          "lat": 33.73091,
          "lon": 113.31554,
          "source": "GeoNames",
          "geonameId": 1798827,
          "feature": "PPLA2"
        },
        {
          "id": "4105",
          "name": "安阳市",
          "lat": 36.096,
          "lon": 114.38278,
          "source": "GeoNames",
          "geonameId": 1785294,
          "feature": "PPLA2"
        },
        {
          "id": "4106",
          "name": "鹤壁市",
          "lat": 35.73231,
          "lon": 114.28616,
          "source": "GeoNames",
          "geonameId": 1808770,
          "feature": "PPLA2"
        },
        {
          "id": "4107",
          "name": "新乡市",
          "lat": 35.19033,
          "lon": 113.80151,
          "source": "GeoNames",
          "geonameId": 1788572,
          "feature": "PPLA2"
        },
        {
          "id": "4108",
          "name": "焦作市",
          "lat": 35.23925,
          "lon": 113.23914,
          "source": "GeoNames",
          "geonameId": 1805987,
          "feature": "PPLA2"
        },
        {
          "id": "4109",
          "name": "濮阳市",
          "lat": 35.75641,
          "lon": 115.04363,
          "source": "GeoNames",
          "geonameId": 9181182,
          "feature": "PPLA2"
        },
        {
          "id": "4110",
          "name": "许昌市",
          "lat": 34.03189,
          "lon": 113.86299,
          "source": "GeoNames",
          "geonameId": 1788046,
          "feature": "PPLA2"
        },
        {
          "id": "4111",
          "name": "漯河市",
          "lat": 33.57424,
          "lon": 114.03261,
          "source": "GeoNames",
          "geonameId": 1801934,
          "feature": "PPLA2"
        },
        {
          "id": "4112",
          "name": "三门峡市",
          "lat": 34.36292,
          "lon": 111.10668,
          "source": "GeoNames",
          "geonameId": 1796667,
          "feature": "ADM2"
        },
        {
          "id": "4113",
          "name": "南阳市",
          "lat": 33.00524,
          "lon": 112.54659,
          "source": "GeoNames",
          "geonameId": 1799629,
          "feature": "PPLA2"
        },
        {
          "id": "4114",
          "name": "商丘市",
          "lat": 34.4143,
          "lon": 115.65613,
          "source": "GeoNames",
          "geonameId": 1796134,
          "feature": "PPLA2"
        },
        {
          "id": "4115",
          "name": "信阳市",
          "lat": 32.03963,
          "lon": 114.95297,
          "source": "GeoNames",
          "geonameId": 1788527,
          "feature": "ADM2"
        },
        {
          "id": "4116",
          "name": "周口市",
          "lat": 33.61473,
          "lon": 114.64986,
          "source": "GeoNames",
          "geonameId": 1784130,
          "feature": "PPLA2"
        },
        {
          "id": "4117",
          "name": "驻马店市",
          "lat": 32.98385,
          "lon": 114.02586,
          "source": "GeoNames",
          "geonameId": 1783873,
          "feature": "PPLA2"
        },
        {
          "id": "419001",
          "name": "济源市",
          "lat": 35.08912,
          "lon": 112.58815,
          "source": "GeoNames",
          "geonameId": 1805012,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "42",
      "name": "湖北省",
      "aliases": [
        "湖北省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "4201",
          "name": "武汉市",
          "lat": 30.58333,
          "lon": 114.26667,
          "source": "GeoNames",
          "geonameId": 1791247,
          "feature": "PPLA"
        },
        {
          "id": "4202",
          "name": "黄石市",
          "lat": 30.24706,
          "lon": 115.04814,
          "source": "GeoNames",
          "geonameId": 1807234,
          "feature": "PPLA2"
        },
        {
          "id": "4203",
          "name": "十堰市",
          "lat": 32.6475,
          "lon": 110.77806,
          "source": "GeoNames",
          "geonameId": 1794903,
          "feature": "PPLA2"
        },
        {
          "id": "4205",
          "name": "宜昌市",
          "lat": 30.71444,
          "lon": 111.28472,
          "source": "GeoNames",
          "geonameId": 1786764,
          "feature": "PPLA2"
        },
        {
          "id": "4206",
          "name": "襄阳市",
          "lat": 32.0422,
          "lon": 112.14479,
          "source": "GeoNames",
          "geonameId": 1790587,
          "feature": "PPLA2"
        },
        {
          "id": "4207",
          "name": "鄂州市",
          "lat": 30.48832,
          "lon": 114.77979,
          "source": "GeoNames",
          "geonameId": 1811618,
          "feature": "ADM2"
        },
        {
          "id": "4208",
          "name": "荆门市",
          "lat": 31.03361,
          "lon": 112.20472,
          "source": "GeoNames",
          "geonameId": 1805611,
          "feature": "PPLA2"
        },
        {
          "id": "4209",
          "name": "孝感市",
          "lat": 30.92689,
          "lon": 113.92221,
          "source": "GeoNames",
          "geonameId": 1790254,
          "feature": "PPLA2"
        },
        {
          "id": "4210",
          "name": "荆州市",
          "lat": 30.35028,
          "lon": 112.19028,
          "source": "GeoNames",
          "geonameId": 1805540,
          "feature": "PPLA2"
        },
        {
          "id": "4211",
          "name": "黄冈市",
          "lat": 30.39607,
          "lon": 114.88655,
          "source": "GeoNames",
          "geonameId": 6642286,
          "feature": "PPLA2"
        },
        {
          "id": "4212",
          "name": "咸宁市",
          "lat": 29.84347,
          "lon": 114.32201,
          "source": "GeoNames",
          "geonameId": 1790396,
          "feature": "PPLA2"
        },
        {
          "id": "4213",
          "name": "随州市",
          "lat": 31.71111,
          "lon": 113.36306,
          "source": "GeoNames",
          "geonameId": 1793879,
          "feature": "PPLA2"
        },
        {
          "id": "4228",
          "name": "恩施土家族苗族自治州",
          "lat": 30.3,
          "lon": 109.48333,
          "source": "GeoNames",
          "geonameId": 1811720,
          "feature": "PPLA2"
        },
        {
          "id": "429004",
          "name": "仙桃市",
          "lat": 30.3243,
          "lon": 113.41889,
          "source": "GeoNames",
          "geonameId": 1790370,
          "feature": "ADM3"
        },
        {
          "id": "429005",
          "name": "潜江市",
          "lat": 30.35527,
          "lon": 112.79923,
          "source": "GeoNames",
          "geonameId": 1798313,
          "feature": "ADM3"
        },
        {
          "id": "429006",
          "name": "天门市",
          "lat": 30.67361,
          "lon": 113.14486,
          "source": "GeoNames",
          "geonameId": 1792925,
          "feature": "ADM3"
        },
        {
          "id": "429021",
          "name": "神农架林区",
          "lat": 31.58339,
          "lon": 110.4972,
          "source": "GeoNames",
          "geonameId": 1795614,
          "feature": "ADM2"
        }
      ]
    },
    {
      "id": "43",
      "name": "湖南省",
      "aliases": [
        "湖南省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "4301",
          "name": "长沙市",
          "lat": 28.19874,
          "lon": 112.97087,
          "source": "GeoNames",
          "geonameId": 1815577,
          "feature": "PPLA"
        },
        {
          "id": "4302",
          "name": "株洲市",
          "lat": 27.83333,
          "lon": 113.15,
          "source": "GeoNames",
          "geonameId": 1783763,
          "feature": "PPLA2"
        },
        {
          "id": "4303",
          "name": "湘潭市",
          "lat": 27.85,
          "lon": 112.9,
          "source": "GeoNames",
          "geonameId": 1790492,
          "feature": "PPLA2"
        },
        {
          "id": "4304",
          "name": "衡阳市",
          "lat": 26.76314,
          "lon": 112.62835,
          "source": "GeoNames",
          "geonameId": 1808369,
          "feature": "ADM2"
        },
        {
          "id": "4305",
          "name": "邵阳市",
          "lat": 27.23818,
          "lon": 111.46214,
          "source": "GeoNames",
          "geonameId": 1816920,
          "feature": "PPLA2"
        },
        {
          "id": "4306",
          "name": "岳阳市",
          "lat": 29.36778,
          "lon": 113.12019,
          "source": "GeoNames",
          "geonameId": 13457912,
          "feature": "PPLA2"
        },
        {
          "id": "4307",
          "name": "常德市",
          "lat": 29.32184,
          "lon": 111.61236,
          "source": "GeoNames",
          "geonameId": 1815761,
          "feature": "ADM2"
        },
        {
          "id": "4308",
          "name": "张家界市",
          "lat": 29.12944,
          "lon": 110.47833,
          "source": "GeoNames",
          "geonameId": 1813171,
          "feature": "PPLA2"
        },
        {
          "id": "4309",
          "name": "益阳市",
          "lat": 28.56938,
          "lon": 112.34733,
          "source": "GeoNames",
          "geonameId": 1808316,
          "feature": "PPLA2"
        },
        {
          "id": "4310",
          "name": "郴州市",
          "lat": 25.8,
          "lon": 113.03333,
          "source": "GeoNames",
          "geonameId": 1815059,
          "feature": "PPLA2"
        },
        {
          "id": "4311",
          "name": "永州市",
          "lat": 26.42389,
          "lon": 111.61306,
          "source": "GeoNames",
          "geonameId": 1786217,
          "feature": "PPLA2"
        },
        {
          "id": "4312",
          "name": "怀化市",
          "lat": 27.56337,
          "lon": 110.00404,
          "source": "GeoNames",
          "geonameId": 1807689,
          "feature": "PPLA2"
        },
        {
          "id": "4313",
          "name": "娄底市",
          "lat": 27.73444,
          "lon": 111.99444,
          "source": "GeoNames",
          "geonameId": 1802238,
          "feature": "PPLA2"
        },
        {
          "id": "4331",
          "name": "湘西土家族苗族自治州",
          "lat": 28.31925,
          "lon": 109.73346,
          "source": "GeoNames",
          "geonameId": 1805270,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "44",
      "name": "廣東省",
      "aliases": [
        "广东省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "4401",
          "name": "广州市",
          "lat": 23.11667,
          "lon": 113.25,
          "source": "GeoNames",
          "geonameId": 1809858,
          "feature": "PPLA"
        },
        {
          "id": "4402",
          "name": "韶关市",
          "lat": 24.8,
          "lon": 113.58333,
          "source": "GeoNames",
          "geonameId": 1795874,
          "feature": "PPLA2"
        },
        {
          "id": "4403",
          "name": "深圳市",
          "lat": 22.54554,
          "lon": 114.0683,
          "source": "GeoNames",
          "geonameId": 1795565,
          "feature": "PPLA2"
        },
        {
          "id": "4404",
          "name": "珠海市",
          "lat": 22.27694,
          "lon": 113.56778,
          "source": "GeoNames",
          "geonameId": 1790437,
          "feature": "PPLA2"
        },
        {
          "id": "4405",
          "name": "汕头市",
          "lat": 23.35489,
          "lon": 116.67876,
          "source": "GeoNames",
          "geonameId": 1795940,
          "feature": "PPLA2"
        },
        {
          "id": "4406",
          "name": "佛山市",
          "lat": 23.02677,
          "lon": 113.13148,
          "source": "GeoNames",
          "geonameId": 1811103,
          "feature": "PPLA2"
        },
        {
          "id": "4407",
          "name": "江门市",
          "lat": 22.58333,
          "lon": 113.08333,
          "source": "GeoNames",
          "geonameId": 1806299,
          "feature": "PPLA2"
        },
        {
          "id": "4408",
          "name": "湛江市",
          "lat": 21.23391,
          "lon": 110.38749,
          "source": "GeoNames",
          "geonameId": 1784990,
          "feature": "PPLA2"
        },
        {
          "id": "4409",
          "name": "茂名市",
          "lat": 21.66625,
          "lon": 110.91364,
          "source": "GeoNames",
          "geonameId": 1801180,
          "feature": "PPLA2"
        },
        {
          "id": "4412",
          "name": "肇庆市",
          "lat": 23.04893,
          "lon": 112.46091,
          "source": "GeoNames",
          "geonameId": 1784853,
          "feature": "PPLA2"
        },
        {
          "id": "4413",
          "name": "惠州市",
          "lat": 23.11147,
          "lon": 114.41523,
          "source": "GeoNames",
          "geonameId": 1806776,
          "feature": "PPLA2"
        },
        {
          "id": "4414",
          "name": "梅州市",
          "lat": 24.28859,
          "lon": 116.11768,
          "source": "GeoNames",
          "geonameId": 1800779,
          "feature": "PPLA2"
        },
        {
          "id": "4415",
          "name": "汕尾市",
          "lat": 22.78199,
          "lon": 115.3475,
          "source": "GeoNames",
          "geonameId": 1795928,
          "feature": "PPLA2"
        },
        {
          "id": "4416",
          "name": "河源市",
          "lat": 23.73333,
          "lon": 114.68333,
          "source": "GeoNames",
          "geonameId": 1786112,
          "feature": "PPLA2"
        },
        {
          "id": "4417",
          "name": "阳江市",
          "lat": 21.85563,
          "lon": 111.96272,
          "source": "GeoNames",
          "geonameId": 1806408,
          "feature": "PPLA2"
        },
        {
          "id": "4418",
          "name": "清远市",
          "lat": 23.7,
          "lon": 113.03333,
          "source": "GeoNames",
          "geonameId": 1797945,
          "feature": "PPLA2"
        },
        {
          "id": "4419",
          "name": "东莞市",
          "lat": 23.01797,
          "lon": 113.74866,
          "source": "GeoNames",
          "geonameId": 1812545,
          "feature": "PPLA2"
        },
        {
          "id": "4420",
          "name": "中山市",
          "lat": 22.52306,
          "lon": 113.37912,
          "source": "GeoNames",
          "geonameId": 6986104,
          "feature": "PPLA2"
        },
        {
          "id": "4451",
          "name": "潮州市",
          "lat": 23.65396,
          "lon": 116.62262,
          "source": "GeoNames",
          "geonameId": 1815395,
          "feature": "PPLA2"
        },
        {
          "id": "4452",
          "name": "揭阳市",
          "lat": 23.5418,
          "lon": 116.36581,
          "source": "GeoNames",
          "geonameId": 1797121,
          "feature": "PPLA2"
        },
        {
          "id": "4453",
          "name": "云浮市",
          "lat": 22.92787,
          "lon": 112.03809,
          "source": "GeoNames",
          "geonameId": 1785725,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "45",
      "name": "廣西壯族自治區",
      "aliases": [
        "广西壮族自治区"
      ],
      "kind": "autonomous",
      "cities": [
        {
          "id": "4501",
          "name": "南宁市",
          "lat": 22.81667,
          "lon": 108.31667,
          "source": "GeoNames",
          "geonameId": 1799869,
          "feature": "PPLA"
        },
        {
          "id": "4502",
          "name": "柳州市",
          "lat": 24.32405,
          "lon": 109.40698,
          "source": "GeoNames",
          "geonameId": 1803300,
          "feature": "PPLA2"
        },
        {
          "id": "4503",
          "name": "桂林市",
          "lat": 25.28022,
          "lon": 110.29639,
          "source": "GeoNames",
          "geonameId": 1809498,
          "feature": "PPLA2"
        },
        {
          "id": "4504",
          "name": "梧州市",
          "lat": 23.48054,
          "lon": 111.28848,
          "source": "GeoNames",
          "geonameId": 1790840,
          "feature": "PPLA2"
        },
        {
          "id": "4505",
          "name": "北海市",
          "lat": 21.48349,
          "lon": 109.11549,
          "source": "GeoNames",
          "geonameId": 1816705,
          "feature": "PPLA2"
        },
        {
          "id": "4506",
          "name": "防城港市",
          "lat": 21.76945,
          "lon": 108.35661,
          "source": "GeoNames",
          "geonameId": 12269572,
          "feature": "PPLA2"
        },
        {
          "id": "4507",
          "name": "钦州市",
          "lat": 21.98247,
          "lon": 108.65061,
          "source": "GeoNames",
          "geonameId": 1797551,
          "feature": "PPLA2"
        },
        {
          "id": "4508",
          "name": "贵港市",
          "lat": 23.11603,
          "lon": 109.59472,
          "source": "GeoNames",
          "geonameId": 1809532,
          "feature": "PPLA2"
        },
        {
          "id": "4509",
          "name": "玉林市",
          "lat": 22.65541,
          "lon": 110.17819,
          "source": "GeoNames",
          "geonameId": 12256566,
          "feature": "PPLA2"
        },
        {
          "id": "4510",
          "name": "百色市",
          "lat": 23.89013,
          "lon": 106.62684,
          "source": "GeoNames",
          "geonameId": 1816269,
          "feature": "PPLA2"
        },
        {
          "id": "4511",
          "name": "贺州市",
          "lat": 24.40357,
          "lon": 111.56675,
          "source": "GeoNames",
          "geonameId": 7576887,
          "feature": "PPLA2"
        },
        {
          "id": "4512",
          "name": "河池市",
          "lat": 24.69285,
          "lon": 108.08376,
          "source": "GeoNames",
          "geonameId": 12358476,
          "feature": "PPLA2"
        },
        {
          "id": "4513",
          "name": "来宾市",
          "lat": 23.74743,
          "lon": 109.22222,
          "source": "GeoNames",
          "geonameId": 1804609,
          "feature": "PPLA2"
        },
        {
          "id": "4514",
          "name": "崇左市",
          "lat": 22.38161,
          "lon": 107.3683,
          "source": "GeoNames",
          "geonameId": 12159964,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "46",
      "name": "海南省",
      "aliases": [
        "海南省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "4601",
          "name": "海口市",
          "lat": 20.03421,
          "lon": 110.34651,
          "source": "GeoNames",
          "geonameId": 1809078,
          "feature": "PPLA"
        },
        {
          "id": "4602",
          "name": "三亚市",
          "lat": 18.25435,
          "lon": 109.50947,
          "source": "GeoNames",
          "geonameId": 1796556,
          "feature": "PPLA2"
        },
        {
          "id": "4603",
          "name": "三沙市",
          "lat": 16.83912,
          "lon": 112.34064,
          "source": "GeoNames",
          "geonameId": 12382279,
          "feature": "PPLA2"
        },
        {
          "id": "4604",
          "name": "儋州市",
          "lat": 19.56889,
          "lon": 109.40444,
          "source": "GeoNames",
          "geonameId": 1813805,
          "feature": "ADM2"
        },
        {
          "id": "469001",
          "name": "五指山市",
          "lat": 18.78229,
          "lon": 109.5013,
          "source": "GeoNames",
          "geonameId": 1916012,
          "feature": "PPLA2"
        },
        {
          "id": "469002",
          "name": "琼海市",
          "lat": 19.2425,
          "lon": 110.46417,
          "source": "GeoNames",
          "geonameId": 1806488,
          "feature": "PPLA2"
        },
        {
          "id": "469005",
          "name": "文昌市",
          "lat": 19.55158,
          "lon": 110.80279,
          "source": "GeoNames",
          "geonameId": 1791544,
          "feature": "PPLA3"
        },
        {
          "id": "469006",
          "name": "万宁市",
          "lat": 18.79931,
          "lon": 110.3841,
          "source": "GeoNames",
          "geonameId": 1791779,
          "feature": "PPLA2"
        },
        {
          "id": "469007",
          "name": "东方市",
          "lat": 19.10267,
          "lon": 108.66565,
          "source": "GeoNames",
          "geonameId": 1816858,
          "feature": "PPLA3"
        },
        {
          "id": "469021",
          "name": "定安县",
          "lat": 19.67914,
          "lon": 110.36231,
          "source": "GeoNames",
          "geonameId": 1812826,
          "feature": "PPLA3"
        },
        {
          "id": "469022",
          "name": "屯昌县",
          "lat": 19.34194,
          "lon": 110.04667,
          "source": "GeoNames",
          "geonameId": 1792374,
          "feature": "ADM3"
        },
        {
          "id": "469023",
          "name": "澄迈县",
          "lat": 19.73782,
          "lon": 110.00928,
          "source": "GeoNames",
          "geonameId": 1805505,
          "feature": "PPLA3"
        },
        {
          "id": "469024",
          "name": "临高县",
          "lat": 19.90873,
          "lon": 109.68717,
          "source": "GeoNames",
          "geonameId": 1803560,
          "feature": "PPLA3"
        },
        {
          "id": "469025",
          "name": "白沙黎族自治县",
          "lat": 19.23056,
          "lon": 109.4475,
          "source": "GeoNames",
          "geonameId": 1787808,
          "feature": "PPLA3"
        },
        {
          "id": "469026",
          "name": "昌江黎族自治县",
          "lat": 19.25984,
          "lon": 109.04884,
          "source": "GeoNames",
          "geonameId": 1795192,
          "feature": "PPLA3"
        },
        {
          "id": "469027",
          "name": "乐东黎族自治县",
          "lat": 18.74789,
          "lon": 109.17328,
          "source": "GeoNames",
          "geonameId": 1816887,
          "feature": "PPLA3"
        },
        {
          "id": "469028",
          "name": "陵水黎族自治县",
          "lat": 18.50764,
          "lon": 110.02761,
          "source": "GeoNames",
          "geonameId": 7635189,
          "feature": "PPLA3"
        },
        {
          "id": "469029",
          "name": "保亭黎族苗族自治县",
          "lat": 18.64028,
          "lon": 109.69944,
          "source": "GeoNames",
          "geonameId": 1816904,
          "feature": "PPLA3"
        },
        {
          "id": "469030",
          "name": "琼中黎族苗族自治县",
          "lat": 19.03833,
          "lon": 109.84,
          "source": "GeoNames",
          "geonameId": 1786620,
          "feature": "PPLA3"
        }
      ]
    },
    {
      "id": "50",
      "name": "重慶市",
      "aliases": [
        "重庆市"
      ],
      "kind": "municipality",
      "cities": [
        {
          "id": "500101",
          "name": "万州区",
          "lat": 30.76451,
          "lon": 108.39586,
          "source": "GeoNames",
          "geonameId": 12358576,
          "feature": "PPLA3"
        },
        {
          "id": "500102",
          "name": "涪陵区",
          "lat": 29.70317,
          "lon": 107.39521,
          "source": "GeoNames",
          "geonameId": 8416218,
          "feature": "PPLA3"
        },
        {
          "id": "500103",
          "name": "渝中区",
          "lat": 29.55208,
          "lon": 106.53814,
          "source": "GeoNames",
          "geonameId": 1816835,
          "feature": "ADM3"
        },
        {
          "id": "500104",
          "name": "大渡口区",
          "lat": 29.486,
          "lon": 106.47861,
          "source": "GeoNames",
          "geonameId": 1814460,
          "feature": "PPLA3"
        },
        {
          "id": "500105",
          "name": "江北区",
          "lat": 29.60248,
          "lon": 106.57055,
          "source": "GeoNames",
          "geonameId": 1814661,
          "feature": "PPLA3"
        },
        {
          "id": "500106",
          "name": "沙坪坝区",
          "lat": 29.63286,
          "lon": 106.36708,
          "source": "GeoNames",
          "geonameId": 1942239,
          "feature": "ADM3"
        },
        {
          "id": "500107",
          "name": "九龙坡区",
          "lat": 29.50512,
          "lon": 106.50135,
          "source": "GeoNames",
          "geonameId": 1805144,
          "feature": "PPLA3"
        },
        {
          "id": "500108",
          "name": "南岸区",
          "lat": 29.54111,
          "lon": 106.58778,
          "source": "GeoNames",
          "geonameId": 1909734,
          "feature": "PPLA3"
        },
        {
          "id": "500109",
          "name": "北碚区",
          "lat": 29.83366,
          "lon": 106.41935,
          "source": "GeoNames",
          "geonameId": 1816528,
          "feature": "PPLA3"
        },
        {
          "id": "500110",
          "name": "綦江区",
          "lat": 28.89271,
          "lon": 106.6125,
          "source": "GeoNames",
          "geonameId": 1798038,
          "feature": "ADM3"
        },
        {
          "id": "500111",
          "name": "大足区",
          "lat": 29.70226,
          "lon": 105.72363,
          "source": "GeoNames",
          "geonameId": 8418585,
          "feature": "PPLA3"
        },
        {
          "id": "500112",
          "name": "渝北区",
          "lat": 29.71859,
          "lon": 106.62712,
          "source": "GeoNames",
          "geonameId": 8416931,
          "feature": "PPLA3"
        },
        {
          "id": "500113",
          "name": "巴南区",
          "lat": 29.37861,
          "lon": 106.54,
          "source": "GeoNames",
          "geonameId": 1909733,
          "feature": "PPLA3"
        },
        {
          "id": "500114",
          "name": "黔江区",
          "lat": 29.53284,
          "lon": 108.77478,
          "source": "GeoNames",
          "geonameId": 8408334,
          "feature": "PPLA3"
        },
        {
          "id": "500115",
          "name": "长寿区",
          "lat": 29.82587,
          "lon": 107.06019,
          "source": "GeoNames",
          "geonameId": 8416626,
          "feature": "PPLA3"
        },
        {
          "id": "500116",
          "name": "江津区",
          "lat": 29.28993,
          "lon": 106.25001,
          "source": "GeoNames",
          "geonameId": 1805798,
          "feature": "PPLA3"
        },
        {
          "id": "500117",
          "name": "合川区",
          "lat": 29.98497,
          "lon": 106.26529,
          "source": "GeoNames",
          "geonameId": 8417607,
          "feature": "PPLA3"
        },
        {
          "id": "500118",
          "name": "永川区",
          "lat": 29.35376,
          "lon": 105.89392,
          "source": "GeoNames",
          "geonameId": 1786378,
          "feature": "PPLA3"
        },
        {
          "id": "500119",
          "name": "南川区",
          "lat": 29.15201,
          "lon": 107.10335,
          "source": "GeoNames",
          "geonameId": 8544703,
          "feature": "PPLA3"
        },
        {
          "id": "500120",
          "name": "璧山区",
          "lat": 29.59491,
          "lon": 106.22476,
          "source": "GeoNames",
          "geonameId": 1816329,
          "feature": "PPLA3"
        },
        {
          "id": "500151",
          "name": "铜梁区",
          "lat": 29.84863,
          "lon": 106.05046,
          "source": "GeoNames",
          "geonameId": 1817848,
          "feature": "PPLA3"
        },
        {
          "id": "500152",
          "name": "潼南区",
          "lat": 30.1782,
          "lon": 105.82991,
          "source": "GeoNames",
          "geonameId": 1783700,
          "feature": "PPLA3"
        },
        {
          "id": "500153",
          "name": "荣昌区",
          "lat": 29.40499,
          "lon": 105.58827,
          "source": "GeoNames",
          "geonameId": 1815477,
          "feature": "PPLA3"
        },
        {
          "id": "500154",
          "name": "开州区",
          "lat": 31.16946,
          "lon": 108.4031,
          "source": "GeoNames",
          "geonameId": 1808950,
          "feature": "PPLA3"
        },
        {
          "id": "500155",
          "name": "梁平区",
          "lat": 30.66058,
          "lon": 107.71383,
          "source": "GeoNames",
          "geonameId": 1803993,
          "feature": "ADM3"
        },
        {
          "id": "500156",
          "name": "武隆区",
          "lat": 29.37537,
          "lon": 107.70421,
          "source": "GeoNames",
          "geonameId": 1791088,
          "feature": "ADM3"
        },
        {
          "id": "500229",
          "name": "城口县",
          "lat": 31.94856,
          "lon": 108.66073,
          "source": "GeoNames",
          "geonameId": 1810266,
          "feature": "PPLA3"
        },
        {
          "id": "500230",
          "name": "丰都县",
          "lat": 29.86864,
          "lon": 107.73027,
          "source": "GeoNames",
          "geonameId": 8406214,
          "feature": "PPLA3"
        },
        {
          "id": "500231",
          "name": "垫江县",
          "lat": 30.33355,
          "lon": 107.34545,
          "source": "GeoNames",
          "geonameId": 1809467,
          "feature": "PPLA3"
        },
        {
          "id": "500233",
          "name": "忠县",
          "lat": 30.29493,
          "lon": 108.03372,
          "source": "GeoNames",
          "geonameId": 1784199,
          "feature": "PPLA3"
        },
        {
          "id": "500235",
          "name": "云阳县",
          "lat": 30.92624,
          "lon": 108.71044,
          "source": "GeoNames",
          "geonameId": 1794681,
          "feature": "PPLA3"
        },
        {
          "id": "500236",
          "name": "奉节县",
          "lat": 31.01894,
          "lon": 109.45949,
          "source": "GeoNames",
          "geonameId": 1786395,
          "feature": "PPLA3"
        },
        {
          "id": "500237",
          "name": "巫山县",
          "lat": 31.07749,
          "lon": 109.87639,
          "source": "GeoNames",
          "geonameId": 1790920,
          "feature": "PPLA3"
        },
        {
          "id": "500238",
          "name": "巫溪县",
          "lat": 31.39798,
          "lon": 109.57063,
          "source": "GeoNames",
          "geonameId": 8397870,
          "feature": "PPLA3"
        },
        {
          "id": "500240",
          "name": "石柱土家族自治县",
          "lat": 29.9994,
          "lon": 108.10913,
          "source": "GeoNames",
          "geonameId": 1800175,
          "feature": "PPLA3"
        },
        {
          "id": "500241",
          "name": "秀山土家族苗族自治县",
          "lat": 28.45049,
          "lon": 108.98901,
          "source": "GeoNames",
          "geonameId": 1784393,
          "feature": "PPLA3"
        },
        {
          "id": "500242",
          "name": "酉阳土家族苗族自治县",
          "lat": 28.8466,
          "lon": 108.76416,
          "source": "GeoNames",
          "geonameId": 1784417,
          "feature": "PPLA3"
        },
        {
          "id": "500243",
          "name": "彭水苗族土家族自治县",
          "lat": 29.29524,
          "lon": 108.16132,
          "source": "GeoNames",
          "geonameId": 1808916,
          "feature": "PPLA3"
        }
      ]
    },
    {
      "id": "51",
      "name": "四川省",
      "aliases": [
        "四川省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "5101",
          "name": "成都市",
          "lat": 30.66667,
          "lon": 104.06667,
          "source": "GeoNames",
          "geonameId": 1815286,
          "feature": "PPLA"
        },
        {
          "id": "5103",
          "name": "自贡市",
          "lat": 29.28886,
          "lon": 104.69835,
          "source": "GeoNames",
          "geonameId": 1783744,
          "feature": "ADM2"
        },
        {
          "id": "5104",
          "name": "攀枝花市",
          "lat": 26.58509,
          "lon": 101.71276,
          "source": "GeoNames",
          "geonameId": 6929460,
          "feature": "PPLA2"
        },
        {
          "id": "5105",
          "name": "泸州市",
          "lat": 28.8903,
          "lon": 105.42575,
          "source": "GeoNames",
          "geonameId": 1801640,
          "feature": "PPLA2"
        },
        {
          "id": "5106",
          "name": "德阳市",
          "lat": 31.13019,
          "lon": 104.38198,
          "source": "GeoNames",
          "geonameId": 1812961,
          "feature": "PPLA2"
        },
        {
          "id": "5107",
          "name": "绵阳市",
          "lat": 31.91121,
          "lon": 104.75359,
          "source": "GeoNames",
          "geonameId": 1800626,
          "feature": "ADM2"
        },
        {
          "id": "5108",
          "name": "广元市",
          "lat": 32.44201,
          "lon": 105.823,
          "source": "GeoNames",
          "geonameId": 1806466,
          "feature": "PPLA2"
        },
        {
          "id": "5109",
          "name": "遂宁市",
          "lat": 30.63895,
          "lon": 105.46894,
          "source": "GeoNames",
          "geonameId": 6643374,
          "feature": "ADM2"
        },
        {
          "id": "5110",
          "name": "内江市",
          "lat": 29.65198,
          "lon": 104.86532,
          "source": "GeoNames",
          "geonameId": 1799490,
          "feature": "ADM2"
        },
        {
          "id": "5111",
          "name": "乐山市",
          "lat": 29.26268,
          "lon": 103.56336,
          "source": "GeoNames",
          "geonameId": 1804151,
          "feature": "ADM2"
        },
        {
          "id": "5113",
          "name": "南充市",
          "lat": 30.79508,
          "lon": 106.08473,
          "source": "GeoNames",
          "geonameId": 1800146,
          "feature": "PPLA2"
        },
        {
          "id": "5114",
          "name": "眉山市",
          "lat": 30.04392,
          "lon": 103.83696,
          "source": "GeoNames",
          "geonameId": 1800818,
          "feature": "PPLA2"
        },
        {
          "id": "5115",
          "name": "宜宾市",
          "lat": 28.58689,
          "lon": 104.71866,
          "source": "GeoNames",
          "geonameId": 1786769,
          "feature": "ADM2"
        },
        {
          "id": "5116",
          "name": "广安市",
          "lat": 30.47413,
          "lon": 106.63696,
          "source": "GeoNames",
          "geonameId": 1799194,
          "feature": "PPLA2"
        },
        {
          "id": "5117",
          "name": "达州市",
          "lat": 31.2106,
          "lon": 107.46308,
          "source": "GeoNames",
          "geonameId": 1813325,
          "feature": "PPLA2"
        },
        {
          "id": "5118",
          "name": "雅安市",
          "lat": 29.98521,
          "lon": 102.999,
          "source": "GeoNames",
          "geonameId": 1787816,
          "feature": "PPLA2"
        },
        {
          "id": "5119",
          "name": "巴中市",
          "lat": 31.8694,
          "lon": 106.74432,
          "source": "GeoNames",
          "geonameId": 11995100,
          "feature": "PPLA2"
        },
        {
          "id": "5120",
          "name": "资阳市",
          "lat": 30.12108,
          "lon": 104.64811,
          "source": "GeoNames",
          "geonameId": 1783683,
          "feature": "PPLA2"
        },
        {
          "id": "5132",
          "name": "阿坝藏族羌族自治州",
          "lat": 31.90059,
          "lon": 102.22092,
          "source": "GeoNames",
          "geonameId": 1816868,
          "feature": "PPLA2"
        },
        {
          "id": "5133",
          "name": "甘孜藏族自治州",
          "lat": 30.00222,
          "lon": 101.9569,
          "source": "GeoNames",
          "geonameId": 1802171,
          "feature": "PPLA2"
        },
        {
          "id": "5134",
          "name": "凉山彝族自治州",
          "lat": 27.89642,
          "lon": 102.26341,
          "source": "GeoNames",
          "geonameId": 1789647,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "52",
      "name": "貴州省",
      "aliases": [
        "贵州省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "5201",
          "name": "贵阳市",
          "lat": 26.58333,
          "lon": 106.71667,
          "source": "GeoNames",
          "geonameId": 1809461,
          "feature": "PPLA"
        },
        {
          "id": "5202",
          "name": "六盘水市",
          "lat": 26.24015,
          "lon": 104.75182,
          "source": "GeoNames",
          "geonameId": 1801764,
          "feature": "ADM2"
        },
        {
          "id": "5203",
          "name": "遵义市",
          "lat": 27.68667,
          "lon": 106.90722,
          "source": "GeoNames",
          "geonameId": 1783621,
          "feature": "PPLA2"
        },
        {
          "id": "5204",
          "name": "安顺市",
          "lat": 26.25,
          "lon": 105.93333,
          "source": "GeoNames",
          "geonameId": 1817968,
          "feature": "PPLA2"
        },
        {
          "id": "5205",
          "name": "毕节市",
          "lat": 27.30193,
          "lon": 105.28627,
          "source": "GeoNames",
          "geonameId": 1816373,
          "feature": "PPLA2"
        },
        {
          "id": "5206",
          "name": "铜仁市",
          "lat": 27.71722,
          "lon": 109.18528,
          "source": "GeoNames",
          "geonameId": 1792592,
          "feature": "PPLA2"
        },
        {
          "id": "5223",
          "name": "黔西南布依族苗族自治州",
          "lat": 25.38808,
          "lon": 105.3874,
          "source": "GeoNames",
          "geonameId": 1798226,
          "feature": "ADM2"
        },
        {
          "id": "5226",
          "name": "黔东南苗族侗族自治州",
          "lat": 26.58583,
          "lon": 107.97972,
          "source": "GeoNames",
          "geonameId": 1804866,
          "feature": "PPLA2"
        },
        {
          "id": "5227",
          "name": "黔南布依族苗族自治州",
          "lat": 26.06596,
          "lon": 107.11856,
          "source": "GeoNames",
          "geonameId": 1798280,
          "feature": "ADM2"
        }
      ]
    },
    {
      "id": "53",
      "name": "雲南省",
      "aliases": [
        "云南省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "5301",
          "name": "昆明市",
          "lat": 25.03889,
          "lon": 102.71833,
          "source": "GeoNames",
          "geonameId": 1804651,
          "feature": "PPLA"
        },
        {
          "id": "5303",
          "name": "曲靖市",
          "lat": 25.71993,
          "lon": 103.98613,
          "source": "GeoNames",
          "geonameId": 1797315,
          "feature": "ADM2"
        },
        {
          "id": "5304",
          "name": "玉溪市",
          "lat": 24.13073,
          "lon": 102.03299,
          "source": "GeoNames",
          "geonameId": 1785551,
          "feature": "ADM2"
        },
        {
          "id": "5305",
          "name": "保山市",
          "lat": 25.11626,
          "lon": 99.16366,
          "source": "GeoNames",
          "geonameId": 1281673,
          "feature": "PPLA2"
        },
        {
          "id": "5306",
          "name": "昭通市",
          "lat": 27.70447,
          "lon": 104.03865,
          "source": "GeoNames",
          "geonameId": 1784839,
          "feature": "ADM2"
        },
        {
          "id": "5307",
          "name": "丽江市",
          "lat": 26.86879,
          "lon": 100.22072,
          "source": "GeoNames",
          "geonameId": 1813253,
          "feature": "PPLA2"
        },
        {
          "id": "5308",
          "name": "普洱市",
          "lat": 22.82682,
          "lon": 100.98083,
          "source": "GeoNames",
          "geonameId": 1794208,
          "feature": "ADM2"
        },
        {
          "id": "5309",
          "name": "临沧市",
          "lat": 23.87972,
          "lon": 100.09455,
          "source": "GeoNames",
          "geonameId": 1803590,
          "feature": "PPLA2"
        },
        {
          "id": "5323",
          "name": "楚雄彝族自治州",
          "lat": 25.03639,
          "lon": 101.54556,
          "source": "GeoNames",
          "geonameId": 1814760,
          "feature": "PPLA2"
        },
        {
          "id": "5325",
          "name": "红河哈尼族彝族自治州",
          "lat": 23.36779,
          "lon": 103.38212,
          "source": "GeoNames",
          "geonameId": 13512502,
          "feature": "PPLA2"
        },
        {
          "id": "5326",
          "name": "文山壮族苗族自治州",
          "lat": 23.36306,
          "lon": 104.25047,
          "source": "GeoNames",
          "geonameId": 8505006,
          "feature": "PPLA2"
        },
        {
          "id": "5328",
          "name": "西双版纳傣族自治州",
          "lat": 22.00358,
          "lon": 101.00691,
          "source": "GeoNames",
          "geonameId": 1788323,
          "feature": "ADM2"
        },
        {
          "id": "5329",
          "name": "大理白族自治州",
          "lat": 25.58474,
          "lon": 100.21229,
          "source": "GeoNames",
          "geonameId": 1814093,
          "feature": "PPLA2"
        },
        {
          "id": "5331",
          "name": "德宏傣族景颇族自治州",
          "lat": 24.66347,
          "lon": 98.03964,
          "source": "GeoNames",
          "geonameId": 1281381,
          "feature": "ADM2"
        },
        {
          "id": "5333",
          "name": "怒江傈僳族自治州",
          "lat": 25.8232,
          "lon": 98.85853,
          "source": "GeoNames",
          "geonameId": 13512503,
          "feature": "PPLA2"
        },
        {
          "id": "5334",
          "name": "迪庆藏族自治州",
          "lat": 27.82511,
          "lon": 99.70779,
          "source": "GeoNames",
          "geonameId": 7910932,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "54",
      "name": "西藏自治區",
      "aliases": [
        "西藏自治区"
      ],
      "kind": "autonomous",
      "cities": [
        {
          "id": "5401",
          "name": "拉萨市",
          "lat": 29.65,
          "lon": 91.1,
          "source": "GeoNames",
          "geonameId": 1280737,
          "feature": "PPLA"
        },
        {
          "id": "5402",
          "name": "日喀则市",
          "lat": 29.25,
          "lon": 88.88333,
          "source": "GeoNames",
          "geonameId": 1279715,
          "feature": "PPLA2"
        },
        {
          "id": "5403",
          "name": "昌都市",
          "lat": 31.1304,
          "lon": 97.17982,
          "source": "GeoNames",
          "geonameId": 1280281,
          "feature": "PPLA2"
        },
        {
          "id": "5404",
          "name": "林芝市",
          "lat": 29.64885,
          "lon": 94.35509,
          "source": "GeoNames",
          "geonameId": 13512708,
          "feature": "PPLA2"
        },
        {
          "id": "5405",
          "name": "山南市",
          "lat": 29.24301,
          "lon": 91.77239,
          "source": "GeoNames",
          "geonameId": 8067345,
          "feature": "PPLA2"
        },
        {
          "id": "5406",
          "name": "那曲市",
          "lat": 31.47678,
          "lon": 92.05729,
          "source": "GeoNames",
          "geonameId": 1280517,
          "feature": "PPLA2"
        },
        {
          "id": "5425",
          "name": "阿里地区",
          "lat": 32.50124,
          "lon": 80.09758,
          "source": "GeoNames",
          "geonameId": 1280003,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "61",
      "name": "陝西省",
      "aliases": [
        "陕西省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "6101",
          "name": "西安市",
          "lat": 34.25833,
          "lon": 108.92861,
          "source": "GeoNames",
          "geonameId": 1790630,
          "feature": "PPLA"
        },
        {
          "id": "6102",
          "name": "铜川市",
          "lat": 34.8988,
          "lon": 108.95056,
          "source": "GeoNames",
          "geonameId": 7064006,
          "feature": "PPLA2"
        },
        {
          "id": "6103",
          "name": "宝鸡市",
          "lat": 34.36775,
          "lon": 107.23705,
          "source": "GeoNames",
          "geonameId": 10942359,
          "feature": "PPLA2"
        },
        {
          "id": "6104",
          "name": "咸阳市",
          "lat": 34.73417,
          "lon": 108.39361,
          "source": "GeoNames",
          "geonameId": 1790352,
          "feature": "ADM2"
        },
        {
          "id": "6105",
          "name": "渭南市",
          "lat": 34.50355,
          "lon": 109.50891,
          "source": "GeoNames",
          "geonameId": 1791636,
          "feature": "PPLA2"
        },
        {
          "id": "6106",
          "name": "延安市",
          "lat": 36.59889,
          "lon": 109.49167,
          "source": "GeoNames",
          "geonameId": 1787765,
          "feature": "PPLA2"
        },
        {
          "id": "6107",
          "name": "汉中市",
          "lat": 33.07507,
          "lon": 107.02214,
          "source": "GeoNames",
          "geonameId": 1808857,
          "feature": "PPLA2"
        },
        {
          "id": "6108",
          "name": "榆林市",
          "lat": 38.29181,
          "lon": 109.73753,
          "source": "GeoNames",
          "geonameId": 1785777,
          "feature": "PPLA2"
        },
        {
          "id": "6109",
          "name": "安康市",
          "lat": 32.68,
          "lon": 109.01722,
          "source": "GeoNames",
          "geonameId": 1789065,
          "feature": "PPLA2"
        },
        {
          "id": "6110",
          "name": "商洛市",
          "lat": 33.86667,
          "lon": 109.93056,
          "source": "GeoNames",
          "geonameId": 1796068,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "62",
      "name": "甘肅省",
      "aliases": [
        "甘肃省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "6201",
          "name": "兰州市",
          "lat": 36.05701,
          "lon": 103.83987,
          "source": "GeoNames",
          "geonameId": 1804430,
          "feature": "PPLA"
        },
        {
          "id": "6202",
          "name": "嘉峪关市",
          "lat": 39.81121,
          "lon": 98.28618,
          "source": "GeoNames",
          "geonameId": 1280957,
          "feature": "PPLA2"
        },
        {
          "id": "6203",
          "name": "金昌市",
          "lat": 38.50062,
          "lon": 102.19379,
          "source": "GeoNames",
          "geonameId": 1805733,
          "feature": "PPLA2"
        },
        {
          "id": "6204",
          "name": "白银市",
          "lat": 36.54696,
          "lon": 104.17023,
          "source": "GeoNames",
          "geonameId": 1817240,
          "feature": "PPLA2"
        },
        {
          "id": "6205",
          "name": "天水市",
          "lat": 34.65222,
          "lon": 105.80699,
          "source": "GeoNames",
          "geonameId": 1792891,
          "feature": "ADM2"
        },
        {
          "id": "6206",
          "name": "武威市",
          "lat": 37.92672,
          "lon": 102.63202,
          "source": "GeoNames",
          "geonameId": 1803936,
          "feature": "PPLA2"
        },
        {
          "id": "6207",
          "name": "张掖市",
          "lat": 38.93417,
          "lon": 100.45167,
          "source": "GeoNames",
          "geonameId": 1785036,
          "feature": "PPLA2"
        },
        {
          "id": "6208",
          "name": "平凉市",
          "lat": 35.53917,
          "lon": 106.68611,
          "source": "GeoNames",
          "geonameId": 1798760,
          "feature": "PPLA2"
        },
        {
          "id": "6209",
          "name": "酒泉市",
          "lat": 39.74318,
          "lon": 98.51736,
          "source": "GeoNames",
          "geonameId": 1279945,
          "feature": "PPLA2"
        },
        {
          "id": "6210",
          "name": "庆阳市",
          "lat": 35.70976,
          "lon": 107.64455,
          "source": "GeoNames",
          "geonameId": 12359313,
          "feature": "PPLA2"
        },
        {
          "id": "6211",
          "name": "定西市",
          "lat": 35.57088,
          "lon": 104.62303,
          "source": "GeoNames",
          "geonameId": 1812749,
          "feature": "PPLA2"
        },
        {
          "id": "6212",
          "name": "陇南市",
          "lat": 33.39791,
          "lon": 104.91703,
          "source": "GeoNames",
          "geonameId": 11778484,
          "feature": "PPLA2"
        },
        {
          "id": "6229",
          "name": "临夏回族自治州",
          "lat": 35.66597,
          "lon": 103.2408,
          "source": "GeoNames",
          "geonameId": 1803330,
          "feature": "ADM2"
        },
        {
          "id": "6230",
          "name": "甘南藏族自治州",
          "lat": 34.51779,
          "lon": 102.65909,
          "source": "GeoNames",
          "geonameId": 1810686,
          "feature": "ADM2"
        }
      ]
    },
    {
      "id": "63",
      "name": "青海省",
      "aliases": [
        "青海省"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "6301",
          "name": "西宁市",
          "lat": 36.62554,
          "lon": 101.75739,
          "source": "GeoNames",
          "geonameId": 1788852,
          "feature": "PPLA"
        },
        {
          "id": "6302",
          "name": "海东市",
          "lat": 36.31582,
          "lon": 102.37155,
          "source": "GeoNames",
          "geonameId": 1809101,
          "feature": "ADM2"
        },
        {
          "id": "6322",
          "name": "海北藏族自治州",
          "lat": 36.95462,
          "lon": 100.89951,
          "source": "GeoNames",
          "geonameId": 13512504,
          "feature": "PPLA2"
        },
        {
          "id": "6323",
          "name": "黄南藏族自治州",
          "lat": 35.51483,
          "lon": 102.016,
          "source": "GeoNames",
          "geonameId": 1797091,
          "feature": "PPLA2"
        },
        {
          "id": "6325",
          "name": "海南藏族自治州",
          "lat": 36.28139,
          "lon": 100.61306,
          "source": "GeoNames",
          "geonameId": 1798403,
          "feature": "PPLA2"
        },
        {
          "id": "6326",
          "name": "果洛藏族自治州",
          "lat": 34.47442,
          "lon": 100.24496,
          "source": "GeoNames",
          "geonameId": 7931312,
          "feature": "PPLA2"
        },
        {
          "id": "6327",
          "name": "玉树藏族自治州",
          "lat": 33.00118,
          "lon": 97.00893,
          "source": "GeoNames",
          "geonameId": 1281105,
          "feature": "PPLA2"
        },
        {
          "id": "6328",
          "name": "海西蒙古族藏族自治州",
          "lat": 37.08248,
          "lon": 95.45972,
          "source": "GeoNames",
          "geonameId": 1281075,
          "feature": "ADM2"
        }
      ]
    },
    {
      "id": "64",
      "name": "寧夏回族自治區",
      "aliases": [
        "宁夏回族自治区"
      ],
      "kind": "autonomous",
      "cities": [
        {
          "id": "6401",
          "name": "银川市",
          "lat": 38.46806,
          "lon": 106.27306,
          "source": "GeoNames",
          "geonameId": 1786657,
          "feature": "PPLA"
        },
        {
          "id": "6402",
          "name": "石嘴山市",
          "lat": 38.98082,
          "lon": 106.3892,
          "source": "GeoNames",
          "geonameId": 12324556,
          "feature": "PPLA2"
        },
        {
          "id": "6403",
          "name": "吴忠市",
          "lat": 37.9867,
          "lon": 106.201,
          "source": "GeoNames",
          "geonameId": 1790842,
          "feature": "PPLA2"
        },
        {
          "id": "6404",
          "name": "固原市",
          "lat": 36.00667,
          "lon": 106.28083,
          "source": "GeoNames",
          "geonameId": 1809152,
          "feature": "PPLA2"
        },
        {
          "id": "6405",
          "name": "中卫市",
          "lat": 37.51129,
          "lon": 105.19067,
          "source": "GeoNames",
          "geonameId": 1784285,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "65",
      "name": "新疆維吾爾自治區",
      "aliases": [
        "新疆维吾尔自治区"
      ],
      "kind": "autonomous",
      "cities": [
        {
          "id": "6501",
          "name": "乌鲁木齐市",
          "lat": 43.80096,
          "lon": 87.60046,
          "source": "GeoNames",
          "geonameId": 1529102,
          "feature": "PPLA"
        },
        {
          "id": "6502",
          "name": "克拉玛依市",
          "lat": 45.58473,
          "lon": 84.88724,
          "source": "GeoNames",
          "geonameId": 1529401,
          "feature": "PPLA2"
        },
        {
          "id": "6504",
          "name": "吐鲁番市",
          "lat": 42.94769,
          "lon": 89.17886,
          "source": "GeoNames",
          "geonameId": 1529114,
          "feature": "PPLA2"
        },
        {
          "id": "6505",
          "name": "哈密市",
          "lat": 42.96134,
          "lon": 93.70747,
          "source": "GeoNames",
          "geonameId": 1529483,
          "feature": "ADM2"
        },
        {
          "id": "6523",
          "name": "昌吉回族自治州",
          "lat": 44.00782,
          "lon": 87.30461,
          "source": "GeoNames",
          "geonameId": 1529569,
          "feature": "PPLA2"
        },
        {
          "id": "6527",
          "name": "博尔塔拉蒙古自治州",
          "lat": 44.77363,
          "lon": 82.04477,
          "source": "GeoNames",
          "geonameId": 1529581,
          "feature": "ADM2"
        },
        {
          "id": "6528",
          "name": "巴音郭楞蒙古自治州",
          "lat": 41.76055,
          "lon": 86.15231,
          "source": "GeoNames",
          "geonameId": 1529376,
          "feature": "PPLA2"
        },
        {
          "id": "6529",
          "name": "阿克苏地区",
          "lat": 41.18418,
          "lon": 80.27921,
          "source": "GeoNames",
          "geonameId": 1529660,
          "feature": "PPLA2"
        },
        {
          "id": "6530",
          "name": "克孜勒苏柯尔克孜自治州",
          "lat": 39.70842,
          "lon": 76.17971,
          "source": "GeoNames",
          "geonameId": 1281743,
          "feature": "PPLA2"
        },
        {
          "id": "6531",
          "name": "喀什地区",
          "lat": 39.46718,
          "lon": 75.98675,
          "source": "GeoNames",
          "geonameId": 1280849,
          "feature": "PPLA2"
        },
        {
          "id": "6532",
          "name": "和田地区",
          "lat": 37.22423,
          "lon": 81.51233,
          "source": "GeoNames",
          "geonameId": 1281018,
          "feature": "ADM2"
        },
        {
          "id": "6540",
          "name": "伊犁哈萨克自治州",
          "lat": 43.91515,
          "lon": 81.32151,
          "source": "GeoNames",
          "geonameId": 1529435,
          "feature": "PPLA2"
        },
        {
          "id": "6542",
          "name": "塔城地区",
          "lat": 46.74535,
          "lon": 82.95847,
          "source": "GeoNames",
          "geonameId": 1529167,
          "feature": "PPLA2"
        },
        {
          "id": "6543",
          "name": "阿勒泰地区",
          "lat": 47.14621,
          "lon": 88.74035,
          "source": "GeoNames",
          "geonameId": 1529650,
          "feature": "ADM2"
        },
        {
          "id": "659001",
          "name": "石河子市",
          "lat": 44.3023,
          "lon": 86.03694,
          "source": "GeoNames",
          "geonameId": 1529195,
          "feature": "PPLA3"
        },
        {
          "id": "659002",
          "name": "阿拉尔市",
          "lat": 40.54184,
          "lon": 81.26566,
          "source": "GeoNames",
          "geonameId": 1529641,
          "feature": "PPLA3"
        },
        {
          "id": "659003",
          "name": "图木舒克市",
          "lat": 39.86984,
          "lon": 79.06118,
          "source": "GeoNames",
          "geonameId": 12022102,
          "feature": "PPLA2"
        },
        {
          "id": "659004",
          "name": "五家渠市",
          "lat": 44.35626,
          "lon": 87.55966,
          "source": "GeoNames",
          "geonameId": 8079473,
          "feature": "ADM2"
        },
        {
          "id": "659005",
          "name": "北屯市",
          "lat": 47.35249,
          "lon": 87.82053,
          "source": "GeoNames",
          "geonameId": 1529594,
          "feature": "PPLA4"
        },
        {
          "id": "659006",
          "name": "铁门关市",
          "lat": 41.82,
          "lon": 85.653,
          "source": "Wikidata",
          "wikidataId": "Q5103019",
          "feature": "P625"
        },
        {
          "id": "659007",
          "name": "双河市",
          "lat": 44.84,
          "lon": 82.3517,
          "source": "Wikidata",
          "wikidataId": "Q10930847",
          "feature": "P625"
        },
        {
          "id": "659008",
          "name": "可克达拉市",
          "lat": 43.93406,
          "lon": 80.99816,
          "source": "Wikidata",
          "wikidataId": "Q18651998",
          "feature": "P625"
        },
        {
          "id": "659009",
          "name": "昆玉市",
          "lat": 37.21003,
          "lon": 79.30571,
          "source": "GeoNames",
          "geonameId": 12258642,
          "feature": "ADM3"
        },
        {
          "id": "659010",
          "name": "胡杨河市",
          "lat": 44.6984,
          "lon": 84.83362,
          "source": "GeoNames",
          "geonameId": 13561750,
          "feature": "PPL"
        },
        {
          "id": "659011",
          "name": "新星市",
          "lat": 42.795278,
          "lon": 93.746389,
          "source": "Wikidata",
          "wikidataId": "Q105300298",
          "feature": "P625"
        },
        {
          "id": "659012",
          "name": "白杨市",
          "lat": 46.724444,
          "lon": 82.895833,
          "source": "Wikidata",
          "wikidataId": "Q116265658",
          "feature": "P625"
        }
      ]
    },
    {
      "id": "71",
      "name": "台灣",
      "aliases": [
        "台灣"
      ],
      "kind": "province",
      "cities": [
        {
          "id": "71-TPQ",
          "name": "新北市",
          "lat": 25.01427,
          "lon": 121.46719,
          "source": "GeoNames",
          "geonameId": 1670029,
          "feature": "PPLA2"
        },
        {
          "id": "71-YUN",
          "name": "雲林縣",
          "lat": 23.70944,
          "lon": 120.54333,
          "source": "GeoNames",
          "geonameId": 1665196,
          "feature": "PPLA2"
        },
        {
          "id": "71-TAO",
          "name": "桃園市",
          "lat": 24.99368,
          "lon": 121.29696,
          "source": "GeoNames",
          "geonameId": 6696918,
          "feature": "PPLA2"
        },
        {
          "id": "71-TTT",
          "name": "臺東縣",
          "lat": 22.75991,
          "lon": 121.14457,
          "source": "GeoNames",
          "geonameId": 1668295,
          "feature": "PPLA2"
        },
        {
          "id": "71-TPE",
          "name": "臺北市",
          "lat": 25.05306,
          "lon": 121.52639,
          "source": "GeoNames",
          "geonameId": 1668341,
          "feature": "PPLC"
        },
        {
          "id": "71-TNN",
          "name": "臺南市",
          "lat": 22.99259,
          "lon": 120.20507,
          "source": "GeoNames",
          "geonameId": 1668355,
          "feature": "PPLA2"
        },
        {
          "id": "71-PIF",
          "name": "屏東縣",
          "lat": 22.67135,
          "lon": 120.48814,
          "source": "GeoNames",
          "geonameId": 1670481,
          "feature": "PPLA2"
        },
        {
          "id": "71-PEN",
          "name": "澎湖縣",
          "lat": 23.5654,
          "lon": 119.58627,
          "source": "GeoNames",
          "geonameId": 1672228,
          "feature": "PPLA2"
        },
        {
          "id": "71-NAN",
          "name": "南投縣",
          "lat": 23.91566,
          "lon": 120.66387,
          "source": "GeoNames",
          "geonameId": 1671566,
          "feature": "PPLA2"
        },
        {
          "id": "71-MIA",
          "name": "苗栗縣",
          "lat": 24.56427,
          "lon": 120.82367,
          "source": "GeoNames",
          "geonameId": 1671971,
          "feature": "PPLA2"
        },
        {
          "id": "71-ILA",
          "name": "宜蘭縣",
          "lat": 24.757,
          "lon": 121.753,
          "source": "GeoNames",
          "geonameId": 1674199,
          "feature": "PPLA2"
        },
        {
          "id": "71-HUA",
          "name": "花蓮縣",
          "lat": 23.97694,
          "lon": 121.60444,
          "source": "GeoNames",
          "geonameId": 1674504,
          "feature": "PPLA2"
        },
        {
          "id": "71-HSQ",
          "name": "新竹市",
          "lat": 24.80361,
          "lon": 120.96861,
          "source": "GeoNames",
          "geonameId": 1675151,
          "feature": "PPLA2"
        },
        {
          "id": "71-HSZ",
          "name": "新竹縣",
          "lat": 24.83833,
          "lon": 121.00778,
          "source": "GeoNames",
          "geonameId": 1677112,
          "feature": "PPLA2"
        },
        {
          "id": "71-KIN",
          "name": "金門縣",
          "lat": 24.43415,
          "lon": 118.31712,
          "source": "GeoNames",
          "geonameId": 1678008,
          "feature": "PPLA"
        },
        {
          "id": "71-CYI",
          "name": "嘉義市",
          "lat": 23.47917,
          "lon": 120.44889,
          "source": "GeoNames",
          "geonameId": 1678836,
          "feature": "PPLA2"
        },
        {
          "id": "71-CYQ",
          "name": "嘉義縣",
          "lat": 23.45944,
          "lon": 120.33222,
          "source": "GeoNames",
          "geonameId": 1668347,
          "feature": "PPLA2"
        },
        {
          "id": "71-CHA",
          "name": "彰化縣",
          "lat": 24.07327,
          "lon": 120.56276,
          "source": "GeoNames",
          "geonameId": 1679136,
          "feature": "PPLA2"
        },
        {
          "id": "71-KEE",
          "name": "基隆市",
          "lat": 25.13089,
          "lon": 121.74094,
          "source": "GeoNames",
          "geonameId": 1678228,
          "feature": "PPLA2"
        },
        {
          "id": "71-LIE",
          "name": "連江縣",
          "lat": 26.15039,
          "lon": 119.93284,
          "source": "GeoNames",
          "geonameId": 7552914,
          "feature": "PPLA2"
        },
        {
          "id": "71-KHH",
          "name": "高雄市",
          "lat": 22.61626,
          "lon": 120.31333,
          "source": "GeoNames",
          "geonameId": 1673820,
          "feature": "PPLA"
        },
        {
          "id": "71-TXG",
          "name": "臺中市",
          "lat": 24.1469,
          "lon": 120.6839,
          "source": "GeoNames",
          "geonameId": 1668399,
          "feature": "PPLA2"
        }
      ]
    },
    {
      "id": "81",
      "name": "香港",
      "aliases": [
        "香港"
      ],
      "kind": "special",
      "cities": [
        {
          "id": "81-NYL",
          "name": "元朗區",
          "lat": 22.41667,
          "lon": 114.05,
          "source": "GeoNames",
          "geonameId": 1818224,
          "feature": "ADM1"
        },
        {
          "id": "81-NTW",
          "name": "荃灣區",
          "lat": 22.37908,
          "lon": 114.10598,
          "source": "GeoNames",
          "geonameId": 1818458,
          "feature": "ADM1"
        },
        {
          "id": "81-NTP",
          "name": "大埔區",
          "lat": 22.43995,
          "lon": 114.1654,
          "source": "GeoNames",
          "geonameId": 1818672,
          "feature": "ADM1"
        },
        {
          "id": "81-NSK",
          "name": "西貢區",
          "lat": 22.38198,
          "lon": 114.27017,
          "source": "GeoNames",
          "geonameId": 1819049,
          "feature": "ADM1"
        },
        {
          "id": "81-NIS",
          "name": "離島區",
          "lat": 22.26382,
          "lon": 113.96038,
          "source": "GeoNames",
          "geonameId": 1819708,
          "feature": "ADM1"
        },
        {
          "id": "81-HCW",
          "name": "中西區",
          "lat": 22.28219,
          "lon": 114.14486,
          "source": "GeoNames",
          "geonameId": 7533598,
          "feature": "ADM1"
        },
        {
          "id": "81-HWC",
          "name": "灣仔區",
          "lat": 22.27702,
          "lon": 114.17232,
          "source": "GeoNames",
          "geonameId": 7533607,
          "feature": "ADM1"
        },
        {
          "id": "81-HEA",
          "name": "東區",
          "lat": 22.27722,
          "lon": 114.22519,
          "source": "GeoNames",
          "geonameId": 7533608,
          "feature": "ADM1"
        },
        {
          "id": "81-HSO",
          "name": "南區",
          "lat": 22.24112,
          "lon": 114.20769,
          "source": "GeoNames",
          "geonameId": 7533609,
          "feature": "ADM1"
        },
        {
          "id": "81-KYT",
          "name": "油尖旺區",
          "lat": 22.31327,
          "lon": 114.16923,
          "source": "GeoNames",
          "geonameId": 7533610,
          "feature": "ADM1"
        },
        {
          "id": "81-KSS",
          "name": "深水埗區",
          "lat": 22.32989,
          "lon": 114.1625,
          "source": "GeoNames",
          "geonameId": 7533611,
          "feature": "ADM1"
        },
        {
          "id": "81-KKC",
          "name": "九龍城區",
          "lat": 22.32866,
          "lon": 114.19121,
          "source": "GeoNames",
          "geonameId": 7533612,
          "feature": "ADM1"
        },
        {
          "id": "81-KWT",
          "name": "黃大仙區",
          "lat": 22.34299,
          "lon": 114.19302,
          "source": "GeoNames",
          "geonameId": 7533613,
          "feature": "ADM1"
        },
        {
          "id": "81-KKT",
          "name": "觀塘區",
          "lat": 22.31326,
          "lon": 114.22581,
          "source": "GeoNames",
          "geonameId": 7533614,
          "feature": "ADM1"
        },
        {
          "id": "81-NKT",
          "name": "葵青區",
          "lat": 22.35288,
          "lon": 114.10004,
          "source": "GeoNames",
          "geonameId": 7533615,
          "feature": "ADM1"
        },
        {
          "id": "81-NTM",
          "name": "屯門區",
          "lat": 22.39161,
          "lon": 113.96792,
          "source": "GeoNames",
          "geonameId": 7533616,
          "feature": "ADM1"
        },
        {
          "id": "81-NNO",
          "name": "北區",
          "lat": 22.49471,
          "lon": 114.13812,
          "source": "GeoNames",
          "geonameId": 7533617,
          "feature": "ADM1"
        },
        {
          "id": "81-NST",
          "name": "沙田區",
          "lat": 22.38715,
          "lon": 114.19534,
          "source": "GeoNames",
          "geonameId": 7533618,
          "feature": "ADM1"
        }
      ]
    },
    {
      "id": "82",
      "name": "澳門",
      "aliases": [
        "澳門"
      ],
      "kind": "special",
      "cities": [
        {
          "id": "82-11875154",
          "name": "花地瑪堂區",
          "lat": 22.213,
          "lon": 113.54537,
          "source": "GeoNames",
          "geonameId": 11875154,
          "feature": "ADM1"
        },
        {
          "id": "82-11875155",
          "name": "聖安多尼堂區",
          "lat": 22.19953,
          "lon": 113.54124,
          "source": "GeoNames",
          "geonameId": 11875155,
          "feature": "ADM1"
        },
        {
          "id": "82-11875156",
          "name": "望德堂區",
          "lat": 22.2001,
          "lon": 113.55065,
          "source": "GeoNames",
          "geonameId": 11875156,
          "feature": "ADM1"
        },
        {
          "id": "82-11875157",
          "name": "大堂區",
          "lat": 22.19389,
          "lon": 113.55103,
          "source": "GeoNames",
          "geonameId": 11875157,
          "feature": "ADM1"
        },
        {
          "id": "82-11875158",
          "name": "風順堂區",
          "lat": 22.19232,
          "lon": 113.53586,
          "source": "GeoNames",
          "geonameId": 11875158,
          "feature": "ADM1"
        },
        {
          "id": "82-11875159",
          "name": "嘉模堂區",
          "lat": 22.15822,
          "lon": 113.55665,
          "source": "GeoNames",
          "geonameId": 11875159,
          "feature": "ADM1"
        },
        {
          "id": "82-11875160",
          "name": "路氹填海區",
          "lat": 22.14353,
          "lon": 113.56577,
          "source": "GeoNames",
          "geonameId": 11875160,
          "feature": "ADM1"
        },
        {
          "id": "82-11875161",
          "name": "聖方濟各堂區",
          "lat": 22.12823,
          "lon": 113.56342,
          "source": "GeoNames",
          "geonameId": 11875161,
          "feature": "ADM1"
        }
      ]
    }
  ]
};
