/* 馬照跑 · 內容設定
   所有文字、數據同素材路徑都喺呢度改，唔使郁頁面程式。
   ⚠ 文字係按 proposal 整理嘅草稿：上載前組員要改寫成自己嘅文字，並逐項核實（課程 AI 政策）。
   ⚠ media/preview/ 內嘅相片同音訊係開放授權（CC／公有領域）預覽參考素材，正式提交前可直接覆寫或換成小組自家實拍素材。 */
window.MJP = {
  config: {
    // 遊戲：原創像素美術重製版（跑馬地夜馬＋沙田日馬雙賽道），以 postMessage 接駁。
    // 留空 = 用內置示範賽，教學流程照樣運作。
    gameUrl: 'game/index.html',
    // 首頁夜景影片（實拍後填入，例如 'media/night-loop.mp4'；未有影片時會使用 heroImage 作為全螢幕夜景背景）
    heroVideo: '',
    heroPoster: 'media/preview/hv-night-wide.jpg',
    heroImage: 'media/preview/hv-night-wide.jpg',
    // 沙田沙圈與看台實錄混音（ST_VID_01、03、05、06、07、10、11）
    ambience: 'media/shatin/racecourse-ambience.mp3',
    // 網站正式網址（分享連結、入場卡用）
    siteUrl: 'https://majiupao.vercel.app'
  },

  groups: [
    { id: 'play', label: '玩', en: 'Play', img: 'media/preview/race-ijc.jpg', pages: [['play', '落場', '教學賽＋虛擬籌碼'], ['daily', '每日一貼', '撕日曆冷知識']] },
    { id: 'learn', label: '識', en: 'Learn', img: 'media/preview/hv-crowd-night.jpg', pages: [['story', '馬場故事', '歷史・兩個馬場・大賽'], ['stars', '馬場星空', '人物關係圖'], ['voices', '馬場聲音', '採訪地圖']] },
    { id: 'go', label: '去', en: 'Go', img: 'media/shatin/grandstand-dusk.jpg', pages: [['guide', '入場指南', '整你嘅入場卡']] },
    { id: 'shop', label: '買', en: 'Shop', img: 'media/shatin/paddock-grey.jpg', pages: [['shop', '概念商店', '綵衣 T 恤']] }
  ],

  // 首頁四支途程柱
  posts: [
    { at: 0.22, group: 'play', title: '玩', text: '一場六十秒，學識一種玩法；仲有每日一張冷知識卡。' },
    { at: 0.46, group: 'learn', title: '識', text: '由 1846 年第一場賽事，到三個年代嘅馬王同佢哋背後嘅人。' },
    { at: 0.70, group: 'go', title: '去', text: '揀日子、人數、預算，整一張屬於你嘅入場卡。' },
    { at: 0.90, group: 'shop', title: '買', text: '用你設計嘅綵衣印一件 T 恤（概念商品）。' }
  ],

  // ---------- 落場：教學賽 ----------
  // payout = 示範倍數，唔係真實賠率；真實抽水率待核實後填入 takeout。
  lessons: [
    { id: 'win', no: 1, name: '獨贏', picks: 1, payout: 4, rule: '揀一隻，跑第一就中。',
      intro: '揀一隻馬，佢跑第一你就中。最簡單，但最難估。' },
    { id: 'place', no: 2, name: '位置', picks: 1, payout: 1.6, rule: '揀一隻，跑入頭三名就中。',
      intro: '揀一隻馬，跑入頭三名就中。中嘅機會大啲，但派彩通常少啲。出賽馬匹少嘅時候規則唔同，留意場內公布。' },
    { id: 'q', no: 3, name: '連贏（Q）', picks: 2, payout: 12, rule: '揀兩隻，包辦頭兩名，唔理次序。',
      intro: '揀兩隻馬，佢哋包辦頭兩名就中，邊隻先到都得。' },
    { id: 'pq', no: 4, name: '位置 Q', picks: 2, payout: 4, rule: '揀兩隻，兩隻都入頭三。',
      intro: '揀兩隻馬，兩隻都跑入頭三名就中，唔理次序。' },
    { id: 'trio', no: 5, name: '單 T／三重彩', picks: 3, payout: 20, payoutOrdered: 120, rule: '揀三隻：單 T 唔理次序，三重彩要連次序都啱。',
      intro: '揀三隻馬。單 T 只要佢哋係頭三名，唔理次序；三重彩要連次序都啱，難好多。' }
  ],
  // 香港賽馬會公開本地彩池標準抽水率（%）：獨贏／位置／連贏／位置Q 約 17.5%，單T 約 19.5%，三重彩約 25%
  takeout: { win: 17.5, place: 17.5, q: 17.5, pq: 17.5, trio: 19.5, tierce: 25 },
  startChips: 1000,
  // 示範賽馬匹：虛構馬名，避免同真實馬匹混淆
  runners: [
    { no: 1, name: '快活之星', silk: '#E63946', cap: '#2F5DFF' },
    { no: 2, name: '銅鑼灣號', silk: '#2F5DFF', cap: '#FFD23F' },
    { no: 3, name: '射燈閃閃', silk: '#22B45A', cap: '#F3F0E6' },
    { no: 4, name: '禮拜三夜', silk: '#FFD23F', cap: '#E63946' },
    { no: 5, name: '電車叮叮', silk: '#F3F0E6', cap: '#22B45A' },
    { no: 6, name: '跑馬地仔', silk: '#9B5DE5', cap: '#FFD23F' },
    { no: 7, name: '草地飛毛', silk: '#F77F00', cap: '#2F5DFF' },
    { no: 8, name: '號碼黃', silk: '#00B4D8', cap: '#E63946' }
  ],

  // ---------- 每日一貼（20 張香港跑馬文化冷知識）----------
  // draft: true = 公開史料整理草稿，正式提交前由研究組核對來源
  dailyTips: [
    { q: '香港第一場賽馬幾時、喺邊度舉行？', a: '1846 年 12 月，喺跑馬地舉行，當時仲係由英軍同洋商籌辦嘅周年大賽。', src: 'Wikipedia: Happy Valley Racecourse（待以馬會史料核對）', art: 'gate', status: 'ready' },
    { q: '入跑馬地馬場要幾多錢？', a: '公眾席入場費港幣 10 元，用八達通嘟一聲就可以入場睇夜馬。', src: '香港旅遊發展局 Discover Hong Kong', art: 'ticket', status: 'ready' },
    { q: '幾多歲先可以入馬場？', a: '必須年滿 18 歲先可以進入馬場範圍及參與任何相關活動。', src: '香港旅遊發展局、香港賽馬會', art: 'ticket', status: 'ready' },
    { q: '旅客入場有咩優惠？', a: '香港賽馬會不時推出旅客免費進入公眾席優惠（持有效旅遊證件並年滿 18 歲），最新安排以馬會公布為準。', src: '香港旅遊發展局', art: 'ticket', status: 'ready' },
    { q: '一個馬季有幾多個賽馬日？', a: '2024/25 馬季共有 88 個賽馬日，通常由每年 9 月開鑼跑至翌年 7 月中歇暑。', src: 'RTHK，2025-07-17', art: 'horse', status: 'ready' },
    { q: '點解禮拜三晚會有夜馬？', a: '1973 年跑馬地裝設巨型泛光燈後首辦夜賽，令返工一族收工都可以入場放鬆，後來演變成享譽國際嘅「Happy Wednesday」。', src: '公開史料草稿（待研究組核對）', art: 'moon', status: 'ready', draft: true },
    { q: '「跑馬地」同「快活谷」個名點嚟？', a: '英文名 Happy Valley 原係 19 世紀英人對山谷嘅稱呼；自 1846 年闢作賽馬場後，華人就稱呢度為「跑馬地」，亦沿用音意並譯嘅「快活谷」。', src: '公開史料草稿（待研究組核對）', art: 'gate', status: 'ready', draft: true },
    { q: '沙田馬場幾時啟用？', a: '1978 年 10 月 7 日正式開幕，建於沙田海填海地之上，係香港第二個、亦係規模最大嘅賽馬場。', src: '公開史料草稿（待研究組核對）', art: 'horse', status: 'ready', draft: true },
    { q: '1918 年跑馬地發生咩事？', a: '1918 年 2 月 26 日跑馬地馬場竹棚看台倒塌並引發大火，造成逾六百人罹難，係香港歷史上最嚴重火災之一，之後看台全面改建為石屎建築。', src: '公開史料草稿（待研究組核對）', art: 'fire', status: 'ready', draft: true },
    { q: '香港賽馬幾時職業化？', a: '1971 年香港賽馬正式由業餘轉為職業化，引入專業練馬師、見習騎師學校及更嚴謹嘅賽事監管制度。', src: '公開史料草稿（待研究組核對）', art: 'horse', status: 'ready', draft: true },
    { q: '「馬照跑、舞照跳」係邊個講？', a: '1980 年代中英談判期間流傳嘅經典講法，用以形容香港九七後保留原有生活方式與「一國兩制」承諾，跑馬成為香港文化象徵之一。', src: '公開史料草稿（待研究組核對）', art: 'moon', status: 'ready', draft: true },
    { q: '「綵衣」係咩？', a: '每位馬主向馬會註冊嘅專屬顏色與幾何圖案，騎師出賽時穿着，方便觀眾同評述員喺高速奔跑嘅馬群中一眼認出邊隻馬。', src: '香港賽馬會（待核對）', art: 'silks', status: 'ready' },
    { q: '「負磅」係咩意思？', a: '馬匹出賽時連同騎師與馬鞍所背負嘅總重量，評磅員透過調整負磅拉近強弱馬距離，令賽事更具懸念。', src: '香港賽馬會（待核對）', art: 'horse', status: 'ready' },
    { q: '「檔位」點樣影響賽果？', a: '檔位係馬匹喺起跑閘箱嘅排位（1 檔最貼內欄）。喺彎急直路短嘅跑馬地，內檔往往更易慳位；外檔馬則較易被迫走外疊蝕腳程。', src: '公開史料草稿（待研究組核對）', art: 'gate', status: 'ready', draft: true },
    { q: '香港賽馬點樣分班？', a: '一般讓賽分為第一班至第五班（一班最高、五班最低），按馬匹評分編班，表現出色會加分升班，反之減分降班；頂尖名駒則角逐級際大賽。', src: '公開史料草稿（待研究組核對）', art: 'ticket', status: 'ready', draft: true },
    { q: '香港啲馬由邊度嚟？', a: '香港本地並無商業育馬場，現役賽駒幾乎全部從澳洲、新西蘭、英國、愛爾蘭等海外地區購入後空運來港受訓。', src: '公開史料草稿（待研究組核對）', art: 'horse', status: 'ready', draft: true },
    { q: '「晨操」係咩？', a: '清晨五、六點喺馬場跑道進行嘅馬匹操練與試閘，好多馬迷同評馬人會透過晨操狀態判斷馬匹今場係咪勇態。', src: '香港賽馬會、受訪者（待核對）', art: 'moon', status: 'ready' },
    { q: '香港賽馬博物館喺邊、幾時開？', a: '位於跑馬地馬場快活看台二樓，1996 年開幕，免費開放參觀，館內珍藏歷代馬王獎盃、綵衣及香港賽馬史料。', src: 'Wikipedia: Hong Kong Racing Museum（待以馬會資料核對）', art: 'gate', status: 'ready' },
    { q: '跑馬地馬場中間嗰片草地做咩用？', a: '非賽馬日係向公眾開放嘅跑馬地遊樂場，設有足球場、欖球場、曲棍球場及環場緩跑徑，係港島最受歡迎嘅社區運動空間之一。', src: '公開史料草稿（待研究組核對）', art: 'silks', status: 'ready', draft: true },
    { q: '「頭馬」「孖寶」係咩意思？', a: '「頭馬」即係該場冠軍馬；「孖寶」係連續兩場賽事都估中頭馬嘅過關玩法，廣東話日常亦常用「跑出頭馬」形容旗開得勝。', src: '公開史料草稿（待研究組核對）', art: 'ticket', status: 'ready', draft: true }
  ],
  dailyStart: '2026-11-01', // 第 1 張卡嘅日期（香港時間），之後每日一張循環

  // ---------- 馬場故事 ----------
  timeline: [
    { year: '1846', title: '開埠初期', text: '跑馬地舉行首場賽馬，以外籍人士社交活動為主。', scene: 'early', img: 'media/preview/tl-1846.jpg', archival: true, verify: false, src: 'Wikimedia Commons (Public Domain)' },
    { year: '1884', title: '賽馬會成立', text: '香港賽馬會成立，賽馬仍屬業餘性質。', scene: 'club', img: 'media/preview/tl-1884.jpg', archival: true, verify: true, src: 'Wikimedia Commons (Public Domain)' },
    { year: '1918', title: '馬棚大火', text: '跑馬地看台失火，成為城市災難同集體記憶。', scene: 'fire', img: 'media/preview/tl-1918.jpg', archival: true, verify: true, src: 'Wikimedia Commons (Public Domain)' },
    { year: '1971', title: '職業化', text: '由業餘賽馬轉為職業賽馬，並於 1977 年發出最後一張傳統大馬票。', scene: 'pro', img: 'media/shatin/vintage-ticket-1977.jpg', verify: false, src: '小組沙田馬場實拍・1977「最後馬票」展品（2026-12）' },
    { year: '1978', title: '沙田馬場啟用', text: '賽馬由港島擴展到新市鎮，形成週三夜馬、週末日馬嘅格局。', scene: 'shatin', img: 'media/shatin/shatin-sunset-wide.jpg', verify: false, src: '小組沙田馬場實拍（2026-12）' },
    { year: '2000s', title: '國際化', text: '名駒出征海外；2024/25 馬季內地旅客入場約 19.6 萬人次。', scene: 'world', img: 'media/preview/race-hkir.jpg', verify: false, src: 'The Straight, 2025；參考圖：Will629 (CC BY 4.0)' }
  ],
  courses: [
    { name: '跑馬地', tag: '新手首選', first: true, img: 'media/preview/hero-hv-night.jpg', rows: [['幾時', '星期三晚（夜馬）'], ['入場人次 2024/25', '全季約 54.8 萬（The Straight, 2025）'], ['氣氛', '市區夜生活感，有 Happy Wednesday 主題夜'], ['網站重點', '入場指南首選；馬場聲音地圖']] },
    { name: '沙田', tag: '大賽日去', first: false, img: 'media/shatin/shatin-sunset-wide.jpg', rows: [['幾時', '週末及公眾假期日間'], ['入場人次 2024/25', '每個賽馬日平均約 22,900（The Straight, 2025）'], ['氣氛', '規模較大，國際大賽同名駒多數喺度出賽'], ['網站重點', '大賽日提示；名駒同賽事介紹']] }
  ],
  races: [
    { name: '國際騎師錦標賽', month: '12 月', course: '跑馬地', img: 'media/preview/race-ijc.jpg', text: '世界各地頂尖騎師同場較量，夜馬氣氛最濃嘅一晚。' },
    { name: '香港國際賽事', month: '12 月', course: '沙田', img: 'media/shatin/finish-arch-gallop.jpg', text: '全年焦點，多項國際一級賽同日舉行。' },
    { name: '農曆新年賽馬日', month: '正月', course: '沙田', img: 'media/preview/race-cny.jpg', text: '節日傳統，唔少家庭一年只去呢一次。' },
    { name: '香港打吡大賽', month: '3 月', course: '沙田', img: 'media/preview/race-derby.jpg', text: '只限四歲馬參加，每匹馬一生只有一次機會。' },
    { name: '冠軍賽馬日', month: '4 月', course: '沙田', img: 'media/shatin/shatin-twilight-screen.jpg', text: '多項一級賽同日舉行，馬季後段嘅高潮。' }
  ],

  // ---------- 馬場星空（24 顆香港賽馬傳奇星體 × 35+ 跨年代關係網；史料數據供組員覆核） ----------
  stars: {
    nodes: [
      // === 1970–80 年代星團（奠基時代） ===
      {
        id: 'kv', type: 'horse', name: '祿怡', en: 'Silver Lining', era: '1970–80 年代', x: 260, y: 540,
        img: 'media/preview/star-kv.jpg', imgCredit: 'Wikimedia Commons (CC)',
        pedigree: { origin: '澳洲', coat: '棗色', foaled: '1973', sire: 'Silver Shark (IRE)', dam: 'Eagerly (AUS)', damsire: 'Eager', style: '全能長途鐵馬' },
        stats: [['3 屆', '香港馬王'], ['15 勝', '頭馬紀錄'], ['首代', '殿堂馬王']],
        bio: '香港賽馬職業化初期最具代表性嘅殿堂級馬王，曾三度榮膺香港馬王，無論短途抑或長途均所向披靡，係老一輩馬迷口中「鐵馬」嘅代名詞。',
        milestones: [
          ['1978', '勇奪香港冠軍暨遮打盃，展開馬王霸業'],
          ['1979–81', '連續三季封王香港馬王，締造首代傳奇'],
          ['1982', '光榮退役，成為香港賽馬博物館重要歷史展品主角']
        ],
        fact: '「祿怡」係香港史上首匹三度成為香港馬王嘅賽駒，地位猶如 70 年代香港馬壇圖騰。',
        src: '香港賽馬會公開史料（待研究組覆核）'
      },
      {
        id: 'gn', type: 'trainer', name: '佐治摩亞', en: 'George Moore', era: '1970–80 年代 · 11 屆冠軍', x: 210, y: 310,
        img: 'media/preview/star-gn.jpg', imgCredit: 'State Library of Queensland (PD)',
        stats: [['11 屆', '冠軍練馬師'], ['殿堂級', '澳洲來港名帥'], ['父子檔', '大摩之父']],
        bio: '澳洲傳奇騎師出身，1970 年代來港開倉即橫掃 11 屆香港冠軍練馬師，一手訓練出馬王「祿怡」，更將練馬哲學傳承俾兒子約翰摩亞（大摩），影響香港馬壇近半世紀。',
        milestones: [
          ['1972', '來港從練，將現代澳洲練馬系統引入香港'],
          ['1973–85', '先後 11 次奪得香港冠軍練馬師殊榮'],
          ['1985', '退休交棒予兒子約翰摩亞，成就馬壇父子佳話']
        ],
        fact: '佐治摩亞未做練馬師前本身亦係世界級騎師，曾贏過英國葉森打吡大賽。',
        src: '香港賽馬會公開史料（待研究組覆核）'
      },
      // === 1990 年代星團（三冠與衝出香港） ===
      {
        id: 'rv', type: 'horse', name: '翠河', en: 'River Verdon', era: '1990 年代', x: 520, y: 760,
        img: 'media/preview/star-rv.jpg', imgCredit: 'Wikimedia Commons · 香港賽馬博物館展品 (CC)',
        pedigree: { origin: '愛爾蘭', coat: '棗色', foaled: '1987', sire: 'Be My Native (USA)', dam: 'Tuyenu (GB)', damsire: 'Welsh Pageant', style: '中長途三冠王者' },
        stats: [['唯一', '香港三冠王'], ['3 屆', '香港馬王'], ['16 勝', '經典名駒']],
        bio: '至今仍然係香港賽馬史上唯一一匹喺同一馬季內橫掃「董事盃、香港金盃、遮打盃」三關嘅三冠王，並三度成為香港馬王，係 90 年代沙田馬場最響亮嘅名字。',
        milestones: [
          ['1991', '奪得香港打吡大賽，正式晉身頂級長途王者'],
          ['1993/94', '單季連贏三冠大賽全部三關，成史上唯一三冠王'],
          ['1994', '代表香港遠征美國雅靈頓百萬大賽']
        ],
        fact: '三冠大賽由 1600 米跑到 2400 米，要兼備速度同長力，至今三十年仍未有第二匹馬完成壯舉。',
        src: '香港賽馬會公開史料（待研究組覆核）'
      },
      {
        id: 'ia', type: 'trainer', name: '愛倫', en: 'Ivan Allan', era: '1990–2000 年代 · 練馬奇才', x: 640, y: 270,
        stats: [['3 屆', '冠軍練馬師'], ['遠征先鋒', '攻克日本 G1'], ['名駒搖籃', '靚蝦王幕後']],
        bio: '星馬及英國背景嘅國際級練馬奇才，來港後三度奪冠軍練馬師，並帶領「靚蝦王」於 2000 年攻克日本安田紀念，打開香港賽駒遠征海外一級賽嘅歷史大門。',
        milestones: [
          ['1992', '來港開倉即憑精細操練策略迅速躋身前列'],
          ['2000', '派「靚蝦王」遠征東京勇奪安田紀念，震驚亞洲馬壇'],
          ['2004', '光榮退休，旗下馬房理念深遠影響後輩練馬師']
        ],
        fact: '愛倫當年力排眾議帶香港馬遠征日本，證明香港本地訓練嘅賽駒足以挑戰世界強權。',
        src: '香港賽馬會公開史料（待研究組覆核）'
      },
      {
        id: 'iw', type: 'horse', name: '靚蝦王', en: 'Fairy King Prawn', era: '1999–2000 年代', x: 690, y: 500,
        img: 'media/preview/star-iw.jpg', imgCredit: 'Wikimedia Commons (CC)',
        pedigree: { origin: '澳洲', coat: '棗色', foaled: '1995', sire: 'Danehill (USA)', dam: 'Twiglet (AUS)', damsire: 'Twig Moss', style: '短途一哩後上爆發' },
        stats: [['史上首匹', '海外 G1 冠軍'], ['2 屆', '香港馬王'], ['2000', '日本安田紀念']],
        bio: '香港賽馬衝出國際嘅破冰功臣！2000 年遠征日本東京競馬場以凌厲後勁勇奪安田紀念，成為史上第一匹喺海外勝出一級賽嘅香港代表，掀開香港賽馬國際化新章。',
        milestones: [
          ['1999', '勇奪香港短途錦標，嶄露頭角'],
          ['2000', '遠征日本攻下安田紀念，締造香港馬壇歷史第一'],
          ['2000–01', '兩度榮膺香港馬王，奠定千禧年代初霸主地位']
        ],
        fact: '「靚蝦王」當年贏完日本安田紀念返港時，唔少市民喺新聞見到五星旗與區旗並列賽場，印象極深。',
        src: '香港賽馬會公開史料（待研究組覆核）'
      },
      // === 2000 年代星團（連勝神話與十三少） ===
      {
        id: 'tc', type: 'trainer', name: '告東尼', en: 'Tony Cruz', era: '見習騎師 → 冠軍練馬師', x: 960, y: 260,
        img: 'media/preview/star-tc.jpg', imgCredit: 'Will629 (CC0)',
        stats: [['6 屆', '冠軍騎師'], ['2 屆', '冠軍練馬師'], ['1973', '首屆見習生']],
        bio: '香港賽馬職業化後第一代見習騎師學校畢業生，先以騎師身份六奪香港冠軍，退役後轉任練馬師同樣兩度封王並訓練出「精英大師」，係「騎師 → 練馬師」本地職業生涯嘅最高典範。',
        milestones: [
          ['1973', '入讀首屆香港見習騎師學校，展開職業生涯'],
          ['1979–95', '六度奪得香港冠軍騎師，並赴歐洲策騎揚名'],
          ['1996 至今', '轉任練馬師，兩奪冠軍並炮製 17 連勝馬王「精英大師」']
        ],
        fact: '香港賽馬會每年頒發俾成績最佳本地騎師嘅「告東尼獎」，正係以佢命名。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'sw', type: 'horse', name: '精英大師', en: 'Silent Witness', era: '2000 年代', x: 940, y: 560,
        img: 'media/preview/star-sw.jpg', imgCredit: 'Will629 (CC0)',
        pedigree: { origin: '澳洲', coat: '棗色', foaled: '1999', sire: 'El Moxie (USA)', dam: 'Jade Tiara (AUS)', damsire: 'Bureaucracy', style: '極致前速領放短途王' },
        stats: [['17 連勝', '不敗神話'], ['2 屆', '香港馬王'], ['短途三冠', '03/04 季']],
        bio: '香港賽馬史上最具傳奇色彩嘅短途王，出道即創下 17 連勝不敗神話，更曾遠征日本揚威短途馬錦標。當年每次出賽沙田馬場幾乎萬人空巷，係唔少香港人對「馬王」嘅第一個深刻記憶。',
        milestones: [
          ['2002', '出道首戰即輕鬆大勝，展開 17 連勝傳奇'],
          ['2003–04', '連奪香港短途錦標並橫掃香港速度系列三冠'],
          ['2005', '遠征日本中山競馬場，勇奪一級賽短途馬錦標']
        ],
        fact: '沙田馬場公眾席入口處豎立咗「精英大師」嘅一比一銅像，至今仍係馬迷熱門打卡地標。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'fc', type: 'jockey', name: '高雅志', en: 'Felix Coetzee', era: '南非名將 · 港馬常客', x: 860, y: 840,
        img: 'media/preview/star-fc.jpg', imgCredit: '參考示意：Ricky Kwok (CC BY-SA 4.0)',
        stats: [['17 戰全勝', '策騎精英大師'], ['逾 650 勝', '香港頭馬'], ['長期搭檔', '人馬合一']],
        bio: '南非出身嘅頂尖騎師，喺香港策騎多年以冷靜精準著稱。佢幾乎包辦咗「精英大師」整個 17 連勝時期嘅所有鞍上策騎，展現出「人馬長期互信」對一匹傳奇名駒有幾關鍵。',
        milestones: [
          ['1992', '開始長期來港策騎，成為香港馬壇中堅力量'],
          ['2002–05', '夥拍「精英大師」創下 17 連勝及日本短途馬錦標佳績'],
          ['2008', '離港返南非後轉任策騎指導，培育新一代騎師']
        ],
        fact: '高雅志多年後仍經常喺訪問中提起「精英大師」，形容策騎佢係一生難遇嘅速度體驗。',
        src: '公開賽馬史料（待研究組覆核）'
      },
      {
        id: 'df', type: 'trainer', name: '霍利時', en: 'David Ferraris', era: '2000–10 年代 · 南非名帥', x: 1120, y: 980,
        stats: [['杜拜封王', '司馬經典賽'], ['爪皇凌雨', '世界巡迴冠軍'], ['南非冠軍', '練馬世家']],
        bio: '南非冠軍練馬師出身，2003 年來港從練不久即一手炮製世界級長途馬王「爪皇凌雨」，先後攻下香港打吡、女皇盃及杜拜司馬經典賽，將香港長途賽駒推上世界之巔。',
        milestones: [
          ['2003', '獲香港賽馬會邀請來港開倉從練'],
          ['2005', '訓練「爪皇凌雨」奪世界錦標巡迴賽總冠軍'],
          ['2007', '帶領「爪皇凌雨」遠征杜拜攻克司馬經典賽']
        ],
        fact: '霍利時嘅兒子係騎師霍宏聲（Luke Ferraris）。佢曾兩奪南非冠軍見習騎師，之後來港策騎。',
        sourceUrl: 'https://racing.hkjc.com/en-us/local/information/jockeyprofile?JockeyCode=FEL',
        src: '香港賽馬會公開史料（待研究組覆核）'
      },
      {
        id: 'vp', type: 'horse', name: '爪皇凌雨', en: 'Vengeance of Rain', era: '2000 年代', x: 1160, y: 740,
        img: 'media/preview/star-vp.jpg', imgCredit: 'Wikimedia Commons (CC)',
        pedigree: { origin: '新西蘭', coat: '棗色', foaled: '2000', sire: 'Zabeel (NZ)', dam: 'Danelagh (AUS)', damsire: 'Danehill', style: '氣勢磅礴中長途均速' },
        stats: [['杜拜 G1', '司馬經典賽'], ['世界總冠軍', '2005 巡迴賽'], ['2007', '香港馬王']],
        bio: '2000 年代最具霸氣嘅香港長途王者，2005 年奪得世界錦標巡迴賽總冠軍，2007 年更遠征杜拜以強悍氣勢攻克司馬經典賽，打破香港馬只擅短途嘅刻板印象。',
        milestones: [
          ['2005', '連贏香港打吡、女皇盃及香港盃，封王世界錦標巡迴賽'],
          ['2007', '遠征杜拜詩柏馬場勇奪杜拜司馬經典賽'],
          ['2007', '榮膺香港馬王，成為香港長途馬代表作']
        ],
        fact: '「爪皇凌雨」退役後移居新西蘭牧場頤養天年，至今仍被譽為香港史上最強中長途馬之一。',
        src: '香港賽馬會公開史料（待研究組覆核）'
      },
      {
        id: 'dw', type: 'jockey', name: '韋達', en: 'Douglas Whyte', era: '十三少 · 騎師轉練馬師', x: 1180, y: 470,
        img: 'media/preview/star-dw.jpg', imgCredit: 'Wikimedia Commons (CC)',
        stats: [['13 連霸', '香港冠軍騎師'], ['1813 勝', '歷史級紀錄'], ['2019', '轉任練馬師']],
        bio: '外號「十三少」，由 2000/01 至 2012/13 連續 13 季壟斷香港冠軍騎師寶座，創下 1,813 場香港頭馬神話。2019 年掛靴後隨即轉任練馬師，同告東尼一樣寫下「騎轉練」新篇章。',
        milestones: [
          ['2001–13', '史無前例連續 13 季奪得香港冠軍騎師'],
          ['2019', '以 1,813 場香港頭馬榮休，獲發練馬師牌照'],
          ['2022', '憑「將王」以練馬師身份連奪香港金盃及遮打盃']
        ],
        fact: '韋達喺騎師時代幾乎每個賽馬日都係馬迷重心，「買韋達」一度係香港馬場流行語。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      // === 2010 年代星團（大摩王朝與雷神潘頓雙雄） ===
      {
        id: 'jm2', type: 'trainer', name: '約翰摩亞', en: 'John Moore', era: '大摩 · 7 屆冠軍練馬師', x: 1360, y: 210,
        stats: [['7 屆', '冠軍練馬師'], ['1735 勝', '港史紀錄'], ['大賽王', '步步友／美麗傳承']],
        bio: '馬迷暱稱「大摩」，承繼父親佐治摩亞衣缽掌管馬房長達 35 年，累積 1,735 場香港頭馬並訓練出「步步友」、「美麗傳承」等無數大賽名駒，係香港現代賽馬最具影響力練馬師之一。',
        milestones: [
          ['1985', '接棒父親佐治摩亞開倉，正式展開大摩時代'],
          ['2014–19', '先後炮製國際高分馬王「步步友」及兩屆馬王「美麗傳承」'],
          ['2020', '以 1,735 場頭馬光榮退休，締造香港練馬師里程碑']
        ],
        fact: '大摩極度擅長物色海外優質自購馬來港角逐大賽，香港打吡及國際賽獎盃多到數唔清。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'aq', type: 'horse', name: '步步友', en: 'Able Friend', era: '2010 年代', x: 1410, y: 450,
        pedigree: { origin: '澳洲', coat: '栗色', foaled: '2009', sire: 'Shamardal (USA)', dam: 'Ponte Piccolo (NZ)', damsire: 'Volksraad', style: '大步幅後上一哩巨獸' },
        stats: [['127 分', '港馬評分高峰'], ['2014/15', '香港馬王'], ['巨無霸', '體重逾千三磅']],
        bio: '2010 年代中期震撼全球嘅一哩巨無霸，體格魁梧但步幅驚人，於 2014 年香港一哩錦標以壓倒姿態大勝，國際評分一度高企 127 分，創下當時香港賽駒歷史新高。',
        milestones: [
          ['2014', '橫掃香港一哩錦標，以極具統治力姿態稱王'],
          ['2015', '榮膺香港馬王，並獲評為全球最高評分草地一哩馬之一'],
          ['2015', '代表香港遠征英國皇家雅士谷女皇安妮錦標']
        ],
        fact: '「步步友」係一匹紅棕色巨馬，體重高達 1,300 磅以上，喺沙田大直路衝刺時氣勢極具壓迫感。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'jm3', type: 'jockey', name: '莫雷拉', en: 'João Moreira', era: '雷神 · 單季 170 勝', x: 1450, y: 690,
        img: 'media/preview/star-jm3.jpg', imgCredit: 'Wikimedia Commons (CC)',
        stats: [['4 屆', '冠軍騎師'], ['170 勝', '單季港史紀錄'], ['單日 8 勝', '沙田神蹟']],
        bio: '巴西出生、馬迷尊稱「雷神」，2013 年來港，2014/15 馬季首奪香港冠軍騎師。佢曾創下單日 8 勝同單季 170 場頭馬嘅紀錄，策騎風格極具爆發力與戲劇感。',
        milestones: [
          ['2014/15', '首奪香港冠軍騎師，與「步步友」成為黃金拍檔'],
          ['2016/17', '單季狂掃 170 場頭馬並創下沙田單日 8 勝神話'],
          ['2022', '離港展開全球客串，仍不時返港出戰大賽']
        ],
        fact: '莫雷拉同潘頓多年嚟喺香港上演嘅「雷神 vs 潘頓」冠軍騎師爭霸戰，係 2010 年代馬場最大看點。',
        sourceUrl: 'https://racing.hkjc.com/en-us/local/information/jockeyprofile?jockeyid=MOJ&season=Previous',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'bt', type: 'horse', name: '美麗傳承', en: 'Beauty Generation', era: '2010 年代', x: 1620, y: 340,
        img: 'media/preview/star-bt.jpg', imgCredit: 'Wikimedia Commons (CC)',
        pedigree: { origin: '新西蘭', coat: '棗色', foaled: '2012', sire: 'Road to Rock (AUS)', dam: 'Stylish Bel (AUS)', damsire: 'Bel Esprit', style: '高步速主動領放一哩王' },
        stats: [['10 連勝', '一哩王者'], ['2 屆', '香港馬王'], ['8 項 G1', '大賽專家']],
        bio: '以強悍主動領放打法聞名嘅超級一哩王，曾寫下跨季 10 連勝與兩屆香港馬王佳績，亦喺沙田 1600 米留低極具代表性嘅快時間紀錄，承接起「步步友」與「金鎗六十」之間嘅火炬。',
        milestones: [
          ['2017', '爆冷攻下香港一哩錦標，展開一哩王朝'],
          ['2018/19', '全季 8 戰全勝創下歷史，蟬聯香港馬王'],
          ['2019', '連贏 10 場賽事，成為當時香港獎金最高賽駒']
        ],
        fact: '「美麗傳承」係典型主動放頭型馬王，同後來擅長後上追殺嘅「金鎗六十」風格形成鮮明對比。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      // === 2010–20 年代星團（全本地華人班底傳奇） ===
      {
        id: 'fl', type: 'trainer', name: '呂健威', en: 'Francis Lui', era: '見習騎師 → 冠軍練馬師', x: 1640, y: 820,
        img: 'media/preview/star-fl.jpg', imgCredit: 'Will629 (CC0)',
        stats: [['2023/24', '冠軍練馬師'], ['26 勝', '訓練金鎗六十'], ['穩紮穩打', '馬房管理']],
        bio: '同樣由香港見習騎師出身，退役後由馬房助理一步步晉升為練馬師。佢以細心保護馬匹健康、唔急於催谷見稱，成功令「金鎗六十」長期保持巔峰，更於 2023/24 馬季首奪香港冠軍練馬師。',
        milestones: [
          ['1975', '以見習騎師身份出道，累積前線實戰經驗'],
          ['1996', '獲發香港練馬師牌照，獨立掌管馬房'],
          ['2020–24', '憑「金鎗六十」屢創紀錄，並於 23/24 季封王冠軍練馬師']
        ],
        fact: '面對全城焦點馬王，呂健威堅持只安排適量出賽，令「金鎗六十」跑到八歲仍奪一級賽。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'gs', type: 'horse', name: '金鎗六十', en: 'Golden Sixty', era: '2010–20 年代', x: 1680, y: 600,
        img: 'media/preview/star-gs.jpg', imgCredit: 'Will629 (CC BY 4.0)',
        pedigree: { origin: '澳洲', coat: '棕色', foaled: '2015', sire: "Medaglia d'Oro (USA)", dam: 'Gaudeamus (USA)', damsire: 'Distorted Humor', style: '招牌外欄狂奔後上加速' },
        stats: [['26 場', '香港頭馬紀錄'], ['3 屆', '香港馬王'], ['10 項', '一級賽冠軍']],
        bio: '全港首匹三奪香港馬王兼累積 26 場頭馬嘅超級佳駟，亦係史上首匹由全本地班底（華人練馬師呂健威＋華人騎師何澤堯）攜手締造嘅一代傳奇，憑招牌末段後上加速俘虜無數年輕馬迷。',
        milestones: [
          ['2020', '橫掃四歲馬經典賽事系列三冠（包括香港打吡大賽）'],
          ['2021–23', '連續三屆榮膺香港馬王，三奪香港一哩錦標'],
          ['2024', '於沙田馬場舉行盛大榮休歡送儀式，光榮退役']
        ],
        fact: '「金鎗六十」一生 31 戰錄得 26 冠，累積獎金超過 1.67 億港元，創下香港賽馬史紀錄。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'vh', type: 'jockey', name: '何澤堯', en: 'Vincent Ho', era: '香港土生土長華人騎師', x: 1470, y: 970,
        img: 'media/preview/star-vh.jpg', imgCredit: 'Will629 (CC0)',
        stats: [['4 屆', '告東尼獎'], ['2023', '國際騎師冠軍'], ['本地出身', '華人代表']],
        bio: '香港土生土長、經馬會見習騎師學校培養出嚟嘅新一代代表。佢唔單止全程夥拍「金鎗六十」橫掃 26 場頭馬，更成為首位奪得浪琴國際騎師錦標賽冠軍嘅香港華人騎師，令唔少年輕人重新認識香港馬壇。',
        milestones: [
          ['2010', '結束海外受訓返港展開見習騎師生涯，迅速奪最佳見習騎師'],
          ['2020–24', '夥拍「金鎗六十」三奪馬王，並四度榮膺告東尼獎'],
          ['2023', '於跑馬地力壓全球頂尖騎師，歷史性奪國際騎師錦標賽冠軍']
        ],
        fact: '何澤堯會定期到日本、英國等地客串磨練技術，係少數喺海外同樣贏得大賽嘅香港騎師。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      // === 2020 年代星團（揚威海外與新世代短途王） ===
      {
        id: 'zp', type: 'jockey', name: '潘頓', en: 'Zac Purton', era: '澳洲籍多屆香港冠軍騎師', x: 1890, y: 270,
        img: 'media/preview/star-zp.jpg', imgCredit: 'Wikimedia Commons (CC)',
        stats: [['多屆', '香港冠軍騎師'], ['破紀錄', '香港頭馬王'], ['大賽常勝', '美麗傳承／嘉應高昇']],
        bio: '澳洲籍頂尖騎師，2007 年來港發展至今已多度榮膺香港冠軍騎師，並打破韋達保持多年嘅香港頭馬總數紀錄。由「美麗傳承」到新星「嘉應高昇」，幾乎見證近十多年每一場大戰。',
        milestones: [
          ['2013/14', '首奪香港冠軍騎師，打破多年壟斷局面'],
          ['2018–24', '多次封王香港冠軍騎師，單季紀錄與總頭馬屢創新高'],
          ['2024–25', '夥拍新星「嘉應高昇」屢破沙田 1200 米場地紀錄']
        ],
        fact: '潘頓以極高出賽頻率同精準步速判斷聞名，係現今香港馬場最具統治力嘅騎師。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'dh', type: 'trainer', name: '大衛希斯', en: 'David Hayes', era: '兩屆冠軍 · 嘉應高昇幕後', x: 2040, y: 470,
        stats: [['2 屆', '香港冠軍練馬師'], ['兩度來港', '澳洲殿堂名帥'], ['短途新王', '嘉應高昇']],
        bio: '澳洲賽馬名人堂練馬師，1996 年首度來港兩奪冠軍，2020 年重返香江再創高峰，一手發掘並訓練出破盡沙田短途紀錄嘅超級新星「嘉應高昇」。',
        milestones: [
          ['1997–99', '首度來港即兩度榮膺香港冠軍練馬師'],
          ['2020', '重返香港開倉，為本地馬壇注入全新活力'],
          ['2024–25', '訓練「嘉應高昇」連勝多場大賽並刷新沙田 1200 米紀錄']
        ],
        fact: '大衛希斯早於 1990 年代已喺香港威震一時，相隔廿年回歸仍能炮製頂級短途馬王。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'kr', type: 'horse', name: '嘉應高昇', en: 'Ka Ying Rising', era: '2020 年代 · 新世代短途王', x: 2010, y: 690,
        img: 'media/preview/star-kr.jpg', imgCredit: 'Wikimedia Commons (CC)',
        pedigree: { origin: '新西蘭', coat: '棗色', foaled: '2020', sire: 'Shamexpress (NZ)', dam: 'Missy Moo (NZ)', damsire: 'Per Incanto', style: '破紀錄超高前速短途新王' },
        stats: [['破紀錄', '沙田 1200m'], ['連勝強勢', '新世代馬王'], ['短途 G1', '香港短途錦標']],
        bio: '近年最受矚目嘅新世代香港短途王者，憑驚人前速與末段餘勢屢次刷新沙田 1200 米場地紀錄，被全球馬壇視為接棒「精英大師」嘅新一代香港短途代表。',
        milestones: [
          ['2024', '打破沙田草地 1200 米多年場地紀錄，震動馬壇'],
          ['2024', '於浪琴香港國際賽事勇奪香港短途錦標（G1）'],
          ['2025', '橫掃香港速度系列短途大賽，問鼎全球最佳短途馬']
        ],
        fact: '「嘉應高昇」喺多場大賽最後 100 米已經大幅拋離對手，騎師甚至可以收韁輕鬆過終點。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'ds', type: 'trainer', name: '沈集成', en: 'Danny Shum', era: '馬房起家 · 遠征名帥', x: 1860, y: 970,
        img: 'media/preview/star-ds.jpg', imgCredit: 'Will629 (CC BY 4.0)',
        stats: [['澳日港', '跨國 G1 練馬師'], ['2003', '首獲練馬師牌'], ['遠征專家', '浪漫勇士幕後']],
        bio: '由見習騎師、馬房策騎員到副練馬師一路晉升，對香港馬房運作瞭如指掌。近年大膽帶領「浪漫勇士」先後遠征澳洲墨爾本、日本東京同杜拜，展現出香港練馬師精密嘅跨國備戰能力。',
        milestones: [
          ['2003', '正式獲發練馬師牌照，展開獨立練馬生涯'],
          ['2012', '憑「小橋流水」遠征英國皇家雅士谷勇奪皇席錦標'],
          ['2022–24', '訓練「浪漫勇士」連贏香港盃、覺士盾及安田紀念']
        ],
        fact: '遠征海外唔只要操馬，仲要安排檢疫、長途貨機、適應左轉跑道同當地草地質地，係成隊人嘅精密工程。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'rw', type: 'horse', name: '浪漫勇士', en: 'Romantic Warrior', era: '2020 年代', x: 1890, y: 740,
        img: 'media/preview/star-rw.jpg', imgCredit: 'Will629 (CC BY 4.0)',
        pedigree: { origin: '愛爾蘭', coat: '棗色', foaled: '2018', sire: 'Acclamation (GB)', dam: 'Folk Melody (IRE)', damsire: 'Street Cry', style: '靈活前置鬥心極強中距離王' },
        stats: [['三連霸', '香港盃 G1'], ['海外 G1', '澳日杜拜揚威'], ['打吡冠軍', '2022 季']],
        bio: '代表香港賽馬走向世界舞台嘅當代中距離王者，由馬會國際拍賣會出身，先後揚威香港盃、澳洲覺士盾及日本安田紀念，證明香港訓練出嘅賽駒具備世界頂尖實力。',
        milestones: [
          ['2022', '勇奪香港打吡大賽及首座浪琴香港盃（2000 米）'],
          ['2023', '遠征澳洲滿利谷，險勝奪得百年大賽覺士盾'],
          ['2024', '遠征日本東京勇奪安田紀念，年底締造香港盃三連霸']
        ],
        fact: '「浪漫勇士」係透過香港國際馬匹拍賣會購入，原本並非天價名門，卻跑成世界級馬王。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      },
      {
        id: 'jm', type: 'jockey', name: '麥道朗', en: 'James McDonald', era: '紐西蘭籍世界頂級騎師', x: 2080, y: 920,
        img: 'media/preview/star-jm.jpg', imgCredit: 'Will629 (CC BY 4.0)',
        stats: [['全球最佳', '浪琴騎師殊榮'], ['三連霸', '夥拍浪漫勇士'], ['大賽專家', '跨洲客串']],
        bio: '紐西蘭出生、長期稱霸澳洲馬壇嘅世界頂尖騎師，近年屢次專程飛抵香港及隨「浪漫勇士」征戰日本、澳洲與杜拜。佢嘅加盟體現香港賽馬高度國際化——本地馬房與全球頂尖騎師強強聯手。',
        milestones: [
          ['2012', '年紀輕輕已獲封紐西蘭冠軍騎師，其後轉戰澳洲悉尼稱王'],
          ['2022', '榮膺浪琴全球最佳騎師，並開始長期夥拍「浪漫勇士」'],
          ['2023–24', '策騎「浪漫勇士」連奪覺士盾、安田紀念及香港盃三連霸']
        ],
        fact: '喺香港大賽日，經常會見到來自澳洲、歐洲同日本嘅世界級騎師同場較技，係香港賽事水準極高嘅原因之一。',
        src: '香港賽馬會公開紀錄（待研究組覆核）'
      }
    ],
    edges: [
      // 訓練關係（trains）
      ['gn', 'kv', 'trains'],
      ['ia', 'iw', 'trains'],
      ['tc', 'sw', 'trains'],
      ['df', 'vp', 'trains'],
      ['jm2', 'aq', 'trains'],
      ['jm2', 'bt', 'trains'],
      ['fl', 'gs', 'trains'],
      ['ds', 'rw', 'trains'],
      ['dh', 'kr', 'trains'],
      // 策騎搭檔（rides）
      ['fc', 'sw', 'rides'],
      ['dw', 'iw', 'rides'],
      ['dw', 'vp', 'rides'],
      ['jm3', 'aq', 'rides'],
      ['zp', 'bt', 'rides'],
      ['vh', 'gs', 'rides'],
      ['jm', 'rw', 'rides'],
      ['zp', 'kr', 'rides'],
      // 本地傳承／師徒父子（mentors）
      ['gn', 'jm2', 'mentors'],
      ['tc', 'vh', 'mentors'],
      ['ia', 'ds', 'mentors'],
      // 騎師轉任練馬師（career）
      ['tc', 'dw', 'career'],
      ['tc', 'fl', 'career'],
      ['fl', 'ds', 'career'],
      // 五十年馬王時代傳承（era）
      ['kv', 'rv', 'era'],
      ['rv', 'iw', 'era'],
      ['iw', 'sw', 'era'],
      ['sw', 'vp', 'era'],
      ['vp', 'aq', 'era'],
      ['aq', 'bt', 'era'],
      ['bt', 'gs', 'era'],
      ['gs', 'rw', 'era'],
      ['rw', 'kr', 'era']
    ],
    routes: [
      { name: '五十年馬王星軌', steps: ['kv', 'rv', 'iw', 'sw', 'gs', 'rw', 'kr'], note: '由 1970 年代「祿怡」到 2020 年代「浪漫勇士」「嘉應高昇」，一氣呵成橫越半世紀香港馬王傳承。' },
      { name: '香港衝出國際', steps: ['ia', 'iw', 'sw', 'vp', 'rw'], note: '由 2000 年「靚蝦王」首破日本 G1，到「爪皇凌雨」杜拜封王與「浪漫勇士」澳日連捷。' },
      { name: '大摩父子與雙雄', steps: ['gn', 'jm2', 'aq', 'jm3', 'bt', 'zp'], note: '佐治摩亞交棒大摩，再聯手莫雷拉、潘頓締造 2010 年代沙田一哩王朝。' },
      { name: '由見習騎師到冠軍', steps: ['tc', 'dw', 'fl', 'vh', 'ds'], note: '香港見習騎師學校與馬房體系孕育出無數華人與本地傳奇——賽馬係一份專業，唔只係賭局。' }
    ]
  },

  // ---------- 馬場聲音（採訪地圖：含示範訪談摘要，實錄後直接替換音檔與逐字稿） ----------
  voices: [
    {
      id: 'stand', label: '看台', x: 34, y: 18, who: '老馬迷 · 陳伯（70 歲）',
      status: '示範草稿・待換真實受訪原聲',
      photo: 'media/shatin/crowd-screen.jpg',
      audio: 'media/preview/ambience-night.wav',
      audioNote: '快活谷看台夜場環境聲（待換受訪者原聲）',
      quote: '「以前七十年代睇『祿怡』，成個看台企滿人叫到拆天。其實入場唔一定要賭大錢，買十蚊二十蚊當買張戲飛，最過癮係同隔籬唔識嘅人一齊嗌衝線！」',
      questions: ['第一次入馬場係幾時、同邊個去？', '以前同而家嘅馬場有咩唔同？', '你點樣睇馬經？可唔可以示範一次？', '印象最深嘅一場賽事或者一匹馬？', '你點樣理解「玩」同「賭」嘅界線？', '你會點同第一次入馬場嘅年輕人講？']
    },
    {
      id: 'turf', label: '草地', x: 50, y: 64, who: '年輕馬迷 · Kiki（23 歲）',
      status: '示範草稿・待換真實受訪原聲',
      photo: 'media/shatin/paddock-wide.jpg',
      audio: 'media/preview/ambience-night.wav',
      audioNote: '跑道邊草地歡呼環境聲（待換受訪者原聲）',
      quote: '「第一次禮拜三放工跟朋友入快活谷，先發現原來十蚊入場費就可以喺港島高樓包圍下聽 Live Band、近距離睇馬衝刺，影相仲靚過好多打卡點！」',
      questions: ['點解會開始睇跑馬？', '身邊朋友點睇你鍾意跑馬？', '平時喺邊度接觸跑馬資訊？', '入場體驗最吸引你嘅係咩？', '第一次去有冇唔明或者尷尬嘅位？', '你會點樣推介俾朋友？']
    },
    {
      id: 'gate', label: '入口', x: 85, y: 94, who: '馬場攝影師／工作人員',
      status: '示範草稿・待換真實受訪原聲',
      photo: 'media/shatin/entry-turnstiles.jpg',
      audio: 'media/preview/ambience-night.wav',
      audioNote: '入場閘口現場環境聲（待換受訪者原聲）',
      quote: '「觀眾睇到嘅係衝線嗰一分鐘，但背後由清晨五點晨操、馬房照料、草地保養到檢疫運輸，每匹馬出賽背後至少有十幾個人默默配合。」',
      questions: ['你喺賽馬日嘅工作係點？', '賽馬日你幾點開工、幾點收工？', '觀眾睇唔到嘅一面係咩？', '近年馬場有咩變化？', '最難忘嘅一個畫面？', '想觀眾多留意啲咩？']
    },
    {
      id: 'kiosk', label: '啤酒園', x: 15, y: 94, who: 'Happy Wednesday 餐飲檔主',
      status: '示範草稿・待換真實受訪原聲',
      photo: 'media/shatin/grandstand-dusk.jpg',
      audio: 'media/preview/ambience-night.wav',
      audioNote: '啤酒園熱鬧夜色環境聲（待換受訪者原聲）',
      quote: '「每逢禮拜三夜馬，來自世界各地嘅旅客同中環上班族都會迫滿啤酒園，呢度已經變成香港獨一無二嘅星期三夜市文化。」',
      questions: ['星期三夜馬最忙係邊個時段？', '旅客同本地客最鍾意叫咩嘢食飲？', '點解快活谷嘅夜市氣氛特別唔同？', '最難忘嘅一場主題夜係邊次？']
    }
  ],

  // ---------- 入場指南 ----------
  guide: {
    // 時間係示範值，正式版按馬會賽期表填（待核實）
    arrive: '18:15', firstRace: '18:45', lastRace: '22:45', verify: true,
    entryFee: 10,
    food: { low: 50, mid: 80, high: 150 },
    transport: 20,
    visitorOffer: { from: '2025-09-07', to: '2026-07-12' },
    travel: '港鐵銅鑼灣站步行約 15 分鐘，或者搭電車到跑馬地總站',
    etiquette: '影相唔好對住馬匹開閃光燈；留意場內指示',
    watch: '開跑前去看台邊睇馬匹出場；第一次去建議淨係睇，唔使落注'
  },
  guideSteps: [
    { step: '01', title: '搭電車或港鐵到達', img: 'media/preview/guide-tram.jpg', desc: '去跑馬地可由銅鑼灣步行 15 分鐘或搭電車；去沙田可於賽馬日乘港鐵東鐵綫直達「馬場站」。' },
    { step: '02', title: '公眾席入口入場', img: 'media/shatin/entry-turnstiles.jpg', desc: '年滿 18 歲帶同身份證明文件，公眾席入場費 HK$10（八達通一嘟即入閘）。' },
    { step: '03', title: '睇大屏幕同馬匹出場', img: 'media/shatin/crowd-screen.jpg', desc: '開跑前十幾分鐘馬匹會喺沙圈亮相，場內巨型大屏幕會實時顯示檔位、賠率同出賽時間。' },
    { step: '04', title: '感受賽道邊衝線氣氛', img: 'media/shatin/finish-arch-gallop.jpg', desc: '站喺草地跑道邊感受衝過黃色終點拱門一刻嘅馬蹄聲同歡呼聲，唔落注一樣好玩。' }
  ],

  // ---------- 概念商店 ----------
  products: [
    { id: 'tee', name: '綵衣 T 恤', price: 168, art: 'tee', text: '印上你喺網站設計嘅綵衣。' },
    { id: 'postcards', name: '每日一貼明信片套裝', price: 88, art: 'cards', text: '20 張冷知識卡，原創插畫。' },
    { id: 'stickers', name: '馬照跑徽章貼紙', price: 38, art: 'sticker', text: '賽馬徽章同八個號碼布。' },
    { id: 'pin', name: '號碼布琺瑯襟章', price: 48, art: 'pin', text: '揀你嘅幸運號碼。' },
    { id: 'tote', name: '綵衣帆布袋', price: 128, art: 'tote', text: '同 T 恤一樣用你嘅綵衣。' },
    { id: 'wallpaper', name: '手機桌布', price: 0, art: 'phone', text: '收集七張每日一貼即送。' }
  ],

  // ---------- 幕後與來源 ----------
  sources: [
    ['RTHK. (2025, July 17). Club races back to growth as turnover nears HK$140bn.', 'https://news.rthk.hk/rthk/en/component/k2/1813792-20250717.htm'],
    ['The Standard. (2025). HKJC chief Engelbrecht-Bresges: Expanding global reach drives racing turnover to HK$139 billion.', 'https://www.thestandard.com.hk/news/article/306890/'],
    ['The Straight. (2025). Overseas punters, simulcast meetings help Hong Kong Jockey Club increase seasonal betting turnover.', 'https://thestraight.com.au/overseas-punters-simulcast-meetings-help-hong-kong-jockey-club-increase-seasonal-betting-turnover/'],
    ['Hong Kong Tourism Board. (n.d.). Hong Kong horse racing. Discover Hong Kong.', 'https://www.discoverhongkong.com/in/explore/culture/hong-kong-horse-racing.html'],
    ['Wikipedia. (n.d.). Happy Valley Racecourse.', 'https://en.wikipedia.org/wiki/Happy_Valley_Racecourse'],
    ['Wikipedia. (n.d.). Hong Kong Racing Museum.', 'https://en.wikipedia.org/wiki/Hong_Kong_Racing_Museum']
  ],
  // 預覽階段使用之 Wikimedia Commons 開放授權素材清單（日後替換自家實拍時逐項刪改即可）
  previewCredits: [
    ['media/shatin/*（12 張實拍相片＋3 段現場短片）', '首頁、馬場故事（沙田／馬票展品）、入場指南、馬場聲音、關於我們實錄', 'JOUR460 小組沙田馬場實地拍攝（2026-12）', '小組原創實拍素材（All Rights Reserved）', ''],
    ['media/preview/hv-night-wide.jpg', '首頁快活谷夜色背景', 'TypeZero · Happy Valley Racecourse-001.jpg', 'CC BY-SA 4.0（預覽參考）', 'https://commons.wikimedia.org/wiki/File:Happy_Valley_Racecourse-001.jpg'],
    ['media/preview/hero-hv-night.jpg', '馬場故事（跑馬地）、馬場聲音', 'ClarkSui · HappyValleyRacetrackatNightHongKong.JPG', 'CC BY-SA 3.0（預覽參考，待換自家實拍）', 'https://commons.wikimedia.org/wiki/File:HappyValleyRacetrackatNightHongKong.JPG'],
    ['media/preview/hv-crowd-night.jpg', '首頁「識」分組卡（香港夜景鳥瞰）', 'lumoplank · Hong Kong, Part 3 - HongKong8648.jpg', 'CC0（預覽參考）', 'https://commons.wikimedia.org/wiki/File:Hong_Kong,_Part_3_-_HongKong8648.jpg'],
    ['media/preview/tl-1846.jpg', '馬場故事 1846 歷史時間線', 'Happy Valley Racecourse c1860s.jpg', 'Public Domain（歷史檔案）', 'https://commons.wikimedia.org/wiki/File:Happy_Valley_Racecourse_c1860s.jpg'],
    ['media/preview/tl-1884.jpg', '馬場故事 1884 歷史時間線', 'Happy Valley Racecource c1900.jpg', 'Public Domain（歷史檔案）', 'https://commons.wikimedia.org/wiki/File:Happy_Valley_Racecource_c1900.jpg'],
    ['media/preview/tl-1918.jpg', '馬場故事 1918 馬棚大火', 'HappyvalleyfireHK1918.jpg', 'Public Domain（歷史檔案）', 'https://commons.wikimedia.org/wiki/File:HappyvalleyfireHK1918.jpg'],
    ['media/preview/tl-1971.jpg / race-ijc.jpg / race-champ.jpg / guide-screen.jpg / star-fc.jpg', '賽事動態、首頁、入場實景與騎師示意', 'Ricky Kwok (郭文棣) · Horse racing in Hong Kong 1–5', 'CC BY-SA 4.0（預覽參考，待換自家實拍）', 'https://commons.wikimedia.org/wiki/File:Horse_racing_in_Hong_Kong_1_-_The_Pack_Opens_by_Ricky_Kwok.jpg'],
    ['media/preview/course-st.jpg / race-cny.jpg', '沙田馬場對比、農曆新年賽馬日', 'WiNG / Wing1990hk · Sha Tin Racecourse', 'CC BY-SA 3.0 / CC BY 3.0（預覽參考）', 'https://commons.wikimedia.org/wiki/File:Sha_Tin_Racecourse_Overview_2009.jpg'],
    ['media/preview/race-hkir.jpg / race-derby.jpg / star-*.jpg', '香港國際賽事、打吡、馬王與騎練肖像（原有 9 位）', 'Will629 · HKIR / Hong Kong Derby / Portraits', 'CC0 / CC BY 4.0（預覽參考，可換原創插畫）', 'https://commons.wikimedia.org/wiki/File:HKIR_20231210_Golden_Sixty.jpg'],
    ['media/preview/star-kv.jpg / star-rv.jpg / star-iw.jpg / star-vp.jpg / star-bt.jpg / star-kr.jpg', '馬場星空新增名駒（祿怡、翠河、靚蝦王、爪皇凌雨、美麗傳承、嘉應高昇）', 'Wikimedia Commons · Hong Kong Racing Museum & Racecourse Archives', 'CC BY-SA / CC BY（預覽參考）', 'https://commons.wikimedia.org/wiki/Category:Horse_racing_in_Hong_Kong'],
    ['media/preview/star-gn.jpg / star-dw.jpg / star-jm3.jpg / star-zp.jpg', '馬場星空新增人物（佐治摩亞、韋達、莫雷拉、潘頓）', 'State Library of Queensland (PD) / Wikimedia Commons', 'Public Domain / CC BY-SA（預覽參考）', 'https://commons.wikimedia.org/wiki/Category:Jockeys_in_Hong_Kong'],
    ['media/preview/guide-tram.jpg / guide-gate.jpg', '入場指南（跑馬地電車總站、馬場入口）', 'N509FZ / LN9267 · Happy Valley Tram & Racecourse', 'CC BY-SA 4.0（預覽參考，待換自家實拍）', 'https://commons.wikimedia.org/wiki/File:Happy_Valley_Tram_Terminus_(20181012164130).jpg'],
    ['media/preview/ambience-night.wav', '馬場聲音試聽', '程式合成夜場氣氛示範音檔', '預覽用示範音訊（待換實錄馬場環境聲）', '']
  ],
  // 媒體清單：每完成一件就改 status 同填來源／授權
  media: [
    ['—', '全站背景環境聲', '音訊', '小組沙田馬場實錄，混合沙圈與看台聲音，循環長度 53.5 秒。'],
    ['1(a)', '快活谷夜景背景', '影片／相片', '現用開放授權賽馬與夜景相片預覽（待換自家實拍影片）'], ['1(c)', '遊戲預告片', '影片', '待剪輯'], ['2(a)', '「一場賽事點運作」動畫', '動畫', '待製作'],
    ['5(b)', '受訪者影片 ×3、原聲 ×4、文稿 ×4', '影片／音訊／文字', '現用小組沙田實拍相片、示範金句與環境聲預覽（待採訪替換）'], ['6(b)', '沙田馬場實地短片 ×3（衝線／黃昏／沙圈綵衣）', '影片', '已完成（小組 2026-12 沙田實拍，已嵌入首頁、入場指南及關於我們）'], ['6(c)', '入場程序實拍 ×4', '相片', '已完成（已換上小組沙田入閘機、大屏幕、沙圈及衝線實拍）'],
    ['3(a)', '每日一貼插畫 ×20', '插畫', '已完成 20 張冷知識草稿與向量圖示'], ['4(b)', '馬場星空人物肖像', '相片／插畫', '24 顆星體（現配 19 位開放授權參考相片＋5 顆星芒徽章）'], ['3(b)', '舊跑馬地歷史畫面', '檔案／AI 圖', '現配 1860s–1918 公有領域歷史檔案相片'],
    ['—', '像素賽馬遊戲', '互動', '64×64 獨立精靈 8 方向像素美術重製（跑馬地夜馬／沙田日馬雙賽道），已接駁落場頁']
  ]
};
