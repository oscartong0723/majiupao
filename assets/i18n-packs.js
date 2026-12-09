/* 馬照跑 · 7 語言詞庫（繁中香港 / 繁中書面語 / 簡體中文 / English / 日本語 / 한국어 / Español） */
(() => {
  'use strict';

  const LANGS = [
    { code: 'zh-HK', label: '繁中（香港）', short: '港', htmlLang: 'zh-Hant-HK' },
    { code: 'zh-TW', label: '繁體中文（書面語）', short: '繁', htmlLang: 'zh-Hant' },
    { code: 'zh-CN', label: '简体中文', short: '简', htmlLang: 'zh-Hans' },
    { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' },
    { code: 'ja', label: '日本語', short: '日', htmlLang: 'ja' },
    { code: 'ko', label: '한국어', short: '한', htmlLang: 'ko' },
    { code: 'es', label: 'Español', short: 'ES', htmlLang: 'es' }
  ];

  // 1. 廣東話口語 → 繁體書面語（按長詞優先順序替換）
  const HK_TO_TW = [
    ['未識睇？', '還不熟悉賽馬？'], ['工作係點', '負責哪些工作'], ['今場係咪勇態', '本場是否狀態良好'],
    ['有幾關鍵', '有多重要'], ['留低', '留下'], ['策騎佢', '策騎牠'], ['馬匹佢', '馬匹牠'],
    ['唔只係', '不只是'], ['唔一定', '不一定'], ['唔使識睇', '無須懂看'], ['唔使落注', '無須下注'],
    ['唔使', '無須'], ['唔同', '不同'], ['唔好對住', '請勿對著'], ['唔好', '不要'],
    ['唔理次序', '不分先後次序'], ['唔理', '不論'], ['唔係', '不是'], ['唔設真實收費', '不設真實收費'],
    ['唔設', '不設'], ['唔明或者尷尬嘅位', '不明白或尷尬的地方'], ['唔明', '不明白'],
    ['唔提供任何投注服務', '不提供任何投注服務'], ['唔提供', '不提供'], ['唔落注一樣好玩', '不下注同樣精彩'],
    ['唔再壓喺草地上', '不再遮擋草地畫面'], ['唔單止', '不僅'], ['唔急於', '不急於'],
    ['唔少', '不少'], ['唔識嘅人', '素未謀面的人'], ['唔識', '不懂'], ['唔夠', '不夠'],
    ['影相仲靚過好多打卡點', '拍照比許多熱門打卡點更漂亮'], ['影相', '拍照'],
    ['叫到拆天', '歡呼聲震天'], ['隔籬', '身旁'], ['買張戲飛', '買張電影票'],
    ['十蚊二十蚊', '十元二十元'], ['十蚊', '十元'], ['最過癮係', '最盡興的是'],
    ['一齊嗌衝線', '一同為衝線吶喊'], ['一齊', '一同'], ['禮拜三放工', '星期三下班後'],
    ['禮拜三晚', '星期三晚上'], ['禮拜三', '星期三'], ['返工一族收工都可以', '上班族下班後也能'],
    ['收工', '下班'], ['返工', '上班'], ['迫滿', '擠滿'], ['企滿人', '站滿了人'],
    ['鍾意', '喜歡'], ['嘢食飲', '餐飲美食'], ['啲馬由邊度嚟', '賽駒來自哪裡'],
    ['點樣影響賽果', '如何影響賽果'], ['點樣分班', '如何分班'], ['點樣睇馬經', '如何閱讀馬經'],
    ['點樣理解', '如何理解'], ['點樣推介俾朋友', '如何推薦給朋友'], ['點樣', '如何'],
    ['點解會', '為何會'], ['點解', '為何'], ['點去', '如何前往'], ['點睇', '如何看待'],
    ['幾時、喺邊度舉行', '何時、在何處舉行'], ['幾時啟用', '何時啟用'], ['幾時職業化', '何時職業化'],
    ['幾時開', '何時開放'], ['幾時', '何時'], ['幾多錢', '多少錢'], ['幾多歲先可以', '年滿幾歲才可'],
    ['幾多個', '多少個'], ['同幾多人去', '同行人數'], ['幾多人', '多少人'],
    ['喺邊度接觸', '從何處接觸'], ['喺邊、', '位於何處、'], ['喺呢度', '在這裡'],
    ['喺度出賽', '在此出賽'], ['喺度', '在此'], ['喺下面點選', '在下方點選'], ['喺', '在'],
    ['整你嘅入場卡', '製作你的入場卡'], ['整一張屬於你嘅入場卡', '製作一張專屬入場卡'],
    ['整你嘅', '製作你的'], ['整一張', '製作一張'], ['馬票簿已經有呢張', '馬票簿中已有此卡'],
    ['呢啲係', '這些是'], ['呢張', '這張'], ['呢度', '這裡'], ['呢次', '這次'], ['呢一次', '這一次'],
    ['嗰一分鐘', '那一分鐘'], ['嗰片草地做咩用', '那片草地的用途是什麼'], ['嗰', '那'],
    ['邊個講', '誰說的'], ['邊個時段', '哪個時段'], ['邊個', '誰'], ['邊隻先到都得', '不論先後次序'],
    ['邊隻', '哪匹'], ['邊次', '哪一次'], ['揀一隻', '選擇一匹'], ['揀兩隻', '選擇兩匹'],
    ['揀三隻', '選擇三匹'], ['尚未揀馬', '尚未選馬'], ['揀馬', '選馬'], ['揀日子', '選擇日期'],
    ['揀你嘅', '選擇你的'], ['揀', '選擇'], ['睇得明', '看得懂'], ['睇咩', '看什麼'],
    ['睇穿', '看清'], ['睇馬', '看馬'], ['睇大屏幕', '看大螢幕'], ['睇到', '看到'], ['睇', '看'],
    ['佢哋', '他們'], ['佢跑第一你就中', '牠跑獲第一即中獎'], ['佢', '他'], ['我哋', '我們'],
    ['你嘅名', '你的名字'], ['你嘅', '你的'], ['有咩唔同', '有何不同'], ['有咩優惠', '有何優惠'],
    ['有咩變化', '有何變化'], ['發生咩事', '發生了什麼事'], ['做咩用', '作何用途'],
    ['係咩意思', '是什麼意思'], ['係咩', '是什麼'], ['仲有', '還有'], ['仲可以', '還可以'],
    ['仲要', '還要'], ['仲係', '仍是'], ['淨係睇', '只觀賽'], ['淨係', '只是'],
    ['即刻出發', '立即出發'], ['即刻', '立即'], ['行入快活谷未', '走進快活谷了嗎'],
    ['行入馬場', '走進馬場'], ['行入', '走進'], ['搭電車或港鐵', '搭乘電車或港鐵'],
    ['搭叮叮', '搭乘電車'], ['搭電車', '搭乘電車'], ['落車就到', '下車即達'],
    ['落場玩', '進場體驗'], ['落場體驗', '進場體驗'], ['落場', '進場試玩'],
    ['嘟一聲就可以', '輕拍即可'], ['慳位', '節省腳程'], ['蝕腳程', '多走冤枉路'],
    ['頭馬紀錄', '頭馬紀錄'], ['好似', '彷彿'], ['俾', '給'], ['冇', '沒有'], ['嚟', '來'],
    ['咗', '了'], ['晒', '完'], ['啱', '對'], ['啲', '些'], ['嘅', '的'], ['係', '是'],
    ['唔', '不'], ['咩', '什麼'], ['嘅', '的']
  ];

  // 2. 繁體字 → 簡體字完整對照表（涵蓋全站 1,415 個漢字內所有繁體字）
  const T2S_TRAD = '並亂亞產享亮來例係個們倫價儀億優儲兒內兩冊冠凌劃別刪制刷刺刻則剩剪副割創劇勁動務勝勢勵匯區協南博卻厚厲參雙反發取變叢啟吳呂員啞啤善單嚴國圍園圓圖團場壓壇堅執報增墨壯夥夾奪奮娛學實審寫寬寶將專尊尋對導層屆屬島嶄巒巔師帳帶幫幅幕幣幹幾廣延建張強彈歸當錄徵徹恆態慳憑憶懂應戰戲戶拋掃掛採探接控推揀揚換握揭揮援損搖搜搭搶摘摩摺撐撕撞播撰撼擅擇擊擋操擎據擬擴擺攏攜攝支敘教散數斷無時晉曉暢暫曆曲會月來東極構概榜榮標模樣樹橋機橢橫檔檢檯檻櫚欄權欖歡歐歲歷歸殘殺殼殿每氣決沈治況洩法泛波泥注洋洲活派流浪浮海消涉涯涼淆淡淨深混淺添清減測港湖源準滑滾滿漆演漫漸潘潤潮澤澳濃濺濾瀏灣災烏無焦然照熱燈燙爆爍爭為爾牆版牌獨獲獸獎現球理琺瑯璃環產畫異疊當發盡監盤盧眾着睜瞭瞰矚礎確碼磅磨礴禮祿禁福禧禪稱稿積穩窮窺竊競筆籌築篩篷簇簡簷簽簿籃籍籠籤籬紋紐純紙級素索紮累細紹終組結絡給統經綠綫維網綵緊緒線締緣編緩緯練緻縮總績織繩繪繼續缽罩置羅罰罷義習翠翡翰翻翼聯聲職聽肌肖肚肢肩育背胸能脈脊腦腰腳腹腿膝膠膺膽臀臂臉臨舉舊舌舞艦艱艷藝苑英草華萬落葉著董蓋薦藍藏蘭處虛虜號蝕蝦螢蟬術衛衝衡裝製複褲襟襪覆見規視親覺覽觀角解觸訂計訊訓記訪設許註評詞試詩話該詳誌認語誤說課調談請論諾講謝謹證識譜譯議護譽讀變讓豎負貨責買費貼資賠賣質賭賴購賽贏赤走赴起超越趣趨跑距跟跨路跳踏蹄蹟蹤蹬躋身軀車軌軍軸較載輔輕輩輪輯輸轉辦農迅迎近返迫述迴迷追退送透逐途通逛速造逢連週進逸逾遇遊運過道達遠適遮選避邀還邊邏郁鄰配酒醒里重量金釘鈕鉚銀銅銘銳鋒鋼錄錐錢錦錯鍍鍵鍾鎖鎗鎮鏡鐘鐙鐵鑼長門閃閉開間閘閱關闢防阻阿附降限陣除陰陳陸隊階隔際隨險隱隻雄雅集雕雙離難雨雲零雷電需震霍霓露霸靈青靚靜非靡面靴靶鞍鞭韁韋音響頁頂項順須預頒頓領頤頭頰頸頻顆題額顏願類顯風飄飛食飲飽飾養餐餘館首香馬駁駒駟騅騎騰驗驚驟骨體高鬃鬆鬥鬧魁鮮鳥鵝麗麥黃黑默點鼎鼠鼻齊';
  const T2S_SIMP = '并乱亚产享亮来例系个们伦价仪亿优储儿内两册冠凌划别删制刷刺刻则剩剪副割创剧劲动务胜势励汇区协南博却厚厉参双反发取变丛启吴吕员哑啤善单严国围园圆图团场压坛坚执报增墨壮伙夹夺奋娱学实审写宽宝将专尊寻对导层届属岛崭峦巅师帐带帮幅幕币干几广延建张强弹归当录征彻恒态悭凭忆懂应战戏户抛扫挂采探接控推拣扬换握揭挥援损摇搜搭抢摘摩折撑撕撞播撰撼擅择击挡操擎据拟扩摆拢携摄支叙教散数断无时晋晓畅暂历曲会月来东极构概榜荣标模样树桥机椭横档检台槛榈栏权榄欢欧岁历归残杀壳殿每气决沈治况泄法泛波泥注洋洲活派流浪浮海消涉涯凉淆淡净深混浅添清减测港湖源准滑滚满漆演漫渐潘润潮泽澳浓溅滤浏湾灾乌无焦然照热灯烫爆烁争为尔墙版牌独获兽奖现球理珐琅璃环产画异叠当发尽监盘卢众着睁了瞰瞩础确码磅磨礴礼禄禁福禧禅称稿积稳穷窥窃竞笔筹筑筛篷簇简檐签簿篮籍笼签篱纹纽纯纸级素索扎累细绍终组结络给统经绿线维网彩紧绪线缔缘编缓纬练致缩总绩织绳绘继续钵罩置罗罚罢义习翠翡翰翻翼联声职听肌肖肚肢肩育背胸能脉脊脑腰脚腹腿膝胶膺胆臀臂脸临举旧舌舞舰艰艳艺苑英草华万落叶著董盖荐蓝藏兰处虚虏号蚀虾萤蝉术卫冲衡装制复裤襟袜覆见规视亲觉览观角解触订计讯训记访设许注评词试诗话该详志认语误说课调谈请论诺讲谢谨证识谱译议护誉读变让竖负货责买费贴资赔卖质赌赖购赛赢赤走赴起超越趣趋跑距跟跨路跳踏蹄迹踪蹬跻身躯车轨军轴较载辅轻辈轮辑输转办农迅迎近返迫述回迷追退送透逐途通逛速造逢连周进逸逾遇游运过道达远适遮选避邀还边逻郁邻配酒醒里重量金钉钮铆银铜铭锐锋钢录锥钱锦错镀键钟锁枪镇镜钟镫铁锣长门闪闭开间闸阅关辟防阻阿附降限阵除阴陈陆队阶隔际随险隐只雄雅集雕双离难雨云零雷电需震霍霓露霸灵青靓静非靡面靴靶鞍鞭缰韦音响页顶项顺须预颁顿领颐头颊颈频颗题额颜愿类显风飘飞食饮饱饰养餐余馆首香马驳驹驷骓骑腾验惊骤骨体高鬃松斗闹魁鲜鸟鹅丽麦黄黑默点鼎鼠鼻齐';

  const T2S_TERMS = [
    ['對著', '对着'],
    ['紐西蘭', '新西兰'], ['新西蘭', '新西兰'], ['杜拜', '迪拜'], ['大螢幕', '大屏幕'],
    ['石屎', '混凝土'], ['綵衣', '彩衣'], ['見習騎師', '见习骑师'], ['打吡', '德比']
  ];

  const T2S_MAP = new Map();
  for (let i = 0; i < T2S_TRAD.length; i++) {
    if (T2S_TRAD[i] !== T2S_SIMP[i]) T2S_MAP.set(T2S_TRAD[i], T2S_SIMP[i]);
  }
  // Extra common chars
  [['麼', '么'], ['為', '为'], ['裡', '里'], ['裏', '里'], ['臺', '台'], ['於', '于'], ['與', '与'],
   ['後', '后'], ['復', '复'], ['麵', '面'], ['雲', '云'], ['餘', '余'], ['隻', '只'], ['準', '准'],
   ['係', '系'], ['擔', '担'], ['劃', '划'], ['製', '制'], ['衝', '冲'], ['鬆', '松'], ['鬥', '斗'], ['曆', '历'],
   ['歷', '历'], ['鐘', '钟'], ['鍾', '钟'], ['線', '线'], ['綫', '线'], ['週', '周'], ['迴', '回'],
   ['遊', '游'], ['藉', '借'], ['夥', '伙'], ['託', '托'], ['曬', '晒'], ['昇', '升'], ['佔', '占'],
   ['採', '采'], ['佈', '布'], ['註', '注'], ['誌', '志'], ['讚', '赞'], ['嚐', '尝'], ['啟', '启'],
   ['檔', '档'], ['據', '据'], ['桿', '杆'], ['樑', '梁'], ['盃', '杯'], ['鉅', '巨'], ['夠', '够'],
   ['舖', '铺'], ['館', '馆'], ['範', '范'], ['彙', '汇'], ['匯', '汇'], ['籤', '签'], ['簽', '签'],
   ['約', '约'], ['紀', '纪'], ['紅', '红'], ['紙', '纸'], ['級', '级'], ['終', '终'], ['組', '组'],
   ['結', '结'], ['給', '给'], ['統', '统'], ['經', '经'], ['綠', '绿'], ['維', '维'], ['網', '网']
  ].forEach(([a, b]) => T2S_MAP.set(a, b));
  // Cover the complete audited character inventory, including metadata and
  // shared content outside the star page's previous private conversion table.
  Object.entries({這:'这',業:'业',誰:'谁',傳:'传',懸:'悬',彎:'弯',節:'节',從:'从',狀:'状',樓:'楼',樂:'乐',徑:'径',棗:'枣',猶:'犹',帥:'帅',倉:'仓',備:'备',聞:'闻',畢:'毕',敗:'败',問:'问',壟:'垄',屢:'屡',僅:'仅',興:'兴',謀:'谋',吶:'呐',沒:'没',尷:'尴',擠:'挤',彿:'佛',嚇:'吓',書:'书',粵:'粤',釋:'释',補:'补',繞:'绕',勻:'匀',種:'种',愛:'爱',堯:'尧',檢:'检',義:'义',牠:'它'}).forEach(([a,b])=>T2S_MAP.set(a,b));

  Object.entries({廂:'厢',閒:'闲',顧:'顾',攤:'摊',營:'营',聾:'聋',嗎:'吗',贈:'赠',廳:'厅',賞:'赏',條:'条',霧:'雾',馳:'驰',櫃:'柜',捲:'卷'}).forEach(([a,b])=>T2S_MAP.set(a,b));

  function toTW(str) {
    // In 關係 the last character is part of the noun, not the Cantonese verb.
    if (str.includes('關係')) return str.split('關係').map(toTW).join('關係');
    let out = str;
    for (const [k, v] of HK_TO_TW) {
      if (out.includes(k)) out = out.split(k).join(v);
    }
    return out;
  }

  function toCN(str) {
    let out = toTW(str);
    for (const [k, v] of T2S_TERMS) {
      if (out.includes(k)) out = out.split(k).join(v);
    }
    let res = '';
    for (let i = 0; i < out.length; i++) {
      const ch = out[i];
      res += T2S_MAP.get(ch) || ch;
    }
    return res;
  }

  // 3. 四大外語完整旅遊翻譯詞庫（en / ja / ko / es）
  // 每個 key 為原版繁中（香港）精確字串，值為 [en, ja, ko, es]
  const MULTI = {
    // === 全站品牌、導覽與頁尾 ===
    '馬照跑': ['Ma Jiu Pao', '馬照跑', '마조포', 'Ma Jiu Pao'],
    '馬照跑｜香港跑馬文化互動網站': [
      'Ma Jiu Pao | Hong Kong Horse Racing Culture',
      '馬照跑｜香港競馬カルチャー体験サイト',
      '마조포 | 홍콩 경마 문화 인터랙티브 가이드',
      'Ma Jiu Pao | Cultura Hípica de Hong Kong'
    ],
    '選單': ['Menu', 'メニュー', '메뉴', 'Menú'],
    '跳到主要內容': ['Skip to content', 'メインへ移動', '본문으로 건너뛰기', 'Ir al contenido'],
    '玩': ['Play', '遊ぶ', '놀기', 'Jugar'],
    '識': ['Learn', '知る', '알기', 'Explorar'],
    '去': ['Go', '行く', '가기', 'Visitar'],
    '買': ['Shop', '買う', '쇼핑', 'Tienda'],
    '落場': ['Race Sim', 'レース体験', '경마 체험', 'Simulador'],
    '教學賽＋虛擬籌碼': ['Tutorial race & free chips', '初心者レース＆無料チップ', '튜토리얼 경주 & 무료 칩', 'Carrera guiada y fichas gratis'],
    '每日一貼': ['Daily Tip', '毎日豆知識', '오늘의 팁', 'Dato Diario'],
    '撕日曆冷知識': ['Tear-off racing almanac', '日めくり競馬カレンダー', '일력 경마 상식', 'Calendario hípico'],
    '馬場故事': ['Racing History', '競馬の歴史', '경마 역사', 'Historia Hípica'],
    '歷史・兩個馬場・大賽': ['History · 2 Courses · Majors', '歴史・2つの競馬場・大レース', '역사 · 2개 경마장 · 메이저', 'Historia · 2 Hipódromos · Grandes Premios'],
    '馬場星空': ['Racing Galaxy', '名馬の星空', '경마 별자리', 'Galaxia Hípica'],
    '人物關係圖': ['24 Legends Network', '24の伝説ネットワーク', '24 전설 관계망', 'Red de 24 Leyendas'],
    '馬場聲音': ['Track Voices', '競馬場の声', '경마장의 소리', 'Voces del Hipódromo'],
    '採訪地圖': ['Interactive sound map', '音声マップ', '인터랙티브 사운드 맵', 'Mapa sonoro'],
    '入場指南': ['Entry Guide', '入場ガイド', '입장 가이드', 'Guía de Visita'],
    '整你嘅入場卡': ['Build your race pass', '入場パスを作成', '나만의 입장 카드', 'Crea tu pase'],
    '概念商店': ['Concept Shop', 'コンセプトショップ', '콘셉트 숍', 'Tienda Conceptual'],
    '綵衣 T 恤': ['Bespoke Silks Tee', '勝負服Tシャツ', '실크 티셔츠', 'Camiseta de Sedas'],
    '馬票簿': ['Tickets', 'チケット帳', '티켓북', 'Boletos'],
    '我的馬票簿': ['My Ticket Book', 'マイ・チケット帳', '내 티켓북', 'Mi Álbum de Boletos'],
    '聲音 關': ['Sound Off', '音声 オフ', '소리 끔', 'Sonido Off'],
    '聲音 開': ['Sound On', '音声 オン', '소리 켬', 'Sonido On'],
    '全站背景環境聲': ['Site ambience', 'サイト全体の環境音', '사이트 배경음', 'Ambiente del sitio'],
    '音訊': ['Audio', '音声', '오디오', 'Audio'],
    '小組沙田馬場實錄，混合沙圈與看台聲音，循環長度 53.5 秒。': ['Our field recordings from the Sha Tin paddock and grandstand, mixed into a 53.5-second loop.', '沙田競馬場のパドックと観客席で収録した音を53.5秒のループに編集しました。', '샤틴 경마장 예시장과 관중석에서 직접 녹음한 소리를 53.5초 길이로 편집해 반복 재생합니다.', 'Grabaciones propias del paddock y la tribuna de Sha Tin en un bucle de 53,5 segundos.'],
    '馬場聲音試聽': ['Track Voices preview', '競馬場の声の試聴', '경마장의 소리 미리 듣기', 'Muestra de Voces del Hipódromo'],
    '未能播放環境聲，請再試。': ['Couldn’t play the ambience. Please try again.', '環境音を再生できませんでした。もう一度お試しください。', '배경음을 재생할 수 없습니다. 다시 시도하세요.', 'No se pudo reproducir el sonido ambiente. Vuelve a intentarlo.'],
    '幕後與來源': ['Credits & Sources', 'クレジット・出典', '출처 및 크레딧', 'Créditos y Fuentes'],
    '關於我們': ['About Us', '私たちについて', '소개', 'Nosotros'],
    'JOUR460 小組專題・香港跑馬文化互動網站。文字及素材仍在製作中。': [
      'JOUR460 Student Project · Interactive Hong Kong Horse Racing Culture Guide.',
      'JOUR460 グループ制作・香港競馬カルチャー体験サイト（制作中）。',
      'JOUR460 팀 프로젝트 · 홍콩 경마 문화 인터랙티브 가이드.',
      'Proyecto JOUR460 · Guía interactiva de la cultura hípica de Hong Kong.'
    ],
    '本網站介紹香港跑馬文化，唔提供任何投注服務；遊戲只用虛擬籌碼。理性娛樂。': [
      'This site introduces Hong Kong horse racing culture only. No real gambling; virtual chips only. Enjoy responsibly.',
      '本サイトは香港競馬文化の紹介を目的とし、実際の賭博は提供しません。ゲームは仮想チップのみ使用。',
      '본 사이트는 홍콩 경마 문화를 소개하며 실제 베팅을 제공하지 않습니다. 게임은 가상 칩만 사용합니다.',
      'Este sitio presenta la cultura hípica de Hong Kong sin apuestas reales; el juego usa solo fichas virtuales.'
    ],
    '馬票簿已經有呢張': ['Already saved in Ticket Book', 'すでにチケット帳に保存済みです', '이미 티켓북에 저장되어 있습니다', 'Ya guardado en tus boletos'],
    '已印出並儲入馬票簿': ['Printed & saved to Ticket Book', 'チケット帳に保存しました', '티켓북에 저장되었습니다', 'Impreso y guardado en boletos'],
    '已下載圖片': ['Image downloaded', '画像をダウンロードしました', '이미지를 다운로드했습니다', 'Imagen descargada'],
    '結果卡': ['Result Card', 'レース結果', '결과 카드', 'Resultado'],
    '冷知識卡': ['Trivia Card', '豆知識カード', '상식 카드', 'Dato Curioso'],
    '人物卡': ['Legend Card', 'レジェンドカード', '인물 카드', 'Leyenda'],
    '入場卡': ['Entry Pass', '入場パス', '입장 카드', 'Pase de Entrada'],
    '賽事卡': ['Race Card', 'レースカード', '경주 카드', 'Carrera'],

    // === 首頁 (index.html) ===
    '直接落場 →': ['Jump to Race →', 'すぐ体験する →', '바로 경주 체험 →', 'Ir a la carrera →'],
    '香港跑馬文化互動網站——探索五十年名駒血統與故事、體驗零真錢 60 秒教學賽、走入快活谷百年夜色。': [
      'Interactive Hong Kong horse racing culture — explore 50 years of champion pedigrees, play a zero-money 60s tutorial race, and step into Happy Valley nights.',
      '香港競馬カルチャー体験サイト。50年の名馬の血統と物語を巡り、60秒の無料レース体験からハッピーバレーの夜景へ。',
      '홍콩 경마 문화 인터랙티브 사이트 — 50년 명마의 혈통과 이야기를 탐험하고, 60초 무료 튜토리얼 경주와 해피밸리의 밤을 경험하세요.',
      'Cultura hípica interactiva de Hong Kong: explora 50 años de campeones, juega una carrera de 60 s sin dinero real y descubre las noches de Happy Valley.'
    ],
    '探索 24 顆名駒星空 →': ['Explore 24-Star Galaxy →', '24の名馬星空を探検 →', '24개 명마 별자리 탐험 →', 'Explorar Galaxia (24 Estrellas) →'],
    '落場體驗教學賽 →': ['Play 60s Tutorial Race →', '60秒レースを体験 →', '60초 튜토리얼 경주 →', 'Jugar Carrera de 60s →'],
    '↓ 向下捲動展開四幕故事': ['↓ Scroll down for 4-act story', '↓ スクロールして物語を見る', '↓ 아래로 스크롤하여 4막 스토리 보기', '↓ Desplázate para ver la historia'],
    '唔只係賭局，': ['More than betting,', '賭けだけじゃない、', '단순한 베팅이 아닌,', 'Más que apuestas,'],
    '係香港最地道嘅夜生活。': ['it is Hong Kong’s iconic nightlife.', '香港ならではのナイトライフ。', '홍콩만의 가장 로컬한 나이트라이프.', 'la vida nocturna más auténtica de Hong Kong.'],
    '171.7 萬': ['1.717M', '171.7万人', '171.7만 명', '1,717 M'],
    '2024/25 全季馬場入場人次': ['2024/25 total season attendance', '2024/25シーズン総入場者数', '2024/25 시즌 총 입장객', 'Asistencia temporada 2024/25'],
    '公眾席入場費（年滿 18 歲）': ['Public enclosure entry (18+)', '一般席入場料（18歳以上）', '일반석 입장료 (만 18세 이상)', 'Entrada general (18+)'],
    '跑馬地百年夜色傳統': ['Happy Valley tradition since 1846', '1846年からのハッピーバレー伝統', '1846년부터 이어진 해피밸리 전통', 'Tradición en Happy Valley desde 1846'],
    '唔使識睇馬經，': ['No racing form needed —', '競馬新聞が読めなくても、', '경마지를 몰라도 괜찮아요,', 'Sin saber leer cuotas,'],
    '落場玩一局就明。': ['play one 60s race and get it.', '1レース遊べばすぐ分かる。', '한 판만 해보면 바로 이해됩니다.', 'juega una carrera y lo entenderás.'],
    '用虛擬籌碼跑一場像素賽馬，學識獨贏、位置、連贏，順便睇穿真實抽水率。': [
      'Race pixel horses with free virtual chips to learn Win, Place, Quinella — and see real takeout rates.',
      '仮想チップでドット絵競馬を体験。単勝・複勝・馬連を学び、控除率の仕組みも理解できます。',
      '가상 칩으로 픽셀 경마를 즐기며 단승식·연승식·복승식을 배우고 실제 공제율도 확인해 보세요.',
      'Compite con fichas virtuales para aprender Ganador, Posición y Quiniela, y descubrir el margen real.'
    ],
    '五課互動教學賽': ['5 Interactive Lessons', '5つの体験レッスン', '5단계 인터랙티브 레슨', '5 Lecciones Interactivas'],
    '公開真實抽水回報': ['Real Takeout Explained', '実際の控除率を公開', '실제 공제율 공개', 'Margen Real Explicado'],
    '零風險純虛擬籌碼': ['Zero-Risk Virtual Chips', 'リスクゼロ仮想チップ', '무위험 가상 칩', 'Fichas Virtuales Sin Riesgo'],
    '準備好行入快活谷未？': ['Ready for Happy Valley?', 'ハッピーバレーへ行く準備は？', '해피밸리에 갈 준비 되셨나요?', '¿Listo para Happy Valley?'],
    '落場玩 60 秒教學賽 →': ['Play 60s Tutorial Race →', '60秒チュートリアルへ →', '60초 튜토리얼 경주 →', 'Jugar Carrera de 60s →'],
    '30 秒整你嘅入場卡 →': ['Build Entry Pass in 30s →', '30秒で入場パス作成 →', '30초 만에 입장 카드 만들기 →', 'Crear Pase en 30s →'],
    '奔騰馬影': ['Galloping', '疾走の幕開け', '질주하는 명마', 'Al Galope'],
    '快活谷夜色': ['Happy Valley', 'ハッピーバレー', '해피밸리의 밤', 'Noche en Happy Valley'],
    '60 秒睇得明': ['60s Tutorial', '60秒で理解', '60초 튜토리얼', 'En 60 Segundos'],
    '即刻出發': ['Visit Now', '今すぐ出発', '지금 출발', 'Visitar Ahora'],
    '玩 · 識 · 去 · 買': ['Play · Learn · Go · Shop', '遊ぶ・知る・行く・買う', '놀기 · 알기 · 가기 · 쇼핑', 'Jugar · Explorar · Visitar · Tienda'],
    '移上或點按畫面展開全站入口': ['Hover or tap panels to explore all sections', 'ホバーまたはタップで各ページへ', '화면에 마우스를 올리거나 탭하세요', 'Pasa el cursor o toca para explorar'],

    // === 落場賽馬試玩 (play.html & play.js) ===
    '落場：新手教學賽｜馬照跑': ['Race Sim: Beginner Tutorial | Ma Jiu Pao', 'レース体験：初心者チュートリアル｜馬照跑', '경마 체험: 초보자 튜토리얼 | 마조포', 'Simulador: Carrera Guiada | Ma Jiu Pao'],
    '步驟 1': ['Step 1', 'ステップ 1', '1단계', 'Paso 1'],
    '步驟 2': ['Step 2', 'ステップ 2', '2단계', 'Paso 2'],
    '步驟 3 · 準備起跑': ['Step 3 · Ready to Race', 'ステップ 3・発走準備', '3단계 · 출발 준비', 'Paso 3 · Listo'],
    '跑馬地夜馬': ['Happy Valley at night', 'ハッピーバレーのナイター', '해피밸리 야간 경주', 'Happy Valley de noche'],
    '沙田日馬': ['Sha Tin by day', '沙田の昼間レース', '샤틴 주간 경주', 'Sha Tin de día'],
    '體驗籌碼': ['Free Chips', '体験チップ', '체험 칩', 'Fichas'],
    '? 互動導覽': ['? Quick Tour', '? ガイド', '? 가이드 투어', '? Guía'],
    '請在下方點選 1 匹心水馬': ['Pick 1 horse below to start', '下から1頭選んでください', '아래에서 말 1마리를 선택하세요', 'Elige 1 caballo abajo'],
    '已選好心水馬，按「開閘起跑」。': ['Selection ready. Press “START RACE”.', '選択完了。「ゲート発走」を押してください。', '선택 완료. “경주 시작”을 누르세요.', 'Selección lista. Pulsa “INICIAR CARRERA”.'],
    '體驗籌碼不足。打開「⋯」，選擇「重置籌碼」。': ['Not enough chips. Open “⋯” and choose “Reset chips”.', 'チップが不足しています。「⋯」から「チップをリセット」を選んでください。', '칩이 부족합니다. “⋯”에서 “칩 초기화”를 선택하세요.', 'Fichas insuficientes. Abre “⋯” y elige “Reiniciar fichas”.'],
    '重置籌碼': ['Reset chips', 'チップをリセット', '칩 초기화', 'Reiniciar fichas'],
    '籌碼不足': ['Not enough chips', 'チップ不足', '칩 부족', 'Fichas insuficientes'],
    '▶ 開閘起跑': ['▶ START RACE', '▶ ゲート発走', '▶ 경주 시작', '▶ INICIAR CARRERA'],
    '揀一隻，跑第一就中。': ['Pick one horse to finish first.', '1着になる馬を1頭選びます。', '1위로 들어올 말 1마리를 고르세요.', 'Elige un caballo que termine primero.'],
    '揀一隻，跑入頭三名就中。': ['Pick one horse to finish in the top three.', '3着以内に入る馬を1頭選びます。', '상위 3위 안에 들 말 1마리를 고르세요.', 'Elige un caballo que termine entre los tres primeros.'],
    '揀兩隻，包辦頭兩名，唔理次序。': ['Pick the first two horses, in any order.', '1・2着になる馬を順不同で2頭選びます。', '순서에 상관없이 1·2위로 들어올 말 2마리를 고르세요.', 'Elige los dos primeros caballos, en cualquier orden.'],
    '揀兩隻，兩隻都入頭三。': ['Pick two horses to both finish in the top three.', 'ともに3着以内に入る馬を2頭選びます。', '둘 다 상위 3위 안에 들 말 2마리를 고르세요.', 'Elige dos caballos que terminen entre los tres primeros.'],
    '揀三隻：單 T 唔理次序，三重彩要連次序都啱。': ['Pick the first three horses: any order for Trio; exact order for Tierce.', '上位3頭を選びます。3連複は順不同、3連単は着順も指定します。', '상위 3마리를 고르세요. 삼복승은 순서 무관, 삼쌍승은 순서도 맞혀야 합니다.', 'Elige los tres primeros: cualquier orden en Trío; orden exacto en Trifecta.'],
    '單 T': ['Trio', '3連複', '삼복승', 'Trío'],
    '三重彩': ['Tierce', '3連単', '삼쌍승', 'Trifecta'],
    '尚未揀馬': ['No horse picked', '未選択', '미선택', 'Sin selección'],
    '開閘起跑': ['START RACE', 'ゲート発走', '경주 시작', 'INICIAR CARRERA'],
    '獨贏': ['Win', '単勝', '단승', 'Ganador'],
    '位置': ['Place', '複勝', '복승', 'Posición'],
    '連贏（Q）': ['Quinella', '馬連 (Q)', '연승 (Q)', 'Quiniela'],
    '位置 Q': ['Quinella Place', 'ワイド (PQ)', '복연승 (PQ)', 'Quiniela Pos.'],
    '單 T／三重彩': ['Trio / Tierce', '3連複／3連単', '삼복승/삼쌍승', 'Trío / Trifecta'],
    '領放': ['Front', '逃げ', '선행', 'Puntero'],
    '前置': ['Stalker', '先行', '선입', 'Segundo'],
    '居中': ['Midpack', '差し', '추입', 'Medio'],
    '後上': ['Closer', '追込', '후방 추입', 'Rematador'],
    '快活之星': ['Happy Star', 'ハッピースター', '해피 스타', 'Estrella Feliz'],
    '銅鑼灣號': ['Causeway Bay', 'コーズウェイ', '코즈웨이 베이', 'Bahía Causeway'],
    '射燈閃閃': ['Floodlight', 'フラッドライト', '플러드라이트', 'Reflector'],
    '禮拜三夜': ['Wed Night', 'ウェンズデー', '수요일 밤', 'Noche del Miércoles'],
    '電車叮叮': ['Ding Ding', 'ディンディン', '딩딩 트램', 'Tranvía Ding'],
    '跑馬地仔': ['Valley Boy', 'バレーボーイ', '밸리 보이', 'Chico del Valle'],
    '草地飛毛': ['Turf Flyer', 'ターフフライヤー', '터프 플라이어', 'Rayo del Césped'],
    '號碼黃': ['Number Gold', 'ナンバーゴールド', '넘버 골드', 'Número Dorado'],
    '再跑一場': ['Race Again', 'もう1レース', '다시 경주하기', 'Otra Carrera'],
    '下一課 →': ['Next Lesson →', '次のレッスン →', '다음 레슨 →', 'Siguiente Lección →'],
    '存進馬票簿': ['Save to Tickets', 'チケット帳へ保存', '티켓북에 저장', 'Guardar Boleto'],
    '略過導覽': ['Skip Tour', 'スキップ', '건너뛰기', 'Saltar Guía'],
    '下一步 →': ['Next →', '次へ →', '다음 →', 'Siguiente →'],
    '明白，即刻試玩！': ['Got it, let’s race!', '分かった、遊ぼう！', '알겠어요, 시작!', '¡Entendido, a jugar!'],

    // === 馬場星空 (stars.html & stars.js) ===
    '馬場星空｜馬照跑': ['Racing Galaxy | Ma Jiu Pao', '名馬の星空｜馬照跑', '경마 별자리 | 마조포', 'Galaxia Hípica | Ma Jiu Pao'],
    '全部': ['All', 'すべて', '전체', 'Todos'],
    '名駒': ['Horses', '名馬', '명마', 'Caballos'],
    '練馬師': ['Trainers', '調教師', '조교사', 'Entrenadores'],
    '騎師': ['Jockeys', '騎手', '기수', 'Jinetes'],
    '搜尋 24 顆星…': ['Search 24 legends…', '24の星を検索…', '24개 전설 검색…', 'Buscar 24 leyendas…'],
    '訓練': ['Trains', '調教', '조교', 'Entrena'],
    '策騎': ['Rides', '騎乗', '기승', 'Monta'],
    '騎轉練': ['Jockey→Trainer', '騎手→調教師', '기수→조교사', 'Jinete→Entrenador'],
    '傳承': ['Mentors', '継承', '계승', 'Legado'],
    '馬王星軌': ['Champions Arc', '年度代表馬の軌跡', '명마 계보', 'Arco de Campeones'],
    '↺ 全景': ['↺ Reset', '↺ 全体', '↺ 전체 보기', '↺ Reiniciar'],
    '五十年馬王星軌': ['50-Year Champions Arc', '50年の名馬の軌跡', '50년 명마 계보', '50 Años de Campeones'],
    '香港衝出國際': ['Hong Kong Goes Global', '香港馬の海外制覇', '홍콩의 세계 진출', 'Hong Kong al Mundo'],
    '大摩父子與雙雄': ['Moore Dynasty & Rivals', 'ムーア親子と二大騎手', '무어 부자와 라이벌', 'Dinastía Moore y Rivales'],
    '由見習騎師到冠軍': ['Apprentice to Champion', '見習い騎手から王者へ', '견습 기수에서 챔피언', 'De Aprendiz a Campeón'],
    '血統與出賽檔案': ['Pedigree & Profile', '血統・プロフィール', '혈통 및 프로필', 'Pedigrí y Perfil'],
    '出生地': ['Origin', '生産国', '출생지', 'Origen'],
    '毛色': ['Coat', '毛色', '모색', 'Pelaje'],
    '出生年份': ['Foaled', '生年', '출생 연도', 'Nacimiento'],
    '跑法特色': ['Running Style', '脚質', '주행 스타일', 'Estilo'],
    '父系 Sire': ['Sire', '父 Sire', '부마 Sire', 'Padre (Sire)'],
    '母系 Dam': ['Dam', '母 Dam', '모마 Dam', 'Madre (Dam)'],
    '外祖父 Damsire': ['Damsire', '母父 Damsire', '외조부 Damsire', 'Abuelo materno'],
    '生涯里程碑': ['Career Milestones', 'キャリア年表', '커리어 이정표', 'Hitos de Carrera'],
    '關聯星體（點按跳轉）': ['Connected Stars (Click to Jump)', '関連する星（クリックで移動）', '연결된 별 (클릭하여 이동)', 'Estrellas Conectadas'],
    '儲入馬票簿': ['Save to Tickets', 'チケット帳へ保存', '티켓북에 저장', 'Guardar en Boletos'],
    // 24 顆星名（外語顯示英文名）
    '祿怡': ['Silver Lining', 'シルバーライニング（祿怡）', '실버 라이닝 (祿怡)', 'Silver Lining'],
    '佐治摩亞': ['George Moore', 'ジョージ・ムーア', '조지 무어', 'George Moore'],
    '翠河': ['River Verdon', 'リヴァーヴァードン（翠河）', '리버 버든 (翠河)', 'River Verdon'],
    '愛倫': ['Ivan Allan', 'アイヴァン・アラン', '이반 앨런', 'Ivan Allan'],
    '靚蝦王': ['Fairy King Prawn', 'フェアリーキングプローン', '페어리 킹 프론', 'Fairy King Prawn'],
    '告東尼': ['Tony Cruz', 'トニー・クルーズ', '토니 크루즈', 'Tony Cruz'],
    '精英大師': ['Silent Witness', 'サイレントウィットネス', '사일런트 위트니스', 'Silent Witness'],
    '高雅志': ['Felix Coetzee', 'フェリックス・コーツィー', '펠릭스 코치', 'Felix Coetzee'],
    '霍利時': ['David Ferraris', 'デヴィッド・フェラリス', '데이비드 페라리스', 'David Ferraris'],
    '爪皇凌雨': ['Vengeance of Rain', 'ヴェンジェンスオブレイン', '벤전스 오브 레인', 'Vengeance of Rain'],
    '韋達': ['Douglas Whyte', 'ダグラス・ホワイト', '더글러스 화이트', 'Douglas Whyte'],
    '約翰摩亞': ['John Moore', 'ジョン・ムーア', '존 무어', 'John Moore'],
    '步步友': ['Able Friend', 'エイブルフレンド', '에이블 프렌드', 'Able Friend'],
    '莫雷拉': ['João Moreira', 'ジョアン・モレイラ', '주앙 모레이라', 'João Moreira'],
    '美麗傳承': ['Beauty Generation', 'ビューティージェネレーション', '뷰티 제너레이션', 'Beauty Generation'],
    '呂健威': ['Francis Lui', 'フランシス・ルイ', '프랜시스 루이', 'Francis Lui'],
    '金鎗六十': ['Golden Sixty', 'ゴールデンシックスティ', '골든 식스티', 'Golden Sixty'],
    '何澤堯': ['Vincent Ho', 'ヴィンセント・ホー', '빈센트 호', 'Vincent Ho'],
    '潘頓': ['Zac Purton', 'ザック・パートン', '잭 퍼튼', 'Zac Purton'],
    '大衛希斯': ['David Hayes', 'デヴィッド・ヘイズ', '데이비드 헤이즈', 'David Hayes'],
    '嘉應高昇': ['Ka Ying Rising', 'カーインライジング', '카잉 라이징', 'Ka Ying Rising'],
    '沈集成': ['Danny Shum', 'ダニー・シャム', '대니 슘', 'Danny Shum'],
    '浪漫勇士': ['Romantic Warrior', 'ロマンチックウォリアー', '로맨틱 워리어', 'Romantic Warrior'],
    '麥道朗': ['James McDonald', 'ジェームズ・マクドナルド', '제임스 맥도널드', 'James McDonald'],

    // === 入場指南 (guide.html & guide.js) ===
    '入場指南：整你嘅入場卡｜馬照跑': ['Entry Guide: Race Pass | Ma Jiu Pao', '入場ガイド：入場パス作成｜馬照跑', '입장 가이드: 입장 카드 | 마조포', 'Guía de Visita: Crea tu Pase | Ma Jiu Pao'],
    '即時生成快活谷入場卡 · PNG & 日曆': ['Instant Racecourse Entry Pass · PNG & Calendar', '競馬場入場パスを即作成・PNG＆カレンダー対応', '경마장 입장 카드 즉시 생성 · PNG & 캘린더', 'Pase de Hipódromo Instantáneo · PNG y Calendario'],
    '選擇馬場': ['Select Racecourse', '競馬場を選択', '경마장 선택', 'Elegir Hipódromo'],
    '賽馬日期': ['Race Date', '開催日', '경마 날짜', 'Fecha de Carrera'],
    '同幾多人去': ['Group Size', '人数', '인원수', 'Personas'],
    '每人預算': ['Budget / Person', '1人あたり予算', '1인당 예산', 'Presupuesto / Persona'],
    '100 以內': ['Under HK$100', 'HK$100以内', 'HK$100 이하', 'Menos de HK$100'],
    '200 以上': ['HK$200+', 'HK$200以上', 'HK$200 이상', 'Más de HK$200'],
    '你嘅名（可選）': ['Your Name (Optional)', 'お名前（任意）', '이름 (선택)', 'Tu Nombre (Opcional)'],
    '例如：阿晴': ['e.g. Alex', '例：ハル', '예: 민수', 'ej. Sofía'],
    '第一次去馬場': ['First-time visitor', '初めての競馬場', '경마장 첫 방문', 'Primera visita'],
    '我係旅客（持旅遊證件）': ['I am a tourist (valid passport)', '旅行者（パスポート持参）', '여행객 (여권 소지)', 'Soy turista (pasaporte)'],
    '更新入場卡': ['Update Entry Pass', '入場パスを更新', '입장 카드 업데이트', 'Actualizar Pase'],
    '下載 PNG': ['Download PNG', 'PNGを保存', 'PNG 다운로드', 'Descargar PNG'],
    '加入日曆': ['Add to Calendar', 'カレンダーに追加', '캘린더 추가', 'Añadir al Calendario'],
    '到場': ['Arrival', '到着目安', '도착', 'Llegada'],
    '交通': ['Transport', 'アクセス', '교통', 'Transporte'],
    '入場': ['Entry', '入場', '입장', 'Entrada'],
    '預算': ['Budget', '予算', '예산', 'Presupuesto'],
    '睇咩': ['Highlights', '見どころ', '볼거리', 'Qué Ver'],
    '禮儀': ['Etiquette', 'マナー', '에티켓', 'Etiqueta'],
    '散場': ['Finish', '終了目安', '종료', 'Salida'],
    '時間待核實': ['Check HKJC schedule', '最新日程要確認', '공식 일정 확인', 'Verificar horario HKJC'],
    '18+・本網站唔提供投注服務。第一次去，淨係睇已經好好玩。': [
      '18+ · No gambling services. Watching live is already unforgettable!',
      '18歳以上・賭博サービスなし。観戦だけでも十分に楽しめます。',
      '만 18세 이상 · 베팅 서비스 없음. 관람만으로도 충분히 즐겁습니다!',
      '18+ · Sin apuestas. ¡Ver las carreras en vivo ya es inolvidable!'
    ],
    '去馬匹出場位置睇賽前狀態，留意場內大屏幕': [
      'Watch horses in the parade ring before post time and check the giant screen.',
      'パドックで馬の状態をチェックし、大型スクリーンを確認しましょう。',
      '퍼레이드 링에서 경주 전 말의 상태를 보고 대형 스크린을 확인하세요.',
      'Observa a los caballos en el paddock y sigue la pantalla gigante.'
    ],
    '開跑前去看台邊睇馬匹出場；第一次去建議淨係睇，唔使落注': [
      'Watch horses parade near the grandstand; first-timers can simply enjoy the race without betting.',
      '発走前にスタンド付近で馬の登場を見学。初めての方は観戦だけでも十分楽しめます。',
      '출발 전 관람석 옆에서 말의 등장을 보세요. 첫 방문이라면 관람만으로도 충분합니다.',
      'Mira el desfile cerca de la grada; si es tu primera vez, disfruta sin apostar.'
    ],
    '影相唔好對住馬匹開閃光燈；留意場內指示': [
      'No flash photography near horses; please follow racecourse signage.',
      '馬に向けたフラッシュ撮影は禁止です。場内の案内に従ってください。',
      '말을 향해 플래시 촬영 금지; 경마장 내 안내를 따라 주세요.',
      'No uses flash al fotografiar caballos; sigue las indicaciones del recinto.'
    ],
    '搭電車或港鐵到達': ['Arrive by Tram or MTR', 'トラムまたはMTRで到着', '트램 또는 MTR로 도착', 'Llega en Tranvía o MTR'],
    '公眾席入口入場': ['Enter Public Enclosure', '一般席ゲートから入場', '일반석 입구 입장', 'Entrada General'],
    '睇大屏幕同馬匹出場': ['Watch Parade Ring & Screen', 'パドックと大型画面を見る', '퍼레이드 링과 대형 스크린', 'Mira el Paddock y Pantalla'],
    '感受快活谷夜馬氣氛': ['Feel Happy Valley Night Energy', 'ハッピーバレーの熱気を体感', '해피밸리 야간 경마 열기 체험', 'Vive la Noche en Happy Valley'],
    '由銅鑼灣港鐵站步行約 15 分鐘，或者直接搭叮叮到「跑馬地總站」落車就到。': [
      'Walk ~15 mins from Causeway Bay MTR, or take the iconic Ding Ding tram straight to Happy Valley Terminus.',
      '銅鑼湾MTR駅から徒歩約15分、またはトラムで「ハッピーバレー終点」下車すぐ。',
      '코즈웨이베이 MTR역에서 도보 15분, 또는 트램을 타고 해피밸리 종점에서 하차하세요.',
      'Camina 15 min desde MTR Causeway Bay o toma el tranvía hasta la terminal Happy Valley.'
    ],
    '年滿 18 歲帶同身份證明文件，公眾席入場費 HK$10（可用八達通）。': [
      'Must be 18+ with valid ID/passport. Public Enclosure admission is HK$10 (Octopus card accepted).',
      '18歳以上・身分証明書必須。一般席入場料はHK$10（オクトパス利用可）。',
      '만 18세 이상 신분증/여권 지참 필수. 일반석 입장료 HK$10 (옥토퍼스 카드 가능).',
      'Mayores de 18 con pasaporte/ID. Entrada general HK$10 (acepta tarjeta Octopus).'
    ],
    '開跑前十幾分鐘馬匹會喺沙圈亮相，大屏幕會顯示檔位、賠率同出賽時間。': [
      'Horses parade in the paddock ~15 mins before post time; the giant screen shows draws, odds, and race times.',
      '発走15分前にパドックで馬が登場。大型スクリーンに枠番・オッズ・発走時刻が表示されます。',
      '출발 15분 전 퍼레이드 링에 말이 등장하며, 대형 스크린에 게이트·배당률·시간이 표시됩니다.',
      'Los caballos desfilan 15 min antes en el paddock; la pantalla gigante muestra cajones y horarios.'
    ],
    '站喺草地跑道邊感受衝線一刻嘅馬蹄聲同歡呼聲，唔落注一樣好玩。': [
      'Stand railside to hear the thunder of hooves and roaring crowds — thrilling even without betting.',
      '芝コース沿いで蹄の音と歓声を体感。馬券を買わなくても最高に盛り上がります。',
      '잔디 트랙 옆에서 말발굽 소리와 함성을 느껴보세요. 베팅 없이도 짜릿합니다.',
      'Ponte junto a la pista para oír los cascos y los vítores; emocionante incluso sin apostar.'
    ],

    // === 概念商店 (shop.html & shop.js) ===
    '概念商店｜馬照跑': ['Concept Shop | Ma Jiu Pao', 'コンセプトショップ｜馬照跑', '콘셉트 숍 | 마조포', 'Tienda Conceptual | Ma Jiu Pao'],
    '專題概念展示 · 不設真實收費': ['Concept Showcase · No Real Charges', '展示用ストア・実課金なし', '콘셉트 전시 · 실제 결제 없음', 'Exhibición Conceptual · Sin Cobros'],
    '購物袋': ['Bag', 'バッグ', '장바구니', 'Bolsa'],
    '全部商品': ['All Items', 'すべて', '전체 상품', 'Todo'],
    '服飾袋款': ['Apparel & Bags', 'アパレル・バッグ', '의류 & 가방', 'Ropa y Bolsos'],
    '徽章貼紙': ['Pins & Stickers', 'ピンバッジ・ステッカー', '배지 & 스티커', 'Pines y Pegatinas'],
    '紙品數碼': ['Print & Digital', '紙雑貨・デジタル', '인쇄 & 디지털', 'Impresos y Digital'],
    '排序': ['Sort', '並び替え', '정렬', 'Ordenar'],
    '精選推薦': ['Featured', 'おすすめ順', '추천순', 'Destacados'],
    '價格：低至高': ['Price: Low to High', '価格が安い順', '가격 낮은순', 'Precio: Menor a Mayor'],
    '價格：高至低': ['Price: High to Low', '価格が高い順', '가격 높은순', 'Precio: Mayor a Menor'],
    '皇牌訂製 · BESPOKE': ['SIGNATURE · BESPOKE', '定番カスタム・BESPOKE', '시그니처 · BESPOKE', 'ESTRELLA · A MEDIDA'],
    '服飾系列 · 可同步套用到「落場」賽馬遊戲': ['Apparel · Syncs live to your jockey in Race Sim', 'アパレル・レースゲームの勝負服に同期可能', '의류 · 경마 게임 기수복에 실시간 동기화', 'Ropa · Se sincroniza con tu jinete en el simulador'],
    '自訂馬主綵衣重磅 T 恤': ['Bespoke Jockey Silks Heavy Tee', 'カスタム勝負服ヘビーTシャツ', '커스텀 기수 실크 헤비 티셔츠', 'Camiseta Pesada de Sedas a Medida'],
    '概念定價': ['Concept Price', '参考価格', '콘셉트 가격', 'Precio Conceptual'],
    '自由配搭主色、配色與香港經典綵衣幾何花紋，實時預覽成衣效果，仲可以一鍵將設計套用到你喺「落場」嘅專屬騎師身上。': [
      'Customize primary color, accent, and classic Hong Kong jockey silk patterns with live preview — and sync straight to your Race Sim jockey.',
      'メインカラー・サブカラー・香港の伝統的な勝負服柄を自由に組み合わせ。ゲーム内の騎手にもワンクリックで反映できます。',
      '메인 색상, 포인트 색상, 홍콩 클래식 기수복 패턴을 조합해 실시간으로 미리 보고 경마 게임 기수에게 바로 적용하세요.',
      'Combina colores y patrones clásicos de sedas hípicas con vista previa en vivo y sincronízalo con tu jinete en el juego.'
    ],
    '主色': ['Primary', 'メイン色', '메인 색상', 'Principal'],
    '配色': ['Accent', 'サブ色', '포인트 색상', 'Secundario'],
    '花紋': ['Pattern', '柄', '패턴', 'Patrón'],
    '尺碼': ['Size', 'サイズ', '사이즈', 'Talla'],
    '斜帶': ['Sash', 'たすき', '사선', 'Banda'],
    '橫間': ['Hoops', 'ボーダー', '가로줄', 'Franjas'],
    '菱格': ['Diamonds', 'ダイヤ', '다이아', 'Rombos'],
    '星紋': ['Stars', '星柄', '별무늬', 'Estrellas'],
    '同步綵衣到遊戲': ['Sync Silks to Game', 'ゲームに反映', '게임에 동기화', 'Sincronizar al Juego'],
    '全系列概念商品': ['Full Concept Collection', '全コレクション', '전체 콘셉트 컬렉션', 'Colección Completa'],
    '購物袋': ['Shopping Bag', 'ショッピングバッグ', '장바구니', 'Bolsa de Compras'],
    '已加入購物袋': ['Added to your shopping bag.', 'ショッピングバッグに追加しました。', '장바구니에 담았습니다.', 'Añadido a la bolsa de compras.'],
    '商品小計': ['Subtotal', '小計', '소계', 'Subtotal'],
    '概念運費': ['Shipping', '送料', '배송비', 'Envío'],
    '免費': ['Free', '無料', '무료', 'Gratis'],
    '總計': ['Total', '合計', '총합계', 'Total'],
    '前往模擬結帳 →': ['Concept Checkout →', '模擬レジへ進む →', '모의 결제하기 →', 'Finalizar Pedido →'],
    '概念商店只作專題展示，不會收取任何費用。': [
      'Concept showcase only — no real payment is collected.',
      '展示用ストアのため、実際の請求は一切ありません。',
      '전시용 콘셉트 숍이며 실제 결제는 이루어지지 않습니다.',
      'Solo exhibición conceptual — no se realiza ningún cobro.'
    ],
    '多謝你嘅模擬下單！': ['Thanks for your concept order!', '模擬注文ありがとうございます！', '모의 주문 감사합니다!', '¡Gracias por tu pedido conceptual!'],
    '繼續逛概念商店': ['Continue Browsing', 'ショップへ戻る', '계속 둘러보기', 'Seguir Explorando'],
    '＋ 加入購物袋': ['+ Add to Bag', '＋ バッグに追加', '+ 장바구니 담기', '+ Añadir a la Bolsa'],
    '綵衣 T 恤': ['Bespoke Silks Tee', '勝負服Tシャツ', '기수 실크 티셔츠', 'Camiseta de Sedas'],
    '每日一貼明信片套裝': ['Daily Trivia Postcard Set (20)', '毎日豆知識ポストカード(20枚)', '오늘의 상식 엽서 세트 (20장)', 'Set de 20 Postales Hípicas'],
    '馬照跑徽章貼紙': ['Ma Jiu Pao Sticker Pack', '馬照跑ステッカーセット', '마조포 배지 스티커 팩', 'Pack de Pegatinas'],
    '號碼布琺瑯襟章': ['Saddlecloth Enamel Pin', 'ゼッケン七宝ピンバッジ', '안장 번호 에나멜 핀', 'Pin Esmaltado de Dorsal'],
    '綵衣帆布袋': ['Bespoke Silks Tote Bag', '勝負服キャンバストート', '기수 실크 에코백', 'Bolso Tote de Sedas'],
    '手機桌布': ['Mobile Wallpaper Pack', 'スマホ壁紙パック', '모바일 배경화면', 'Fondos de Pantalla'],

    // === 每日一貼 (daily.html & daily.js) ===
    '每日一貼｜馬照跑': ['Daily Racing Tip | Ma Jiu Pao', '毎日豆知識｜馬照跑', '오늘의 경마 팁 | 마조포', 'Dato Diario | Ma Jiu Pao'],
    '撕開今日冷知識': ['Tear Today’s Tip', '今日の日めくりをめくる', '오늘의 일력 찢기', 'Arrancar Dato de Hoy'],
    '換張隨機': ['Random Tip', 'ランダム', '랜덤 보기', 'Aleatorio'],
    '上一日': ['Prev Day', '前の日', '이전 날', 'Anterior'],
    '下一日': ['Next Day', '次の日', '다음 날', 'Siguiente'],

    // === 馬場故事 (story.html & story.js) ===
    '馬場故事｜馬照跑': ['Racing History | Ma Jiu Pao', '競馬の歴史｜馬照跑', '경마 역사 | 마조포', 'Historia Hípica | Ma Jiu Pao'],
    '開埠初期': ['Early Colonial Era', '開港初期', '개항 초기', 'Inicios Coloniales'],
    '賽馬會成立': ['Jockey Club Founded', 'ジョッキークラブ設立', '홍콩 자키클럽 설립', 'Fundación del Jockey Club'],
    '馬棚大火': ['Racecourse Fire', '競馬場スタンド火災', '경마장 대화재', 'Incendio del Hipódromo'],
    '職業化': ['Professional Era', 'プロ化時代へ', '프로 경마 시대', 'Era Profesional'],
    '沙田馬場啟用': ['Sha Tin Opens', '沙田競馬場オープン', '샤틴 경마장 개장', 'Apertura de Sha Tin'],
    '國際化': ['Going Global', '国際化の時代', '국제화 시대', 'Era Internacional'],
    '跑馬地': ['Happy Valley', 'ハッピーバレー', '해피밸리', 'Happy Valley'],
    '沙田': ['Sha Tin', '沙田', '샤틴', 'Sha Tin'],
    '國際騎師錦標賽': ['International Jockeys’ Championship', 'インターナショナルジョッキーズ', '국제 기수 챔피언십', 'Campeonato Int. de Jinetes'],
    '香港國際賽事': ['Hong Kong International Races', '香港国際競走', '홍콩 국제 경주', 'Carreras Internacionales de HK'],
    '農曆新年賽馬日': ['Chinese New Year Raceday', '春節（旧正月）開催', '춘절 경마일', 'Jornada de Año Nuevo Lunar'],
    '香港打吡大賽': ['BMW Hong Kong Derby', '香港ダービー', '홍콩 더비', 'Derbi de Hong Kong'],
    '冠軍賽馬日': ['FWD Champions Day', 'チャンピオンズデー', '챔피언스 데이', 'Día de los Campeones'],
    '去馬場星空睇歷屆馬王血統 →': ['Explore Champion Pedigrees in Galaxy →', '名馬の星空で歴代王者の血統を見る →', '경마 별자리에서 역대 명마 혈통 보기 →', 'Ver Pedigrís en la Galaxia →'],
    '收起故事 −': ['Hide Story −', '解説を閉じる −', '스토리 접기 −', 'Ocultar Historia −'],
    '展開故事 +': ['Read Story +', '解説を見る +', '스토리 보기 +', 'Leer Historia +'],

    // === 馬場聲音 (voices.html & voices.js) ===
    '馬場聲音｜馬照跑': ['Track Voices | Ma Jiu Pao', '競馬場の声｜馬照跑', '경마장의 소리 | 마조포', 'Voces del Hipódromo | Ma Jiu Pao'],
    '看台': ['Grandstand', 'スタンド', '관람석', 'Grada'],
    '草地': ['Turf Rail', '芝コース際', '잔디 트랙', 'Pista de Césped'],
    '入口': ['Main Gate', '入場ゲート', '입구 게이트', 'Puerta Principal'],
    '啤酒園': ['Beer Garden', 'ビアガーデン', '비어 가든', 'Jardín de Cerveza'],
    '老馬迷 · 陳伯（70 歲）': ['Veteran Fan · Uncle Chan (70)', 'ベテランファン・陳さん（70歳）', '베테랑 팬 · 천 어르신 (70세)', 'Veterano · Tío Chan (70)'],
    '年輕馬迷 · Kiki（23 歲）': ['Young Fan · Kiki (23)', '若手ファン・Kiki（23歳）', '젊은 팬 · Kiki (23세)', 'Joven Fan · Kiki (23)'],
    '馬場攝影師／工作人員': ['Track Photographer / Staff', '競馬場カメラマン・スタッフ', '경마장 사진작가 / 스태프', 'Fotógrafo / Personal'],
    'Happy Wednesday 餐飲檔主': ['Happy Wednesday Vendor', 'Happy Wednesday 屋台店主', 'Happy Wednesday 푸드 매니저', 'Puesto Happy Wednesday'],
    '示範草稿・待換真實受訪原聲': ['Demo draft · awaiting field recording', 'デモ草稿・実録音声に差替予定', '데모 초안 · 현장 녹음 예정', 'Borrador · audio en grabación'],

    // === 馬票簿 / 來源 / 關於 (tickets / credits / about) ===
    '我的馬票簿｜馬照跑': ['My Ticket Book | Ma Jiu Pao', 'マイ・チケット帳｜馬照跑', '내 티켓북 | 마조포', 'Mi Álbum de Boletos | Ma Jiu Pao'],
    '幕後與來源｜馬照跑': ['Credits & Sources | Ma Jiu Pao', 'クレジット・出典｜馬照跑', '출처 및 크레딧 | 마조포', 'Créditos y Fuentes | Ma Jiu Pao'],
    '關於我們｜馬照跑': ['About Us | Ma Jiu Pao', '私たちについて｜馬照跑', '소개 | 마조포', 'Nosotros | Ma Jiu Pao'],
    '清空馬票簿': ['Clear All Tickets', 'すべて消去', '티켓북 비우기', 'Vaciar Boletos']
  };

  // 4. 動態範本 Regex 規則（處理含數字／變數的句子，確保 en/ja/ko/es 依然自然！）
  const PATTERNS = [
    [
      /^請選 (\d+) 匹心水馬。$/,
      {
        en: (m) => `Pick ${m[1]} ${m[1] === '1' ? 'horse' : 'horses'}.`,
        ja: '$1頭選んでください。',
        ko: '말 $1마리를 선택하세요.',
        es: (m) => `Elige ${m[1]} ${m[1] === '1' ? 'caballo' : 'caballos'}.`
      }
    ],
    [
      /^請再選 (\d+) 匹心水馬。$/,
      {
        en: (m) => `Pick ${m[1]} more ${m[1] === '1' ? 'horse' : 'horses'}.`,
        ja: 'あと$1頭選んでください。',
        ko: '말 $1마리를 더 선택하세요.',
        es: (m) => `Elige ${m[1]} ${m[1] === '1' ? 'caballo más' : 'caballos más'}.`
      }
    ],
    [
      /^尚未揀馬（需揀 (\d+) 匹）$/,
      { en: 'No selection (pick $1)', ja: '未選択（$1頭選択）', ko: '미선택 ($1마리 선택)', es: 'Sin selección (elige $1)' }
    ],
    [
      /^今課目標（(.+)）：(.+)$/,
      {
        en: (m) => `Goal (${translateText(m[1], 'en')}): ${translateText(m[2], 'en')}`,
        ja: (m) => `今回の目標（${translateText(m[1], 'ja')}）：${translateText(m[2], 'ja')}`,
        ko: (m) => `이번 목표 (${translateText(m[1], 'ko')}): ${translateText(m[2], 'ko')}`,
        es: (m) => `Objetivo (${translateText(m[1], 'es')}): ${translateText(m[2], 'es')}`
      }
    ],
    [
      /^已探索 (\d+) \/ (\d+) 顆星$/,
      { en: 'Explored $1 / $2 Stars', ja: '$1 / $2 の星を探索済み', ko: '$1 / $2개의 별 탐험 완료', es: '$1 / $2 Estrellas Exploradas' }
    ],
    [
      /^顯示 (\d+) 件商品$/,
      { en: 'Showing $1 items', ja: '$1 件の商品を表示中', ko: '$1개 상품 표시 중', es: 'Mostrando $1 artículos' }
    ],
    [
      /^＋ 加入購物袋 · HK\$(\d+)$/,
      {
        en: (m) => `+ Add to Bag · HK$${m[1]}`,
        ja: (m) => `＋ バッグに追加・HK$${m[1]}`,
        ko: (m) => `+ 장바구니 담기 · HK$${m[1]}`,
        es: (m) => `+ Añadir · HK$${m[1]}`
      }
    ],
    [
      /^採訪提問清單（(\d+) 題）$/,
      { en: 'Interview Questions ($1)', ja: 'インタビュー質問リスト（$1問）', ko: '인터뷰 질문 목록 ($1개)', es: 'Preguntas de Entrevista ($1)' }
    ],
    [
      /^建議 ([\d:]+) 到；第一場大約 ([\d:]+) 開跑$/,
      {
        en: 'Arrive by $1; Race 1 starts around $2',
        ja: '$1頃に到着推奨・第1レースは$2頃発走',
        ko: '$1 도착 권장 · 1경주 약 $2 시작',
        es: 'Llegar a las $1; 1.ª carrera aprox. $2'
      }
    ],
    [
      /^最後一場大約 ([\d:]+) 跑完，留意散場交通安排$/,
      {
        en: 'Last race ends around $1; plan your return transit.',
        ja: '最終レースは$1頃終了予定。帰りの交通にご注意を。',
        ko: '마지막 경주 약 $1 종료, 귀가 교통편을 확인하세요.',
        es: 'Última carrera aprox. $1; planifica tu transporte.'
      }
    ],
    [
      /^(.+)嘅(跑馬地夜馬|沙田日馬)行程$/,
      {
        en: (m) => `${m[1]}'s ${m[2] === '沙田日馬' ? 'Sha Tin Day' : 'Happy Valley Night'} Plan`,
        ja: (m) => `${m[1]}さんの${m[2] === '沙田日馬' ? '沙田デー' : 'ハッピーバレー夜'}プラン`,
        ko: (m) => `${m[1]}의 ${m[2] === '沙田日馬' ? '샤틴 주간' : '해피밸리 야간'} 일정`,
        es: (m) => `Plan de ${m[1]} · ${m[2] === '沙田日馬' ? 'Sha Tin Día' : 'Happy Valley Noche'}`
      }
    ],
    [
      /^你嘅(跑馬地夜馬|沙田日馬)行程$/,
      {
        en: (m) => `Your ${m[1] === '沙田日馬' ? 'Sha Tin Day' : 'Happy Valley Night'} Plan`,
        ja: (m) => `あなたの${m[1] === '沙田日馬' ? '沙田デー' : 'ハッピーバレー夜'}プラン`,
        ko: (m) => `나의 ${m[1] === '沙田日馬' ? '샤틴 주간' : '해피밸리 야간'} 일정`,
        es: (m) => `Tu Plan · ${m[1] === '沙田日馬' ? 'Sha Tin Día' : 'Happy Valley Noche'}`
      }
    ],
    [
      /^(\d+) 人\s*[·•]\s*每人預算 (.+) 元$/,
      {
        en: (m) => `${m[1]} guest(s) · Budget HK$${m[2].replace('以內', ' or less').replace('以上', '+')} / person`,
        ja: (m) => `${m[1]}名・1人あたり予算 HK$${m[2].replace('以內', '以内').replace('以上', '以上')}`,
        ko: (m) => `${m[1]}명 · 1인 예산 HK$${m[2].replace('以內', ' 이하').replace('以上', '+')}`,
        es: (m) => `${m[1]} persona(s) · Presupuesto HK$${m[2].replace('以內', ' o menos').replace('以上', '+')}`
      }
    ],
    [
      /^入場 (\d+) ＋ 小食飲品約 (\d+) ＋ 交通約 (\d+) ＝ 每人約 (\d+) 元$/,
      {
        en: (m) => `Entry HK$${m[1]} + Food/Drinks ~HK$${m[2]} + Transit ~HK$${m[3]} = ~HK$${m[4]} / person`,
        ja: (m) => `入場 HK$${m[1]}＋飲食約 HK$${m[2]}＋交通約 HK$${m[3]}＝1人約 HK$${m[4]}`,
        ko: (m) => `입장 HK$${m[1]} + 식음료 약 HK$${m[2]} + 교통 약 HK$${m[3]} = 1인 약 HK$${m[4]}`,
        es: (m) => `Entrada HK$${m[1]} + Comida ~HK$${m[2]} + Transporte ~HK$${m[3]} = ~HK$${m[4]}/pers.`
      }
    ],
    [
      /^港鐵東鐵綫賽馬日直達「馬場站」，出閘即到看台入口$/,
      {
        en: 'MTR East Rail Line directly to Racecourse Station (racedays only).',
        ja: 'MTR東鉄線で「馬場駅（Racecourse）」直結（開催日のみ）。',
        ko: 'MTR 동철선 경마장역(Racecourse) 직통 하차 (경마일 운행).',
        es: 'MTR Línea East Rail directo a la estación Racecourse (días de carrera).'
      }
    ],
    [
      /^港鐵銅鑼灣站步行約 15 分鐘，或者搭電車到跑馬地總站$/,
      {
        en: 'Walk ~15 min from Causeway Bay MTR, or take the tram to Happy Valley Terminus.',
        ja: '銅鑼湾MTR駅から徒歩約15分、またはトラムでハッピーバレー終点下車。',
        ko: '코즈웨이베이 MTR역 도보 15분, 또는 트램으로 해피밸리 종점 하차.',
        es: '15 min a pie desde MTR Causeway Bay o tranvía a Happy Valley.'
      }
    ],
    [
      /^公眾席 10 元；須年滿 18 歲，帶身份證明文件。.*$/,
      {
        en: 'Public Enclosure HK$10; 18+ with valid ID/passport. Check HKJC for latest tourist offers.',
        ja: '一般席HK$10・18歳以上（パスポート等必須）。最新の旅行者優待はHKJC公式をご確認ください。',
        ko: '일반석 HK$10 · 만 18세 이상 여권/신분증 지참. 최신 여행객 혜택은 HKJC 공식 안내를 확인하세요.',
        es: 'Entrada general HK$10; mayores de 18 con pasaporte. Consulta ofertas vigentes en HKJC.'
      }
    ],
    [
      /^全部 (\d+)$/,
      { en: 'All $1', ja: 'すべて $1', ko: '전체 $1', es: 'Todos $1' }
    ],
    [
      /^(結果卡|冷知識卡|人物卡|入場卡|賽事卡) (\d+)$/,
      {
        en: (m) => `${(MULTI[m[1]] || [m[1]])[0]} ${m[2]}`,
        ja: (m) => `${(MULTI[m[1]] || [m[1], m[1]])[1]} ${m[2]}`,
        ko: (m) => `${(MULTI[m[1]] || [m[1], m[1], m[1]])[2]} ${m[2]}`,
        es: (m) => `${(MULTI[m[1]] || [m[1], m[1], m[1], m[1]])[3]} ${m[2]}`
      }
    ],
    [
      /^(\d+) 月$/,
      { en: 'Month $1', ja: '$1月', ko: '$1월', es: 'Mes $1' }
    ],
    [
      /^正月$/,
      { en: 'Lunar New Year', ja: '旧正月', ko: '설날', es: 'Año Nuevo Lunar' }
    ]
  ];

  // Build fast lookup maps for en/ja/ko/es
  const IDX = { en: 0, ja: 1, ko: 2, es: 3 };

  function translateText(raw, lang) {
    if (!raw || lang === 'zh-HK') return raw;
    if (lang === 'zh-TW') return toTW(raw);
    if (lang === 'zh-CN') return toCN(raw);

    const idx = IDX[lang];
    if (idx === undefined) return raw;

    const trimmed = raw.trim();
    if (!trimmed) return raw;

    const lead = raw.slice(0, raw.indexOf(trimmed));
    const tail = raw.slice(raw.indexOf(trimmed) + trimmed.length);

    if (MULTI[trimmed]) return lead + MULTI[trimmed][idx] + tail;

    for (const [re, map] of PATTERNS) {
      const m = trimmed.match(re);
      if (m) {
        const tmpl = map[lang];
        const replaced = typeof tmpl === 'function' ? tmpl(m) : trimmed.replace(re, tmpl);
        return lead + replaced + tail;
      }
    }
    return raw;
  }

  window.MJP_I18N_PACKS = { LANGS, translateText, toTW, toCN };
})();
