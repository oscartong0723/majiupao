# 馬照跑 — 網站框架

香港跑馬文化互動網站嘅框架。純 HTML／CSS／JavaScript，唔使安裝、唔使 build。所有頁面同互動已經可以用；未有嘅素材會標示「待補」或「待核實」。

## 預覽

Windows 開 PowerShell，喺呢個資料夾行：

```
powershell -ExecutionPolicy Bypass -File serve.ps1
```

然後開 http://localhost:5190/ 。直接雙擊 HTML 都睇到大部分內容，但分享、下載等功能要用伺服器先穩定。

## 頁面

| 組 | 頁面 | 檔案 | 主要功能 |
| --- | --- | --- | --- |
| — | 首頁 | `index.html` | 夜景影片＋像素捲動賽事、四支途程柱、衝線按鈕、排行榜 |
| 玩 | 落場 | `play.html` | 五課教學賽、虛擬籌碼、結果卡解釋、「睇穿個局」、自由賽、**遊戲插槽** |
| 玩 | 每日一貼 | `daily.html` | 撕日曆、IG Story／Post 分享圖、複製連結、集七張送桌布 |
| 識 | 馬場故事 | `story.html` | 六階段時間線、跑馬地同沙田比較、五項主要賽事 |
| 識 | 馬場星空 | `stars.html` | 2D 關係圖、三條導讀路線、人物卡、搜尋列表 |
| 識 | 馬場聲音 | `voices.html` | 快活谷像素地圖、受訪者原聲／影片／逐字稿插槽、採訪問題 |
| 去 | 入場指南 | `guide.html` | 入場卡生成器、下載 PNG、加入日曆（.ics） |
| 買 | 概念商店 | `shop.html` | 綵衣設計器、T 恤即時預覽、「想要」登記、假結帳 |
| — | 我的馬票簿 | `tickets.html` | 收藏全站所有卡（存喺瀏覽器） |
| — | 幕後與來源、關於我們 | `credits.html`、`about.html` | 媒體清單、資料來源、AI 紀錄、團隊 |

## 點樣改內容

**所有文字、數據同素材路徑都喺 `assets/data.js`**，唔使郁頁面程式：

- `config.heroVideo`：首頁夜景影片，例如 `media/night-loop.mp4`（無聲、20 秒內、10MB 以下）
- `config.ambience`：馬場環境聲
- `dailyTips`：每日一貼。查證完答案，填 `a`、`src`，再將 `status` 改做 `'ready'`
- `timeline`：查證年份之後，將 `verify` 改做 `false`
- `stars`：人物、名駒同關係。補第 10–30 個節點時，跟住現有格式加 `nodes` 同 `edges`
- `voices`：採訪完成後填 `audio`、`video`、`transcript`，`status` 改做受訪者稱呼
- `takeout`：研究組核實各玩法抽水率後填數字（%），「睇穿個局」會自動計
- `guide`：入場時間、費用（現時係示範值）
- `media`：媒體清單狀態同授權

素材（相、影片、聲音）放入 `media/` 資料夾，再喺 `data.js` 填路徑。

> ⚠ **課程 AI 政策**：`data.js` 同頁面入面嘅文字係按 proposal 整理嘅草稿。上載前組員要改寫成自己嘅文字、核實每項事實，並喺 `credits.html` 寫低 AI 協助範圍。

## 遊戲接駁

同事交遊戲代碼之後：

1. 將遊戲放入 `game/` 資料夾，入口檔例如 `game/index.html`
2. 喺 `assets/data.js` 填 `config.gameUrl: 'game/index.html'`
3. 遊戲同網站用 `postMessage` 溝通：

```js
// 網站 → 遊戲（㩒「開閘」時）
{ type: 'mjp:start', runners: [{ no, name, silk, cap }, ...], bet: { type, name, picks, stake } }

// 遊戲 → 網站（跑完之後，必須回覆）
{ type: 'mjp:result', order: [第一名馬號, 第二名馬號, ...] }

// 遊戲 → 網站（可選：玩家設計嘅綵衣，概念商店會用）
{ type: 'mjp:silks', silk: '#E63946', cap: '#2F5DFF' }
```

`game/protocol-demo.html` 係一個最簡單嘅示範：將 `gameUrl` 設做 `'game/protocol-demo.html'` 就可以試成個流程。遊戲 180 秒內冇回覆，網站會提示出錯。`gameUrl` 留空就用內置示範賽，教學流程照樣運作。

評估遊戲代碼時要睇：手機觸控、3 秒內載入、可唔可以換背景同綵衣、素材版權（商業遊戲素材要重繪）。

## 放上 Wix Studio

呢個框架唔可以直接匯入做 Wix 原生頁面。建議做法：

1. 將成個資料夾放上一個 HTTPS 靜態寄存（例如 GitHub Pages、Netlify）
2. 喺 Wix Studio 按呢個 sitemap 重建頁面，互動部分用「Embed a site」嵌入，網址加 `?embed`，例如 `https://你的網址/guide.html?embed`
3. `?embed` 會隱藏頁首頁尾，只留內容

**共享數據**：而家排行榜、「想要」數字、馬票簿都只存喺每個人自己嘅瀏覽器。網站會向外層頁面發出 `mjp:score`、`mjp:want` 訊息；喺 Wix 用 Velo 收呢啲訊息、寫入 Wix Data collection，就可以變成全班共用嘅排行榜同真正嘅「想要」統計。

## 無障礙

- 系統開咗「減少動態」：捲動賽事變靜態、動畫關閉
- 聲音預設關閉
- 所有互動都可以用鍵盤操作；關係圖有搜尋列表做替代
- 18+ 理性提示全站常駐
