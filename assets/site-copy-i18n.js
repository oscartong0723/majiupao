/* Shared editorial copy. Columns: source, written Chinese, English, Japanese, Korean, Spanish. */
(() => {
  'use strict';
  const P=window.MJP_I18N_PACKS;
  if(!P)return;
  const previous=P.translateText, index={'zh-TW':1,en:2,ja:3,ko:4,es:5};
  const rows=[
    ['頁尾','頁尾','Footer','フッター','바닥글','Pie de página'],
    ['馬照跑 首頁','馬照跑首頁','Ma Jiu Pao home','馬照跑 ホーム','마조포 홈','Inicio de Ma Jiu Pao'],
    ['主選單','主選單','Main navigation','メインメニュー','주 메뉴','Navegación principal'],
    ['自由配搭主色、配色與香港經典綵衣幾何花紋，實時預覽成衣效果，仲可以一鍵將設計套用到你喺「落場」嘅專屬騎師身上。','自由搭配主色、配色與香港經典綵衣的幾何圖案，即時預覽T恤效果，並可一鍵將設計套用到教學賽中的專屬騎師。','Mix base and accent colours with geometric patterns inspired by Hong Kong racing silks. Preview your T-shirt as you design it, then apply the same colours to your jockey in the racing game.','香港の勝負服をモチーフに、メインカラー、サブカラー、幾何学模様を自由に組み合わせましょう。Tシャツの仕上がりをその場で確認し、同じデザインをゲームの騎手にも反映できます。','홍콩 기수복에서 영감을 얻은 기하학무늬에 기본색과 포인트 색상을 자유롭게 조합해 보세요. 티셔츠 디자인을 실시간으로 확인하고 게임 속 내 기수에게도 같은 디자인을 적용할 수 있습니다.','Combina colores de base y de contraste con diseños geométricos inspirados en las chaquetillas de los jockeys de Hong Kong. Mira cómo queda tu camiseta al instante y aplica el mismo diseño a tu jinete en el juego.'],
    ['Switch Language','切換語言','Switch language','言語を切り替え','언어 변경','Cambiar idioma'],
    ['本網站介紹香港跑馬文化，唔提供任何投注服務；遊戲只用虛擬籌碼。理性娛樂。','本網站介紹香港賽馬文化，不提供任何投注服務；遊戲僅使用虛擬籌碼。請理性娛樂。','This site introduces Hong Kong horse racing culture and offers no betting services. Games use virtual chips only. Enjoy responsibly.','香港の競馬文化を紹介するサイトです。馬券の販売は行いません。ゲームでは仮想チップのみを使用します。節度を持ってお楽しみください。','홍콩 경마 문화를 소개하는 사이트이며 베팅 서비스는 제공하지 않습니다. 게임에서는 가상 칩만 사용합니다. 절제하며 즐겨 주세요.','Este sitio presenta la cultura hípica de Hong Kong y no ofrece apuestas. Los juegos solo usan fichas virtuales. Disfruta con responsabilidad.'],
    ['未識睇？','還不熟悉賽馬？','New to racing?','競馬は初めて？','경마가 처음인가요?','¿Es tu primera vez?'],
    ['籌碼','籌碼','Chips','チップ','칩','Fichas'],
    ['騎師穿上綵衣，策馬繞過沙圈。','騎師身穿綵衣，策馬繞過亮相圈。','Jockeys in racing colours ride around the parade ring.','勝負服姿の騎手が馬に乗ってパドックを周回します。','기수들이 기수복을 입고 말을 타고 예시장을 돕니다.','Jockeys con sus colores de carrera recorren el paddock a caballo.'],
    ['高樓包圍下的跑馬地夜馬賽道。','高樓環繞的跑馬地夜間賽道。','Happy Valley’s night racing track, surrounded by high-rises.','高層ビルに囲まれたハッピーバレーのナイター競馬場。','고층 건물에 둘러싸인 해피밸리 야간 경주로.','La pista nocturna de Happy Valley, rodeada de rascacielos.'],
    ['零真錢互動賽馬文化教學賽：體驗跑馬地夜馬與沙田日馬，用白話讀懂賽果與抽水原理。','不涉及真錢的賽馬文化互動教學：體驗跑馬地夜賽與沙田日賽，認識賽果及抽水原理。','An interactive racing tutorial with no real money: experience Happy Valley at night and Sha Tin by day, and learn how results and takeout work.','実際のお金を使わない競馬文化の体験教室。ハッピーバレーの夜と沙田の昼のレースを通して、結果の見方と控除の仕組みを学びます。','실제 돈 없이 즐기는 경마 문화 학습 게임입니다. 해피밸리 야간과 샤틴 주간 경주를 체험하며 결과와 공제율을 배워 보세요.','Una introducción interactiva sin dinero real: descubre las carreras nocturnas de Happy Valley y diurnas de Sha Tin, los resultados y las deducciones.'],
    ['落場教學賽','賽馬體驗教學','Practice race tutorial','レース体験チュートリアル','경주 체험 안내','Tutorial de carreras'],
    ['關閉','關閉','Close','閉じる','닫기','Cerrar'],
    ['揀好籌碼再開閘。賽後會解釋結果，完成五課就可以玩自由賽。','選好籌碼數量後開始。賽後會解釋結果，完成五課即可進入自由賽。','Choose your chips, then start. The result is explained after each race. Complete all five lessons to unlock free racing.','チップ数を選んでスタート。各レース後に結果を解説します。5つのレッスンを終えるとフリーレースで遊べます。','칩 수를 선택한 뒤 시작하세요. 경주가 끝나면 결과를 설명합니다. 다섯 수업을 마치면 자유 경주가 열립니다.','Elige las fichas y empieza. Al terminar se explica el resultado. Completa las cinco lecciones para desbloquear las carreras libres.'],
    ['每日撕一張香港跑馬文化冷知識日曆，集齊七張解鎖專屬手機桌布。','每天撕開一張香港賽馬文化知識日曆，集齊七張即可解鎖手機桌布。','Tear off a daily page of Hong Kong racing trivia. Collect seven cards to unlock a phone wallpaper.','毎日1枚めくって香港競馬の豆知識を発見。7枚集めるとスマートフォン用壁紙を入手できます。','매일 달력을 한 장씩 넘기며 홍콩 경마 상식을 알아보세요. 카드 일곱 장을 모으면 휴대폰 배경화면이 열립니다.','Arranca una página diaria con curiosidades hípicas de Hong Kong. Reúne siete tarjetas y desbloquea un fondo de móvil.'],
    ['每日一貼撕頁日曆','每日一貼撕頁日曆','Daily racing trivia calendar','競馬の豆知識・日めくりカレンダー','경마 상식 일력','Calendario diario de curiosidades hípicas'],
    ['DAILY ALMANAC · 每日一貼','每日一貼 · 知識日曆','DAILY RACING ALMANAC','競馬の豆知識カレンダー','오늘의 경마 상식','ALMANAQUE HÍPICO DIARIO'],
    ['已收集卡數','已收集卡片數','Cards collected','集めたカード','모은 카드 수','Tarjetas reunidas'],
    ['下載獎勵桌布','下載獎勵桌布','Download reward wallpaper','特典の壁紙をダウンロード','보상 배경화면 다운로드','Descargar fondo de regalo'],
    ['上一張日曆','上一張日曆','Previous calendar page','前のページ','이전 달력 페이지','Página anterior'],
    ['下一張日曆','下一張日曆','Next calendar page','次のページ','다음 달력 페이지','Página siguiente'],
    ['向下拉或點此撕開','向下拖曳或點按撕開','Pull down or tap to tear off','下に引くかタップしてめくる','아래로 당기거나 눌러 넘기기','Arrastra hacia abajo o toca para arrancar'],
    ['下一張 →','下一張 →','Next card →','次のカード →','다음 카드 →','Siguiente tarjeta →'],
    ['分享 ▾','分享 ▾','Share ▾','共有 ▾','공유 ▾','Compartir ▾'],
    ['複製連結','複製連結','Copy link','リンクをコピー','링크 복사','Copiar enlace'],
    ['蓋返好再撕一次','蓋好後再撕一次','Cover and tear again','元に戻してもう一度めくる','덮고 다시 넘기기','Tapar y volver a arrancar'],
    ['20 日冷知識日曆','20天知識日曆','20 days of racing trivia','20日分の競馬の豆知識','20일 경마 상식 달력','20 días de curiosidades hípicas'],
    ['詳細對比 +','詳細比較 +','Compare in detail +','詳しく比較 +','자세히 비교 +','Comparación detallada +'],
    ['香港賽馬六個階段、跑馬地同沙田兩個馬場、五項主要賽事。','香港賽馬的六個歷史階段、跑馬地與沙田兩座馬場，以及五項主要賽事。','Six eras of Hong Kong racing, its two racecourses, and five major events.','香港競馬の6つの時代、ハッピーバレーと沙田の2競馬場、5つの主な開催を紹介。','홍콩 경마의 여섯 시대, 해피밸리와 샤틴 경마장, 다섯 주요 행사를 소개합니다.','Seis etapas de la hípica de Hong Kong, sus dos hipódromos y cinco grandes citas.'],
    ['1846 — 2026 · 百年快活谷與沙田','1846—2026 · 跑馬地與沙田的歷史','1846–2026 · A history of Happy Valley and Sha Tin','1846–2026 · ハッピーバレーと沙田の歩み','1846–2026 · 해피밸리와 샤틴의 역사','1846–2026 · Historia de Happy Valley y Sha Tin'],
    ['香港賽馬六個歷史階段','香港賽馬的六個歷史階段','Six eras of Hong Kong racing','香港競馬の6つの時代','홍콩 경마의 여섯 시대','Seis etapas de la hípica de Hong Kong'],
    ['歷史年代','歷史年代','Historical periods','時代を選ぶ','시대 선택','Periodos históricos'],
    ['跑馬地同沙田對比','跑馬地與沙田比較','Compare Happy Valley and Sha Tin','ハッピーバレーと沙田を比較','해피밸리와 샤틴 비교','Happy Valley y Sha Tin, frente a frente'],
    ['拖曳比較跑馬地夜馬與沙田日馬','拖曳比較跑馬地夜賽與沙田日賽','Drag to compare Happy Valley at night and Sha Tin by day','ドラッグしてハッピーバレーの夜と沙田の昼を比較','드래그하여 해피밸리 야간과 샤틴 주간 경주 비교','Arrastra para comparar Happy Valley de noche y Sha Tin de día'],
    ['拖曳中線對比兩個馬場','拖曳中線比較兩座馬場','Drag the divider to compare the racecourses','中央の線をドラッグして両競馬場を比較','가운데 선을 드래그하여 두 경마장 비교','Arrastra la línea central para comparar los hipódromos'],
    ['WED NIGHT · 新手首選','星期三夜賽 · 適合初訪者','WEDNESDAY NIGHT · A welcoming first visit','水曜の夜 · 初めての観戦に','수요일 야간 · 첫 방문에 추천','MIÉRCOLES POR LA NOCHE · Ideal para empezar'],
    ['WEEKEND · 國際大賽','週末 · 國際大賽','WEEKENDS · International racing','週末 · 国際レース','주말 · 국제 경주','FINES DE SEMANA · Carreras internacionales'],
    ['一年之中嘅大日子','一年中的主要賽事','Highlights of the racing year','1年の主な開催','한 해의 주요 행사','Grandes citas del año'],
    ['移上預覽・點擊展開','移入預覽，點按展開','Hover to preview; tap to explore','カーソルでプレビュー・クリックで詳細','마우스를 올려 미리 보기 · 눌러 자세히 보기','Pasa el cursor para ver un adelanto; toca para ampliar'],
    ['橫跨五十年、24 顆香港賽馬傳奇星體與人物關係星象網，支援拖曳探索與縮放聚焦。','探索跨越五十年的24位香港賽馬名駒與人物，拖曳及縮放關係星圖。','Explore 24 Hong Kong racing legends across five decades through a draggable, zoomable map of their connections.','50年にわたる香港競馬の名馬と人物、24のプロフィールを探索。関係図をドラッグ・拡大してつながりをたどれます。','50년에 걸친 홍콩 경마의 명마와 인물, 24개의 프로필을 탐색하세요. 관계 지도를 드래그하고 확대할 수 있습니다.','Explora 24 leyendas de cinco décadas de la hípica de Hong Kong en un mapa de vínculos que puedes desplazar y ampliar.'],
    ['快活谷互動地圖上嘅人物採訪：老馬迷、年輕馬迷、馬場工作人員。','快活谷互動地圖上的人物訪談：資深馬迷、年輕觀眾與馬場工作人員。','Meet long-time fans, young visitors and racecourse staff on an interactive Happy Valley map.','ハッピーバレーの地図から、長年のファン、若い来場者、競馬場スタッフの声に触れます。','해피밸리 지도에서 오랜 경마 팬, 젊은 관람객, 경마장 직원의 이야기를 만나 보세요.','Conoce a aficionados veteranos, visitantes jóvenes y personal del hipódromo en un mapa interactivo de Happy Valley.'],
    ['點按快活谷場內標記聆聽現場故事','點按快活谷場內標記，聆聽現場故事','Tap a marker to hear stories from Happy Valley','地図のマークを押して現地の声を聞く','지도 표시를 눌러 해피밸리 현장 이야기 듣기','Toca un marcador para escuchar historias de Happy Valley'],
    ['快活谷採訪互動地圖','快活谷訪談互動地圖','Happy Valley interview map','ハッピーバレーのインタビュー地図','해피밸리 인터뷰 지도','Mapa de entrevistas de Happy Valley'],
    ['揀賽馬日、同幾多人去、預算，即時生成你嘅快活谷入場卡：幾點到、點去、幾多錢、睇咩。','選擇賽馬日、同行人數與預算，生成入場卡：抵達時間、交通、費用與觀賞重點。','Choose a race day, group size and budget to plan when to arrive, how to get there, what to spend and what to see.','開催日、人数、予算を選んで来場プランを作成。到着時刻、交通、費用、見どころをまとめます。','경마일, 인원, 예산을 선택하면 도착 시간, 교통, 비용과 볼거리를 정리한 방문 카드를 만들 수 있습니다.','Elige día, número de personas y presupuesto para planificar la llegada, el transporte, los gastos y las visitas.'],
    ['跑馬地夜馬 ／ 沙田日馬 · PNG & 日曆匯出','跑馬地夜賽／沙田日賽 · PNG與日曆匯出','Happy Valley nights / Sha Tin days · PNG & calendar export','ハッピーバレーの夜／沙田の昼 · 画像・カレンダーに保存','해피밸리 야간 / 샤틴 주간 · PNG 및 캘린더 저장','Happy Valley de noche / Sha Tin de día · Exportar imagen y calendario'],
    ['入場卡生成器','入場卡產生器','Visit planner','来場プラン作成','방문 카드 만들기','Planificador de visitas'],
    ['入場四步實景','入場四步實景','Four steps to your first visit','初めての来場・4つのステップ','첫 방문을 위한 네 단계','Cuatro pasos para tu primera visita'],
    ['入場步驟','入場步驟','Visit steps','来場の手順','방문 단계','Pasos de la visita'],
    ['小組沙田馬場實地拍攝','小組於沙田馬場實地拍攝','Filmed by the team at Sha Tin Racecourse','チームによる沙田競馬場での現地撮影','팀이 샤틴 경마장에서 직접 촬영','Filmado por el equipo en el hipódromo de Sha Tin'],
    ['實地直擊：終點衝刺 × 沙圈綵衣','現場紀錄：終點衝刺與亮相圈綵衣','On location: the final sprint and parade-ring colours','現地映像：ゴール前の疾走とパドックの勝負服','현장 영상: 결승 질주와 예시장의 기수복','Desde el hipódromo: el esprint final y los colores del paddock'],
    ['開聲感受草地衝線一刻的歡呼，以及賽前沙圈騎師著綵衣亮相的真實氛圍。','開啟聲音，感受草地衝線時的歡呼，以及騎師身穿綵衣在亮相圈登場的現場氣氛。','Turn on the sound for the cheers at the turf finish and the atmosphere as jockeys appear in their racing colours before the race.','音声をオンにして、芝コースのゴールの歓声と、勝負服姿の騎手がパドックに登場する空気を感じてください。','소리를 켜고 잔디 결승선의 환호와 경주 전 기수복을 입고 예시장에 등장하는 기수들의 현장 분위기를 느껴 보세요.','Activa el sonido para escuchar los vítores en la meta de césped y vivir la salida de los jockeys con sus colores al paddock.'],
    ['17s · 原聲實錄','17秒 · 現場原聲','17s · Original location audio','17秒 · 現地の音声','17초 · 현장 원음','17 s · Sonido original'],
    ['最後直路衝過沙田黃色終點拱門','最後直路衝過沙田黃色終點拱門','The final straight through Sha Tin’s yellow finish arch','沙田の黄色いゴールアーチへ駆け抜ける最終直線','샤틴의 노란 결승 아치를 통과하는 마지막 직선 질주','La recta final bajo el arco amarillo de Sha Tin'],
    ['由大屏幕追影搖鏡至真馬衝線，伴隨現場粵語歡呼聲。','鏡頭由大螢幕移向馬匹衝線，保留現場粵語歡呼聲。','The camera pans from the big screen to the horses crossing the line, with Cantonese cheers from the crowd.','大型スクリーンからゴールする馬群へカメラが移り、観客の広東語の歓声が響きます。','대형 화면에서 결승선을 통과하는 말들로 카메라가 이동하며 관객의 광둥어 환호가 들립니다.','La cámara pasa de la gran pantalla a los caballos cruzando la meta, entre los vítores en cantonés del público.'],
    ['37s · 沙圈直擊','37秒 · 亮相圈現場','37s · Inside the parade ring','37秒 · パドックの様子','37초 · 예시장 현장','37 s · Desde el paddock'],
    ['賽前沙圈亮相與騎師綵衣','賽前亮相圈與騎師綵衣','Pre-race parade and jockeys’ colours','レース前のパドックと騎手の勝負服','경주 전 예시장과 기수복','Desfile previo y colores de los jockeys'],
    ['近距離睇馬匹狀態同各款馬主專屬綵衣配搭。','近距離觀察馬匹狀態與不同馬主的綵衣配色。','A close look at the horses’ condition and each owner’s distinctive racing colours.','馬の状態と馬主ごとに異なる勝負服を間近で観察。','말의 상태와 마주마다 다른 기수복 색상을 가까이에서 살펴봅니다.','Una mirada cercana al estado de los caballos y a los colores distintivos de cada propietario.'],
    ['收藏你喺馬照跑儲落嘅結果卡、冷知識卡、人物卡同入場卡。','收藏你在馬照跑儲存的結果卡、知識卡、人物卡與入場卡。','Keep your race results, trivia, profiles and visit plans in one place.','レース結果、豆知識、人物紹介、来場プランをまとめて保存。','경주 결과, 상식, 인물 소개와 방문 카드를 한곳에 모아 보세요.','Guarda tus resultados, curiosidades, perfiles y planes de visita en un solo lugar.'],
    ['無需註冊 · 本機收藏','無需註冊 · 儲存於本機','No account needed · Saved on this device','登録不要 · この端末に保存','가입 불필요 · 이 기기에 저장','Sin registro · Guardado en este dispositivo'],
    ['你喺網站儲落嘅結果卡、冷知識卡、人物卡同入場卡都收錄喺度。','你在網站儲存的結果卡、知識卡、人物卡與入場卡均收錄於此。','All the race results, trivia, profiles and visit plans you save appear here.','保存したレース結果、豆知識、人物紹介、来場プランをここで確認できます。','저장한 경주 결과, 상식, 인물 소개와 방문 카드가 여기에 표시됩니다.','Aquí encontrarás los resultados, curiosidades, perfiles y planes de visita que hayas guardado.'],
    ['刪除','刪除','Remove','削除','삭제','Eliminar'],
    ['未有卡。試下','尚未收藏卡片。你可以','No cards yet. Try','まだカードがありません。まずは','아직 카드가 없습니다. 먼저','Aún no tienes tarjetas. Prueba a'],
    ['落場跑一場','體驗一場教學賽','a practice race','レースを体験','연습 경주 즐기기','jugar una carrera'],
    ['撕今日嘅冷知識','閱讀今天的知識卡','today’s trivia card','今日の豆知識を読む','오늘의 상식 읽기','leer la curiosidad de hoy'],
    ['，或者','，或',' or ','、または',' 또는 ',' o '],
    ['整一張入場卡','製作一張入場卡','creating a visit plan','来場プランを作成','방문 카드 만들기','crear un plan de visita'],
    ['馬照跑網站嘅資料來源、媒體授權同沙田實拍紀錄。','馬照跑的資料來源、媒體授權與沙田實拍紀錄。','Sources, media licences and field recordings from Sha Tin for Ma Jiu Pao.','馬照跑の資料出典、メディアのライセンス、沙田での現地記録。','마조포의 자료 출처, 미디어 라이선스와 샤틴 현장 기록입니다.','Fuentes, licencias de medios y grabaciones de campo en Sha Tin para Ma Jiu Pao.'],
    ['JOUR460 專題紀錄','JOUR460 專題紀錄','JOUR460 project record','JOUR460 プロジェクト記録','JOUR460 프로젝트 기록','Registro del proyecto JOUR460'],
    ['每件媒體嘅來源同授權、資料出處，同埋小組沙田實拍紀錄。','各項媒體的來源與授權、資料出處，以及小組在沙田的實拍紀錄。','Media sources and licences, research references, and the team’s field recordings at Sha Tin.','各メディアの出典とライセンス、参考資料、チームによる沙田での現地記録。','미디어 출처와 라이선스, 참고 자료, 팀의 샤틴 현장 기록을 소개합니다.','Fuentes y licencias de medios, referencias y grabaciones del equipo en Sha Tin.'],
    ['媒體清單','媒體清單','Media inventory','メディア一覧','미디어 목록','Inventario de medios'],
    ['每完成一件，喺 assets/data.js 嘅 media 更新狀態同授權。','每完成一項素材，請於 assets/data.js 的 media 更新狀態與授權。','For each completed asset, update its status and licence in media in assets/data.js.','素材の完成ごとに、assets/data.js の media で状態とライセンスを更新します。','각 자료가 완성되면 assets/data.js의 media에서 상태와 라이선스를 업데이트합니다.','Al completar cada recurso, actualiza su estado y licencia en media, dentro de assets/data.js.'],
    ['編號','編號','ID','番号','번호','ID'],['內容','內容','Content','内容','내용','Contenido'],['類型','類型','Type','種類','유형','Tipo'],
    ['狀態／授權','狀態／授權','Status / licence','状態／ライセンス','상태 / 라이선스','Estado / licencia'],
    ['預覽用網絡參考素材清單（待替換）','預覽用網絡參考素材（待替換）','Online reference assets for preview (to be replaced)','プレビュー用の参考素材（差し替え予定）','미리 보기용 온라인 참고 자료 (교체 예정)','Recursos de referencia para la vista previa (pendientes de sustituir)'],
    ['以下素材均屬開放授權（Wikimedia Commons CC／公有領域），存放於','以下素材採用開放授權（Wikimedia Commons CC／公有領域），存放於','These assets have open licences (Wikimedia Commons CC / public domain) and are stored in','以下はオープンライセンス素材（Wikimedia Commons CC／パブリックドメイン）です。保存先：','다음 자료는 개방형 라이선스(Wikimedia Commons CC / 퍼블릭 도메인)이며 저장 위치는','Estos recursos tienen licencias abiertas (Wikimedia Commons CC / dominio público) y se guardan en'],
    ['作視覺效果預覽；組員拍好自家素材後，直接喺','作視覺預覽；組員完成自製素材後，可於','for visual previews. Once the team has produced original media, replace the paths in','。プレビュー用であり、チームのオリジナル素材が完成したら、次のファイルでパスを変更します：','입니다. 시각적 미리 보기에 사용하며, 팀 자체 자료가 완성되면 다음 파일에서 경로를 바꿉니다:','para previsualizar el diseño. Cuando el equipo produzca sus propios materiales, cambia las rutas en'],
    ['替換路徑即可。','替換路徑。','to use the new files.','。','.','para usar los nuevos archivos.'],
    ['本地路徑','本機路徑','Local path','ローカルパス','로컬 경로','Ruta local'],['使用位置','使用位置','Used in','使用箇所','사용 위치','Uso'],['來源作品','來源作品','Source work','出典作品','원본 작품','Obra de origen'],['授權／備註','授權／備註','Licence / notes','ライセンス／注記','라이선스 / 비고','Licencia / notas'],['資料來源','資料來源','References','参考資料','참고 자료','Referencias'],['連結 ↗','連結 ↗','Link ↗','リンク ↗','링크 ↗','Enlace ↗']
  ];
  rows.push(
    ['馬照跑係 JOUR460 新聞系小組互動專題：由沙田馬場實地採風出發，帶年輕人同旅客讀懂香港跑馬文化。','馬照跑是 JOUR460 新聞系小組互動專題，從沙田馬場的實地採訪出發，帶領年輕人與旅客認識香港賽馬文化。','Ma Jiu Pao is an interactive JOUR460 journalism project. Drawing on fieldwork at Sha Tin, it introduces Hong Kong racing culture to young people and visitors.','馬照跑はJOUR460のジャーナリズム共同制作です。沙田での現地取材をもとに、若い世代や旅行者へ香港競馬の文化を紹介します。','마조포는 JOUR460 저널리즘 수업의 인터랙티브 공동 프로젝트입니다. 샤틴 현장 취재를 바탕으로 젊은 세대와 여행객에게 홍콩 경마 문화를 소개합니다.','Ma Jiu Pao es un proyecto interactivo de periodismo de JOUR460. A partir del trabajo de campo en Sha Tin, acerca la cultura hípica de Hong Kong a jóvenes y visitantes.'],
    ['JOUR460 · 香港樹仁大學新聞與傳播學系專題','JOUR460 · 香港樹仁大學新聞與傳播學系專題','JOUR460 · Journalism and Communication, Hong Kong Shue Yan University','JOUR460 · 香港樹仁大学ジャーナリズム・コミュニケーション学科','JOUR460 · 홍콩슈옌대학교 저널리즘·커뮤니케이션학과','JOUR460 · Periodismo y Comunicación, Universidad Hong Kong Shue Yan'],
    ['關於《馬照跑》','關於《馬照跑》','About Ma Jiu Pao','馬照跑について','마조포 소개','Acerca de Ma Jiu Pao'],
    ['專題緣起','專題緣起','Why we made this project','制作のきっかけ','프로젝트를 시작한 이유','El origen del proyecto'],
    ['「馬照跑、舞照跳」幾乎係每個香港人都聽過嘅一句話，但對唔少年輕一代同外地旅客嚟講，馬場仍然係一個「好似好近、又唔知點行入去」嘅地方——未入場就先被馬經術語同賭博標籤嚇退。','「馬照跑、舞照跳」是許多香港人耳熟能詳的話，但對不少年輕人與外地旅客而言，馬場看似近在身旁，卻不知如何踏出第一步。賽馬術語與賭博標籤，往往讓人在入場前便卻步。','Most Hongkongers know the saying “the horses will keep racing, the dancing will continue”. Yet many young people and visitors still find racecourses hard to approach. Racing jargon and the association with gambling can put them off before they even enter.','「競馬は続き、ダンスも続く」という言葉は香港で広く知られています。それでも、若い世代や旅行者には、競馬場が身近にありながら入りにくい場所と感じられることがあります。専門用語や賭博のイメージが、足を運ぶ前から壁になっているのです。','홍콩에서는 “경마도 춤도 계속된다”는 말이 널리 알려져 있습니다. 하지만 많은 젊은이와 여행객에게 경마장은 가까이 있어도 어떻게 들어가야 할지 모르는 곳입니다. 낯선 경마 용어와 도박의 이미지가 방문하기도 전에 장벽이 되곤 합니다.','En Hong Kong es muy conocido el dicho «los caballos seguirán corriendo y el baile continuará». Aun así, para muchos jóvenes y visitantes los hipódromos parecen cercanos pero poco accesibles. La jerga hípica y su asociación con las apuestas pueden disuadirlos antes de entrar.'],
    ['我哋想做嘅，唔係一份高高在上嘅百科全書，而係一張可以邊玩邊讀嘅入門紙：用六十秒零真錢教學賽睇懂獨贏與抽水，喺二十四顆名駒星空讀懂血統與本地騎練傳承，再親手整張入場卡，用十蚊港幣行入快活谷或者沙田馬場，聽一次真實嘅馬蹄聲。','我們希望製作一份可以邊玩邊讀的入門指南：透過六十秒、不涉及真錢的教學賽認識獨贏與抽水，在24位名駒與人物的關係星圖中探索血統及本地騎練傳承，再親手製作入場卡，以港幣10元走進跑馬地或沙田，聆聽真實的馬蹄聲。','We want to offer a guide you can read and play with: learn about Win bets and takeout in a sixty-second tutorial with no real money, explore pedigrees and local racing connections through 24 legends, then make a visit plan. For HK$10, step into Happy Valley or Sha Tin and hear the hoofbeats for yourself.','目指すのは、遊びながら読める入門ガイドです。実際のお金を使わない60秒のレッスンで単勝と控除を知り、24の名馬や人物の関係図から血統や香港の騎手・調教師のつながりをたどります。来場プランを作ったら、入場料10香港ドルでハッピーバレーや沙田へ。実際のひづめの音を聞いてみてください。','읽고 놀면서 배우는 입문 안내서를 만들고자 합니다. 실제 돈을 쓰지 않는 60초 학습 경주로 단승식과 공제를 이해하고, 명마와 인물 24개의 프로필을 담은 관계도에서 혈통과 홍콩 경마의 전통을 살펴보세요. 직접 방문 카드를 만든 뒤 입장료 10홍콩달러로 해피밸리나 샤틴을 찾아 실제 말발굽 소리를 들어 보세요.','Queremos ofrecer una guía para leer y jugar: aprender qué son una apuesta a ganador y las deducciones en una carrera de práctica de sesenta segundos sin dinero real; explorar pedigríes y vínculos entre 24 leyendas; y preparar una visita. Por 10 HK$, entra en Happy Valley o Sha Tin y escucha los cascos en persona.'],
    ['實地考察 FIELDWORK','實地考察','FIELDWORK','現地取材','현장 조사','TRABAJO DE CAMPO'],
    ['2026 年 12 月親赴沙田馬場拍攝公眾席入閘、沙圈綵衣、終點拱門衝線及歷史馬票展品，記錄真實馬場日常。','2026年12月到訪沙田馬場，拍攝公眾席入場、亮相圈綵衣、終點衝刺與歷史馬票展品，記錄馬場日常。','In December 2026, we visited Sha Tin to film the public entrance, parade-ring colours, the finish and historic betting tickets, documenting everyday life at the racecourse.','2026年12月に沙田競馬場を訪問。一般席への入場、パドックの勝負服、ゴール前の疾走、歴史的な馬券の展示を撮影し、競馬場の日常を記録しました。','2026년 12월 샤틴 경마장을 방문해 일반석 입장, 예시장의 기수복, 결승 장면과 옛 마권 전시물을 촬영하며 경마장의 일상을 기록했습니다.','En diciembre de 2026 visitamos Sha Tin para grabar el acceso del público, los colores del paddock, la llegada y los boletos hípicos históricos, documentando la vida cotidiana del hipódromo.'],
    ['編輯立場 EDITORIAL NOTE','編輯立場','EDITORIAL NOTE','編集方針','편집 방침','NOTA EDITORIAL'],
    ['本專題僅作香港跑馬文化與歷史介紹，不提供任何投注服務；遊戲純用免費虛擬籌碼，鼓勵理性觀賽。','本專題僅介紹香港賽馬文化與歷史，不提供投注服務。遊戲僅使用免費虛擬籌碼，並鼓勵理性觀賽。','This project introduces Hong Kong racing culture and history. It offers no betting services; games use free virtual chips. We encourage responsible enjoyment of racing.','香港競馬の文化と歴史を紹介する企画です。馬券の販売は行わず、ゲームには無料の仮想チップだけを使用します。節度を持った観戦を大切にしています。','홍콩 경마 문화와 역사를 소개하는 프로젝트입니다. 베팅 서비스는 제공하지 않으며 게임은 무료 가상 칩만 사용합니다. 절제 있는 관람을 권장합니다.','Este proyecto presenta la cultura y la historia hípicas de Hong Kong. No ofrece apuestas; los juegos utilizan fichas virtuales gratuitas. Promovemos una afición responsable.'],
    ['沙田馬場實地採風紀實','沙田馬場實地採訪紀錄','Field notes from Sha Tin Racecourse','沙田競馬場の現地取材記録','샤틴 경마장 현장 취재 기록','Crónica de campo desde Sha Tin'],
    ['FIG. 01 · 17s 原聲實錄','圖01 · 17秒現場原聲','FIG. 01 · 17s with original audio','映像01 · 17秒・現地音声','영상 01 · 17초 현장 원음','FIG. 01 · 17 s con sonido original'],
    ['沙田終點拱門最後直路衝刺','沙田終點拱門前的最後衝刺','The final sprint at Sha Tin’s finish arch','沙田のゴールアーチへ向かう最後の疾走','샤틴 결승 아치 앞 마지막 질주','El esprint final bajo el arco de Sha Tin'],
    ['由大屏幕追影搖鏡至馬群穿過黃色「沙田馬場」終點拱門與計時牌，完整保留現場觀眾粵語歡呼聲。','鏡頭由大螢幕移向馬群穿越黃色「沙田馬場」終點拱門與計時牌的畫面，保留現場觀眾的粵語歡呼聲。','The camera pans from the big screen to the field passing Sha Tin’s yellow finish arch and timing board, preserving the crowd’s Cantonese cheers.','大型スクリーンから、沙田の黄色いゴールアーチと時計表示を通過する馬群へ。観客の広東語の歓声もそのまま収録しています。','대형 화면에서 샤틴의 노란 결승 아치와 전광시계를 지나는 말들로 카메라가 이동하며 관객의 광둥어 환호를 그대로 담았습니다.','La cámara pasa de la gran pantalla a los caballos bajo el arco amarillo y el cronómetro de Sha Tin, conservando los vítores en cantonés del público.'],
    ['FIG. 02 · 37s 沙圈實拍','圖02 · 37秒亮相圈實拍','FIG. 02 · 37s in the parade ring','映像02 · パドックの37秒','영상 02 · 예시장 37초','FIG. 02 · 37 s en el paddock'],
    ['騎師著綵衣上馬亮相與現場廣播','騎師身穿綵衣上馬亮相與現場廣播','Jockeys mount in racing colours, with the live announcements','勝負服姿の騎手の騎乗と場内放送','기수복을 입고 말에 오르는 기수들과 현장 방송','Jockeys montando con sus colores y anuncios por megafonía'],
    ['FIG. 03 · 7s 紫霞黃昏','圖03 · 7秒黃昏景色','FIG. 03 · 7s of twilight','映像03 · 夕暮れの7秒','영상 03 · 노을 풍경 7초','FIG. 03 · 7 s al atardecer'],
    ['沙田草地黃昏奔騰與巨型大屏幕','沙田草地的黃昏奔馳與大型螢幕','Twilight gallops on Sha Tin’s turf beside the big screen','夕暮れの沙田の芝コースと大型スクリーン','샤틴 잔디 코스의 황혼 질주와 대형 화면','Galope al atardecer en el césped de Sha Tin y su gran pantalla'],
    ['沙田馬場香港馬王榮譽牆實拍','沙田馬場香港馬王榮譽牆照片','Photo of Sha Tin’s Hong Kong Horse of the Year wall','沙田競馬場の香港年度代表馬の壁画','샤틴 경마장의 홍콩 올해의 말 기념 벽 사진','Fotografía del mural del Caballo del Año de Hong Kong en Sha Tin'],
    ['FIG. 04 · 榮譽牆','圖04 · 榮譽牆','FIG. 04 · Champions wall','写真04 · 名馬の壁画','사진 04 · 명마 기념 벽','FIG. 04 · Mural de campeones'],
    ['香港馬王 2013–2024 彩繪牆','香港馬王2013–2024彩繪牆','Hong Kong Horse of the Year mural, 2013–2024','2013–2024年の香港年度代表馬の壁画','2013–2024 홍콩 올해의 말 벽화','Mural del Caballo del Año de Hong Kong, 2013–2024'],
    ['沙田馬場精英大師銅像實拍','沙田馬場精英大師銅像照片','Photo of the Silent Witness bronze statue at Sha Tin','沙田競馬場のサイレントウィットネスの銅像','샤틴 경마장의 사일런트 위트니스 동상 사진','Fotografía de la estatua de bronce de Silent Witness en Sha Tin'],
    ['FIG. 05 · 馬場地標','圖05 · 馬場地標','FIG. 05 · Racecourse landmark','写真05 · 競馬場のランドマーク','사진 05 · 경마장 명소','FIG. 05 · Emblema del hipódromo'],
    ['「精英大師」一比一銅像','「精英大師」等身銅像','Life-size bronze statue of Silent Witness','サイレントウィットネスの等身大の銅像','실물 크기의 사일런트 위트니스 동상','Estatua de bronce de Silent Witness a tamaño natural'],
    ['1977年最後馬票展櫃實拍','1977年最後馬票的展示櫃照片','Display case showing the final 1977 sweepstake ticket','1977年の最後の抽選式馬券を展示するケース','1977년 마지막 추첨식 마권 전시함 사진','Vitrina con el último boleto de sorteo hípico de 1977'],
    ['FIG. 06 · 歷史展品','圖06 · 歷史展品','FIG. 06 · Historical exhibit','写真06 · 歴史資料','사진 06 · 역사 전시물','FIG. 06 · Pieza histórica'],
    ['1977 年「最後馬票」真品','1977年「最後馬票」真品','An original “final sweepstake ticket” from 1977','1977年の「最後の抽選式馬券」の実物','1977년 마지막 추첨식 마권 실물','Un «último boleto de sorteo hípico» original de 1977'],
    ['馬照跑香港跑馬文化概念商店：訂製專屬綵衣 T 恤、帆布袋、冷知識明信片與琺瑯襟章。課堂專題概念商品，唔設真實收費。','馬照跑的香港賽馬文化概念商店：綵衣圖案T恤、帆布袋、知識明信片與琺瑯襟章。僅作課堂概念展示，不會收費。','A Hong Kong racing culture concept shop: customise racing-colour T-shirts, tote bags, trivia postcards and enamel pins. A classroom design project with no real charges.','香港競馬文化のコンセプトショップ。勝負服柄Tシャツ、トートバッグ、豆知識ポストカード、ピンバッジを紹介。授業のデザイン企画で、料金は発生しません。','홍콩 경마 문화 콘셉트 숍입니다. 기수복 디자인 티셔츠, 에코백, 상식 엽서와 에나멜 배지를 꾸며 보세요. 수업용 디자인 프로젝트이며 실제 결제는 없습니다.','Tienda conceptual de cultura hípica de Hong Kong: camisetas con colores de carrera, bolsas, postales y pines. Un proyecto de clase sin cobros reales.'],
    ['純色','純色','Solid','無地','단색','Liso'],['橫間','橫條紋','Horizontal stripes','横縞','가로 줄무늬','Rayas horizontales'],['直間','直條紋','Vertical stripes','縦縞','세로 줄무늬','Rayas verticales'],['菱形','菱形','Diamonds','ひし形','마름모','Rombos'],['十字','十字','Cross','十字','십자','Cruz'],
    ['可自訂綵衣','可自訂綵衣圖案','Custom racing colours','勝負服柄をカスタマイズ','기수복 디자인 맞춤 제작','Colores de carrera personalizables'],
    ['260g 重磅純棉 · S–XL','260g重磅純棉 · S–XL','260g heavyweight cotton · S–XL','260g厚手コットン · S–XL','260g 두꺼운 순면 · S–XL','Algodón grueso de 260 g · S–XL'],
    ['同步綵衣','同步綵衣設計','Matching racing colours','同じ勝負服柄','기수복 디자인 연동','Colores de carrera a juego'],
    ['12oz 厚帆布 · 可放 14" 筆電','12oz厚帆布 · 可放14吋筆電','12oz canvas · Fits a 14-inch laptop','12ozキャンバス · 14インチPC対応','12oz 캔버스 · 14인치 노트북 수납','Lona de 12 oz · Para portátil de 14 pulgadas'],
    ['20 張盒裝','20張盒裝','Box of 20 cards','20枚入りボックス','20장 상자 세트','Caja de 20 tarjetas'],
    ['特種美術紙 · 燙金封套','美術紙 · 燙金封套','Art paper · Gold-foil sleeve','アート紙 · 箔押しケース','아트지 · 금박 케이스','Papel artístico · Funda con estampado dorado'],
    ['防水啞面','防水霧面','Water-resistant matte finish','耐水マット仕上げ','방수 무광 마감','Acabado mate resistente al agua'],
    ['8 號馬布＋快活谷徽章套裝','8號馬布與快活谷徽章套裝','No. 8 saddlecloth and Happy Valley badge set','8番ゼッケンとハッピーバレーのバッジセット','8번 안장 번호와 해피밸리 배지 세트','Set de dorsal n.º 8 y emblema de Happy Valley'],
    ['金屬烤漆','金屬烤漆','Enamelled metal','エナメル仕上げの金属','에나멜 코팅 금속','Metal esmaltado'],
    ['合金鍍金邊 · 幸運號碼布','合金鍍金邊 · 幸運號碼布圖案','Alloy with gold-plated edge · Lucky saddlecloth number','金メッキ縁の合金 · ラッキーナンバーのゼッケン','금도금 테두리 합금 · 행운의 안장 번호','Aleación con borde dorado · Dorsal de la suerte'],
    ['集卡免費','集卡免費解鎖','Free with your card collection','カード収集で無料入手','카드를 모아 무료로 받기','Gratis al reunir tarjetas'],
    ['1080×2340 高清手機桌布','1080×2340高畫質手機桌布','1080×2340 high-resolution phone wallpaper','1080×2340 高画質スマホ壁紙','1080×2340 고해상도 휴대폰 배경화면','Fondo de móvil de alta resolución, 1080×2340'],
    ['你設計嘅綵衣 T 恤預覽','你設計的綵衣圖案T恤預覽','Preview of your racing-colour T-shirt','デザインした勝負服柄Tシャツのプレビュー','직접 꾸민 기수복 디자인 티셔츠 미리 보기','Vista previa de tu camiseta con colores de carrera'],
    ['已收藏想要','已加入願望清單','On your wishlist','ほしいものに追加済み','위시리스트에 저장됨','En tu lista de deseos'],['標記想要','加入願望清單','Add to wishlist','ほしいものに追加','위시리스트에 추가','Añadir a deseos'],['免費解鎖','免費解鎖','Unlock for free','無料で入手','무료로 잠금 해제','Desbloquear gratis'],['去集卡解鎖 →','集卡解鎖 →','Collect cards to unlock →','カードを集めて入手 →','카드를 모아 잠금 해제 →','Reúne tarjetas para desbloquear →'],
    ['已從心願單移除','已從願望清單移除','Removed from your wishlist','ほしいものから削除しました','위시리스트에서 삭제했습니다','Eliminado de tu lista de deseos'],['已標記為「想要」♥','已加入願望清單 ♥','Added to your wishlist ♥','ほしいものに追加しました ♥','위시리스트에 추가했습니다 ♥','Añadido a tu lista de deseos ♥'],
    ['購物袋暫時空置，揀件香港跑馬文化概念單品放入嚟試試！','購物袋暫無商品，歡迎加入香港賽馬文化概念商品試用！','Your bag is empty. Try adding a Hong Kong racing-inspired design!','バッグは空です。香港競馬をテーマにしたデザインを追加してみましょう。','장바구니가 비어 있습니다. 홍콩 경마 문화에서 영감을 얻은 디자인을 담아 보세요!','Tu bolsa está vacía. ¡Prueba a añadir un diseño inspirado en la hípica de Hong Kong!'],
    ['減少數量','減少數量','Decrease quantity','数量を減らす','수량 줄이기','Reducir cantidad'],['增加數量','增加數量','Increase quantity','数量を増やす','수량 늘리기','Aumentar cantidad'],['移除','移除','Remove','削除','삭제','Eliminar'],
    ['綵衣已同步到「落場」遊戲！','綵衣設計已同步至教學賽！','Your colours are now synced to the racing game!','勝負服のデザインをレースゲームに反映しました！','기수복 디자인을 경주 게임에 반영했습니다!','¡Tus colores ya están sincronizados con el juego de carreras!'],
    ['概念訂單總計','概念訂單總額','Concept order total','コンセプト注文の合計','콘셉트 주문 합계','Total del pedido conceptual'],
    ['打開購物袋','開啟購物袋','Open shopping bag','バッグを開く','장바구니 열기','Abrir bolsa'],['關閉購物袋','關閉購物袋','Close shopping bag','バッグを閉じる','장바구니 닫기','Cerrar bolsa'],['商品分類','商品分類','Product categories','商品カテゴリー','상품 분류','Categorías de productos'],
    ['呢啲係 JOUR460 課堂專題嘅概念商品，','這些是JOUR460課堂專題的概念商品，','These are concept products for a JOUR460 class project. ','JOUR460の授業向けコンセプト商品です。','JOUR460 수업 프로젝트의 콘셉트 상품입니다. ','Son productos conceptuales de un proyecto de clase de JOUR460. '],
    ['不會收取任何費用','不會收取任何費用','No payment is taken','料金は発生しません','요금이 청구되지 않습니다','No se cobra ningún importe'],
    ['，亦無收集付款或送貨地址資料。','，亦不收集付款或送貨地址資料。',', and no payment details or delivery address are collected.','。決済情報や配送先住所も収集しません。',', 결제 정보나 배송 주소도 수집하지 않습니다.',' ni se recogen datos de pago o direcciones de envío.'],
    ['我哋已記低你心儀嘅款式，作為香港跑馬文化周邊設計嘅興趣統計。','你的喜好已記錄於本機，用於概念商品的興趣統計。','Your preferences have been recorded on this device for the concept-product interest tally.','コンセプト商品の関心度集計用に、この端末で好みのデザインを記録しました。','콘셉트 상품의 관심도 집계를 위해 선호 디자인을 이 기기에 기록했습니다.','Tus preferencias se han guardado en este dispositivo para el recuento de interés en los diseños conceptuales.'],
    ['自訂馬主綵衣重磅 T 恤','自訂馬主綵衣圖案重磅T恤','Custom racing-colour heavyweight cotton T-shirt','カスタム勝負服柄・厚手コットンTシャツ','맞춤 기수복 디자인 두꺼운 면 티셔츠','Camiseta de algodón grueso con colores de carrera personalizados'],
    ['綵衣帆布袋','綵衣圖案帆布袋','Racing-colour canvas tote','勝負服柄キャンバストート','기수복 디자인 캔버스 에코백','Bolsa de lona con colores de carrera'],
    ['前往模擬結帳 →','前往模擬結帳 →','Go to simulated checkout →','模擬購入へ →','모의 결제로 이동 →','Ir al pago simulado →']
  );
  rows.push(
    ['每日一貼','每日一貼','Daily racing trivia','今日の競馬豆知識','오늘의 경마 상식','Curiosidades hípicas del día'],
    ['每日一貼｜馬照跑','每日一貼｜馬照跑','Daily racing trivia | Ma Jiu Pao','今日の競馬豆知識｜馬照跑','오늘의 경마 상식 | 마조포','Curiosidades hípicas del día | Ma Jiu Pao'],
    ['入場指南','入場指南','Visit guide','来場ガイド','방문 안내','Guía de visita'],
    ['馬場星空','馬場星空','Racing Galaxy','競馬の星空','경마의 별자리','Galaxia hípica'],
    ['馬場小舖','馬場小舖','Concept shop','コンセプトショップ','콘셉트 숍','Tienda conceptual'],
    ['綵衣 T 恤','綵衣圖案T恤','Racing-colour T-shirt','勝負服柄Tシャツ','기수복 디자인 티셔츠','Camiseta con colores de carrera'],
    ['尺碼','尺碼','Size','サイズ','사이즈','Talla'],
    ['100 以內','100以內','HK$100 or less','HK$100以下','HK$100 이하','100 HK$ o menos'],
    ['200 以上','200以上','HK$200 or more','HK$200以上','HK$200 이상','200 HK$ o más'],
    ['我係旅客（持旅遊證件）','我是旅客（持旅遊證件）','I am a visitor (with a travel document)','旅行者（渡航書類を持参）','여행객입니다 (여행 서류 지참)','Soy visitante (con documento de viaje)']
  );
  rows.push(
    ['自製入場卡','製作入場計劃卡','Make a visit plan','来場プランを作成','나만의 방문 계획 만들기','Crea un plan de visita'],
    ['整一張屬於你嘅入場卡。','製作屬於你的入場計劃卡。','Make your own visit plan.','自分だけの来場プランを作成。','나만의 경마장 방문 계획을 만들어 보세요.','Crea tu propio plan de visita.'],
    ['更新入場卡','更新入場計劃卡','Update visit plan','来場プランを更新','방문 계획 업데이트','Actualizar plan de visita'],
    ['30 秒整你嘅入場卡 →','30秒製作你的入場計劃卡 →','Make your visit plan in 30 seconds →','30秒で来場プランを作成 →','30초 만에 방문 계획 만들기 →','Crea tu plan de visita en 30 segundos →'],
    ['入場指南：整你嘅入場卡｜馬照跑','入場指南：製作入場計劃卡｜馬照跑','Visit guide: make your visit plan | Ma Jiu Pao','来場ガイド：来場プランを作成｜馬照跑','방문 안내: 나만의 방문 계획 | 마조포','Guía de visita: crea tu plan | Ma Jiu Pao'],
    ['即時生成快活谷入場卡 · PNG & 日曆','即時製作跑馬地入場計劃卡 · PNG及日曆','Create a Happy Valley visit plan · PNG & calendar','ハッピーバレーの来場プランを作成 · PNG・カレンダー','해피밸리 방문 계획 만들기 · PNG 및 캘린더','Crea un plan de visita a Happy Valley · PNG y calendario'],
    ['、','、',', ','、',', ',', '],['。','。','.','。','.','.']
  );
  const copy=new Map(rows.map(row=>[row[0].trim().replace(/\s+/g,' '),row]));
  function translate(raw,lang){
    if(raw==null||lang==='zh-HK')return raw;
    const source=String(raw),key=source.trim().replace(/\s+/g,' '),row=copy.get(key);
    if(row){const value=lang==='zh-CN'?P.toCN(row[1]):row[index[lang]];return value===undefined?raw:source.replace(source.trim(),value);}
    const choose = variants => lang==='zh-CN'?P.toCN(variants[0]):variants[({'zh-TW':0,en:1,ja:2,ko:3,es:4})[lang]];
    let m;
    if((m=key.match(/^\/\s*(\d+)\s*課$/)))return choose([`／ ${m[1]} 課`,`/ ${m[1]} lessons`,`／ ${m[1]}レッスン`,`/ ${m[1]}개 수업`,`/ ${m[1]} lecciones`]);
    if((m=key.match(/^顏色\s*(#[\da-f]{6})$/i)))return choose([`顏色 ${m[1]}`,`Colour ${m[1]}`,`色 ${m[1]}`,`색상 ${m[1]}`,`Color ${m[1]}`]);
    if((m=key.match(/^尺碼 (\S+)(?: · 自訂綵衣（(.+)）)?$/))){
      const size=choose([`尺碼 ${m[1]}`,`Size ${m[1]}`,`サイズ ${m[1]}`,`사이즈 ${m[1]}`,`Talla ${m[1]}`]);
      return size+(m[2]?' · '+translate(`自訂綵衣（${m[2]}）`,lang):'');
    }
    if((m=key.match(/^自訂綵衣（(.+)）$/))){const pattern=translate(m[1],lang);return choose([`自訂綵衣（${pattern}）`,`Custom colours (${pattern})`,`カスタム勝負服柄（${pattern}）`,`맞춤 기수복 디자인 (${pattern})`,`Colores personalizados (${pattern})`]);}
    if((m=key.match(/^加入購物袋 · HK\$(\d+)$/)))return choose([`加入購物袋 · HK$${m[1]}`,`Add to bag · HK$${m[1]}`,`バッグに追加 · HK$${m[1]}`,`장바구니에 담기 · HK$${m[1]}`,`Añadir a la bolsa · HK$${m[1]}`]);
    if((m=key.match(/^(.+?)\s*(\([SMLX]+\))? × (\d+)$/)))return `${translate(m[1],lang)}${m[2]?' '+m[2]:''} × ${m[3]}`;
    if((m=key.match(/^刪除：(.*)$/)))return `${translate('刪除',lang)}: ${translate(m[1],lang)}`;
    if((m=key.match(/^(名駒|騎師|練馬師|馬)：(.+)$/)))return `${translate(m[1],lang)}: ${translate(m[2],lang)}`;
    return previous(raw,lang);
  }
  P.translateText=translate;
  P.siteCopy=copy;
})();
