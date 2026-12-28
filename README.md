# Flask 主題網站（Web 應用程式開發）

大二上「Web 應用程式開發」課程作品，用 Flask + HTML/CSS/JavaScript 製作的兩個偶像介紹網站。

| 資料夾 | 內容 |
|---|---|
| `bahiyyih-final/` | 期末專題：Huening Bahiyyih 介紹網站 |
| `seventeen/` | 練習作品：SEVENTEEN 團體與成員介紹 |

## 期末專題特色

- **片頭影片控制**：YouTube IFrame API 自動播放、跳到第 9 秒，12 秒後自動進入首頁
- **卡片翻轉**：CSS 3D transform，首頁點擊翻面；家人頁依序自動翻面，雙擊開啟影片
- **櫻花飄落**：JavaScript 動態產生元素，隨機大小、位置、透明度與速度
- **年表動畫**：純 CSS 時間軸

## 執行方式

```bash
pip install -r requirements.txt
cd bahiyyih-final      # 或 cd seventeen
python app.py
```

開啟 <http://127.0.0.1:5000/>。

## 關於圖片

原作使用的藝人照片與影片有著作權，因此沒有收錄，`static/Images/` 裡是同檔名的佔位圖，換成自己的圖片即可。
`seventeen/` 的片頭影片請自行放在 `static/Videos/video.mp4`。

與課堂繳交版相比，這裡把寫死的本機路徑改成 `url_for`，並移除兩段會拋出錯誤的 JavaScript。
