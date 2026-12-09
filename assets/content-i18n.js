/* Shared editorial content. Keep data, citations and media URLs unchanged.
   Order: written Traditional Chinese, English, Japanese, Korean, Spanish.
   Register exact source strings so fragments and saved cards share the same copy. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS, data = window.MJP;
  if (!packs || !data || typeof packs.translateText !== 'function') return;
  const original = packs.translateText;
  const languages = ['zh-TW', 'en', 'ja', 'ko', 'es'];
  const copy = Object.create(null);
  const put = (source, values) => {
    if (typeof source === 'string' && source.trim() && values?.length === 5) copy[source.trim()] = values;
  };
  const at = (key, values) => put(key.split('.').reduce((value, part) => value?.[part], data), values);
  const rows = (key, field, values) => values.forEach((value, index) => at(`${key}.${index}.${field}`, value));

  rows('dailyTips', 'q', [
    ['香港第一場賽馬於何時、何地舉行？','When and where was Hong Kong’s first horse race?','香港で初めて競馬が行われたのは、いつ、どこですか？','홍콩 최초의 경마는 언제, 어디서 열렸나요?','¿Cuándo y dónde se celebró la primera carrera de caballos de Hong Kong?'],
    ['跑馬地馬場的入場費是多少？','How much does admission to Happy Valley Racecourse cost?','ハッピーバレー競馬場の入場料はいくらですか？','해피밸리 경마장 입장료는 얼마인가요?','¿Cuánto cuesta entrar al hipódromo de Happy Valley?'],
    ['年滿多少歲才可以進入馬場？','How old do you have to be to enter a racecourse?','競馬場には何歳から入れますか？','경마장에는 몇 살부터 입장할 수 있나요?','¿Qué edad hay que tener para entrar al hipódromo?'],
    ['旅客可以享有哪些入場優惠？','Are there admission offers for visitors?','旅行者向けの入場特典はありますか？','여행객을 위한 입장 혜택이 있나요?','¿Hay ofertas de entrada para visitantes?'],
    ['一個馬季有多少個賽馬日？','How many racedays are there in a season?','1シーズンに何日、競馬が開催されますか？','한 시즌에 경마가 열리는 날은 며칠인가요?','¿Cuántas jornadas de carreras hay en una temporada?'],
    ['為甚麼星期三晚上會舉行夜馬？','Why are races held on Wednesday nights?','水曜の夜に競馬が行われるのはなぜですか？','수요일 밤에 경마가 열리는 이유는 무엇인가요?','¿Por qué se celebran carreras los miércoles por la noche?'],
    ['「跑馬地」與「快活谷」的名稱有甚麼由來？','How did Happy Valley get its Chinese names?','「跑馬地」と「快活谷」という名前の由来は何ですか？','‘跑馬地’와 ‘快活谷’라는 이름은 어디서 유래했나요?','¿De dónde vienen los nombres chinos de Happy Valley?'],
    ['沙田馬場於何時啟用？','When did Sha Tin Racecourse open?','沙田競馬場はいつ開場しましたか？','샤틴 경마장은 언제 개장했나요?','¿Cuándo abrió el hipódromo de Sha Tin?'],
    ['1918 年跑馬地發生了甚麼事？','What happened at Happy Valley in 1918?','1918年、ハッピーバレーで何が起きましたか？','1918년 해피밸리에서는 무슨 일이 있었나요?','¿Qué ocurrió en Happy Valley en 1918?'],
    ['香港賽馬於何時轉為職業化？','When did Hong Kong racing turn professional?','香港競馬がプロ化したのはいつですか？','홍콩 경마는 언제 프로화되었나요?','¿Cuándo se profesionalizaron las carreras de Hong Kong?'],
    ['「馬照跑、舞照跳」這句話是誰說的？','Who said “the horses will keep racing and the dancing will go on”?','「競馬もダンスもそのまま」と言ったのは誰ですか？','‘경마도 춤도 계속된다’는 말은 누가 했나요?','¿Quién dijo «los caballos seguirán corriendo y el baile continuará»?'],
    ['甚麼是「綵衣」？','What are racing silks?','勝負服とは何ですか？','경주복의 색과 무늬에는 어떤 의미가 있나요?','¿Qué son los colores de carrera?'],
    ['「負磅」是甚麼意思？','What does “weight carried” mean?','負担重量とは何ですか？','부담중량이란 무엇인가요?','¿Qué significa el peso que lleva un caballo?'],
    ['檔位如何影響賽果？','How can the barrier draw affect a race?','枠順はレースにどう影響しますか？','출발 게이트 번호는 경주에 어떤 영향을 주나요?','¿Cómo influye el cajón de salida en una carrera?'],
    ['香港賽馬如何分班？','How are Hong Kong races divided into classes?','香港のレースはどのようにクラス分けされていますか？','홍콩 경주는 어떻게 등급을 나누나요?','¿Cómo se clasifican las carreras de Hong Kong?'],
    ['香港的賽駒來自哪些地方？','Where do Hong Kong’s racehorses come from?','香港の競走馬はどこから来ますか？','홍콩의 경주마는 어디서 오나요?','¿De dónde proceden los caballos de carreras de Hong Kong?'],
    ['甚麼是「晨操」？','What is morning trackwork?','朝の調教とは何ですか？','새벽 조교란 무엇인가요?','¿Qué es el entrenamiento matinal?'],
    ['香港賽馬博物館在哪裏、何時開幕？','Where is the Hong Kong Racing Museum, and when did it open?','香港競馬博物館はどこにあり、いつ開館しましたか？','홍콩 경마박물관은 어디에 있으며 언제 개관했나요?','¿Dónde está el Museo de las Carreras de Hong Kong y cuándo abrió?'],
    ['跑馬地馬場中央的草地有甚麼用途？','What is the grassy area inside Happy Valley Racecourse used for?','ハッピーバレー競馬場の内側にある芝生は、何に使われていますか？','해피밸리 경마장 안쪽의 잔디밭은 어디에 쓰이나요?','¿Para qué se usa la zona de césped del interior de Happy Valley?'],
    ['「頭馬」與「孖寶」是甚麼意思？','What do “winner” and “Double” mean in Hong Kong racing?','「頭馬」と「孖寶」はどのような意味ですか？','홍콩 경마에서 ‘頭馬’와 ‘孖寶’는 무슨 뜻인가요?','¿Qué significan «caballo ganador» y «doble» en Hong Kong?']
  ]);
  rows('dailyTips', 'a', [
    ['1846 年 12 月於跑馬地舉行，當時是由英軍與外籍商人籌辦的周年大賽。','It took place at Happy Valley in December 1846, as an annual meeting organised by British military personnel and foreign merchants.','1846年12月、ハッピーバレーで行われました。当時は英国軍人と外国人商人が主催する年次競馬大会でした。','1846년 12월 해피밸리에서 열렸습니다. 당시 영국군 관계자와 외국 상인들이 주최한 연례 경마대회였습니다.','Se celebró en Happy Valley en diciembre de 1846, como una reunión anual organizada por militares británicos y comerciantes extranjeros.'],
    ['公眾席入場費為港幣 10 元，使用八達通即可入場觀看夜馬。','Admission to the public enclosure costs HK$10. Tap an Octopus card at the gate to enjoy the evening races.','一般入場料は10香港ドルです。ゲートでオクトパスカードをタッチすれば、ナイター競馬を楽しめます。','일반석 입장료는 10홍콩달러입니다. 입구에서 옥토퍼스 카드를 찍으면 야간 경마를 관람할 수 있습니다.','La entrada al recinto público cuesta 10 HK$. Basta con pasar la tarjeta Octopus por el torno para disfrutar de las carreras nocturnas.'],
    ['必須年滿 18 歲，才可以進入馬場範圍及參與相關活動。','You must be at least 18 to enter the racecourse and take part in its activities.','競馬場への入場や関連活動への参加は、18歳以上に限られます。','경마장에 입장하거나 관련 활동에 참여하려면 만 18세 이상이어야 합니다.','Para entrar al hipódromo y participar en sus actividades hay que tener al menos 18 años.'],
    ['香港賽馬會不時推出旅客免費進入公眾席的優惠，適用於持有效旅遊證件且年滿 18 歲的旅客；最新安排以馬會公布為準。','The HKJC periodically offers free public-enclosure admission to visitors aged 18 or over with valid travel documents. Check the Club’s announcements for the latest arrangements.','香港ジョッキークラブは、有効な渡航書類を持つ18歳以上の旅行者を対象に、一般エリアへの無料入場特典を随時実施しています。最新の条件はクラブの発表をご確認ください。','홍콩 자키클럽은 유효한 여행 서류를 소지한 만 18세 이상 여행객에게 일반석 무료입장 혜택을 수시로 제공합니다. 최신 조건은 자키클럽의 공지를 확인하세요.','El HKJC ofrece periódicamente entrada gratuita al recinto público a visitantes de 18 años o más con documentación de viaje válida. Consulta sus anuncios para conocer las condiciones vigentes.'],
    ['2024/25 馬季共有 88 個賽馬日。馬季通常由每年 9 月開始，至翌年 7 月中結束並進入暑休。','The 2024/25 season had 88 racedays. A season usually runs from September to mid-July, followed by a summer break.','2024/25シーズンは88日開催されました。通常は9月に開幕し、翌年7月中旬に終わって夏休みに入ります。','2024/25 시즌에는 총 88일의 경마가 열렸습니다. 보통 9월에 시작해 다음 해 7월 중순에 끝난 뒤 여름 휴식기에 들어갑니다.','La temporada 2024/25 tuvo 88 jornadas. Normalmente comienza en septiembre y termina a mediados de julio, antes del descanso de verano.'],
    ['1973 年，跑馬地安裝大型泛光燈後首次舉行夜賽，讓上班族下班後也能入場休閒，後來逐漸發展成享譽國際的「Happy Wednesday」。','Night racing began at Happy Valley in 1973 after large floodlights were installed. It gave people a chance to unwind after work and later developed into the internationally known Happy Wednesday events.','1973年、大型照明の設置を機にハッピーバレーでナイター競馬が始まりました。仕事帰りにも楽しめる場となり、後に国際的にも知られる「Happy Wednesday」へと発展しました。','1973년 대형 조명탑을 설치하면서 해피밸리의 야간 경마가 시작됐습니다. 직장인도 퇴근 후 여가를 즐길 수 있게 되었고, 이후 국제적으로 알려진 ‘Happy Wednesday’ 행사로 발전했습니다.','Las carreras nocturnas comenzaron en Happy Valley en 1973, tras instalar grandes focos. Permitieron disfrutar del hipódromo al salir del trabajo y evolucionaron hacia los conocidos eventos Happy Wednesday.'],
    ['Happy Valley 是 19 世紀英國人對這片山谷的稱呼。1846 年闢作馬場後，華人稱這裏為「跑馬地」，也沿用音意兼顧的名稱「快活谷」。','British residents called the valley Happy Valley in the 19th century. After it became a racecourse in 1846, Chinese residents called it “horse-racing ground”, while also using a Chinese rendering of “Happy Valley”.','19世紀、英国人はこの谷をHappy Valleyと呼びました。1846年に競馬場ができると、中国語では「馬を走らせる場所」を意味する「跑馬地」と、Happy Valleyを中国語にした「快活谷」の両方が使われるようになりました。','19세기 영국인들은 이 계곡을 Happy Valley라고 불렀습니다. 1846년 경마장이 들어선 뒤 중국계 주민들은 ‘말이 달리는 땅’이라는 뜻의 ‘跑馬地’와 Happy Valley를 중국어로 옮긴 ‘快活谷’라는 이름을 함께 사용했습니다.','Los británicos llamaban Happy Valley a este valle en el siglo XIX. Al convertirse en hipódromo en 1846, la población china lo llamó «terreno de carreras», además de usar una versión china de «Happy Valley».'],
    ['沙田馬場於 1978 年 10 月 7 日正式開幕，建於沙田海的填海土地上，是香港第二個，也是規模最大的馬場。','Sha Tin opened on 7 October 1978 on land reclaimed from Sha Tin Hoi. It is Hong Kong’s second and largest racecourse.','沙田競馬場は沙田海の埋立地に建設され、1978年10月7日に開場しました。香港で2番目、かつ最大の競馬場です。','샤틴 경마장은 샤틴 만의 매립지에 세워져 1978년 10월 7일 개장했습니다. 홍콩에서 두 번째이자 가장 큰 경마장입니다.','Sha Tin abrió el 7 de octubre de 1978 en terrenos ganados al mar en Sha Tin Hoi. Es el segundo hipódromo de Hong Kong y el más grande.'],
    ['1918 年 2 月 26 日，跑馬地馬場的竹棚看台倒塌並引發大火，造成逾六百人罹難，是香港歷史上最嚴重的火災之一。此後，看台全面改建為混凝土建築。','On 26 February 1918, a bamboo grandstand at Happy Valley collapsed and caught fire, killing more than 600 people in one of Hong Kong’s worst fires. The stands were subsequently rebuilt in concrete.','1918年2月26日、ハッピーバレーの竹製観覧席が崩落して火災が発生し、600人以上が亡くなりました。香港史上最悪の火災の一つとされ、その後、観覧席はコンクリート造に建て替えられました。','1918년 2월 26일 해피밸리의 대나무 관람석이 무너지며 화재가 발생해 600명 이상이 사망했습니다. 홍콩 역사상 최악의 화재 중 하나로, 이후 관람석은 콘크리트 건물로 다시 지어졌습니다.','El 26 de febrero de 1918 se derrumbó una tribuna de bambú en Happy Valley y se desató un incendio que causó más de 600 muertes. Fue uno de los peores incendios de Hong Kong. Después, las tribunas se reconstruyeron en hormigón.'],
    ['1971 年，香港賽馬正式由業餘轉為職業化，引入專業練馬師、見習騎師學校及更嚴謹的賽事監管制度。','Hong Kong racing turned professional in 1971, introducing professional trainers, an apprentice jockey school and tighter race supervision.','香港競馬は1971年にアマチュアからプロへ移行し、専業調教師、見習騎手学校、より厳格な競走管理制度が導入されました。','홍콩 경마는 1971년 아마추어에서 프로 체제로 전환했습니다. 전문 조교사와 견습 기수학교가 도입되고 경주 감독 체계도 강화됐습니다.','Las carreras de Hong Kong se profesionalizaron en 1971, con entrenadores profesionales, una escuela de aprendices y una supervisión más rigurosa.'],
    ['這句話在 1980 年代中英談判期間廣為流傳，用來形容香港在 1997 年後保留原有生活方式，以及「一國兩制」的承諾。賽馬也因此成為香港文化的象徵之一。','The phrase circulated during Sino-British negotiations in the 1980s. It expressed the promise that Hong Kong’s way of life would continue after 1997 under “one country, two systems”, with racing becoming one of the city’s cultural symbols.','1980年代の中英交渉の時期に広まった言葉です。「一国二制度」の下、1997年以降も香港の暮らしを維持するという約束を表し、競馬は香港文化を象徴するものの一つとなりました。','1980년대 중영 협상 당시 널리 퍼진 표현입니다. ‘일국양제’ 아래 1997년 이후에도 홍콩의 기존 생활방식을 유지한다는 약속을 나타냈으며, 경마는 홍콩 문화의 상징 중 하나가 됐습니다.','La frase circuló durante las negociaciones chino-británicas de los años ochenta. Expresaba la promesa de mantener el modo de vida de Hong Kong después de 1997 bajo «un país, dos sistemas», y convirtió las carreras en uno de sus símbolos culturales.'],
    ['綵衣是每位馬主向馬會註冊的專屬顏色與幾何圖案。騎師出賽時穿着，方便觀眾與評述員在高速奔跑的馬群中辨認馬匹。','Silks are the distinctive colours and patterns registered by each owner with the Jockey Club. Jockeys wear them so spectators and commentators can identify horses during a fast-moving race.','勝負服は、馬主がジョッキークラブに登録した専用の色と模様を使う服です。騎手が着用することで、観客や実況者が走る馬を見分けやすくなります。','경주복의 색과 무늬는 마주가 자키클럽에 등록한 고유 디자인입니다. 기수가 이를 입으면 관중과 중계진이 빠르게 달리는 말들을 구별할 수 있습니다.','Son los colores y dibujos que cada propietario registra en el Jockey Club. Los jinetes los llevan para que el público y los comentaristas puedan identificar a los caballos durante la carrera.'],
    ['負磅是馬匹出賽時承擔的總重量，包括騎師與馬鞍。評磅員透過調整負磅，縮小強弱馬匹之間的差距，讓比賽更具懸念。','Weight carried is the combined load of the jockey and equipment. Handicappers adjust it to narrow differences in ability and make a race more competitive.','負担重量は、騎手と鞍などを合わせて馬が背負う重さです。ハンデキャッパーが重量を調整し、能力差を縮めて競走をより拮抗させます。','부담중량은 기수와 안장 등을 포함해 말이 짊어지는 총무게입니다. 핸디캐퍼는 이를 조절해 말들의 능력 차이를 줄이고 경쟁을 더 치열하게 만듭니다.','Es el peso total que lleva el caballo, incluido el jinete y la montura. Los responsables del hándicap lo ajustan para equilibrar las diferencias de capacidad y hacer la carrera más competitiva.'],
    ['檔位是馬匹在起跑閘箱中的位置，1 檔最靠近內欄。在彎急、直路短的跑馬地，內檔通常較容易節省路程；外檔馬則可能被迫走外疊，跑更遠的距離。','The draw determines a horse’s starting stall; stall 1 is nearest the inside rail. At tight-turning Happy Valley, an inside draw can save ground, while horses drawn wide may have to cover extra distance.','枠順はスタートゲート内の位置で、1番が最も内側です。コーナーがきつく直線が短いハッピーバレーでは、内枠は距離損を抑えやすく、外枠は外を回らされることがあります。','출발 게이트 번호는 말의 출발 위치를 뜻하며 1번이 안쪽 난간과 가장 가깝습니다. 코너가 급하고 직선이 짧은 해피밸리에서는 안쪽이 거리를 절약하기 쉽고, 바깥쪽 말은 더 멀리 돌아야 할 수 있습니다.','El sorteo determina el cajón de salida; el 1 está junto a la barandilla interior. En Happy Valley, de curvas cerradas y recta corta, salir por dentro puede ahorrar terreno, mientras que por fuera puede obligar a recorrer más distancia.'],
    ['一般讓賽按馬匹評分分為第一班至第五班，以第一班最高。表現出色的馬匹會加分升班，反之則減分降班；頂尖賽駒則角逐級際大賽。','Most handicaps run from Class 1, the highest, to Class 5, based on ratings. Strong performances can raise a horse’s rating and class; weaker ones can lower them. Elite horses compete in Group races.','一般的なハンデ戦はレーティングに応じて、最上位のクラス1からクラス5までに分かれます。好走すると評価が上がって昇級し、逆の場合は降級します。トップクラスの馬はグループ競走を目指します。','일반 핸디캡 경주는 레이팅에 따라 가장 높은 1등급부터 5등급까지 나뉩니다. 성적이 좋으면 레이팅이 올라 승급하고, 반대의 경우 내려갑니다. 최정상급 말들은 그룹 경주에 출전합니다.','Las carreras con hándicap van de la Clase 1, la más alta, a la Clase 5, según el rating. Los buenos resultados pueden elevar la valoración y la categoría; los malos, reducirlas. Los mejores caballos compiten en pruebas de Grupo.'],
    ['香港沒有商業育馬場，現役賽駒幾乎全部購自澳洲、新西蘭、英國、愛爾蘭等海外地區，再空運到香港接受訓練。','Hong Kong has no commercial breeding farms. Almost all its active racehorses are bought overseas, notably in Australia, New Zealand, Britain and Ireland, then flown in for training.','香港には商業的な競走馬生産牧場がありません。現役馬のほぼ全てがオーストラリア、ニュージーランド、英国、アイルランドなどで購入され、空路で香港へ運ばれて調教を受けます。','홍콩에는 상업적인 경주마 생산 목장이 없습니다. 현역 경주마 대부분은 호주, 뉴질랜드, 영국, 아일랜드 등에서 구입한 뒤 항공편으로 홍콩에 와 훈련을 받습니다.','Hong Kong no tiene criaderos comerciales. Casi todos sus caballos se compran en el extranjero, sobre todo en Australia, Nueva Zelanda, Gran Bretaña e Irlanda, y llegan en avión para entrenar.'],
    ['晨操是在清晨五、六時於馬場跑道進行的操練與試閘。許多馬迷與評馬人會觀察晨操表現，判斷馬匹在下一場比賽的狀態。','Morning trackwork includes training and barrier trials around five or six in the morning. Fans and analysts watch it for clues to a horse’s condition before its next race.','朝5〜6時ごろに行う調教やゲート試験を指します。ファンや評論家はその動きを見て、次走に向けた馬の状態を判断します。','새벽 5~6시 무렵 경마장 트랙에서 하는 훈련과 출발 연습을 말합니다. 팬과 경마 분석가들은 이를 지켜보며 다음 경주에 나설 말의 상태를 판단합니다.','Incluye entrenamientos y pruebas de salida hacia las cinco o seis de la mañana. Aficionados y analistas los observan para valorar el estado de los caballos antes de su próxima carrera.'],
    ['博物館位於跑馬地馬場快活看台二樓，於 1996 年開幕，免費開放參觀。館內收藏歷代馬王獎盃、綵衣及香港賽馬史料。','The museum is on the second floor of the Happy Valley Stand. Opened in 1996, it offers free admission and displays champion horses’ trophies, silks and records of Hong Kong racing history.','ハッピーバレー競馬場のハッピーバレースタンド2階にあり、1996年に開館しました。入場は無料で、歴代名馬のトロフィーや勝負服、香港競馬の歴史資料を展示しています。','해피밸리 경마장 해피밸리 스탠드 2층에 있으며 1996년에 개관했습니다. 입장료는 무료이고, 역대 명마의 트로피와 경주복, 홍콩 경마 역사 자료를 전시합니다.','Está en la segunda planta de la tribuna Happy Valley. Abrió en 1996, la entrada es gratuita y expone trofeos de grandes campeones, colores de carrera y documentos sobre la historia del turf hongkonés.'],
    ['非賽馬日，中央草地是向公眾開放的跑馬地遊樂場，設有足球場、欖球場、曲棍球場及環場緩跑徑，是港島受歡迎的社區運動空間之一。','On non-racedays, the infield is the public Happy Valley Recreation Ground, with football, rugby and hockey pitches and a jogging track. It is a popular community sports space on Hong Kong Island.','レースのない日は、内側のエリアが跑馬地遊楽場として一般開放されます。サッカー、ラグビー、ホッケーのグラウンドやジョギングコースがあり、香港島の地域スポーツ施設として親しまれています。','경마가 없는 날에는 안쪽 공간이 해피밸리 레크리에이션 그라운드로 일반에 개방됩니다. 축구장, 럭비장, 하키장과 조깅 코스가 있어 홍콩섬 주민들이 즐겨 찾는 체육 공간입니다.','Los días sin carreras, el interior funciona como el espacio público Happy Valley Recreation Ground, con campos de fútbol, rugby y hockey y una pista para correr. Es una popular zona deportiva del vecindario.'],
    ['「頭馬」是該場比賽的冠軍馬；「孖寶」是猜中連續兩場賽事冠軍馬的過關玩法。廣東話也常以「跑出頭馬」形容旗開得勝。','“Tau ma” means the winning horse. A Double requires picking the winners of two consecutive races. In everyday Cantonese, “running out the winner” also means getting off to a victorious start.','「頭馬」はそのレースの優勝馬です。「孖寶」は連続する2レースの勝ち馬を当てるダブル式の賭けを指します。広東語では「頭馬を出す」という言い回しを、幸先よく勝利する意味でも使います。','‘頭馬’는 해당 경주의 우승마입니다. ‘孖寶’는 연속된 두 경주의 우승마를 모두 맞히는 더블 방식입니다. 일상 광둥어에서도 ‘우승마로 나서다’라는 표현을 기분 좋은 첫 승리의 뜻으로 씁니다.','«Tau ma» es el caballo ganador. La doble consiste en acertar los ganadores de dos carreras consecutivas. En cantonés cotidiano, «salir como ganador» también expresa empezar con una victoria.']
  ]);

  rows('timeline', 'title', [
    ['開埠初期','The early colonial years','開港初期','개항 초기','Los primeros años coloniales'],
    ['賽馬會成立','The Jockey Club is founded','ジョッキークラブ設立','자키클럽 설립','Se funda el Jockey Club'],
    ['馬棚大火','The racecourse fire','競馬場の大火災','경마장 대화재','El incendio del hipódromo'],
    ['職業化','Racing turns professional','プロ化','프로화','La profesionalización'],
    ['沙田馬場啟用','Sha Tin Racecourse opens','沙田競馬場が開場','샤틴 경마장 개장','Abre Sha Tin'],
    ['國際化','An international stage','国際化','국제화','Un escenario internacional']
  ]);
  rows('timeline', 'text', [
    ['跑馬地舉行首場賽馬，主要是外籍人士的社交活動。','Happy Valley hosts its first races, primarily as a social occasion for foreign residents.','ハッピーバレーで初めて競馬が行われ、主に外国人住民の社交の場となりました。','해피밸리에서 첫 경마가 열렸으며, 주로 외국인 거주자들의 사교 행사였습니다.','Happy Valley celebra sus primeras carreras, principalmente como encuentro social para residentes extranjeros.'],
    ['香港賽馬會成立，當時賽馬仍屬業餘性質。','The Hong Kong Jockey Club is founded while racing remains an amateur sport.','香港ジョッキークラブが設立。当時の競馬はまだアマチュア競技でした。','홍콩 자키클럽이 설립됩니다. 당시 경마는 여전히 아마추어 스포츠였습니다.','Se funda el Hong Kong Jockey Club; las carreras todavía son una actividad amateur.'],
    ['跑馬地看台發生大火，成為城市的災難與集體記憶。','A fire in the Happy Valley stands becomes a citywide tragedy and an enduring collective memory.','ハッピーバレーの観覧席で大火災が発生。都市の悲劇として、人々の記憶に刻まれました。','해피밸리 관람석의 화재는 도시의 비극이자 오래도록 남는 공동의 기억이 됐습니다.','Un incendio en las tribunas de Happy Valley se convierte en una tragedia que marcará la memoria colectiva de la ciudad.'],
    ['香港由業餘賽馬轉為職業賽馬，並於 1977 年發行最後一期傳統大馬票。','Racing moves from amateur to professional status. The last traditional racing sweepstake ticket is issued in 1977.','競馬がアマチュアからプロへ移行。1977年には、従来の競馬スイープステーク券が最後に発行されました。','경마가 아마추어에서 프로 체제로 전환됩니다. 1977년에는 전통적인 경마 추첨권이 마지막으로 발행됐습니다.','Las carreras pasan de amateurs a profesionales. En 1977 se emite el último boleto tradicional de la lotería hípica.'],
    ['賽馬由港島擴展至新市鎮，逐漸形成星期三夜馬、週末日馬的格局。','Racing expands from Hong Kong Island to the new towns, establishing the pattern of Wednesday nights and weekend daytime meetings.','競馬が香港島からニュータウンへ広がり、水曜のナイターと週末の昼間開催という形が定着しました。','경마가 홍콩섬에서 신도시로 확대되며 수요일 야간 경주와 주말 주간 경주의 틀이 자리 잡았습니다.','Las carreras se extienden de Hong Kong Island a las nuevas ciudades, con reuniones los miércoles por la noche y los fines de semana de día.'],
    ['名駒遠征海外；2024/25 馬季錄得約 19.6 萬內地旅客入場人次。','Leading horses compete overseas. The 2024/25 season records about 196,000 racecourse visits by mainland Chinese visitors.','名馬が海外へ遠征。2024/25シーズンには、中国本土からの来場が延べ約19万6000人に達しました。','정상급 경주마들이 해외로 진출합니다. 2024/25 시즌에는 중국 본토 여행객의 경마장 방문이 약 19만 6천 회를 기록했습니다.','Los grandes caballos compiten en el extranjero. La temporada 2024/25 registra unas 196.000 visitas al hipódromo de viajeros de China continental.']
  ]);
  const dictionary = {
    'Wikipedia: Happy Valley Racecourse（待以馬會史料核對）':['Wikipedia：Happy Valley Racecourse（待以馬會史料核對）','Wikipedia: Happy Valley Racecourse (pending verification against HKJC archives)','Wikipedia: Happy Valley Racecourse（香港ジョッキークラブの史料による確認待ち）','위키백과: Happy Valley Racecourse(자키클럽 사료로 확인 예정)','Wikipedia: Happy Valley Racecourse (pendiente de contrastar con los archivos del HKJC)'],
    'Wikipedia: Hong Kong Racing Museum（待以馬會資料核對）':['Wikipedia：Hong Kong Racing Museum（待以馬會資料核對）','Wikipedia: Hong Kong Racing Museum (pending verification against HKJC information)','Wikipedia: Hong Kong Racing Museum（香港ジョッキークラブの資料による確認待ち）','위키백과: Hong Kong Racing Museum(자키클럽 자료로 확인 예정)','Wikipedia: Hong Kong Racing Museum (pendiente de contrastar con información del HKJC)'],
    '公開史料草稿（待研究組核對）':['公開史料整理草稿（待研究組核對）','Draft based on public historical sources (pending research-team review)','公開史料に基づく草稿（調査チームの確認待ち）','공개 사료를 바탕으로 한 초안(연구팀 검토 예정)','Borrador basado en fuentes históricas públicas (pendiente de revisión del equipo)'],
    '香港賽馬會（待核對）':['香港賽馬會（待核對）','Hong Kong Jockey Club (verification pending)','香港ジョッキークラブ（確認待ち）','홍콩 자키클럽(확인 예정)','Hong Kong Jockey Club (pendiente de verificar)'],
    '香港賽馬會、受訪者（待核對）':['香港賽馬會、受訪者（待核對）','Hong Kong Jockey Club and interviewees (verification pending)','香港ジョッキークラブ・取材協力者（確認待ち）','홍콩 자키클럽 및 인터뷰 참여자(확인 예정)','Hong Kong Jockey Club y personas entrevistadas (pendiente de verificar)'],
    '香港旅遊發展局 Discover Hong Kong':['香港旅遊發展局 Discover Hong Kong','Hong Kong Tourism Board · Discover Hong Kong','香港政府観光局 · Discover Hong Kong','홍콩관광청 · Discover Hong Kong','Hong Kong Tourism Board · Discover Hong Kong'],
    '香港旅遊發展局、香港賽馬會':['香港旅遊發展局、香港賽馬會','Hong Kong Tourism Board and Hong Kong Jockey Club','香港政府観光局・香港ジョッキークラブ','홍콩관광청 및 홍콩 자키클럽','Hong Kong Tourism Board y Hong Kong Jockey Club'],
    '香港旅遊發展局':['香港旅遊發展局','Hong Kong Tourism Board','香港政府観光局','홍콩관광청','Hong Kong Tourism Board'],
    '小組沙田馬場實拍・1977「最後馬票」展品（2026-12）':['小組於沙田馬場拍攝・1977 年「最後馬票」展品（2026 年 12 月）','Team photograph at Sha Tin: the 1977 “last sweepstake ticket” exhibit (December 2026)','チームによる沙田競馬場での撮影：1977年「最後のスイープステーク券」の展示（2026年12月）','팀의 샤틴 경마장 현장 촬영: 1977년 ‘마지막 경마 추첨권’ 전시물(2026년 12월)','Fotografía del equipo en Sha Tin: exposición del «último boleto» de 1977 (diciembre de 2026)'],
    '小組沙田馬場實拍（2026-12）':['小組於沙田馬場拍攝（2026 年 12 月）','Photographed by the team at Sha Tin (December 2026)','チームによる沙田競馬場での撮影（2026年12月）','팀의 샤틴 경마장 현장 촬영(2026년 12월)','Fotografía del equipo en Sha Tin (diciembre de 2026)'],
    'The Straight, 2025；參考圖：Will629 (CC BY 4.0)':['The Straight，2025；參考圖片：Will629（CC BY 4.0）','The Straight, 2025; reference image: Will629 (CC BY 4.0)','The Straight、2025年；参考写真：Will629（CC BY 4.0）','The Straight, 2025; 참고 이미지: Will629(CC BY 4.0)','The Straight, 2025; imagen de referencia: Will629 (CC BY 4.0)'],
    '新手首選':['適合首次到訪','A good first visit','初めての方におすすめ','처음 방문할 때 추천','Ideal para una primera visita'],
    '大賽日去':['適合在大賽日到訪','Visit for the big races','大レースの日におすすめ','주요 경주일에 추천','Para las grandes jornadas'],
    '幾時':['時間','When','開催時間','언제','Cuándo'],
    '入場人次 2024/25':['2024/25 馬季入場人次','Attendance, 2024/25','2024/25シーズンの入場者数','2024/25 시즌 입장객 수','Asistencia en 2024/25'],
    '氣氛':['氣氛','Atmosphere','雰囲気','분위기','Ambiente'],
    '網站重點':['網站相關內容','Explore on this site','このサイトの関連コンテンツ','사이트의 관련 콘텐츠','Contenido relacionado'],
    '星期三晚（夜馬）':['星期三晚上（夜馬）','Wednesday evenings (night racing)','水曜の夜（ナイター競馬）','수요일 저녁(야간 경마)','Miércoles por la noche'],
    '全季約 54.8 萬（The Straight, 2025）':['全季約 54.8 萬人次（The Straight，2025）','About 548,000 visits over the season (The Straight, 2025)','シーズン合計約54万8000人（The Straight、2025年）','시즌 전체 약 54만 8천 명(The Straight, 2025)','Unas 548.000 visitas en la temporada (The Straight, 2025)'],
    '市區夜生活感，有 Happy Wednesday 主題夜':['富有都市夜生活氣氛，並設有 Happy Wednesday 主題夜','An urban night out, with Happy Wednesday themed evenings','都会のナイトライフとHappy Wednesdayのテーマイベント','도심의 밤 분위기와 Happy Wednesday 테마 행사','Ambiente nocturno urbano y veladas temáticas Happy Wednesday'],
    '入場指南首選；馬場聲音地圖':['入場指南推薦；馬場聲音地圖','Our visitor guide’s first choice; the racecourse sound map','入場ガイドのおすすめ・競馬場の音声マップ','입장 가이드 추천 장소 · 경마장 소리 지도','La recomendación de nuestra guía y el mapa sonoro'],
    '週末及公眾假期日間':['週末及公眾假期日間','Weekends and public holidays, during the day','週末・祝日の昼間','주말 및 공휴일 낮','De día, los fines de semana y festivos'],
    '每個賽馬日平均約 22,900（The Straight, 2025）':['每個賽馬日平均約 22,900 人次（The Straight，2025）','About 22,900 visits per raceday on average (The Straight, 2025)','1開催日平均約2万2900人（The Straight、2025年）','경마일 하루 평균 약 22,900명(The Straight, 2025)','Unas 22.900 visitas de media por jornada (The Straight, 2025)'],
    '規模較大，國際大賽同名駒多數喺度出賽':['場地規模較大，多數國際大賽與名駒在此登場','The larger venue, home to most major international races and star horses','広い競馬場で、国際大レースや名馬の出走が多い','규모가 더 크며 주요 국제경주와 명마가 주로 모이는 곳','Un recinto más grande, sede de las principales pruebas internacionales y grandes caballos'],
    '大賽日提示；名駒同賽事介紹':['大賽日資訊；名駒與賽事介紹','Major-raceday tips; introductions to horses and events','大レース日の情報・名馬と競走の紹介','주요 경주일 안내 · 명마와 경주 소개','Consejos para grandes jornadas y presentación de caballos y pruebas'],
    '國際騎師錦標賽':['國際騎師錦標賽','International Jockeys’ Championship','インターナショナルジョッキーズチャンピオンシップ','국제기수 챔피언십','Campeonato Internacional de Jinetes'],
    '香港國際賽事':['香港國際賽事','Hong Kong International Races','香港国際競走','홍콩 국제경주','Carreras Internacionales de Hong Kong'],
    '農曆新年賽馬日':['農曆新年賽馬日','Chinese New Year Raceday','旧正月開催','설날 경마일','Jornada del Año Nuevo chino'],
    '香港打吡大賽':['香港打吡大賽','Hong Kong Derby','香港ダービー','홍콩 더비','Derby de Hong Kong'],
    '冠軍賽馬日':['冠軍賽馬日','Champions Day','チャンピオンズデー','챔피언스 데이','Champions Day'],
    '12 月':['12 月','December','12月','12월','Diciembre'],
    '3 月':['3 月','March','3月','3월','Marzo'],
    '4 月':['4 月','April','4月','4월','Abril'],
    '正月':['農曆正月','First lunar month','旧暦1月','음력 1월','Primer mes lunar']
  };
  Object.entries(dictionary).forEach(([source, values]) => put(source, values));
  rows('races', 'text', [
    ['世界各地的頂尖騎師同場競技，是夜馬氣氛最濃厚的晚上之一。','Leading jockeys from around the world compete on one of the most atmospheric nights of the racing year.','世界の名手が競い合う、ナイター競馬の熱気に満ちた一夜です。','세계 정상급 기수들이 함께 겨루는, 야간 경마의 열기가 가장 뜨거운 밤 중 하나입니다.','Los mejores jinetes del mundo compiten en una de las noches con más ambiente del año hípico.'],
    ['全年焦點，多項國際一級賽在同一天舉行。','A highlight of the year, bringing several international Group 1 races together on one day.','複数の国際G1が同日に行われる、年間のハイライトです。','여러 국제 G1 경주가 하루에 열리는 시즌의 주요 행사입니다.','Una de las citas del año, con varias carreras internacionales de Grupo 1 en un solo día.'],
    ['這是一項節日傳統，不少家庭每年只在這一天到訪馬場。','A festive tradition: for many families, this is their one racecourse visit of the year.','旧正月の恒例行事。年に一度、この日だけ競馬場を訪れる家族も少なくありません。','명절의 전통으로 자리 잡았으며, 이날을 연중 유일한 경마장 나들이로 삼는 가족도 많습니다.','Una tradición festiva: para muchas familias es su única visita al hipódromo del año.'],
    ['只限四歲馬參加，每匹馬一生只有一次參賽機會。','Open only to four-year-olds: each horse gets just one chance in its lifetime.','4歳馬限定で、一頭につき生涯に一度しか挑戦できません。','4세마만 출전할 수 있어, 말마다 평생 단 한 번의 기회가 주어집니다.','Solo para caballos de cuatro años: cada uno tiene una única oportunidad en su vida.'],
    ['多項一級賽在同一天舉行，是馬季後段的高潮。','Several Group 1 races on a single day make this a late-season highlight.','複数のG1が一日に集まる、シーズン後半の大きな見どころです。','여러 G1 경주가 하루에 열리는 시즌 후반의 절정입니다.','Varias pruebas de Grupo 1 en una jornada culminante del tramo final de la temporada.']
  ]);

  rows('voices', 'label', [
    ['看台','Grandstand','観客席','관람석','Tribuna'],
    ['草地','Trackside lawn','コース脇の芝生','트랙 옆 잔디밭','Césped junto a la pista'],
    ['入口','Entrance','入場口','입구','Entrada'],
    ['啤酒園','Beer garden','ビアガーデン','비어가든','Jardín de cerveza']
  ]);
  rows('voices', 'who', [
    ['資深馬迷・陳伯（70 歲）','Mr Chan, a lifelong racing fan (70)','長年の競馬ファン・陳さん（70歳）','오랜 경마 팬 찬 씨(70세)','Sr. Chan, aficionado de toda la vida (70 años)'],
    ['年輕馬迷・Kiki（23 歲）','Kiki, a young racing fan (23)','若い競馬ファン・Kikiさん（23歳）','젊은 경마 팬 Kiki(23세)','Kiki, joven aficionada (23 años)'],
    ['馬場攝影師／工作人員','Racecourse photographer / staff member','競馬場のカメラマン／スタッフ','경마장 사진가 / 직원','Fotógrafo o personal del hipódromo'],
    ['Happy Wednesday 餐飲攤位經營者','Happy Wednesday food and drink vendor','Happy Wednesdayの飲食店スタッフ','Happy Wednesday 식음료 판매점 운영자','Responsable de un puesto de comida y bebida en Happy Wednesday']
  ]);
  put('示範草稿・待換真實受訪原聲',['示範草稿・待以真實訪談原聲替換','Illustrative draft · to be replaced with the interviewee’s recording','サンプル原稿・実際の取材音声に差し替え予定','예시 초안 · 실제 인터뷰 음성으로 교체 예정','Borrador de muestra · pendiente de sustituir por la entrevista real']);
  rows('voices', 'audioNote', [
    ['快活谷看台夜場環境聲（待以受訪者原聲替換）','Night-time ambience from the Happy Valley stands (interview recording to follow)','ハッピーバレーの夜の観客席の環境音（取材音声に差し替え予定）','해피밸리 야간 관람석의 현장음(인터뷰 음성으로 교체 예정)','Ambiente nocturno de las tribunas de Happy Valley (pendiente del audio de la entrevista)'],
    ['跑道旁草地的歡呼環境聲（待以受訪者原聲替換）','Cheers from the trackside lawn (interview recording to follow)','コース脇の芝生から聞こえる歓声（取材音声に差し替え予定）','트랙 옆 잔디밭의 응원 소리(인터뷰 음성으로 교체 예정)','Vítores desde el césped junto a la pista (pendiente del audio de la entrevista)'],
    ['入場閘口的現場環境聲（待以受訪者原聲替換）','Ambience at the entrance turnstiles (interview recording to follow)','入場ゲート付近の環境音（取材音声に差し替え予定）','입장 게이트의 현장음(인터뷰 음성으로 교체 예정)','Ambiente de los tornos de entrada (pendiente del audio de la entrevista)'],
    ['啤酒園熱鬧夜場的環境聲（待以受訪者原聲替換）','A lively evening in the beer garden (interview recording to follow)','にぎわう夜のビアガーデンの環境音（取材音声に差し替え予定）','활기찬 야간 비어가든의 현장음(인터뷰 음성으로 교체 예정)','Una noche animada en el jardín de cerveza (pendiente del audio de la entrevista)']
  ]);
  rows('voices', 'quote', [
    ['「七十年代看『祿怡』出賽，整個看台都站滿了人，歡呼聲震耳欲聾。其實到馬場不一定要大額下注，花十元、二十元就像買一張電影票；最有趣的是和身旁素不相識的人一起為衝線吶喊！」','“When we watched Silver Lining in the seventies, the stands were packed and the cheering was deafening. You don’t have to bet big: ten or twenty dollars can be like buying a cinema ticket. The best part is cheering the finish with strangers beside you!”','「70年代にシルバーライニングを見た時は、観客席が人で埋まり、ものすごい歓声でした。大金を賭ける必要はなく、10ドル、20ドルなら映画の切符を買う感覚。隣の知らない人と一緒にゴールに声援を送るのが一番楽しいんです！」','“70년대 실버 라이닝이 달릴 때면 관람석이 사람들로 가득 차고 함성이 엄청났어요. 꼭 큰돈을 걸 필요는 없죠. 10~20달러면 영화표 한 장을 사는 기분이에요. 옆에 선 모르는 사람과 함께 결승선을 향해 응원하는 게 가장 즐겁죠!”','«Cuando veíamos correr a Silver Lining en los setenta, las tribunas estaban llenas y el griterío era ensordecedor. No hace falta apostar mucho: diez o veinte dólares pueden ser como una entrada de cine. ¡Lo mejor es animar la llegada con desconocidos a tu lado!»'],
    ['「第一次在星期三下班後跟朋友到快活谷，才發現只要十元入場費，就能在港島高樓環繞之間聽現場樂隊、近距離看馬匹衝刺，拍照也比不少熱門景點更漂亮！」','“The first time I went to Happy Valley with friends after work on a Wednesday, I discovered that ten dollars got you live music among Hong Kong Island’s towers and horses sprinting right past you. The photos were better than at many famous photo spots!”','「初めて水曜の仕事帰りに友達とハッピーバレーへ行って、10ドルで高層ビルに囲まれながら生演奏を聴き、目の前を駆け抜ける馬を見られると知りました。写真も有名な撮影スポット以上にすてきでした！」','“처음 수요일 퇴근 후 친구들과 해피밸리에 갔을 때 놀랐어요. 입장료 10달러만 내면 홍콩섬의 고층 빌딩 사이에서 라이브 밴드를 듣고 바로 앞을 질주하는 말도 볼 수 있더라고요. 유명한 사진 명소보다 사진도 더 잘 나왔어요!”','«La primera vez que fui a Happy Valley con amigos al salir del trabajo un miércoles descubrí que, por diez dólares, podías escuchar música en directo entre los rascacielos y ver a los caballos pasar muy cerca. ¡Las fotos quedaban mejor que en muchos lugares famosos!»'],
    ['「觀眾看到的是衝線那一分鐘，但從清晨五時的晨操、馬房照料、草地保養，到檢疫與運輸，每匹馬出賽的背後，至少有十多位工作人員默默配合。」','“Spectators see that minute at the finish. Behind it are five-in-the-morning training sessions, stable care, turf maintenance, quarantine and transport. Every horse’s race depends on at least a dozen people working quietly together.”','「観客が見るのはゴール前の一瞬です。でも、その裏には朝5時の調教、厩舎での世話、芝の管理、検疫や輸送があります。一頭の出走を、少なくとも十数人が陰で支えているんです。」','“관중은 결승선의 그 1분을 보죠. 하지만 그 뒤에는 새벽 5시 훈련부터 마방 관리, 잔디 관리, 검역과 운송까지 있습니다. 말 한 마리가 출전하기까지 적어도 열 명이 넘는 사람들이 조용히 협력하고 있어요.”','«El público ve ese minuto de la llegada. Detrás están los entrenamientos de las cinco de la mañana, los cuidados, el césped, la cuarentena y el transporte. Cada caballo sale a correr gracias al trabajo discreto de más de diez personas.»'],
    ['「每逢星期三夜馬，啤酒園都會聚滿來自世界各地的旅客與中環上班族。這裏已經形成香港獨特的星期三夜間市集文化。」','“On Wednesday race nights, visitors from around the world and office workers from Central fill the beer garden. It has become Hong Kong’s own distinctive Wednesday-night gathering.”','「水曜のナイターの日は、世界各地からの旅行者や中環で働く人たちでビアガーデンがいっぱいになります。香港ならではの、水曜夜のにぎわいになりました。」','“수요일 야간 경마가 열리면 세계 각지의 여행객과 센트럴의 직장인들이 비어가든을 가득 채워요. 이제는 홍콩만의 독특한 수요일 밤 문화가 됐죠.”','«Los miércoles de carreras nocturnas, el jardín de cerveza se llena de visitantes de todo el mundo y de gente que trabaja en Central. Se ha convertido en una tradición nocturna de miércoles única en Hong Kong.»']
  ]);
  [
    [
      ['第一次到馬場是甚麼時候？和誰同行？','When did you first visit a racecourse, and who did you go with?','初めて競馬場へ行ったのはいつで、誰と一緒でしたか？','처음 경마장에 간 것은 언제이며 누구와 갔나요?','¿Cuándo fuiste por primera vez al hipódromo y con quién?'],
      ['以前與現在的馬場有甚麼不同？','How has the racecourse changed since then?','昔と今で、競馬場はどう変わりましたか？','예전과 지금의 경마장은 어떻게 다른가요?','¿En qué se diferencia el hipódromo de antes del de ahora?'],
      ['你如何閱讀馬經？可以示範一次嗎？','How do you read a racing form guide? Could you show us?','競馬新聞はどう読みますか？実際に見せていただけますか？','경마 정보를 어떻게 읽나요? 직접 보여주실 수 있나요?','¿Cómo lees la guía de carreras? ¿Podrías enseñarnos?'],
      ['哪一場賽事或哪匹馬讓你印象最深？','Which race or horse has stayed with you the most?','一番印象に残っているレースや馬は何ですか？','가장 기억에 남는 경주나 말은 무엇인가요?','¿Qué carrera o caballo recuerdas especialmente?'],
      ['你如何理解「玩樂」與「賭博」之間的界線？','Where do you draw the line between recreation and gambling?','楽しみとギャンブルの境界を、どう考えていますか？','즐기는 것과 도박의 경계를 어떻게 생각하나요?','¿Dónde sitúas el límite entre diversión y juego de apuestas?'],
      ['你會對第一次到馬場的年輕人說甚麼？','What would you tell a young person visiting for the first time?','初めて競馬場に来る若い人に、何を伝えたいですか？','처음 경마장에 오는 젊은 사람에게 어떤 말을 해주고 싶나요?','¿Qué le dirías a alguien joven que viene por primera vez?']
    ],
    [
      ['你為甚麼開始觀看賽馬？','What first got you interested in racing?','競馬を見るようになったきっかけは何ですか？','경마를 보기 시작한 계기는 무엇인가요?','¿Qué despertó tu interés por las carreras?'],
      ['身邊的朋友如何看待你喜歡賽馬？','What do your friends think of your interest in racing?','競馬が好きなことを、友達はどう思っていますか？','친구들은 경마를 좋아하는 것을 어떻게 생각하나요?','¿Qué opinan tus amigos de tu afición?'],
      ['你平常從哪裏獲取賽馬資訊？','Where do you usually find racing information?','普段、競馬の情報をどこで得ていますか？','평소 경마 정보는 어디서 접하나요?','¿Dónde sueles informarte sobre las carreras?'],
      ['現場體驗最吸引你的地方是甚麼？','What do you enjoy most about being there in person?','現地で観戦する一番の魅力は何ですか？','직접 방문하는 경험에서 가장 매력적인 점은 무엇인가요?','¿Qué es lo que más te atrae de vivirlo en persona?'],
      ['第一次到訪時，有沒有不明白或感到尷尬的地方？','Was anything confusing or awkward on your first visit?','初めての時、分からなかったことや戸惑ったことはありましたか？','첫 방문 때 이해하기 어렵거나 어색했던 점이 있었나요?','¿Hubo algo confuso o incómodo en tu primera visita?'],
      ['你會如何向朋友介紹這個體驗？','How would you describe the experience to a friend?','友達にはどのようにすすめますか？','친구에게 이 경험을 어떻게 소개하겠어요?','¿Cómo recomendarías la experiencia a un amigo?']
    ],
    [
      ['你在賽馬日的工作內容是甚麼？','What does your job involve on a raceday?','開催日はどのような仕事をしていますか？','경마일에는 어떤 일을 하나요?','¿En qué consiste tu trabajo durante una jornada de carreras?'],
      ['賽馬日通常幾點上班、幾點下班？','What time do you start and finish on a raceday?','開催日は何時から何時まで働きますか？','경마일에는 몇 시에 일을 시작하고 마치나요?','¿A qué hora empiezas y terminas ese día?'],
      ['有哪些工作是觀眾看不到的？','What happens behind the scenes that spectators never see?','観客からは見えない仕事には、どんなものがありますか？','관중에게 보이지 않는 일은 무엇인가요?','¿Qué ocurre entre bastidores que el público no ve?'],
      ['近年馬場有哪些變化？','How has the racecourse changed in recent years?','近年、競馬場にはどのような変化がありましたか？','최근 몇 년 동안 경마장에는 어떤 변화가 있었나요?','¿Cómo ha cambiado el hipódromo en los últimos años?'],
      ['哪個畫面讓你最難忘？','What moment will you never forget?','忘れられない光景は何ですか？','가장 잊을 수 없는 장면은 무엇인가요?','¿Qué imagen o momento no olvidarás?'],
      ['你希望觀眾多留意哪些事情？','What would you like spectators to notice more?','観客にもっと注目してほしいことは何ですか？','관중이 무엇에 더 관심을 가져주면 좋겠나요?','¿En qué te gustaría que se fijara más el público?']
    ],
    [
      ['星期三夜馬最忙碌的是哪個時段？','When are you busiest on Wednesday race nights?','水曜のナイターで一番忙しい時間帯はいつですか？','수요일 야간 경마 때 가장 바쁜 시간대는 언제인가요?','¿Cuál es el momento de más trabajo los miércoles de carreras?'],
      ['旅客與本地客人最喜歡點哪些食物和飲品？','Which food and drinks are most popular with visitors and locals?','旅行者と地元のお客さんには、どんな食べ物や飲み物が人気ですか？','여행객과 현지 손님에게 인기 있는 음식과 음료는 무엇인가요?','¿Qué comidas y bebidas prefieren los visitantes y los clientes locales?'],
      ['為甚麼快活谷的夜間市集氣氛特別？','What makes Happy Valley’s evening atmosphere distinctive?','ハッピーバレーの夜のにぎわいは、何が特別なのでしょうか？','해피밸리의 밤 분위기가 특별한 이유는 무엇인가요?','¿Qué hace especial el ambiente nocturno de Happy Valley?'],
      ['哪一場主題夜讓你最難忘？','Which themed evening do you remember most?','一番印象に残るテーマナイトはどれですか？','가장 기억에 남는 테마 행사는 무엇인가요?','¿Qué velada temática recuerdas más?']
    ]
  ].forEach((questions, person) => questions.forEach((values, question) => at(`voices.${person}.questions.${question}`, values)));

  at('guide.travel',['從港鐵銅鑼灣站步行約 15 分鐘，或乘電車到跑馬地總站','Walk about 15 minutes from Causeway Bay MTR station, or take a tram to Happy Valley terminus','MTR銅鑼湾駅から徒歩約15分、またはトラムでハッピーバレー終点へ','MTR 코즈웨이베이역에서 약 15분 걷거나 트램을 타고 해피밸리 종점으로 이동','Camina unos 15 minutos desde la estación MTR Causeway Bay o toma el tranvía hasta la terminal de Happy Valley']);
  at('guide.etiquette',['拍攝馬匹時請勿使用閃光燈，並遵守場內指示','Do not use flash when photographing horses, and follow the signs and instructions','馬を撮影する際はフラッシュを使わず、場内の案内に従ってください','말을 촬영할 때 플래시를 사용하지 말고 현장 안내를 따라주세요','No uses flash al fotografiar a los caballos y sigue las indicaciones del recinto']);
  at('guide.watch',['開賽前可到看台旁觀看馬匹出場；首次到訪建議先專心觀賽，無需下注','Watch the horses come out before the start. On your first visit, enjoy the racing without feeling you need to bet','発走前にスタンド近くで馬の登場を見てみましょう。初めてなら、賭けずに観戦するだけでも楽しめます','출발 전에 관람석 근처에서 말들이 나오는 모습을 보세요. 처음이라면 베팅하지 않고 관람만 해도 충분히 즐길 수 있습니다','Acércate a las tribunas antes de la salida para ver a los caballos. En tu primera visita, disfruta de las carreras sin necesidad de apostar']);
  rows('guideSteps','title',[
    ['乘電車或港鐵前往','Arrive by tram or MTR','トラムまたはMTRで到着','트램 또는 MTR로 이동','Llega en tranvía o MTR'],
    ['從公眾席入口入場','Enter through the public entrance','一般入場口から入る','일반석 입구로 입장','Entra por el acceso público'],
    ['觀看大屏幕與馬匹出場','Watch the screens and the horses arrive','大型スクリーンと馬の登場を見る','대형 화면과 말들의 등장을 관람','Mira las pantallas y la llegada de los caballos'],
    ['在賽道旁感受衝線氣氛','Experience the finish from trackside','コース脇でゴールの迫力を体感','트랙 옆에서 결승선의 열기를 체험','Vive la llegada junto a la pista']
  ]);
  rows('guideSteps','desc',[
    ['前往跑馬地可從銅鑼灣步行約 15 分鐘或乘電車；前往沙田則可在賽馬日乘港鐵東鐵綫直達馬場站。','For Happy Valley, walk about 15 minutes from Causeway Bay or take a tram. For Sha Tin, take the MTR East Rail Line to Racecourse station on racedays.','ハッピーバレーへは銅鑼湾から徒歩約15分、またはトラムで。沙田へは開催日にMTR東鉄線の馬場駅を利用できます。','해피밸리는 코즈웨이베이에서 약 15분 걷거나 트램으로 갈 수 있습니다. 샤틴은 경마일에 MTR 동철선을 타고 경마장역(Racecourse)으로 가면 됩니다.','Para Happy Valley, camina unos 15 minutos desde Causeway Bay o toma el tranvía. Para Sha Tin, los días de carreras usa la línea East Rail del MTR hasta Racecourse.'],
    ['年滿 18 歲並帶同身分證明文件，公眾席入場費為 HK$10，可使用八達通入閘。','Bring identification showing that you are at least 18. Public admission is HK$10, payable by Octopus at the gate.','18歳以上であることを確認できる身分証明書をお持ちください。一般入場料は10香港ドルで、ゲートではオクトパスカードを利用できます。','만 18세 이상임을 확인할 신분증을 지참하세요. 일반석 입장료는 10홍콩달러이며 입구에서 옥토퍼스로 결제할 수 있습니다.','Lleva identificación que acredite que tienes al menos 18 años. La entrada pública cuesta 10 HK$ y se puede pagar con Octopus.'],
    ['開賽前十多分鐘，馬匹會在沙圈亮相。場內大型屏幕會即時顯示檔位、賠率及開賽時間。','The horses appear in the parade ring shortly before the race. Large screens show the draw, odds and start times as they update.','発走の十数分前には、馬がパドックに登場します。場内の大型スクリーンには枠順、オッズ、発走時刻が随時表示されます。','출발 십여 분 전에는 말들이 예시장에 나옵니다. 현장의 대형 화면에는 게이트 번호, 배당률, 출발 시간이 실시간으로 표시됩니다.','Los caballos aparecen en el paddock poco antes de la carrera. Las pantallas muestran los cajones, las cuotas y los horarios actualizados.'],
    ['站在草地跑道旁，感受馬匹越過黃色終點拱門時的馬蹄聲與歡呼聲，不下注也能盡興。','Stand beside the turf and hear the hoofbeats and cheers as the horses pass the yellow finish arch. You can enjoy it without placing a bet.','芝コースのそばで、黄色いゴールアーチを駆け抜ける蹄の音と歓声を感じてください。賭けなくても十分楽しめます。','잔디 트랙 옆에서 말들이 노란 결승 아치를 통과할 때의 발굽 소리와 함성을 느껴보세요. 베팅하지 않아도 즐길 수 있습니다.','Acércate al césped y siente los cascos y los vítores cuando los caballos pasan bajo el arco amarillo de meta. Se disfruta igual sin apostar.']
  ]);

  rows('products','name',[
    ['綵衣 T 恤','Racing-silks T-shirt','勝負服デザインTシャツ','경주복 디자인 티셔츠','Camiseta de colores de carrera'],
    ['每日一貼明信片套裝','Daily racing-facts postcard set','毎日の豆知識ポストカードセット','하루 한 장 경마 상식 엽서 세트','Juego de postales de curiosidades diarias'],
    ['馬照跑徽章貼紙','Ma Jiu Pao badge stickers','馬照跑バッジステッカー','Ma Jiu Pao 배지 스티커','Pegatinas de insignias Ma Jiu Pao'],
    ['號碼布琺瑯襟章','Saddlecloth enamel pin','ゼッケン型エナメルピン','마번 안장천 에나멜 핀','Pin esmaltado de dorsal'],
    ['綵衣帆布袋','Racing-silks tote bag','勝負服デザイントートバッグ','경주복 디자인 에코백','Bolsa de tela de colores de carrera'],
    ['手機桌布','Phone wallpaper','スマートフォン壁紙','휴대전화 배경화면','Fondo de pantalla para móvil']
  ]);
  rows('products','text',[
    ['印上你在網站設計的綵衣。','Printed with the silks you design on this site.','このサイトで作った勝負服のデザインをプリント。','사이트에서 만든 경주복 디자인을 인쇄합니다.','Con los colores de carrera que diseñes en esta web.'],
    ['20 張冷知識卡，配以原創插畫。','Twenty fact cards with original illustrations.','オリジナルイラスト付きの豆知識カード20枚。','독창적인 일러스트가 담긴 상식 카드 20장.','Veinte tarjetas de curiosidades con ilustraciones originales.'],
    ['賽馬徽章與八款號碼布圖案。','Racing badges and eight saddlecloth numbers.','競馬バッジと8種類のゼッケン番号。','경마 배지와 8가지 마번 안장천 무늬.','Insignias hípicas y ocho números de dorsal.'],
    ['選擇你的幸運號碼。','Choose your lucky number.','好きなラッキーナンバーを選んで。','행운의 번호를 선택하세요.','Elige tu número de la suerte.'],
    ['使用與 T 恤相同的個人綵衣設計。','Your own silks design, just like on the T-shirt.','Tシャツと同じ、あなただけの勝負服デザイン。','티셔츠와 같은 나만의 경주복 디자인을 사용합니다.','Tu diseño de colores de carrera, igual que en la camiseta.'],
    ['收集七張每日一貼即可獲贈。','A gift when you collect seven daily fact cards.','豆知識カードを7枚集めるとプレゼント。','하루 한 장 카드를 7장 모으면 받을 수 있습니다.','De regalo al reunir siete tarjetas diarias.']
  ]);

  // Bibliographic publishers, dates and URLs remain identifiable; titles are translated.
  rows('sources','0',[
    ['香港電台（2025 年 7 月 17 日）：馬會投注額近 1,400 億港元，重拾增長。','RTHK. (2025, July 17). Club races back to growth as turnover nears HK$140bn.','RTHK（2025年7月17日）：売上が1400億香港ドルに迫り、ジョッキークラブが成長軌道へ。','RTHK(2025년 7월 17일). 매출이 1,400억 홍콩달러에 육박하며 자키클럽 성장세 회복.','RTHK (17 de julio de 2025). El Club vuelve a crecer y el volumen de apuestas se acerca a 140.000 millones de HK$.'],
    ['The Standard（2025）：馬會行政總裁應家柏表示，擴大全球業務推動賽馬投注額達 1,390 億港元。','The Standard. (2025). HKJC chief Engelbrecht-Bresges: Expanding global reach drives racing turnover to HK$139 billion.','The Standard（2025年）：エンゲルブレヒト＝ブレスゲスHKJC最高経営責任者、国際展開が1390億香港ドルの売上を牽引と説明。','The Standard(2025). 엥겔브레히트브레스게스 HKJC 최고경영자: 세계 시장 확대가 경마 매출 1,390억 홍콩달러 달성을 견인.','The Standard (2025). Engelbrecht-Bresges, director del HKJC: la expansión internacional impulsa las apuestas hípicas hasta 139.000 millones de HK$.'],
    ['The Straight（2025）：海外投注者與越洋轉播賽事，帶動香港賽馬會馬季投注額增長。','The Straight. (2025). Overseas punters, simulcast meetings help Hong Kong Jockey Club increase seasonal betting turnover.','The Straight（2025年）：海外からの投票と海外競走の同時発売が、香港ジョッキークラブのシーズン売上増加を後押し。','The Straight(2025). 해외 고객과 해외경주 동시중계가 홍콩 자키클럽의 시즌 베팅 매출 증가를 견인.','The Straight (2025). Los apostantes extranjeros y las retransmisiones simultáneas ayudan al HKJC a aumentar las apuestas de la temporada.'],
    ['香港旅遊發展局（無日期）：香港賽馬。Discover Hong Kong。','Hong Kong Tourism Board. (n.d.). Hong Kong horse racing. Discover Hong Kong.','香港政府観光局（日付なし）：香港の競馬。Discover Hong Kong。','홍콩관광청(날짜 미상). 홍콩 경마. Discover Hong Kong.','Hong Kong Tourism Board (sin fecha). Carreras de caballos en Hong Kong. Discover Hong Kong.'],
    ['Wikipedia（無日期）：跑馬地馬場。','Wikipedia. (n.d.). Happy Valley Racecourse.','Wikipedia（日付なし）：ハッピーバレー競馬場。','위키백과(날짜 미상). 해피밸리 경마장.','Wikipedia (sin fecha). Hipódromo de Happy Valley.'],
    ['Wikipedia（無日期）：香港賽馬博物館。','Wikipedia. (n.d.). Hong Kong Racing Museum.','Wikipedia（日付なし）：香港競馬博物館。','위키백과(날짜 미상). 홍콩 경마박물관.','Wikipedia (sin fecha). Museo de las Carreras de Hong Kong.']
  ]);
  at('previewCredits.0.0',['media/shatin/*（12 張實拍相片及 3 段現場短片）','media/shatin/* (12 original photos and 3 on-site videos)','media/shatin/*（現地撮影の写真12枚・動画3本）','media/shatin/* (현장 사진 12장 및 영상 3편)','media/shatin/* (12 fotos originales y 3 vídeos del lugar)']);
  rows('previewCredits','1',[
    ['首頁、馬場故事（沙田／馬票展品）、入場指南、馬場聲音及關於我們的現場紀錄','On-site material for Home, Racing History (Sha Tin and ticket exhibits), Entry Guide, Track Voices and About','ホーム、競馬の歴史（沙田・馬券展示）、入場ガイド、競馬場の声、サイト紹介の現地記録','홈, 경마 역사(샤틴 및 마권 전시), 입장 가이드, 경마장의 소리, 소개 페이지의 현장 기록','Material del lugar para Inicio, Historia Hípica (Sha Tin y boletos), Guía, Voces y Acerca de'],
    ['首頁快活谷夜景背景','Happy Valley night background on the home page','ホームのハッピーバレー夜景背景','홈 화면의 해피밸리 야경 배경','Fondo nocturno de Happy Valley en Inicio'],
    ['馬場故事（跑馬地）與馬場聲音','Racing History (Happy Valley) and Track Voices','競馬の歴史（ハッピーバレー）・競馬場の声','경마 역사(해피밸리) 및 경마장의 소리','Historia Hípica (Happy Valley) y Voces del hipódromo'],
    ['首頁「識」分類卡（香港夜景鳥瞰）','Home “Learn” card (aerial view of Hong Kong at night)','ホームの「知る」カード（香港夜景の空撮）','홈 ‘알기’ 카드(홍콩 야경 항공사진)','Tarjeta «Aprende» de Inicio (vista aérea nocturna de Hong Kong)'],
    ['馬場故事的 1846 年歷史時間線','Racing History: 1846 timeline','競馬の歴史：1846年の年表','경마 역사: 1846년 연표','Historia Hípica: cronología de 1846'],
    ['馬場故事的 1884 年歷史時間線','Racing History: 1884 timeline','競馬の歴史：1884年の年表','경마 역사: 1884년 연표','Historia Hípica: cronología de 1884'],
    ['馬場故事的 1918 年馬棚大火','Racing History: the 1918 racecourse fire','競馬の歴史：1918年の競馬場火災','경마 역사: 1918년 경마장 화재','Historia Hípica: el incendio de 1918'],
    ['賽事畫面、首頁、入場實景與騎師示意圖片','Race action, home page, venue scenes and illustrative jockey images','レース風景、ホーム、場内写真、騎手の参考画像','경주 장면, 홈, 현장 풍경 및 기수 참고 이미지','Escenas de carreras, Inicio, el recinto e imágenes ilustrativas de jinetes'],
    ['沙田馬場對比與農曆新年賽馬日','Sha Tin comparison and Chinese New Year Raceday','沙田競馬場の比較・旧正月開催','샤틴 경마장 비교 및 설날 경마일','Comparación de Sha Tin y jornada del Año Nuevo chino'],
    ['香港國際賽事、打吡、馬王及騎師／練馬師肖像（原有 9 位）','Hong Kong International Races, Derby, champion horses and jockey/trainer portraits (nine original profiles)','香港国際競走、ダービー、名馬と騎手・調教師の肖像（当初の9プロフィール）','홍콩 국제경주, 더비, 챔피언 경주마와 기수·조교사 초상(기존 9개 프로필)','Carreras Internacionales, Derby, campeones y retratos de jinetes y entrenadores (nueve perfiles iniciales)'],
    ['馬場星空新增名駒（祿怡、翠河、靚蝦王、爪皇凌雨、美麗傳承、嘉應高昇）','New Racing Galaxy horses: Silver Lining, River Verdon, Fairy King Prawn, Vengeance of Rain, Beauty Generation and Ka Ying Rising','新たな名馬のプロフィール：シルバーライニング、リヴァーヴァードン、フェアリーキングプローン、ヴェンジェンスオブレイン、ビューティージェネレーション、カーインライジング','새 경마 스타 경주마: 실버 라이닝, 리버 버든, 페어리 킹 프론, 벤전스 오브 레인, 뷰티 제너레이션, 카잉 라이징','Nuevos caballos de Galaxia Hípica: Silver Lining, River Verdon, Fairy King Prawn, Vengeance of Rain, Beauty Generation y Ka Ying Rising'],
    ['馬場星空新增人物（佐治摩亞、韋達、莫雷拉、潘頓）','New Racing Galaxy people: George Moore, Douglas Whyte, João Moreira and Zac Purton','新たな人物のプロフィール：ジョージ・ムーア、ダグラス・ホワイト、ジョアン・モレイラ、ザック・パートン','새 경마 스타 인물: 조지 무어, 더글러스 화이트, 주앙 모레이라, 잭 퍼튼','Nuevas figuras de Galaxia Hípica: George Moore, Douglas Whyte, João Moreira y Zac Purton'],
    ['入場指南（跑馬地電車總站與馬場入口）','Entry Guide: Happy Valley tram terminus and racecourse entrance','入場ガイド：ハッピーバレーのトラム終点・競馬場入口','입장 가이드: 해피밸리 트램 종점 및 경마장 입구','Guía: terminal del tranvía de Happy Valley y entrada al hipódromo'],
    ['馬場聲音試聽','Track Voices audio preview','競馬場の声の試聴','경마장의 소리 미리 듣기','Muestra de audio de Voces del hipódromo']
  ]);
  at('previewCredits.0.2',['JOUR460 小組於沙田馬場實地拍攝（2026 年 12 月）','JOUR460 team field recording at Sha Tin (December 2026)','JOUR460チームによる沙田競馬場での現地撮影（2026年12月）','JOUR460 팀의 샤틴 경마장 현장 촬영(2026년 12월)','Grabación del equipo JOUR460 en Sha Tin (diciembre de 2026)']);
  at('previewCredits.13.2',['程式合成的夜場氣氛示範音檔','Programmatically generated sample night-time ambience','プログラムで生成した夜の雰囲気のサンプル音源','프로그램으로 합성한 야간 분위기 예시 음원','Audio de muestra del ambiente nocturno generado por programa']);
  put('馬場星空新增人物（吳志林、韋達、莫雷拉、潘頓）',['馬場星空新增人物（吳志林、韋達、莫雷拉、潘頓）','New Racing Galaxy people: George Moore, Douglas Whyte, João Moreira and Zac Purton','新たな人物のプロフィール：ジョージ・ムーア、ダグラス・ホワイト、ジョアン・モレイラ、ザック・パートン','새 경마 스타 인물: 조지 무어, 더글러스 화이트, 주앙 모레이라, 잭 퍼튼','Nuevas figuras de Galaxia Hípica: George Moore, Douglas Whyte, João Moreira y Zac Purton']);
  const creditCopy = {
    '小組原創實拍素材（All Rights Reserved）':['小組原創實拍素材（保留所有權利）','Original team photography and footage (all rights reserved)','チームによるオリジナル撮影素材（すべての権利を留保）','팀이 직접 촬영한 원본 자료(모든 권리 보유)','Fotografía y vídeo originales del equipo (todos los derechos reservados)'],
    'CC BY-SA 4.0（預覽參考）':['CC BY-SA 4.0（預覽參考）','CC BY-SA 4.0 (preview reference)','CC BY-SA 4.0（プレビュー用参考素材）','CC BY-SA 4.0(미리보기 참고 자료)','CC BY-SA 4.0 (referencia para la vista previa)'],
    'CC BY-SA 3.0（預覽參考，待換自家實拍）':['CC BY-SA 3.0（預覽參考，待換為小組實拍）','CC BY-SA 3.0 (preview; to be replaced with team photography)','CC BY-SA 3.0（参考素材・チーム撮影に差し替え予定）','CC BY-SA 3.0(참고용, 팀 촬영 자료로 교체 예정)','CC BY-SA 3.0 (provisional; se sustituirá por fotos del equipo)'],
    'CC0（預覽參考）':['CC0（預覽參考）','CC0 (preview reference)','CC0（プレビュー用参考素材）','CC0(미리보기 참고 자료)','CC0 (referencia para la vista previa)'],
    'Public Domain（歷史檔案）':['公有領域（歷史檔案）','Public domain (historical archive)','パブリックドメイン（歴史資料）','퍼블릭 도메인(역사 자료)','Dominio público (archivo histórico)'],
    'CC BY-SA 4.0（預覽參考，待換自家實拍）':['CC BY-SA 4.0（預覽參考，待換為小組實拍）','CC BY-SA 4.0 (preview; to be replaced with team photography)','CC BY-SA 4.0（参考素材・チーム撮影に差し替え予定）','CC BY-SA 4.0(참고용, 팀 촬영 자료로 교체 예정)','CC BY-SA 4.0 (provisional; se sustituirá por fotos del equipo)'],
    'CC BY-SA 3.0 / CC BY 3.0（預覽參考）':['CC BY-SA 3.0／CC BY 3.0（預覽參考）','CC BY-SA 3.0 / CC BY 3.0 (preview reference)','CC BY-SA 3.0 / CC BY 3.0（プレビュー用参考素材）','CC BY-SA 3.0 / CC BY 3.0(미리보기 참고 자료)','CC BY-SA 3.0 / CC BY 3.0 (referencia para la vista previa)'],
    'CC0 / CC BY 4.0（預覽參考，可換原創插畫）':['CC0／CC BY 4.0（預覽參考，可換為原創插畫）','CC0 / CC BY 4.0 (preview; may be replaced with original illustrations)','CC0 / CC BY 4.0（参考素材・オリジナルイラストへの差し替え可）','CC0 / CC BY 4.0(참고용, 독창적인 일러스트로 교체 가능)','CC0 / CC BY 4.0 (provisional; puede sustituirse por ilustraciones originales)'],
    'CC BY-SA / CC BY（預覽參考）':['CC BY-SA／CC BY（預覽參考）','CC BY-SA / CC BY (preview reference)','CC BY-SA / CC BY（プレビュー用参考素材）','CC BY-SA / CC BY(미리보기 참고 자료)','CC BY-SA / CC BY (referencia para la vista previa)'],
    'Public Domain / CC BY-SA（預覽參考）':['公有領域／CC BY-SA（預覽參考）','Public domain / CC BY-SA (preview reference)','パブリックドメイン / CC BY-SA（プレビュー用参考素材）','퍼블릭 도메인 / CC BY-SA(미리보기 참고 자료)','Dominio público / CC BY-SA (referencia para la vista previa)'],
    '預覽用示範音訊（待換實錄馬場環境聲）':['預覽示範音訊（待換為馬場實錄環境聲）','Sample preview audio (to be replaced with racecourse field recordings)','プレビュー用サンプル音声（競馬場の実録音に差し替え予定）','미리보기용 예시 음원(경마장 현장 녹음으로 교체 예정)','Audio de muestra provisional (se sustituirá por grabaciones del hipódromo)']
  };
  Object.entries(creditCopy).forEach(([source, values]) => put(source, values));

  rows('media','1',[
    ['全站背景環境聲','Site-wide background ambience','サイト全体の環境音','사이트 전체 배경 현장음','Ambiente sonoro de todo el sitio'],
    ['快活谷夜景背景','Happy Valley night background','ハッピーバレーの夜景背景','해피밸리 야경 배경','Fondo nocturno de Happy Valley'],
    ['遊戲預告片','Game trailer','ゲーム予告映像','게임 예고편','Tráiler del juego'],
    ['「一場賽事如何運作」動畫','“How a race works” animation','「レースの仕組み」アニメーション','‘경주는 어떻게 진행될까’ 애니메이션','Animación «Cómo funciona una carrera»'],
    ['受訪者影片 3 段、原聲 4 段、文稿 4 份','Three interview videos, four audio recordings and four transcripts','インタビュー動画3本・音声4本・原稿4本','인터뷰 영상 3편, 음성 4개, 원고 4개','Tres vídeos de entrevistas, cuatro audios y cuatro transcripciones'],
    ['沙田馬場現場短片 3 段（衝線、黃昏、沙圈綵衣）','Three Sha Tin field videos: finish, dusk and parade-ring silks','沙田の現地動画3本：ゴール・夕暮れ・パドックの勝負服','샤틴 현장 영상 3편: 결승선, 황혼, 예시장의 경주복','Tres vídeos de Sha Tin: llegada, atardecer y colores en el paddock'],
    ['入場程序實拍相片 4 張','Four photographs of the entry process','入場手順の実写写真4枚','입장 절차 현장 사진 4장','Cuatro fotos del proceso de entrada'],
    ['每日一貼插畫 20 張','Twenty daily-fact illustrations','毎日の豆知識イラスト20点','하루 한 장 상식 일러스트 20개','Veinte ilustraciones de curiosidades diarias'],
    ['馬場星空人物與名駒肖像','Racing Galaxy portraits','競馬スターの肖像','경마 스타 초상','Retratos de Estrellas de las carreras'],
    ['跑馬地歷史影像','Historical Happy Valley images','ハッピーバレーの歴史画像','해피밸리 역사 이미지','Imágenes históricas de Happy Valley'],
    ['像素賽馬遊戲','Pixel horse-racing game','ピクセル競馬ゲーム','픽셀 경마 게임','Juego de carreras en píxeles']
  ]);
  rows('media','3',[
    ['小組於沙田馬場實錄，混合沙圈與看台的聲音，循環長度為 53.5 秒。','Recorded by the team at Sha Tin, blending parade-ring and grandstand sounds in a 53.5-second loop.','チームが沙田で録音。パドックと観客席の音を組み合わせた53.5秒のループです。','팀이 샤틴에서 직접 녹음한 예시장과 관람석 소리를 섞은 53.5초 반복 음원입니다.','Grabación del equipo en Sha Tin que mezcla sonidos del paddock y las tribunas en un bucle de 53,5 segundos.'],
    ['目前使用開放授權的賽馬與夜景相片作預覽，待換為小組實拍影片。','Currently uses openly licensed racing and night photographs as previews, pending replacement with the team’s footage.','現在はオープンライセンスの競馬・夜景写真を使用。チーム撮影の動画に差し替え予定です。','현재 공개 라이선스의 경마·야경 사진을 미리보기로 사용하며, 팀이 촬영한 영상으로 교체할 예정입니다.','De momento se usan fotos de carreras y escenas nocturnas con licencia abierta, pendientes de sustituir por vídeo del equipo.'],
    ['待剪輯','Editing pending','編集待ち','편집 예정','Pendiente de edición'],
    ['待製作','Production pending','制作待ち','제작 예정','Pendiente de producción'],
    ['目前使用小組於沙田拍攝的相片、示範引言及環境聲作預覽，待完成採訪後替換。','Currently previews the team’s Sha Tin photographs, illustrative quotes and ambience; to be replaced after the interviews.','現在はチーム撮影の沙田の写真、サンプル発言、環境音を使用。取材後に差し替え予定です。','현재 팀의 샤틴 사진, 예시 인용문, 현장음을 사용하며 인터뷰 완료 후 교체할 예정입니다.','Vista previa con fotos del equipo en Sha Tin, citas de muestra y ambiente sonoro; se sustituirá tras las entrevistas.'],
    ['已完成：小組於 2026 年 12 月在沙田拍攝，並已嵌入首頁、入場指南及關於我們。','Completed: filmed by the team at Sha Tin in December 2026 and embedded in Home, Entry Guide and About.','完成：2026年12月にチームが沙田で撮影し、ホーム・入場ガイド・サイト紹介に掲載済み。','완료: 2026년 12월 팀이 샤틴에서 촬영했으며 홈, 입장 가이드, 소개 페이지에 삽입했습니다.','Completado: grabado por el equipo en Sha Tin en diciembre de 2026 e integrado en Inicio, Guía y Acerca de.'],
    ['已完成：已換上小組拍攝的沙田入閘機、大屏幕、沙圈及衝線相片。','Completed: replaced with the team’s photographs of Sha Tin’s turnstiles, screens, parade ring and finish.','完成：沙田の改札、大型スクリーン、パドック、ゴールのチーム撮影写真に差し替え済み。','완료: 팀이 촬영한 샤틴 입장 게이트, 대형 화면, 예시장, 결승선 사진으로 교체했습니다.','Completado: sustituido por fotos del equipo de los tornos, pantallas, paddock y llegada de Sha Tin.'],
    ['已完成 20 張冷知識草稿與向量圖示。','Twenty draft fact cards and vector illustrations completed.','豆知識カードの草稿20枚とベクター図版が完成。','상식 카드 초안 20장과 벡터 그림을 완성했습니다.','Completados veinte borradores de tarjetas de curiosidades e ilustraciones vectoriales.'],
    ['共 24 顆星體，目前使用 19 張開放授權參考相片及 5 個星芒徽章。','Twenty-four stars, currently illustrated with 19 openly licensed reference photos and five star emblems.','24の星を、オープンライセンスの参考写真19枚と星のエンブレム5点で表現。','총 24개의 별에 공개 라이선스 참고 사진 19장과 별 문양 5개를 사용합니다.','Veinticuatro estrellas, con 19 fotos de referencia de licencia abierta y cinco emblemas estelares.'],
    ['目前使用 1860 年代至 1918 年的公有領域歷史檔案相片。','Currently uses public-domain archival photographs from the 1860s to 1918.','現在は1860年代〜1918年のパブリックドメインの歴史写真を使用。','현재 1860년대부터 1918년까지의 퍼블릭 도메인 역사 사진을 사용합니다.','Actualmente utiliza fotos de archivo de dominio público de la década de 1860 a 1918.'],
    ['以 64×64 獨立精靈呈現八方向像素美術，設跑馬地夜馬與沙田日馬雙賽道，已接駁落場頁。','Eight-direction pixel art using individual 64×64 sprites, with Happy Valley night and Sha Tin day tracks, connected to the Race Sim page.','64×64の独立スプライトによる8方向ピクセルアート。ハッピーバレーの夜と沙田の昼の2コースを備え、プレイページに接続済み。','개별 64×64 스프라이트로 표현한 8방향 픽셀 아트입니다. 해피밸리 야간과 샤틴 주간 두 트랙을 갖추고 플레이 페이지에 연결했습니다.','Arte en píxeles de ocho direcciones con sprites individuales de 64×64; pistas de Happy Valley de noche y Sha Tin de día, conectadas a Jugar.']
  ]);
  const mediaTypes = {
    '音訊':['音訊','Audio','音声','음성','Audio'],
    '影片／相片':['影片／相片','Video / photographs','動画／写真','영상 / 사진','Vídeo / fotografías'],
    '影片':['影片','Video','動画','영상','Vídeo'],
    '動畫':['動畫','Animation','アニメーション','애니메이션','Animación'],
    '影片／音訊／文字':['影片／音訊／文字','Video / audio / text','動画／音声／テキスト','영상 / 음성 / 글','Vídeo / audio / texto'],
    '相片':['相片','Photographs','写真','사진','Fotografías'],
    '插畫':['插畫','Illustrations','イラスト','일러스트','Ilustraciones'],
    '相片／插畫':['相片／插畫','Photographs / illustrations','写真／イラスト','사진 / 일러스트','Fotografías / ilustraciones'],
    '檔案／AI 圖':['檔案影像／AI 圖像','Archival / AI-generated images','資料画像／AI生成画像','기록 이미지 / AI 생성 이미지','Archivo / imágenes generadas con IA'],
    '互動':['互動','Interactive','インタラクティブ','인터랙티브','Interactivo']
  };
  Object.entries(mediaTypes).forEach(([source, values]) => put(source, values));

  // Menu summaries and retained fallback copy use the same editorial register.
  const summaries = {
    '教學賽＋虛擬籌碼':['教學賽與虛擬籌碼','Practice races and virtual chips','練習レースと仮想チップ','연습 경주와 가상 칩','Carreras de práctica y fichas virtuales'],
    '撕日曆冷知識':['撕開日曆，探索冷知識','Tear off a page and discover a fact','日めくりで豆知識を発見','달력을 넘기며 알아보는 상식','Arranca una hoja y descubre una curiosidad'],
    '歷史・兩個馬場・大賽':['歷史、兩個馬場與大賽','History, two racecourses and major events','歴史・2つの競馬場・大レース','역사 · 두 경마장 · 주요 경주','Historia, dos hipódromos y grandes carreras'],
    '人物關係圖':['人物與名駒關係圖','Connections between people and horses','人物と名馬のつながり','인물과 경주마의 관계도','Relaciones entre personas y caballos'],
    '採訪地圖':['採訪地圖','Interview map','インタビューマップ','인터뷰 지도','Mapa de entrevistas'],
    '整你嘅入場卡':['製作你的入場計劃卡','Create your visit card','自分だけの入場プランを作成','나만의 방문 계획 카드 만들기','Crea tu plan de visita'],
    '一場六十秒，學識一種玩法；仲有每日一張冷知識卡。':['用六十秒的比賽認識一種玩法，還有每日一張冷知識卡。','Learn a race format in sixty seconds, then discover a new fact card each day.','60秒のレースで一つのルールを学び、毎日の豆知識カードも楽しめます。','60초 경주로 한 가지 방식을 익히고 매일 새로운 상식 카드도 만나보세요.','Aprende una modalidad en una carrera de sesenta segundos y descubre una tarjeta de curiosidades cada día.'],
    '由 1846 年第一場賽事，到三個年代嘅馬王同佢哋背後嘅人。':['從 1846 年首場賽事，認識三個年代的馬王與幕後人物。','From the first race in 1846 to champions across three eras and the people behind them.','1846年の初開催から、3つの時代の名馬とそれを支えた人々へ。','1846년 첫 경주부터 세 시대의 챔피언과 그 뒤의 사람들까지 만나보세요.','Desde la primera carrera de 1846 hasta campeones de tres épocas y las personas que los acompañaron.'],
    '揀日子、人數、預算，整一張屬於你嘅入場卡。':['選擇日期、人數與預算，製作專屬入場計劃卡。','Choose a date, group size and budget to create your own visit card.','日程・人数・予算を選んで、自分だけの入場プランを作りましょう。','날짜, 인원, 예산을 골라 나만의 방문 계획 카드를 만드세요.','Elige fecha, número de personas y presupuesto para crear tu plan de visita.'],
    '用你設計嘅綵衣印一件 T 恤（概念商品）。':['把你設計的綵衣印在 T 恤上（概念商品）。','Put your own racing-silks design on a T-shirt (concept product).','自分の勝負服デザインをTシャツに（コンセプト商品）。','직접 디자인한 경주복 무늬를 티셔츠에 담아보세요(콘셉트 상품).','Pon tus colores de carrera en una camiseta (producto conceptual).']
  };
  Object.entries(summaries).forEach(([source, values]) => put(source, values));
  rows('lessons','intro',[
    ['選擇一匹馬，牠跑第一便算猜中。規則最簡單，卻未必容易預測。','Choose one horse: it must finish first. The rule is simple, but predicting the winner is not.','1頭を選び、その馬が1着なら的中。ルールは簡単でも、勝ち馬を当てるのは簡単ではありません。','말 한 마리를 고르고 그 말이 1위로 들어오면 적중입니다. 규칙은 간단하지만 우승마를 맞히기는 어렵습니다.','Elige un caballo: debe llegar primero. La regla es sencilla, pero acertar el ganador no lo es.'],
    ['選擇一匹馬，牠跑入前三名便算猜中。猜中的機會較高，但派彩通常較少；出賽馬匹較少時，規則可能不同，請留意場內公布。','Choose one horse to finish in the top three. The chance of success is higher, but returns are usually lower. Rules can differ with smaller fields; check the racecourse announcements.','1頭を選び、3着以内なら的中。的中しやすい分、払戻しは通常少なくなります。少頭数では条件が異なる場合があるため、場内の案内を確認してください。','말 한 마리가 3위 안에 들면 적중입니다. 적중 가능성은 높지만 보통 배당은 낮습니다. 출전마가 적으면 규칙이 달라질 수 있으니 현장 공지를 확인하세요.','Elige un caballo para que termine entre los tres primeros. Es más fácil acertar, pero suele pagar menos. Con pocos participantes las reglas pueden variar; consulta los anuncios del hipódromo.'],
    ['選擇兩匹馬，牠們包辦前兩名便算猜中，不分先後次序。','Choose two horses to finish first and second, in either order.','2頭を選び、順不同で1着と2着になれば的中です。','고른 두 마리가 순서에 관계없이 1위와 2위를 차지하면 적중입니다.','Elige dos caballos para ocupar los dos primeros puestos, en cualquier orden.'],
    ['選擇兩匹馬，兩匹都跑入前三名便算猜中，不分先後次序。','Choose two horses: both must finish in the top three, in any order.','選んだ2頭がどちらも3着以内に入れば、順番に関係なく的中です。','고른 두 마리가 모두 3위 안에 들면 순서에 관계없이 적중입니다.','Elige dos caballos: ambos deben estar entre los tres primeros, sin importar el orden.'],
    ['選擇三匹馬。單 T 只需三匹都跑入前三名，不分次序；三重彩則必須連先後次序也猜中，難度更高。','Choose three horses. Trio requires all three to fill the top three places in any order; Tierce requires the exact finishing order and is harder to predict.','3頭を選びます。三連複は3着以内の3頭が順不同で一致すれば的中。三連単は着順まで一致する必要があり、難度が上がります。','세 마리를 고릅니다. 삼복승은 세 마리가 순서에 관계없이 3위 안에 들면 적중하지만, 삼쌍승은 정확한 순서까지 맞혀야 하므로 더 어렵습니다.','Elige tres caballos. En Trío deben ocupar los tres primeros puestos en cualquier orden; en Tierce hay que acertar también el orden exacto, por lo que es más difícil.']
  ]);

  // Known saved race titles must translate as a complete text node in the ticket book.
  for (const race of data.races || []) {
    const source = `${race.name}（${race.month} · ${race.course}）`;
    put(source, languages.map((lang, index) => {
      const local = value => copy[value]?.[index] ?? original(value, lang);
      const note = `${local(race.month)} · ${local(race.course)}`;
      return lang === 'zh-TW' || lang === 'ja'
        ? `${local(race.name)}（${note}）`
        : `${local(race.name)} (${note})`;
    }));
  }

  packs.translateText = (raw, lang) => {
    if (typeof raw !== 'string' || lang === 'zh-HK') return original(raw, lang);
    const key = raw.trim(), values = copy[key];
    if (!values) return original(raw, lang);
    const index = languages.indexOf(lang);
    const value = lang === 'zh-CN' ? packs.toCN(values[0]) : index >= 0 ? values[index] : null;
    if (typeof value !== 'string') return original(raw, lang);
    const start = raw.indexOf(key);
    return raw.slice(0, start) + value + raw.slice(start + key.length);
  };
})();
