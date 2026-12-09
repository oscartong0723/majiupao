/* Structured records from the existing star profiles. These translations retain
   the source claims; they are not a separate verification or update of records. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS;
  if (!packs || typeof packs.translateText !== 'function') return;
  const original = packs.translateText;
  const langs = ['en', 'ja', 'ko', 'es'];
  const nodes = window.MJP?.stars?.nodes || [];
  const byId = Object.fromEntries(nodes.map(node => [node.id, node]));
  const copy = {
    // Full era lines retain both dates and the profile's editorial description.
    '1970–80 年代': ['1970s–80s', '1970〜80年代', '1970~80년대', 'Años 1970–80'],
    '1970–80 年代 · 11 屆冠軍': ['1970s–80s · 11 championship titles', '1970〜80年代 · 11度の王者', '1970~80년대 · 11회 챔피언', 'Años 1970–80 · 11 títulos'],
    '1990 年代': ['1990s', '1990年代', '1990년대', 'Años 1990'],
    '1990–2000 年代 · 練馬奇才': ['1990s–2000s · A gifted trainer', '1990〜2000年代 · 天才調教師', '1990~2000년대 · 천재 조교사', 'Años 1990–2000 · Talento del entrenamiento'],
    '1999–2000 年代': ['1999 through the 2000s', '1999年〜2000年代', '1999년~2000년대', 'De 1999 a los años 2000'],
    '見習騎師 → 冠軍練馬師': ['Apprentice jockey → Champion trainer', '見習騎手 → リーディングトレーナー', '견습 기수 → 챔피언 조교사', 'Aprendiz de jinete → Entrenador campeón'],
    '2000 年代': ['2000s', '2000年代', '2000년대', 'Años 2000'],
    '南非名將 · 港馬常客': ['South African star · A Hong Kong regular', '南アフリカの名手 · 香港で活躍', '남아공 명기수 · 홍콩에서 활약', 'Figura sudafricana · Habitual de Hong Kong'],
    '2000–10 年代 · 南非名帥': ['2000s–10s · Leading South African trainer', '2000〜10年代 · 南アフリカの名調教師', '2000~10년대 · 남아공 명조교사', 'Años 2000–10 · Gran entrenador sudafricano'],
    '十三少 · 騎師轉練馬師': ['“Thirteen” · From jockey to trainer', '「十三少」· 騎手から調教師へ', '‘13연패의 주인공’ · 기수에서 조교사로', '«Trece» · De jinete a entrenador'],
    '大摩 · 7 屆冠軍練馬師': ['John Moore · Seven-time champion trainer', 'ジョン・ムーア · 調教師首位7回', '존 무어 · 7회 챔피언 조교사', 'John Moore · Siete veces entrenador campeón'],
    '2010 年代': ['2010s', '2010年代', '2010년대', 'Años 2010'],
    '雷神 · 單季 170 勝': ['“Thunder God” / “Magic Man” · 170 wins in one season', '「雷神」· 1シーズン170勝', '‘뇌신’(매직맨) · 한 시즌 170승', '«Dios del Trueno» / «Magic Man» · 170 victorias en una temporada'],
    '2010–20 年代': ['2010s–20s', '2010〜20年代', '2010~20년대', 'Años 2010–20'],
    '香港土生土長華人騎師': ['Hong Kong-born Chinese jockey', '香港生まれ・香港育ちの華人騎手', '홍콩에서 나고 자란 중국계 기수', 'Jinete chino nacido y criado en Hong Kong'],
    '澳洲籍多屆香港冠軍騎師': ['Australian jockey · Multiple Hong Kong titles', '香港で何度も首位に立つオーストラリア人騎手', '여러 차례 홍콩 챔피언에 오른 호주 기수', 'Jinete australiano · Múltiples títulos en Hong Kong'],
    '兩屆冠軍 · 嘉應高昇幕後': ['Two-time champion · Trainer of {kr}', '2度の王者 · {kr}の調教師', '2회 챔피언 · {kr}의 조교사', 'Bicampeón · Entrenador de {kr}'],
    '2020 年代 · 新世代短途王': ['2020s · A new generation sprint champion', '2020年代 · 新世代のスプリント王', '2020년대 · 차세대 단거리 챔피언', 'Años 2020 · Campeón de una nueva generación de velocistas'],
    '馬房起家 · 遠征名帥': ['From the stables · A trainer with global success', '厩舎からの叩き上げ · 海外遠征の名調教師', '마방에서 출발 · 해외 원정의 명조교사', 'De las cuadras al éxito internacional'],
    '2020 年代': ['2020s', '2020年代', '2020년대', 'Años 2020'],
    '紐西蘭籍世界頂級騎師': ['World-class jockey from New Zealand', 'ニュージーランド出身の世界的名騎手', '뉴질랜드 출신 세계 정상급 기수', 'Jinete neozelandés de élite mundial'],

    // Statistic values and labels are separate text nodes in the profile.
    '香港馬王': ['Hong Kong Horse of the Year', '香港年度代表馬', '홍콩 올해의 말', 'Caballo del Año de Hong Kong'],
    '頭馬紀錄': ['Winning record', '勝利記録', '우승 기록', 'Registro de victorias'],
    '首代': ['First generation', '初期の名馬', '초기 세대', 'Primera generación'],
    '殿堂馬王': ['Iconic champion', '伝説の年度代表馬', '전설적인 챔피언', 'Campeón legendario'],
    '冠軍練馬師': ['Champion trainer', 'リーディングトレーナー', '챔피언 조교사', 'Entrenador campeón'],
    '殿堂級': ['Legendary', '殿堂級', '전설적 위상', 'Legendario'],
    '澳洲來港名帥': ['Leading trainer from Australia', '豪州から来た名調教師', '호주 출신 명조교사', 'Gran entrenador llegado de Australia'],
    '父子檔': ['Father and son', '父子の系譜', '부자의 계보', 'Padre e hijo'],
    '大摩之父': ['Father of John Moore', 'ジョン・ムーアの父', '존 무어의 아버지', 'Padre de John Moore'],
    '唯一': ['The only one', '唯一', '유일', 'El único'],
    '香港三冠王': ['Hong Kong Triple Crown winner', '香港三冠馬', '홍콩 삼관마', 'Ganador de la Triple Corona de Hong Kong'],
    '經典名駒': ['An enduring champion', '時代を代表する名馬', '시대를 대표하는 명마', 'Un campeón emblemático'],
    '遠征先鋒': ['Overseas pioneer', '海外遠征の先駆者', '해외 원정의 선구자', 'Pionero internacional'],
    '攻克日本 G1': ['Conquered a Japanese G1', '日本G1を制覇', '일본 G1 정복', 'Conquistó un G1 japonés'],
    '名駒搖籃': ['Maker of champions', '名馬を育てた厩舎', '명마를 길러낸 마방', 'Cuna de campeones'],
    '靚蝦王幕後': ['Trainer of {iw}', '{iw}の調教師', '{iw}의 조교사', 'Entrenador de {iw}'],
    '史上首匹': ['First ever', '史上初', '역대 최초', 'El primero'],
    '海外 G1 冠軍': ['Overseas G1 winner', '海外G1優勝馬', '해외 G1 우승마', 'Ganador de G1 en el extranjero'],
    '日本安田紀念': ['Yasuda Kinen, Japan', '日本・安田記念', '일본 야스다 기념', 'Yasuda Kinen, Japón'],
    '冠軍騎師': ['Champion jockey', 'リーディングジョッキー', '챔피언 기수', 'Jinete campeón'],
    '首屆見習生': ['First apprentice intake', '第1期の見習騎手', '견습 기수 1기', 'Primera promoción de aprendices'],
    '17 連勝': ['17 straight wins', '17連勝', '17연승', '17 victorias seguidas'],
    '不敗神話': ['An unbeaten legend', '無敗の伝説', '무패의 전설', 'Una leyenda invicta'],
    '短途三冠': ['Sprint Triple Crown', 'スプリント三冠', '단거리 삼관', 'Triple Corona de velocidad'],
    '03/04 季': ['2003/04 season', '2003/04シーズン', '2003/04 시즌', 'Temporada 2003/04'],
    '17 戰全勝': ['17 wins from 17', '17戦17勝', '17전 전승', '17 victorias en 17 salidas'],
    '策騎精英大師': ['Rider of {sw}', '{sw}の主戦騎手', '{sw}의 기수', 'Jinete de {sw}'],
    '逾 650 勝': ['650+ wins', '650勝超', '650승 이상', 'Más de 650 victorias'],
    '香港頭馬': ['Wins in Hong Kong', '香港での勝利', '홍콩 우승', 'Victorias en Hong Kong'],
    '長期搭檔': ['Longstanding partnership', '長年のコンビ', '오랜 파트너', 'Compañeros de larga trayectoria'],
    '人馬合一': ['Horse and rider as one', '人馬一体', '말과 기수의 일체감', 'Caballo y jinete al unísono'],
    '杜拜封王': ['Victory in Dubai', 'ドバイで戴冠', '두바이 제패', 'Triunfo en Dubái'],
    '司馬經典賽': ['Dubai Sheema Classic', 'ドバイシーマクラシック', '두바이 시마 클래식', 'Dubai Sheema Classic'],
    '爪皇凌雨': ['Vengeance of Rain', 'ヴェンジェンスオブレイン', '벤전스 오브 레인', 'Vengeance of Rain'],
    '世界巡迴冠軍': ['World Racing Series champion', 'ワールドレーシングシリーズ総合優勝', '월드 레이싱 시리즈 종합 우승', 'Campeón de la World Racing Series'],
    '南非冠軍': ['South African champion', '南アフリカの王者', '남아공 챔피언', 'Campeón sudafricano'],
    '練馬世家': ['A family of trainers', '調教師の名門一族', '조교사 명문가', 'Una familia de entrenadores'],
    '杜拜 G1': ['Dubai G1', 'ドバイG1', '두바이 G1', 'G1 de Dubái'],
    '世界總冠軍': ['Overall world champion', '世界総合王者', '세계 종합 챔피언', 'Campeón mundial absoluto'],
    '2005 巡迴賽': ['2005 World Racing Series', '2005年ワールドレーシングシリーズ', '2005 월드 레이싱 시리즈', 'World Racing Series de 2005'],
    '13 連霸': ['13 consecutive titles', '13年連続首位', '13연패', '13 títulos consecutivos'],
    '香港冠軍騎師': ['Hong Kong champion jockey', '香港リーディングジョッキー', '홍콩 챔피언 기수', 'Jinete campeón de Hong Kong'],
    '歷史級紀錄': ['A historic record', '歴史的記録', '역사적 기록', 'Un registro histórico'],
    '轉任練馬師': ['Became a trainer', '調教師へ転身', '조교사로 전향', 'Pasó a ser entrenador'],
    '港史紀錄': ['Hong Kong record', '香港史上の記録', '홍콩 역대 기록', 'Récord de Hong Kong'],
    '大賽王': ['Big-race master', '大レースの名手', '큰 경주의 강자', 'Maestro de las grandes carreras'],
    '步步友／美麗傳承': ['{aq} / {bt}', '{aq}／{bt}', '{aq} / {bt}', '{aq} / {bt}'],
    '127 分': ['127 rating', 'レーティング127', '레이팅 127', 'Valoración de 127'],
    '港馬評分高峰': ['Peak rating for a Hong Kong horse', '香港馬のレーティング最高峰', '홍콩 경주마 최고 수준의 레이팅', 'Valoración máxima de un caballo de Hong Kong'],
    '巨無霸': ['A giant', '巨漢', '거구', 'Un gigante'],
    '體重逾千三磅': ['Weighed over 1,300 lb', '馬体重1,300ポンド超', '체중 1,300파운드 이상', 'Más de 1.300 libras de peso'],
    '單季港史紀錄': ['Hong Kong single-season record', '香港のシーズン最多勝記録', '홍콩 한 시즌 최다승 기록', 'Récord de Hong Kong en una temporada'],
    '單日 8 勝': ['8 wins in one day', '1日8勝', '하루 8승', '8 victorias en un día'],
    '沙田神蹟': ['A Sha Tin feat', 'シャティンの偉業', '샤틴에서 이룬 위업', 'Hazaña en Sha Tin'],
    '10 連勝': ['10 straight wins', '10連勝', '10연승', '10 victorias seguidas'],
    '一哩王者': ['Mile champion', 'マイル王', '마일 챔피언', 'Campeón de la milla'],
    '8 項 G1': ['8 G1 wins', 'G1・8勝', 'G1 8승', '8 victorias de G1'],
    '大賽專家': ['Big-race specialist', '大レースのスペシャリスト', '큰 경주 전문가', 'Especialista en grandes carreras'],
    '訓練金鎗六十': ['Trainer of {gs}', '{gs}を育成', '{gs}의 조교사', 'Entrenador de {gs}'],
    '穩紮穩打': ['Steady and methodical', '着実な積み重ね', '꾸준하고 체계적인', 'Constante y metódico'],
    '馬房管理': ['Stable management', '厩舎運営', '마방 관리', 'Gestión de la cuadra'],
    '26 場': ['26 wins', '26勝', '26승', '26 victorias'],
    '香港頭馬紀錄': ['Hong Kong win record', '香港の勝利記録', '홍콩 우승 기록', 'Registro de victorias en Hong Kong'],
    '10 項': ['10 wins', '10勝', '10승', '10 victorias'],
    '一級賽冠軍': ['Group 1 victories', 'G1優勝', 'G1 우승', 'Victorias de Grupo 1'],
    '告東尼獎': ['Tony Cruz Award', 'トニー・クルーズ賞', '토니 크루즈 상', 'Premio Tony Cruz'],
    '國際騎師冠軍': ['International Jockeys’ Championship', 'インターナショナルジョッキーズチャンピオンシップ優勝', '국제 기수 챔피언십 우승', 'Campeón del International Jockeys’ Championship'],
    '本地出身': ['Homegrown', '香港育ち', '홍콩 출신', 'Formado en Hong Kong'],
    '華人代表': ['A leading Chinese jockey', '華人騎手の代表格', '중국계 기수의 대표주자', 'Referente de los jinetes chinos'],
    '多屆': ['Multiple titles', '複数回', '여러 차례', 'Múltiples títulos'],
    '破紀錄': ['Record-breaking', '記録更新', '기록 경신', 'Récord batido'],
    '香港頭馬王': ['Hong Kong’s leading winner', '香港最多勝の名手', '홍콩 최다승 기수', 'Líder de victorias en Hong Kong'],
    '大賽常勝': ['Success in major races', '大レースで重ねる勝利', '큰 경주에서 거듭된 우승', 'Éxitos en grandes carreras'],
    '美麗傳承／嘉應高昇': ['{bt} / {kr}', '{bt}／{kr}', '{bt} / {kr}', '{bt} / {kr}'],
    '香港冠軍練馬師': ['Hong Kong champion trainer', '香港リーディングトレーナー', '홍콩 챔피언 조교사', 'Entrenador campeón de Hong Kong'],
    '兩度來港': ['Two Hong Kong stints', '2度の香港滞在', '두 차례 홍콩 활동', 'Dos etapas en Hong Kong'],
    '澳洲殿堂名帥': ['Australian Hall of Fame trainer', '豪州殿堂入り調教師', '호주 명예의 전당 조교사', 'Entrenador del Salón de la Fama australiano'],
    '短途新王': ['New sprint champion', '新たなスプリント王', '새로운 단거리 챔피언', 'Nuevo campeón de velocidad'],
    '嘉應高昇': ['Ka Ying Rising', 'カーインライジング', '카잉 라이징', 'Ka Ying Rising'],
    '沙田 1200m': ['Sha Tin 1,200m', 'シャティン1,200m', '샤틴 1,200m', 'Sha Tin, 1.200 m'],
    '連勝強勢': ['A powerful winning streak', '勢いに乗る連勝', '거침없는 연승', 'Una gran racha de victorias'],
    '新世代馬王': ['New-generation champion', '新世代の王者', '차세대 챔피언', 'Campeón de una nueva generación'],
    '短途 G1': ['Sprint G1', '短距離G1', '단거리 G1', 'G1 de velocidad'],
    '香港短途錦標': ['Hong Kong Sprint', '香港スプリント', '홍콩 스프린트', 'Hong Kong Sprint'],
    '澳日港': ['Australia · Japan · Hong Kong', '豪州・日本・香港', '호주 · 일본 · 홍콩', 'Australia · Japón · Hong Kong'],
    '跨國 G1 練馬師': ['International G1-winning trainer', '各国でG1を制した調教師', '여러 나라에서 G1을 제패한 조교사', 'Entrenador ganador de G1 en varios países'],
    '首獲練馬師牌': ['First trainer’s licence', '調教師免許を初取得', '첫 조교사 면허 취득', 'Primera licencia de entrenador'],
    '遠征專家': ['Overseas specialist', '海外遠征の名手', '해외 원정 전문가', 'Especialista en campañas internacionales'],
    '浪漫勇士幕後': ['Trainer of {rw}', '{rw}の調教師', '{rw}의 조교사', 'Entrenador de {rw}'],
    '三連霸': ['Three straight titles', '3連覇', '3연패', 'Tres títulos consecutivos'],
    '香港盃 G1': ['Hong Kong Cup G1', '香港カップG1', '홍콩 컵 G1', 'Hong Kong Cup G1'],
    '海外 G1': ['Overseas G1 wins', '海外G1', '해외 G1', 'G1 en el extranjero'],
    '澳日杜拜揚威': ['Success in Australia, Japan and Dubai', '豪州・日本・ドバイで活躍', '호주·일본·두바이에서 활약', 'Éxitos en Australia, Japón y Dubái'],
    '打吡冠軍': ['Derby winner', 'ダービー馬', '더비 우승마', 'Ganador del Derby'],
    '2022 季': ['2022 season', '2022年シーズン', '2022 시즌', 'Temporada 2022'],
    '全球最佳': ['World’s best', '世界一', '세계 최고', 'El mejor del mundo'],
    '浪琴騎師殊榮': ['Longines World’s Best Jockey', 'ロンジン・ワールドベストジョッキー', '론진 세계 최우수 기수', 'Longines World’s Best Jockey'],
    '夥拍浪漫勇士': ['Partnering {rw}', '{rw}とのコンビ', '{rw}와의 호흡', 'A lomos de {rw}'],
    '跨洲客串': ['Riding across continents', '大陸を越えた騎乗', '대륙을 넘나드는 기승', 'Montas entre continentes'],

    // Pedigree metadata; ancestor names and birth years remain with the source.
    '澳洲': ['Australia', 'オーストラリア', '호주', 'Australia'],
    '愛爾蘭': ['Ireland', 'アイルランド', '아일랜드', 'Irlanda'],
    '新西蘭': ['New Zealand', 'ニュージーランド', '뉴질랜드', 'Nueva Zelanda'],
    '棗色': ['Bay', '鹿毛', '갈색 털', 'Castaño'],
    '栗色': ['Chestnut', '栗毛', '밤색 털', 'Alazán'],
    '棕色': ['Brown', '青鹿毛', '흑갈색 털', 'Castaño oscuro'],
    '全能長途鐵馬': ['Versatile, durable stayer', '万能型のタフなステイヤー', '다재다능하고 강인한 장거리마', 'Fondista versátil y resistente'],
    '中長途三冠王者': ['Triple Crown champion over middle and long distances', '中長距離を制した三冠王', '중장거리 삼관 챔피언', 'Campeón de la Triple Corona en media y larga distancia'],
    '短途一哩後上爆發': ['Explosive late finisher in sprints and miles', '短距離〜マイルで鋭い末脚', '단거리와 마일에서 폭발적인 추입', 'Remate explosivo en pruebas cortas y de una milla'],
    '極致前速領放短途王': ['Sprint champion with blazing early speed', '圧倒的な先行力で逃げるスプリント王', '압도적인 초반 스피드로 선행하는 단거리 왕자', 'Campeón de velocidad que domina desde la salida'],
    '氣勢磅礴中長途均速': ['Powerful, sustained pace over middle and long distances', '中長距離で力強く持続する走り', '중장거리에서 강력하고 일정한 페이스', 'Ritmo potente y sostenido en media y larga distancia'],
    '大步幅後上一哩巨獸': ['Giant-striding miler with a powerful late charge', '大きなストライドと末脚が武器の巨漢マイラー', '큰 보폭과 강력한 추입의 거구 마일러', 'Gigante de la milla con grandes zancadas y potente remate'],
    '高步速主動領放一哩王': ['Mile champion who sets a fast pace', '速いペースを自ら刻むマイル王', '빠른 페이스로 앞장서는 마일 챔피언', 'Campeón de la milla que impone un ritmo alto'],
    '招牌外欄狂奔後上加速': ['Signature late surge down the outside', '外から一気に伸びる得意の末脚', '바깥쪽에서 폭발하는 특유의 막판 가속', 'Su característico remate por el exterior'],
    '破紀錄超高前速短途新王': ['Record-breaking sprint champion with exceptional early speed', '驚異の先行力で記録を塗り替える新スプリント王', '압도적인 초반 스피드로 기록을 깨는 단거리 신흥 강자', 'Nuevo campeón de velocidad con salidas fulminantes y récords'],
    '靈活前置鬥心極強中距離王': ['Versatile, tenacious middle-distance champion who races handily', '好位で自在に運ぶ、闘志あふれる中距離王', '선두권에서 유연하게 전개하는 투지 넘치는 중거리 챔피언', 'Campeón de media distancia versátil y tenaz que corre cerca de la punta'],

    // Guided-route notes stay whole so names and narrative order remain natural.
    '由 1970 年代「祿怡」到 2020 年代「浪漫勇士」「嘉應高昇」，一氣呵成橫越半世紀香港馬王傳承。': ['From {kv} in the 1970s to {rw} and {kr} in the 2020s, follow half a century of Hong Kong racing champions in one journey.', '1970年代の{kv}から2020年代の{rw}、{kr}まで。香港の名馬が紡ぐ半世紀の系譜を一気にたどります。', '1970년대의 {kv}부터 2020년대의 {rw}와 {kr}까지, 반세기에 걸친 홍콩 챔피언들의 계보를 따라갑니다.', 'De {kv} en los años setenta a {rw} y {kr} en los años 2020, recorre medio siglo de campeones de Hong Kong en un solo viaje.'],
    '由 2000 年「靚蝦王」首破日本 G1，到「爪皇凌雨」杜拜封王與「浪漫勇士」澳日連捷。': ['From {iw}’s breakthrough Japanese G1 win in 2000 to {vp}’s triumph in Dubai and {rw}’s successes in Australia and Japan.', '2000年に日本G1を初制覇した{iw}から、ドバイを制した{vp}、豪州と日本で勝利を重ねた{rw}へ。', '2000년 {iw}의 첫 일본 G1 제패부터 {vp}의 두바이 우승, {rw}의 호주와 일본 원정 승리까지 살펴봅니다.', 'Desde el histórico G1 japonés de {iw} en 2000 hasta el triunfo de {vp} en Dubái y los éxitos de {rw} en Australia y Japón.'],
    '佐治摩亞交棒大摩，再聯手莫雷拉、潘頓締造 2010 年代沙田一哩王朝。': ['{gn} passed the baton to {jm2}, who teamed up with {jm3} and {zp} to build a Sha Tin mile dynasty in the 2010s.', '{gn}から{jm2}へ受け継がれたバトン。{jm3}、{zp}とともに、2010年代のシャティンにマイル王朝を築きました。', '{gn}에게서 바통을 이어받은 {jm2}가 {jm3}, {zp}과 함께 2010년대 샤틴의 마일 왕조를 세웠습니다.', '{gn} pasó el testigo a {jm2}, quien se unió a {jm3} y {zp} para forjar una dinastía de la milla en Sha Tin durante los años 2010.'],
    '香港見習騎師學校與馬房體系孕育出無數華人與本地傳奇——賽馬係一份專業，唔只係賭局。': ['Hong Kong’s apprentice jockey school and stable system have nurtured generations of Chinese and homegrown racing legends. Racing is a profession, not just a bet.', '香港の見習騎手学校と厩舎の育成制度は、多くの華人・地元出身のレジェンドを育んできました。競馬は賭けだけでなく、専門職の世界でもあります。', '홍콩의 견습 기수 학교와 마방 시스템은 수많은 중국계와 홍콩 출신 전설들을 길러냈습니다. 경마는 내기를 넘어 전문적인 직업의 세계이기도 합니다.', 'La escuela de aprendices y las cuadras de Hong Kong han formado generaciones de leyendas chinas y locales. Las carreras son una profesión, no solo una apuesta.']
  };

  // Register only numeric records that occur in these profiles, not broad rules
  // that could unexpectedly alter matching numbers elsewhere in the site.
  [2, 3, 4, 6, 7, 11].forEach(count => {
    copy[`${count} 屆`] = [`${count} titles`, `${count}回`, `${count}회`, `${count} títulos`];
  });
  [15, 16, 26, 170, 1735, 1813].forEach(count => {
    copy[`${count} 勝`] = [`${count.toLocaleString('en')} wins`, `${count.toLocaleString('ja')}勝`, `${count.toLocaleString('ko')}승`, `${count.toLocaleString('es')} victorias`];
  });
  ['1973', '2000', '2003', '2007', '2019', '2023', '2014/15', '2023/24'].forEach(value => {
    copy[value] = langs.map(() => value);
  });

  Object.keys(copy).forEach(key => {
    copy[key] = copy[key].map((text, i) => text.replace(/\{([a-z0-9]+)\}/g, (token, id) => {
      return byId[id] ? original(byId[id].name, langs[i]) : token;
    }));
  });

  packs.translateText = (raw, lang) => {
    const i = langs.indexOf(lang);
    if (i < 0 || typeof raw !== 'string') return original(raw, lang);
    const key = raw.trim();
    if (!Object.hasOwn(copy, key)) return original(raw, lang);
    return raw.replace(key, () => copy[key][i]);
  };
})();
