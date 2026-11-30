# GLASS BENTO 天氣穿搭網頁

此網站為非商用，無廣告、不收費。所有天氣與城市查詢都由瀏覽器直接連線官方 API；不需要 API 金鑰、MET_CONTACT 或天氣代理。

## 本機開啟

在此 web 目錄執行 `python -m http.server 4173 --bind 127.0.0.1`，瀏覽 http://127.0.0.1:4173/。也可使用其他純靜態伺服器。server.mjs 已棄用：僅保留舊版 MET Norway 本機工具檔案，頁面不再呼叫 /api/weather，請使用純靜態伺服器。

## 天氣資料與備援

主源為 https://api.open-meteo.com/v1/forecast ，無金鑰、CORS、攝氏、風速 m/s。顯示模型估算的目前溫度、體感、濕度、風速，以及當前小時起未來 24 小時的溫度與降雨機率。穿搭依體感、降水、風速與溫差生成，僅供參考。

主源 HTTP 錯誤（含 429）、網路錯誤、20 秒逾時或資料不完整，會自動嘗試 Visual Crossing 官方 Timeline 免金鑰端點。備援只請求今日、明日及需要的欄位，將 km/h 換算為 m/s。頁面顯示實際資料來源，備援成功時加上 Visual Crossing 署名與官方連結。兩者失敗時明確顯示錯誤並保留小型佔位，不產生假資料。

依經緯度（小數四位）將成功且完整的結果存入 localStorage，效期 30 分鐘，保留來源與取得時間。有效期內切回同一城市或按更新天氣會命中快取，畫面會標示；到期後再請求。localStorage 無法使用時仍可查詢，但無法跨次快取。不自動輪詢、不繞過限流。

## 城市搜尋

城市搜尋直接使用 https://geocoding-api.open-meteo.com/v1/search ，傳入 name、language=zh、count=100。搜尋前使用離線常見地名字元表轉成簡體，無外部 CDN。這是地名用的小型對照表，不是完整繁簡翻譯器；未涵蓋的地名可試完整名稱或拼音。搜尋海口時同時查海口市，合併後按上游 id（無 id 時按名稱與座標）去重，保留其他省份的同名地點。

先排市區並降低機場／POI 優先度；同名中國省會按省份表加權，再比較名稱／admin2 與人口。自動載入第一筆；下拉選單列出名稱、省份 admin1、admin2、國家與人口，使用者可選另一筆同名地點。預設城市選單包含上海、北京、烏魯木齊、拉薩、成都、廣州、哈爾濱、海口（海南）、台北、香港、東京。定位只有按下按鈕時才請求權限，失敗可搜尋或選城。

日期、五行及曲線時間標籤固定採 Asia/Shanghai；五行取民用日期的日干，僅供參考。定位／搜尋不會改變五行採用的時區。

## 省級行政區 → 城市／次級區域（本機靜態清單）

`regions.js` 內含 **34 個省級群組、499 筆城市／次級區域**：23 省（含台灣群組）、5 自治區、4 直轄市、香港與澳門。資料依使用者指定的選城層級整理，並非邊界地圖。選擇省份後載入該省第一筆，再可切換第二層；選單不呼叫地理編碼服務，直接將本機座標傳給既有 Open-Meteo 主源／Visual Crossing 備援與 30 分鐘快取。

499 筆包括大陸 333 個地級單位（含自治州／地區／盟）、86 個直轄市區縣、32 個省直轄縣級單位；台灣 22 個縣市、香港 18 區、澳門 8 個堂區／填海區。原 11 城快捷選單與上海預設座標保留；整座直轄市、較細的搜尋地點、定位，以及東京等清單外地點會以「目前城市／搜尋／定位」項目顯示，不擅自把原天氣座標換成附近行政區中心。

搜尋回傳後同步省市選單；手選省市則隱藏過去搜尋結果並更新搜尋框，避免顯示過期選擇。手機兩層 select 高度至少 48px，長地名受容器寬度限制。
定位成功後，搜尋框同步為本機清單中 25 公里內最近的城市／區域名稱，找不到則清空，天氣仍使用原定位座標。

免費公開資料來源與授權：

- 名稱／代碼：[modood/Administrative-divisions-of-China](https://github.com/modood/Administrative-divisions-of-China)，**WTFPL-2.0**；2023-06-30 行政資料快照。保留其 31 組、451 筆第二層整理結果；這是固定快照，不宣稱隨行政異動自動更新。
- **494 筆座標**與港澳台次級區域：[GeoNames 國別匯出](https://download.geonames.org/export/dump/)，**CC BY 4.0**（[官方格式與授權](https://download.geonames.org/export/dump/readme.txt)）。採 WGS84，優先使用城市／區域駐地，缺少駐地時使用行政區代表中心；不是精確到門牌的定位。
- **5 筆補充座標**（鐵門關、雙河、可克達拉、新星、白楊）：Wikidata 的 P625，**CC0**（[授權說明](https://www.wikidata.org/wiki/Wikidata:Licensing)）。對應項目 Q5103019、Q10930847、Q18651998、Q105300298、Q116265658。
- `data/regions-sources.json` 保存來源 URL、下載檔 SHA-256、擷取時間、資料快照與筆數；`data/regions-LICENSE.txt` 保存署名與行政資料完整授權。未新增金鑰、收費或廣告。

`python build-regions.py` 可重建靜態檔；原始下載快取位於系統 TEMP/weather-region-sources。重建會寫入資料檔，應先評估是否需要更新來源快照；一般使用網頁不會執行建置或外部資料下載。

標準驗證：`node verify-regions.mjs`，詳見 [docs/verify.md](docs/verify.md)。完整執行輸出寫入專案根目錄 `regions-evidence.txt`；資料與代表城市 URL 記錄於 `screenshots/fix-regions-results.json`。

## 署名與官方文件

- 天氣資料：Open-Meteo（CC BY 4.0）：https://open-meteo.com/
- 主源文件：https://open-meteo.com/en/docs
- 非商用條款：https://open-meteo.com/en/terms
- 城市查詢：https://open-meteo.com/en/docs/geocoding-api （GeoNames 地名資料）
- Visual Crossing 免金鑰文件：https://www.visualcrossing.com/resources/documentation/weather-api/free-weather-api-no-key/
- Visual Crossing Timeline 文件：https://www.visualcrossing.com/resources/documentation/weather-api/timeline-weather-api/

Open-Meteo 免費非商用 API 限制為每日少於 10,000、每小時少於 5,000、每分鐘少於 600 次；Visual Crossing 匿名用量依來源 IP 與公平使用規範控管，服務可回傳 429。此網站不使用代理、廣告、訂閱或付費功能。

## 本機驗證

`node fix-verify.mjs` 自行啟動 http://127.0.0.1:4175 的純靜態伺服器，以本機 Chrome headless 驗證後自動結束。腳本使用此 SSR 電腦既有的 Playwright，路徑寫於腳本 import；換電腦需調整 Playwright／Chrome 路徑。

腳本實際查詢北京、烏魯木齊、拉薩，測試成都多筆與省份選擇、同城市快取；僅在備援測試攔截主源以模擬 429 或網路失敗，備援資料仍來自真實上游。每張截圖前等待 document.fonts.ready。screenshots/fix-weather-verification.json 保存網路請求、回應、來源、結果與量測。fix-mobile-light/dark.png 為 390×844、DPR 2 整頁；fix-desktop-light/dark.png 為 1280×900 整頁；另有高視窗、搜尋、備援、快取與載入佔位證據。

## 本機資源

字型與 OFL 授權位於 fonts/，lunar-javascript 與 MIT 授權位於 vendor/，favicon.svg 為本機品牌圖示。頁面不載入外部字型。光球使用文件高度的絕對定位，不依賴 data-full-capture 截圖屬性。

## BUG-5／6 回歸與同步包

執行 `node regression-bug56.mjs`，在純靜態伺服器上實測繁體廣州、哈爾濱、拉薩、烏魯木齊、海口，以及北京、成都、省份切換、快取、備援與 BUG-1～4。結果與座標位於 screenshots/fix-bug56-results.json。腳本的離線排序測試只用測試資料；城市與天氣證據均使用真實上游。

執行 `python package-sync.py` 產生專案根目錄 web-bug56-sync.zip。採白名單，只放靜態網頁、字型／授權、測試腳本與 fix-* 測試產物；排除 .cache、node_modules、.tools、舊代理及聯絡設定。打包後檢查 ZIP CRC、檔案清單與 SHA-256 清單；不進行任何 git 操作。
