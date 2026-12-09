/* Shared, language-aware page flows and export text. Load before i18n.js. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS, original = packs.translateText;
  const order = ['zh-TW', 'en', 'ja', 'ko', 'es'];
  // The key is the Cantonese source. Written Chinese is edited as a sentence;
  // simplified Chinese is converted from that edited version, never word by word.
  const copy = {
    '來源：{source}': ['來源：{source}', 'Source: {source}', '出典：{source}', '출처: {source}', 'Fuente: {source}'],
    '第 {n} 張卡：{question}。向下拉或按 Enter 撕開睇答案': ['第 {n} 張卡：{question}。向下拉或按 Enter 揭曉答案', 'Card {n}: {question}. Pull down or press Enter to reveal the answer.', 'カード{n}：{question}。下に引くかEnterキーで答えを表示します。', '카드 {n}: {question}. 아래로 당기거나 Enter 키를 눌러 정답을 확인하세요.', 'Tarjeta {n}: {question}. Arrastra hacia abajo o pulsa Intro para ver la respuesta.'],
    '第 {n} 張': ['第 {n} 張', 'Card {n}', 'カード{n}', '카드 {n}', 'Tarjeta {n}'],
    '已撕開': ['已揭曉', 'Answer revealed', '答えを表示済み', '정답 확인 완료', 'Respuesta revelada'],
    '今日': ['今天', 'Today', '今日', '오늘', 'Hoy'],
    '集卡 {n} / 7': ['已收集 {n} / 7 張', 'Collected {n} / 7', '{n} / 7枚を収集', '{n} / 7장 수집', '{n} / 7 coleccionadas'],
    '已集齊 7 / 7': ['已集齊 7 / 7 張', 'All 7 / 7 collected', '7 / 7枚すべて収集', '7 / 7장 모두 수집', '¡Las 7 / 7 completadas!'],
    '集齊七張！已解鎖專屬手機桌布': ['集齊七張！已解鎖專屬手機桌布', 'Seven cards collected! Your phone wallpaper is unlocked.', '7枚達成！限定スマホ壁紙を獲得しました。', '카드 7장 수집 완료! 전용 휴대폰 배경화면이 열렸습니다.', '¡Siete tarjetas! Ya tienes tu fondo de pantalla exclusivo.'],
    'ANSWER · 揭曉': ['答案揭曉', 'The answer', '答え', '정답', 'La respuesta'],
    '草稿待核對': ['草稿待核對', 'Draft — verification pending', '草稿・確認待ち', '초안 · 확인 예정', 'Borrador pendiente de verificación'],
    '答案整理中：研究組查證之後會補上。': ['答案整理中：研究團隊查證後會補上。', 'The answer is being prepared and will be added after verification.', '答えは調査・確認が済み次第掲載します。', '답변을 준비 중입니다. 조사팀의 확인 후 추가됩니다.', 'Estamos preparando la respuesta; se publicará tras verificarla.'],
    '↓ 向下拉動撕開睇答案': ['↓ 向下拉動，揭曉答案', '↓ Pull down to reveal the answer', '↓ 下に引いて答えを見る', '↓ 아래로 당겨 정답 보기', '↓ Arrastra hacia abajo para ver la respuesta'],
    '今日一貼': ['今日一則', 'Today’s card', '今日のカード', '오늘의 카드', 'La tarjeta de hoy'],
    '夜馬': ['夜間賽事', 'Night racing', 'ナイター競馬', '야간 경마', 'Carreras nocturnas'],
    '日馬': ['日間賽事', 'Day racing', '昼間開催', '주간 경마', 'Carreras diurnas'],
    '每日一貼 No.{n}：{question}': ['每日一則 No.{n}：{question}', 'Racing trivia No. {n}: {question}', '競馬豆知識 No.{n}：{question}', '경마 상식 No. {n}: {question}', 'Curiosidad hípica n.º {n}: {question}'],
    '每日一貼 · No.{n}': ['每日一則 · No.{n}', 'Racing almanac · No. {n}', '競馬こよみ · No.{n}', '경마 상식 달력 · No. {n}', 'Almanaque hípico · N.º {n}'],
    '答案？上「馬照跑」撕開先知 →': ['想知道答案？到「馬照跑」揭曉 →', 'Find the answer on Ma Jiu Pao →', '答えは「馬照跑」でチェック →', '정답은 「馬照跑」에서 확인하세요 →', 'Descubre la respuesta en Ma Jiu Pao →'],
    '馬照跑 · 香港跑馬文化互動網站': ['馬照跑 · 香港賽馬文化互動網站', 'Ma Jiu Pao · Explore Hong Kong racing culture', '馬照跑 · 香港競馬文化を体験', '馬照跑 · 홍콩 경마 문화 체험', 'Ma Jiu Pao · Cultura hípica de Hong Kong'],
    '馬照跑 每日一貼': ['馬照跑 每日一則', 'Ma Jiu Pao · Racing trivia', '馬照跑・競馬豆知識', '馬照跑 · 경마 상식', 'Ma Jiu Pao · Curiosidades hípicas'],
    '每日一貼 · 集齊七張專屬桌布': ['每日一則 · 七張集齊紀念桌布', 'Racing almanac · Seven-card reward', '競馬こよみ · 7枚達成記念壁紙', '경마 상식 달력 · 카드 7장 수집 기념 배경', 'Almanaque hípico · Premio por siete tarjetas'],
    '複製呢條連結：': ['複製這個連結：', 'Copy this link:', 'このリンクをコピーしてください：', '이 링크를 복사하세요:', 'Copia este enlace:'],
    '圖片未能生成，請再試。': ['無法產生圖片，請重試。', 'The image could not be created. Please try again.', '画像を作成できませんでした。もう一度お試しください。', '이미지를 만들지 못했습니다. 다시 시도하세요.', 'No se pudo crear la imagen. Vuelve a intentarlo.'],
    '請揀日期': ['請選擇日期', 'Please choose a date.', '日付を選択してください。', '날짜를 선택해 주세요.', 'Selecciona una fecha.'],
    '跑馬地夜馬': ['跑馬地夜間賽事', 'Night racing at Happy Valley', 'ハッピーバレーのナイター競馬', '해피밸리 야간 경마', 'Carreras nocturnas en Happy Valley'],
    '沙田日馬': ['沙田日間賽事', 'Day racing at Sha Tin', 'シャティンの昼間開催', '샤틴 주간 경마', 'Carreras diurnas en Sha Tin'],
    '跑馬地馬場': ['跑馬地馬場', 'Happy Valley Racecourse', 'ハッピーバレー競馬場', '해피밸리 경마장', 'Hipódromo de Happy Valley'],
    '沙田馬場': ['沙田馬場', 'Sha Tin Racecourse', 'シャティン競馬場', '샤틴 경마장', 'Hipódromo de Sha Tin'],
    '港鐵東鐵綫賽馬日直達「馬場站」，出閘即到看台入口': ['賽馬日可乘港鐵東鐵綫直達「馬場站」，出閘後即達看台入口', 'On racedays, take the MTR East Rail Line to Racecourse station. The grandstand entrance is just outside the gates.', '開催日はMTR東鉄線で馬場駅へ。改札を出るとすぐにスタンド入口があります。', '경마일에는 MTR 동철선을 타고 경마장역으로 이동하세요. 개찰구를 나가면 바로 관람석 입구입니다.', 'Los días de carreras, toma la línea East Rail del MTR hasta Racecourse. La entrada de las tribunas está justo al salir de los tornos.'],
    '先到入口同「精英大師」銅像打卡，再去沙圈睇馬王亮相與彭福公園湖景': ['先在入口與「精英大師」銅像合照，再到沙圈觀看名駒亮相，並欣賞彭福公園的湖景', 'Take a photo with the Silent Witness statue at the entrance, then see the horses in the parade ring and enjoy the lake views at Penfold Park.', '入口のサイレントウィットネス像で記念撮影をしたら、パドックで名馬の姿を見て、ペンフォールドパークの湖の景色も楽しみましょう。', '입구의 사일런트 위트니스 동상에서 사진을 찍은 뒤 예시장에서 명마를 보고 펜폴드 공원의 호수 풍경도 즐겨보세요.', 'Hazte una foto con la estatua de Silent Witness en la entrada; después, observa a los caballos en el paddock y disfruta del lago de Penfold Park.'],
    '去馬匹出場位置睇賽前狀態，留意場內大屏幕': ['到馬匹出場處觀察賽前狀態，並留意場內大螢幕', 'Watch the horses before the race and keep an eye on the big screens.', '馬の登場場所でレース前の様子を見て、場内の大型スクリーンも確認しましょう。', '말들이 나오는 곳에서 경주 전 상태를 살피고 대형 전광판도 확인하세요.', 'Observa a los caballos antes de la carrera y consulta las pantallas gigantes.'],
    '100 以內': ['100 元以內', 'HK$100 or less', '100香港ドル以下', '100홍콩달러 이하', 'Hasta 100 HK$'],
    '100–200': ['100–200 元', 'HK$100–200', '100〜200香港ドル', '100~200홍콩달러', '100–200 HK$'],
    '200 以上': ['200 元以上', 'HK$200 or more', '200香港ドル以上', '200홍콩달러 이상', '200 HK$ o más'],
    '你': ['你', 'You', 'あなた', '방문자', 'Tú'],
    '{who}同 1 位朋友': ['{who}與一位朋友', '{who} and a friend', '{who}と友人1人', '{who} 및 친구 1명', '{who} y un amigo'],
    '{who}同 {friends} 位朋友': ['{who}與 {friends} 位朋友', '{who} and {friends} friends', '{who}と友人{friends}人', '{who} 및 친구 {friends}명', '{who} y {friends} amigos'],
    '{who}嘅第一次{visit}': ['{who}的首次{visit}', 'First visit · {who} · {visit}', '初めての来場 · {who} · {visit}', '첫 방문 · {who} · {visit}', 'Primera visita · {who} · {visit}'],
    '{who}嘅{visit}行程': ['{who}的{visit}行程', 'Visit plan · {who} · {visit}', '来場プラン · {who} · {visit}', '방문 일정 · {who} · {visit}', 'Plan de visita · {who} · {visit}'],
    '你揀咗{day}：{visit}通常喺{usual}，請對照馬會賽期表。': ['你選擇了{day}：{visit}通常安排在{usual}，請核對馬會賽期表。', 'You selected {day}. {visit} is usually held on {usual}; check the HKJC fixture list.', '{day}を選択しました。{visit}は通常{usual}です。香港ジョッキークラブの開催日程をご確認ください。', '{day}을 선택했습니다. {visit}는 보통 {usual}에 열립니다. 자키클럽 경주 일정을 확인하세요.', 'Has elegido {day}. {visit} suelen celebrarse {usual}; consulta el calendario del HKJC.'],
    '星期三': ['星期三', 'Wednesdays', '水曜日', '수요일', 'los miércoles'],
    '星期日／公眾假期': ['星期日或公眾假期', 'Sundays or public holidays', '日曜日・祝日', '일요일 또는 공휴일', 'los domingos o festivos'],
    '七、八月通常係休賽期，可能冇賽事。': ['七、八月通常為休賽期，可能沒有賽事。', 'Racing usually takes a summer break in July and August, so there may be no meetings.', '7〜8月は通常休催期間のため、開催がない場合があります。', '7~8월은 보통 휴장 기간이므로 경주가 없을 수 있습니다.', 'En julio y agosto suele haber una pausa de verano; puede que no haya carreras.'],
    '十二月有國際騎師錦標賽同香港國際賽事，人會特別多。': ['十二月舉行國際騎師錦標賽與香港國際賽事，人潮會較多。', 'December’s International Jockeys’ Championship and Hong Kong International Races draw larger crowds.', '12月は国際騎手選手権や香港国際競走があり、特に混雑します。', '12월에는 국제기수 챔피언십과 홍콩 국제경주가 열려 관중이 많습니다.', 'El campeonato internacional de jockeys y las carreras internacionales de diciembre atraen a más público.'],
    '建議 {arrive} 到；第一場大約 {first} 開跑': ['建議 {arrive} 抵達；首場約於 {first} 開始', 'Arrive around {arrive}; the first race starts at about {first}.', '{arrive}ごろ到着がおすすめ。第1レースは{first}ごろ発走です。', '{arrive}경 도착을 권합니다. 첫 경주는 약 {first}에 시작합니다.', 'Llega sobre las {arrive}; la primera carrera empieza hacia las {first}.'],
    '旅客持有效旅遊證件可免費入場（優惠期 {from} 至 {to}）；須年滿 18 歲': ['旅客持有效旅遊證件可免費入場（優惠期 {from} 至 {to}）；須年滿 18 歲', 'Visitors aged 18+ with valid travel documents enter free during the offer period, {from}–{to}.', '18歳以上の旅行者は有効な渡航書類の提示で入場無料（対象期間：{from}〜{to}）。', '만 18세 이상 여행객은 유효한 여행 서류를 제시하면 무료입장할 수 있습니다(혜택 기간: {from}~{to}).', 'Los visitantes de 18 años o más con documentos de viaje válidos entran gratis durante la promoción: del {from} al {to}.'],
    '公眾席 {fee}；須年滿 18 歲，帶身份證明文件。': ['公眾席 {fee}；須年滿 18 歲並攜帶身分證明文件。', 'Public enclosure: {fee}. You must be 18 or older and bring identification.', '一般席：{fee}。18歳以上に限ります。身分証明書をご持参ください。', '일반석: {fee}. 만 18세 이상만 입장할 수 있으며 신분증을 지참해야 합니다.', 'Recinto público: {fee}. Debes tener al menos 18 años y llevar identificación.'],
    '旅客免費入場優惠已於 {to} 結束，請查馬會最新安排。': ['旅客免費入場優惠已於 {to} 結束，請查閱馬會最新安排。', 'The free-entry offer for visitors ended on {to}. Check the HKJC’s latest arrangements.', '旅行者向け入場無料の特典は{to}に終了しました。最新情報は香港ジョッキークラブでご確認ください。', '여행객 무료입장 혜택은 {to}에 종료됐습니다. 자키클럽의 최신 안내를 확인하세요.', 'La promoción de entrada gratuita para visitantes terminó el {to}. Consulta las condiciones actuales del HKJC.'],
    '旅客優惠只適用於 {from} 至 {to}，請查馬會最新安排。': ['旅客優惠僅適用於 {from} 至 {to}，請查閱馬會最新安排。', 'The visitor offer applies only from {from} to {to}. Check the HKJC’s latest arrangements.', '旅行者特典の対象期間は{from}〜{to}です。最新情報をご確認ください。', '여행객 혜택은 {from}~{to}에만 적용됩니다. 자키클럽의 최신 안내를 확인하세요.', 'La promoción solo se aplica del {from} al {to}. Consulta las condiciones actuales del HKJC.'],
    '入場 {entry} ＋ 小食飲品約 {food} ＋ 交通約 {travel} ＝ 每人約 {total}': ['入場 {entry} ＋ 餐飲約 {food} ＋ 交通約 {travel} ＝ 每人約 {total}', 'Entry {entry} + food and drinks about {food} + travel about {travel} = approximately {total} per person.', '入場{entry}＋飲食約{food}＋交通約{travel}＝1人約{total}', '입장 {entry} + 식음료 약 {food} + 교통 약 {travel} = 1인당 약 {total}', 'Entrada {entry} + comida y bebida aprox. {food} + transporte aprox. {travel} = unos {total} por persona.'],
    '{people} 人合共約 {total}': ['{people} 人合計約 {total}', 'Approximately {total} for {people} people.', '{people}人で合計約{total}', '{people}명 합계 약 {total}', 'Unos {total} en total para {people} personas.'],
    '最後一場大約 {last} 跑完，留意散場交通安排': ['最後一場約於 {last} 結束，請留意散場交通安排', 'The last race finishes around {last}. Check transport arrangements for leaving.', '最終レースは{last}ごろ終了予定。帰りの交通案内をご確認ください。', '마지막 경주는 약 {last}에 끝납니다. 귀가 교통편을 확인하세요.', 'La última carrera termina hacia las {last}. Consulta el transporte de salida.'],
    '{people} 人・每人預算 {budget}': ['{people} 人・每人預算 {budget}', '{people} people · Budget per person: {budget}', '{people}人 · 1人の予算：{budget}', '{people}명 · 1인당 예산: {budget}', '{people} personas · Presupuesto por persona: {budget}'],
    '1 人・每人預算 {budget}': ['1 人・預算 {budget}', '1 person · Budget: {budget}', '1人 · 予算：{budget}', '1명 · 예산: {budget}', '1 persona · Presupuesto: {budget}'],
    '6 人以上；以下按 6 人估算。': ['6 人以上；以下按 6 人估算。', 'Group of 6 or more; the estimate below is for 6.', '6人以上のグループです。以下の金額は6人分の目安です。', '6명 이상 그룹입니다. 아래 금액은 6명 기준 예상 비용입니다.', 'Grupo de 6 o más; el cálculo siguiente corresponde a 6 personas.'],
    '入場卡': ['入場計劃卡', 'Visit plan', '来場プラン', '방문 계획', 'Plan de visita'],
    '入場卡：{date}・{title}': ['入場計劃卡：{date}・{title}', 'Visit plan: {date} · {title}', '来場プラン：{date} · {title}', '방문 계획: {date} · {title}', 'Plan de visita: {date} · {title}'],
    '時間待核實': ['時間待核實', 'Times to be confirmed', '時刻は要確認', '시간 확인 필요', 'Horarios pendientes de confirmar'],
    '我係旅客（持旅遊證件）': ['我是旅客（持旅遊證件）', 'I am a visitor (with valid travel documents)', '旅行者です（有効な渡航書類を持参）', '여행객입니다(유효한 여행 서류 소지)', 'Soy visitante (con documentos de viaje válidos)'],
    '18+・本網站唔提供投注服務。第一次去，淨係睇已經好好玩。': ['18+・本網站不提供投注服務。初次到訪，觀賞賽事也能享受樂趣。', '18+ · This site provides no betting services. On a first visit, simply watching the races is part of the fun.', '18歳以上・本サイトは投票サービスを提供しません。初めてなら、観戦だけでも十分に楽しめます。', '만 18세 이상 · 이 사이트는 베팅 서비스를 제공하지 않습니다. 첫 방문에는 관람만으로도 충분히 즐길 수 있습니다.', 'Mayores de 18 años · Este sitio no ofrece apuestas. En tu primera visita, observar las carreras ya es una gran experiencia.'],
    '馬照跑・18+・本網站唔提供投注服務・時間以馬會公布為準': ['馬照跑・18+・本網站不提供投注服務・時間以馬會公告為準', 'Ma Jiu Pao · 18+ · No betting services · Follow official HKJC times', '馬照跑・18歳以上・投票サービスなし・時刻は公式発表をご確認ください', '馬照跑 · 만 18세 이상 · 베팅 서비스 없음 · 시간은 자키클럽 공식 발표 기준', 'Ma Jiu Pao · Mayores de 18 · Sin apuestas · Horarios oficiales del HKJC'],
    '我嘅入場卡': ['我的入場計劃卡', 'My visit plan', '私の来場プラン', '내 방문 계획', 'Mi plan de visita'],
    '到場': ['抵達', 'Arrival', '到着', '도착', 'Llegada'],
    '交通': ['交通', 'Travel', '交通', '교통', 'Transporte'],
    '入場': ['入場', 'Admission', '入場', '입장', 'Entrada'],
    '預算': ['預算', 'Budget', '予算', '예산', 'Presupuesto'],
    '睇咩': ['觀賞重點', 'What to see', '見どころ', '관람 포인트', 'Qué ver'],
    '禮儀': ['禮儀', 'Etiquette', 'マナー', '관람 예절', 'Normas de cortesía'],
    '散場': ['離場', 'Departure', '帰り', '귀가', 'Salida'],
    '年份待核實': ['年份待核實', 'Date to be verified', '年代は要確認', '연도 확인 필요', 'Fecha pendiente de verificar'],
    '收起故事 −': ['收起故事 −', 'Hide story −', '説明を閉じる −', '이야기 접기 −', 'Ocultar historia −'],
    '展開故事 +': ['展開故事 +', 'Read story +', '説明を読む +', '이야기 펼치기 +', 'Leer historia +'],
    '收起對比 −': ['收起比較 −', 'Hide comparison −', '比較を閉じる −', '비교 접기 −', 'Ocultar comparación −'],
    '詳細對比 +': ['詳細比較 +', 'Compare in detail +', '詳細比較 +', '자세히 비교 +', 'Comparar en detalle +'],
    '去馬場星空睇歷屆馬王血統 →': ['到馬場星空探索歷屆馬王血統 →', 'Explore champion pedigrees in Racing Galaxy →', '名馬の星図で歴代王者の血統を見る →', '경마 스타 지도에서 역대 챔피언의 혈통 보기 →', 'Explora los pedigríes de campeones en la Galaxia Hípica →'],
    '{name}（{month} · {course}）': ['{name}（{month} · {course}）', '{name} ({month} · {course})', '{name}（{month} · {course}）', '{name} ({month} · {course})', '{name} ({month} · {course})'],
    '跑馬地馬場示意地圖，非按比例': ['跑馬地馬場示意地圖，非按比例繪製', 'Illustrative map of Happy Valley Racecourse, not to scale', 'ハッピーバレー競馬場の概略図（縮尺は正確ではありません）', '해피밸리 경마장 개략도(실제 축척과 다름)', 'Mapa esquemático del hipódromo de Happy Valley, no a escala'],
    '投注大堂': ['投注大廳', 'Betting hall', '投票ホール', '마권 구매 홀', 'Vestíbulo de apuestas'],
    '草地跑道': ['草地跑道', 'Turf track', '芝コース', '잔디 주로', 'Pista de césped'],
    '播放現場聲': ['播放現場錄音', 'Play location audio', '現地の音声を再生', '현장 소리 재생', 'Reproducir sonido del lugar'],
    '暫停現場聲': ['暫停現場錄音', 'Pause location audio', '現地の音声を一時停止', '현장 소리 일시정지', 'Pausar sonido del lugar'],
    '未能播放音訊，請再試。': ['無法播放音訊，請重試。', 'Audio could not be played. Please try again.', '音声を再生できませんでした。もう一度お試しください。', '오디오를 재생하지 못했습니다. 다시 시도하세요.', 'No se pudo reproducir el audio. Vuelve a intentarlo.'],
    '現場收音': ['現場錄音', 'Location recording', '現地録音', '현장 녹음', 'Grabación del lugar'],
    '小組沙田實拍': ['小組沙田實拍', 'Team photo at Sha Tin', '制作チームがシャティンで撮影', '팀이 샤틴에서 촬영', 'Foto del equipo en Sha Tin'],
    '預覽參考現場': ['現場參考照片', 'Reference photograph', '参考写真', '참고 현장 사진', 'Fotografía de referencia'],
    '{place}現場實景': ['{place}現場照片', 'Photograph of {place}', '{place}の現地写真', '{place} 현장 사진', 'Fotografía de {place}'],
    '採訪提問清單（{n} 題）': ['訪談提問清單（{n} 題）', 'Interview questions ({n})', 'インタビューの質問（{n}問）', '인터뷰 질문 목록({n}개)', 'Preguntas de la entrevista ({n})']
  };
  packs.translateText = (raw, lang) => {
    if (typeof raw !== 'string') return original(raw, lang);
    const key = raw.trim(), row = copy[key];
    if (!row || lang === 'zh-HK') return original(raw, lang);
    const value = lang === 'zh-CN' ? packs.toCN(row[0]) : row[order.indexOf(lang)];
    return value == null ? original(raw, lang) : raw.replace(key, () => value);
  };
  const getLang = () => window.MJP_I18N?.getLang() || document.documentElement.dataset.lang || 'zh-HK';
  const locale = lang => window.MJP_I18N?.locale ? window.MJP_I18N.locale(lang || getLang()) : ({'zh-HK':'zh-HK','zh-TW':'zh-TW','zh-CN':'zh-CN',en:'en-GB',ja:'ja-JP',ko:'ko-KR',es:'es-ES'}[lang || getLang()] || 'en-GB');
  const t = (source, lang = getLang()) => window.MJP_I18N?.t ? window.MJP_I18N.t(source, lang) : packs.translateText(source, lang);
  const f = (source, values = {}, lang = getLang()) => t(source, lang).replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token);
  const date = (value, options, lang = getLang()) => window.MJP_I18N?.formatDate ? window.MJP_I18N.formatDate(value,options,lang) : new Intl.DateTimeFormat(locale(lang), {timeZone:'Asia/Hong_Kong', ...options}).format(typeof value === 'string' ? new Date(value + 'T12:00:00+08:00') : value);
  const money = (value, lang = getLang()) => new Intl.NumberFormat(locale(lang), {style:'currency',currency:'HKD',currencyDisplay:'code',maximumFractionDigits:0}).format(value);
  function guideVenue(id) {
    const G = window.MJP.guide;
    return id === 'st' ? {id:'st',name:'沙田',session:'日馬',visit:'沙田日馬',idealDay:0,idealLabel:'星期日／公眾假期',arrive:'12:15',firstRace:'13:00',lastRace:'17:50',travel:'港鐵東鐵綫賽馬日直達「馬場站」，出閘即到看台入口',watch:'先到入口同「精英大師」銅像打卡，再去沙圈睇馬王亮相與彭福公園湖景',location:'沙田馬場',accent:'#24B865'} : {id:'hv',name:'跑馬地',session:'夜馬',visit:'跑馬地夜馬',idealDay:3,idealLabel:'星期三',arrive:G.arrive,firstRace:G.firstRace,lastRace:G.lastRace,travel:G.travel,watch:G.watch,location:'跑馬地馬場',accent:'#F2C94C'};
  }
  function guide(model, lang = getLang()) {
    const G = window.MJP.guide, v = guideVenue(model.venue), off = G.visitorOffer;
    const people = Number(model.group) || 1, budget = ['low','mid','high'].includes(model.budget) ? model.budget : 'mid';
    const offerValid = model.visitor && model.date >= off.from && model.date <= off.to;
    const entry = offerValid ? 0 : G.entryFee, total = entry + G.food[budget] + G.transport;
    let who = model.name || t('你', lang);
    if (people > 1) who = f(people === 2 ? '{who}同 1 位朋友' : '{who}同 {friends} 位朋友', {who,friends:people===6?'5+':people-1}, lang);
    const title = f(model.first ? '{who}嘅第一次{visit}' : '{who}嘅{visit}行程', {who,visit:t(v.visit,lang)}, lang);
    const range = {from:date(off.from,{year:'numeric',month:'short',day:'numeric'},lang),to:date(off.to,{year:'numeric',month:'short',day:'numeric'},lang)};
    let entryText = offerValid ? f('旅客持有效旅遊證件可免費入場（優惠期 {from} 至 {to}）；須年滿 18 歲',range,lang) : f('公眾席 {fee}；須年滿 18 歲，帶身份證明文件。',{fee:money(G.entryFee,lang)},lang);
    if (model.visitor && !offerValid) entryText += ' ' + f(model.date > off.to ? '旅客免費入場優惠已於 {to} 結束，請查馬會最新安排。' : '旅客優惠只適用於 {from} 至 {to}，請查馬會最新安排。',range,lang);
    let cost = f('入場 {entry} ＋ 小食飲品約 {food} ＋ 交通約 {travel} ＝ 每人約 {total}',{entry:money(entry,lang),food:money(G.food[budget],lang),travel:money(G.transport,lang),total:money(total,lang)},lang);
    if (people > 1) cost += ' ' + f('{people} 人合共約 {total}',{people,total:money(total*people,lang)},lang);
    const rows = [['到場',f('建議 {arrive} 到；第一場大約 {first} 開跑',{arrive:v.arrive,first:v.firstRace},lang)],['交通',t(v.travel,lang)],['入場',entryText],['預算',cost],['睇咩',t(model.first?v.watch:'去馬匹出場位置睇賽前狀態，留意場內大屏幕',lang)],['禮儀',t(G.etiquette,lang)],['散場',f('最後一場大約 {last} 跑完，留意散場交通安排',{last:v.lastRace},lang)]].map(([label,value])=>[t(label,lang),value]);
    const summary=f(people===1?'1 人・每人預算 {budget}':'{people} 人・每人預算 {budget}',{people:people===6?'6+':people,budget:t({low:'100 以內',mid:'100–200',high:'200 以上'}[budget],lang)},lang)+(people===6?' '+t('6 人以上；以下按 6 人估算。',lang):'');
    return {title,rows,v,total,entry,offerValid,summary};
  }
  const icsEscape = value => String(value).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,c=>'\\'+c);
  function foldIcs(line) {
    const encoder = new TextEncoder(); let out = '', bytes = 0;
    for (const c of line) {const n=encoder.encode(c).length;if(bytes+n>75){out+='\r\n ';bytes=1;}out+=c;bytes+=n;}
    return out;
  }
  function calendar(model, lang = getLang(), now = new Date()) {
    const out = guide(model,lang), stamp = d => d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
    const at = time => stamp(new Date(`${model.date}T${time}:00+08:00`));
    const description = [out.summary,...out.rows.map(r=>r.join(': ')),t('馬照跑・18+・本網站唔提供投注服務・時間以馬會公布為準',lang)].join('\n');
    return ['BEGIN:VCALENDAR','VERSION:2.0','CALSCALE:GREGORIAN','PRODID:-//MaJiuPao//Visit Planner//EN','BEGIN:VEVENT',`UID:${model.date}-${out.v.id}-${now.getTime()}@majiupao`,`DTSTAMP:${stamp(now)}`,`DTSTART:${at(out.v.arrive)}`,`DTEND:${at(out.v.lastRace)}`,`SUMMARY:${icsEscape(out.title)}`,`LOCATION:${icsEscape(t(out.v.location,lang))}`,`DESCRIPTION:${icsEscape(description)}`,'END:VEVENT','END:VCALENDAR'].map(foldIcs).join('\r\n')+'\r\n';
  }
  // Old cards stored only prose. Translate the captured facts in place rather
  // than rebuilding a plan with today's prices, dates or guessed form values.
  function legacyEntry(ticket, lang) {
    const sourceTitle=String(ticket.title||''),sourceDetail=String(ticket.detail||'');
    if(lang==='zh-HK')return {title:sourceTitle,detail:sourceDetail};
    const localDate=value=>date(value,{year:'numeric',month:'short',day:'numeric'},lang)||value;
    const cost=value=>new Intl.NumberFormat(locale(lang),{style:'currency',currency:'HKD',currencyDisplay:'code',maximumFractionDigits:Math.min(20,(String(value).split('.')[1]||'').length)}).format(Number(value));
    const separator=['zh-TW','zh-CN','ja'].includes(lang)?'：':': ';
    const fragment=value=>{
      const m=value.match(/^([^：:]+)[：:]\s*(.+)$/);
      return m?`${t(m[1],lang)}${separator}${t(m[2],lang)}`:t(value,lang);
    };
    let title=fragment(sourceTitle);
    const head=sourceTitle.match(/^(?:入場卡|入場計劃卡)[:：]\s*(\d{4}-\d{2}-\d{2})[・·]\s*(.*)$/);
    const keyDate=(ticket.key||'').match(/^entry-(?:hv-|st-)?(\d{4}-\d{2}-\d{2})$/)?.[1];
    const plan=head?head[2]:sourceTitle,when=head?.[1]||keyDate;
    const named=plan.match(/^(.*?)嘅(第一次)?(跑馬地夜馬|沙田日馬)(?:行程)?$/);
    if(named){
      const companions=named[1].match(/^(.*?)同\s*(\d+)\s*位朋友$/);
      let who=companions?companions[1]:named[1];
      if(who==='你')who=t('你',lang);
      if(companions)who=f(Number(companions[2])===1?'{who}同 1 位朋友':'{who}同 {friends} 位朋友',{who,friends:companions[2]},lang);
      title=f(named[2]?'{who}嘅第一次{visit}':'{who}嘅{visit}行程',{who,visit:t(named[3],lang)},lang);
      if(when)title=f('入場卡：{date}・{title}',{date:localDate(when),title},lang);
    }
    const row=value=>{
      const parts=value.match(/^([^：:]+)[：:]\s*(.+)$/);
      if(!parts)return fragment(value);
      const label=parts[1],raw=parts[2];let valueOut=t(raw,lang),m;
      if((m=raw.match(/^建議 ([\d:]+) 到；第一場大約 ([\d:]+) 開跑$/)))valueOut=f('建議 {arrive} 到；第一場大約 {first} 開跑',{arrive:m[1],first:m[2]},lang);
      else if((m=raw.match(/^旅客持有效旅遊證件可免費入場（優惠期 (\d{4}-\d{2}-\d{2}) 至 (\d{4}-\d{2}-\d{2})）；須年滿 18 歲$/)))valueOut=f('旅客持有效旅遊證件可免費入場（優惠期 {from} 至 {to}）；須年滿 18 歲',{from:localDate(m[1]),to:localDate(m[2])},lang);
      else if((m=raw.match(/^公眾席 (\d+(?:\.\d+)?) 元；須年滿 18 歲，帶身份證明文件(?:。旅客免費入場優惠已於 (\d{4}-\d{2}-\d{2}) 結束，請查馬會最新安排)?[。.]?$/))){
        valueOut=f('公眾席 {fee}；須年滿 18 歲，帶身份證明文件。',{fee:cost(m[1])},lang);
        if(m[2])valueOut+=' '+f('旅客免費入場優惠已於 {to} 結束，請查馬會最新安排。',{to:localDate(m[2])},lang);
      }else if((m=raw.match(/^入場 (\d+(?:\.\d+)?) ＋ 小食飲品約 (\d+(?:\.\d+)?) ＋ 交通約 (\d+(?:\.\d+)?) ＝ 每人約 (\d+(?:\.\d+)?) 元(?:，(\d+) 人合共約 (\d+(?:\.\d+)?) 元)?$/))){
        valueOut=f('入場 {entry} ＋ 小食飲品約 {food} ＋ 交通約 {travel} ＝ 每人約 {total}',{entry:cost(m[1]),food:cost(m[2]),travel:cost(m[3]),total:cost(m[4])},lang);
        if(m[5])valueOut+=' '+f('{people} 人合共約 {total}',{people:m[5],total:cost(m[6])},lang);
      }else if((m=raw.match(/^最後一場大約 ([\d:]+) 跑完，留意散場交通安排$/)))valueOut=f('最後一場大約 {last} 跑完，留意散場交通安排',{last:m[1]},lang);
      return `${t(label,lang)}${separator}${valueOut}`;
    };
    return {title,detail:sourceDetail.split(/[｜|]/).map(row).join(' · ')};
  }
  function renderTicket(ticket, lang = getLang()) {
    let m = ticket.metadata;
    if(!m&&/^(daily|race)-\d+$/.test(ticket.key||'')){const [kind,index]=ticket.key.split('-');m={kind,index:Number(index)};}
    if (!m) return ticket.type==='entry'||/^entry-/.test(ticket.key||'')?legacyEntry(ticket,lang):null;
    if (m.kind === 'daily') {const tip=window.MJP.dailyTips[m.index];if(!tip)return null;return {title:f('每日一貼 No.{n}：{question}',{n:m.index+1,question:t(tip.q,lang)},lang),detail:t(tip.a || '答案整理中：研究組查證之後會補上。',lang)};}
    if (m.kind === 'race') {const race=window.MJP.races[m.index];if(!race)return null;return {title:f('{name}（{month} · {course}）',{name:t(race.name,lang),month:t(race.month,lang),course:t(race.course,lang)},lang),detail:t(race.text,lang)};}
    if (m.kind === 'entry') {const out=guide(m,lang);return {title:f('入場卡：{date}・{title}',{date:date(m.date,{year:'numeric',month:'short',day:'numeric'},lang),title:out.title},lang),detail:[out.summary,...out.rows.map(r=>r.join(': '))].join(' · ')};}
    return null;
  }
  // Full-text wrapping for Canvas exports; no fixed line cap discards prose.
  function lines(ctx, text, width, lang = getLang()) {
    const result=[];
    for(const paragraph of String(text).split('\n')) {
      const parts=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(locale(lang),{granularity:'word'}).segment(paragraph)].map(x=>x.segment):[...paragraph];
      let current='';
      for(const part of parts){if(ctx.measureText(current+part).width<=width){current+=part;continue;}if(current.trim())result.push(current.trim());current='';for(const c of part){if(ctx.measureText(current+c).width>width&&current){result.push(current);current='';}current+=c;}}
      if(current.trim()||!paragraph)result.push(current.trim());
    }
    return result;
  }
  function drawText(ctx,text,{x,y,width,maxHeight=Infinity,size=32,weight=600,family='sans-serif',color,lang=getLang(),lineHeight=1.4}) {
    let wrapped;do{ctx.font=`${weight} ${size}px ${family}`;wrapped=lines(ctx,text,width,lang);if(wrapped.length*size*lineHeight<=maxHeight||size<=12)break;size-=1;}while(true);
    if(color)ctx.fillStyle=color;
    wrapped.forEach((line,i)=>ctx.fillText(line,x,y+i*size*lineHeight));
    return y+wrapped.length*size*lineHeight;
  }
  const png = canvas => new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG generation failed')),'image/png'));
  window.MJP_FLOWS = {t,f,getLang,locale,date,money,guideVenue,guide,calendar,renderTicket,lines,drawText,png};
})();
