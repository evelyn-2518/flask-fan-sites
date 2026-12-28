# 偶像主題網站（Flask）

大二上「Web 應用程式開發」課程作品。以 Flask 為後端，搭配 HTML、CSS 與原生 JavaScript，製作兩個偶像介紹網站，練習路由、模板、靜態檔案與前端動畫。

## 目錄

- [專案內容](#專案內容)
- [畫面截圖](#畫面截圖)
- [期末專題功能](#期末專題功能)
- [SEVENTEEN 網站功能](#seventeen-網站功能)
- [使用技術](#使用技術)
- [執行方式](#執行方式)
- [專案結構](#專案結構)
- [圖片與影片](#圖片與影片)
- [與課堂版本的差異](#與課堂版本的差異)
- [可以改進的地方](#可以改進的地方)

## 專案內容

| 資料夾 | 主題 | 說明 |
|---|---|---|
| `bahiyyih-final/` | Huening Bahiyyih | 期末專題，著重互動與動畫效果 |
| `seventeen/` | SEVENTEEN | 練習作品，著重多頁面架構與版面設計 |

## 畫面截圖

以下是期末專題的畫面，粉紅色區塊為佔位圖（原因見[圖片與影片](#圖片與影片)）。

**首頁**：翻轉卡片、櫻花飄落與導覽按鈕

![首頁](docs/images/hiyyih.png)

**年表**

![年表](docs/images/timeline.png)

**家人頁**：三張依序翻面的卡片

![家人頁](docs/images/page3.png)

## 期末專題功能

| 路由 | 頁面 | 功能 |
|---|---|---|
| `/` | 片頭 | 全螢幕播放 YouTube 影片，之後自動進入首頁 |
| `/hiyyih` | 首頁 | 翻轉卡片、基本資料、三個導覽按鈕 |
| `/timeline` | 年表 | 作品、翻唱與舞台的時間軸 |
| `/page2` | 影片 | 嵌入兩支 YouTube 影片 |
| `/page3` | 家人 | 三張依序翻面的卡片，雙擊可開啟影片 |

瀏覽流程：

```
片頭影片 ──12 秒後自動跳轉──> 首頁 ──點標題──> 年表
                                ├──VEDIO 按鈕──> 影片頁
                                ├──FAMILY 按鈕─> 家人頁
                                └──IG 按鈕─────> Instagram
```

### 實作重點

**片頭影片控制（`static/1.js`）**
使用 YouTube IFrame Player API 建立播放器，隱藏控制列並靜音自動播放，準備完成後以 `seekTo` 跳到第 9 秒，再用 `setTimeout` 在 12 秒後切換頁面。

**卡片翻轉（`static/scripts.js`、`static/s1.js`）**
JavaScript 只負責切換 `is-flipped` 類別，翻轉動畫由 CSS 處理。家人頁載入 1 秒後開始翻面，每張間隔 0.5 秒；雙擊時讀取卡片的 `data-url` 並在新分頁開啟。

**櫻花飄落**
每 0.2 秒建立一個 `div`，隨機設定大小（15～30 px）、水平位置、透明度與掉落時間（5～8 秒），並在 8 秒後移除，避免頁面元素不斷累積。

## SEVENTEEN 網站功能

| 路由 | 頁面 |
|---|---|
| `/`、`/first` | 片頭影片，點擊後進入首頁 |
| `/home` | 首頁與導覽列 |
| `/seventeen` | 團體介紹、演藝年表、專輯介紹、推薦影片 |
| `/second` | 13 位成員的照片牆 |
| `/hoshi` | HOSHI 個人頁（從成員頁點照片進入） |

## 使用技術

- **後端**：Python、Flask、Jinja2
- **前端**：HTML、CSS（Flexbox、Grid、動畫）、JavaScript
- **外部服務**：YouTube IFrame Player API

## 執行方式

需要 Python 3.9 以上。

```bash
git clone https://github.com/evelyn-2518/flask-fan-sites.git
cd flask-fan-sites
pip install -r requirements.txt
```

執行期末專題：

```bash
cd bahiyyih-final
python app.py
```

執行 SEVENTEEN 網站（在專案根目錄）：

```bash
cd seventeen
python app.py
```

兩者都使用 <http://127.0.0.1:5000/>，請一次執行一個。YouTube 影片需要網路連線。

## 專案結構

```
flask-fan-sites/
├── bahiyyih-final/
│   ├── app.py              路由設定
│   ├── templates/          5 個頁面
│   └── static/             CSS、JavaScript、Images/
├── seventeen/
│   ├── app.py
│   ├── templates/          5 個頁面
│   └── static/             CSS、Images/
└── requirements.txt
```

## 圖片與影片

原作使用的藝人照片與影片有著作權，因此沒有收錄。`static/Images/` 裡是同檔名的粉紅色佔位圖，換成自己有權使用的圖片即可，不必改程式。

`seventeen/` 的片頭影片請自行放在 `seventeen/static/Videos/video.mp4`；沒有影片時，可以直接從 `/home` 開始瀏覽。

## 與課堂版本的差異

- 把寫死的本機檔案路徑改成 `url_for`，換電腦也能執行
- 移除兩段會拋出錯誤的 JavaScript，不影響原本效果
- SEVENTEEN 網站新增 `/` 路由，並統一路由函式名稱
- 圖片換成佔位圖

## 可以改進的地方

- 首頁的 `VEDIO` 按鈕應為 `VIDEO`
- 加入手機版排版（RWD）
- 用 Jinja2 模板繼承，減少各頁重複的 HTML
- 把成員與年表資料移到資料庫或 JSON，方便更新
