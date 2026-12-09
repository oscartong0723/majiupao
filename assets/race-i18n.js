/* The desk uses the site's existing translator, including its Chinese variants. */
(() => {
  const packs = window.MJP_I18N_PACKS;
  const original = packs.translateText;
  const langs = ['en', 'ja', 'ko', 'es'];
  const copy = {
    '守好位・彎位轉向流暢': ['Holds a good position · Smooth through the turns', '好位を確保・コーナーを滑らかに回る', '좋은 위치 유지 · 부드러운 코너링', 'Mantiene una buena posición · Gira con fluidez'],
    '狀態穩定・緊咬領放馬': ['Consistent form · Stays close to the leader', '安定した走り・先頭にぴったり追走', '안정된 컨디션 · 선두를 바짝 추격', 'Forma constante · Sigue de cerca al líder'],
    '長力充足・步幅均勻穩健': ['Plenty of stamina · A steady, even stride', '豊富なスタミナ・安定したストライド', '풍부한 지구력 · 고르고 안정된 보폭', 'Gran resistencia · Zancada regular y firme'],
    '快活谷合腳法・貼內欄慳位': ['Suited to Happy Valley · Saves ground on the inside rail', 'ハッピーバレー向き・内ラチ沿いで距離を節約', '해피밸리에 적합 · 안쪽 펜스를 따라 최단 거리로 주행', 'Se adapta a Happy Valley · Ahorra terreno junto a la barandilla interior'],
    '零真錢互動賽馬文化教學賽：體驗跑馬地夜馬與沙田日馬，用白話讀懂賽果與抽水原理。': ['An interactive introduction to Hong Kong racing using virtual chips. Try Happy Valley at night and Sha Tin by day, and learn how results and takeout work.', '仮想チップで香港の競馬文化を体験。ハッピーバレーのナイターと沙田の昼間レースを楽しみながら、結果の見方と控除の仕組みを学びます。', '가상 칩으로 홍콩 경마 문화를 체험하세요. 해피밸리 야간 경주와 샤틴 주간 경주를 즐기며 결과 읽는 법과 공제 원리를 배웁니다.', 'Descubre la cultura hípica de Hong Kong con fichas virtuales. Prueba Happy Valley de noche y Sha Tin de día y aprende a interpretar los resultados y las deducciones.'],
    '落場教學賽': ['Race lessons', '競馬の体験レッスン', '경마 체험 레슨', 'Lecciones de carreras'],
    '像素賽馬實況': ['Live pixel horse race', 'ドット絵競馬の実況画面', '픽셀 경마 실황', 'Carrera de caballos en píxeles en directo'],
    '關閉': ['Close', '閉じる', '닫기', 'Cerrar'],
    '遊戲冇回應': ['The game is not responding. Please try again.', 'ゲームが応答しません。もう一度お試しください。', '게임이 응답하지 않습니다. 다시 시도해 주세요.', 'El juego no responde. Vuelve a intentarlo.'],
    '比賽出錯': ['The race could not finish. Please try again.', 'レースを完了できませんでした。もう一度お試しください。', '경주를 완료하지 못했습니다. 다시 시도해 주세요.', 'No se pudo completar la carrera. Vuelve a intentarlo.'],
    '獨贏': ['Win', '単勝', '단승식', 'Ganador'],
    '位置': ['Place', '複勝', '연승식', 'Posición'],
    '連贏': ['Quinella', '馬連', '복승식', 'Quiniela'],
    '連贏（Q）': ['Quinella', '馬連 (Q)', '복승식 (Q)', 'Quiniela'],
    '位置 Q': ['Quinella Place', 'ワイド (PQ)', '복연승식 (PQ)', 'Quiniela Posición'],
    '單 T': ['Trio', '3連複', '삼복승식', 'Trío'],
    '三重彩': ['Tierce', '3連単', '삼쌍승식', 'Trifecta'],
    '單 T／三重彩': ['Trio / Tierce', '3連複／3連単', '삼복승식 / 삼쌍승식', 'Trío / Trifecta'],
    '前置': ['Stalker', '先行', '선입', 'Cerca de la punta'],
    '後上': ['Closer', '追込', '후방 추입', 'Rematador'],
    '開閘起跑': ['START RACE', 'レース開始', '경주 시작', 'INICIAR CARRERA'],
    '▶ 開閘起跑': ['▶ START RACE', '▶ レース開始', '▶ 경주 시작', '▶ INICIAR CARRERA'],
    '已選好心水馬，按「開閘起跑」。': ['Selection ready. Press “START RACE”.', '選択完了。「レース開始」を押してください。', '선택 완료. “경주 시작”을 누르세요.', 'Selección lista. Pulsa “INICIAR CARRERA”.'],
    '揀一隻馬，佢跑第一你就中。最簡單，但最難估。': ['Pick one horse to finish first. The rule is simple, but predicting the winner is hard.', '1着になる馬を1頭選びます。ルールは簡単でも、勝ち馬を当てるのは難しいものです。', '1위로 들어올 말 한 마리를 고르세요. 규칙은 간단하지만 우승마를 맞히기는 어려워요.', 'Elige un caballo para ganar. La regla es sencilla, pero acertar el ganador es difícil.'],
    '揀一隻馬，跑入頭三名就中。中嘅機會大啲，但派彩通常少啲。出賽馬匹少嘅時候規則唔同，留意場內公布。': ['Pick one horse to finish in the top three. It is easier to win, but payouts are usually smaller. With fewer runners, the rules can differ; check the race conditions.', '3着以内に入る馬を1頭選びます。当たりやすい分、払戻しは通常少なめです。出走頭数が少ない場合は条件が変わるため、場内の案内を確認しましょう。', '상위 3위 안에 들 말 한 마리를 고르세요. 적중 가능성이 높지만 배당은 보통 더 낮아요. 출전마가 적으면 조건이 달라지므로 현장 안내를 확인하세요.', 'Elige un caballo que termine entre los tres primeros. Hay más posibilidades de acertar, pero el pago suele ser menor. Con menos participantes las condiciones pueden cambiar; consulta la información de la carrera.'],
    '揀兩隻馬，佢哋包辦頭兩名就中，邊隻先到都得。': ['Pick two horses to finish first and second, in either order.', '1着と2着になる馬を2頭選びます。着順はどちらが先でも構いません。', '1위와 2위로 들어올 말 두 마리를 고르세요. 도착 순서는 상관없어요.', 'Elige los dos caballos que terminarán primero y segundo, en cualquier orden.'],
    '揀兩隻馬，兩隻都跑入頭三名就中，唔理次序。': ['Pick two horses. Both must finish in the top three, in any order.', '馬を2頭選び、両方が3着以内なら的中です。着順は問いません。', '말 두 마리를 고르세요. 두 마리 모두 상위 3위 안에 들면 순서에 관계없이 적중해요.', 'Elige dos caballos. Ambos deben terminar entre los tres primeros, sin importar el orden.'],
    '揀三隻馬。單 T 只要佢哋係頭三名，唔理次序；三重彩要連次序都啱，難好多。': ['Pick three horses. Trio requires the top three in any order; Tierce requires their exact finishing order, making it harder.', '馬を3頭選びます。3連複は3着以内の3頭を順不同で当てます。3連単は着順まで当てるため、難度が上がります。', '말 세 마리를 고르세요. 삼복승식은 상위 3마리를 순서와 관계없이 맞히면 되지만, 삼쌍승식은 순서까지 맞혀야 해서 더 어려워요.', 'Elige tres caballos. El Trío exige acertar los tres primeros sin importar el orden; la Trifecta también exige el orden exacto, por lo que es más difícil.'],
    '揀三隻：單 T 唔理次序，三重彩要連次序都啱。': ['Pick the top three: Trio accepts any order; Tierce requires the exact order.', '上位3頭を選びます。3連複は順不同、3連単は着順まで当てます。', '상위 3마리를 고르세요. 삼복승식은 순서와 무관하며, 삼쌍승식은 순서도 맞혀야 해요.', 'Elige los tres primeros: el Trío acepta cualquier orden; la Trifecta exige el orden exacto.'],
    '教學賽': ['Lessons','練習','레슨','Lecciones'],
    '選擇課堂': ['Choose a lesson','レッスンを選ぶ','레슨 선택','Elegir lección'],
    '教學賽課堂': ['Race lessons','レースのレッスン','경주 레슨','Lecciones de carreras'],
    '自由賽': ['Free race','フリー','자유 경주','Libre'],
    '虛擬籌碼': ['Virtual chips','仮想チップ','가상 칩','Fichas virtuales'],
    '完成五課後解鎖': ['Finish five lessons to unlock','5つのレッスン後に解放','5개 레슨을 마치면 잠금 해제','Completa cinco lecciones para desbloquear'],
    '玩法說明': ['How to play','遊び方','게임 방법','Cómo jugar'],
    '新手引導': ['Quick guide','はじめてガイド','초보자 가이드','Guía rápida'],
    '跳過引導': ['Skip guide','スキップ','건너뛰기','Saltar guía'],
    '重看新手引導': ['Replay guide','ガイドをもう一度','가이드 다시 보기','Repetir guía'],
    '估吓邊匹跑第一，點馬名或者賽道上嘅馬。': ['Who will finish first? Tap a name or a horse on the track.','1着を予想。馬名かコース上の馬を押して選びましょう。','1위로 들어올 말을 골라 보세요. 말 이름이나 경주로의 말을 누르세요.','Elige quién llegará primero: toca su nombre o el caballo en la pista.'],
    '點馬名或者賽道上嘅馬，揀出你嘅心水。': ['Tap a name or a horse on the track to make your pick.','馬名かコース上の馬を押して、気になる馬を選びましょう。','말 이름이나 경주로의 말을 눌러 원하는 말을 고르세요.','Toca un nombre o un caballo en la pista para elegirlo.'],
    '揀個虛擬籌碼數目，或者直接用預設值起跑。': ['Choose your virtual chips, or race with the default amount.','仮想チップ数を選ぶか、そのままの数でスタート。','가상 칩 수를 고르거나 기본 수량으로 바로 시작하세요.','Elige cuántas fichas virtuales usar o empieza con la cantidad predeterminada.'],
    '按「開閘起跑」，跟住黃色馬號睇比賽。': ['Press “START RACE” and follow the yellow numbers.','「レース開始」を押して、黄色い馬番を目印に観戦。','“경주 시작”을 누르고 노란색 말 번호를 따라가세요.','Pulsa “INICIAR CARRERA” y sigue los números amarillos.'],
    '切換賽道': ['Switch track','コース切替','경기장 전환','Cambiar pista'],
    '兩倍速度': ['Double speed','2倍速','2배속','Doble velocidad'],
    '睇賽果': ['Results','結果へ','결과 보기','Resultados'],
    '揀心水馬': ['Pick your horses','馬を選ぶ','말 고르기','Elige tus caballos'],
    '清除': ['Clear','クリア','취소','Borrar'],
    '已選': ['Picked','選択済み','선택','Elegidos'],
    '示範派彩': ['Simulated payout','体験配当','모의 배당','Pago simulado'],
    '只用虛擬籌碼': ['Virtual chips only','仮想チップのみ','가상 칩만 사용','Solo fichas virtuales'],
    '投入籌碼': ['Chips to use','チップ数','사용할 칩','Fichas en juego'],
    '早段帶頭': ['Takes the lead','序盤から先頭','초반 선두','Toma la punta'],
    '緊貼前列': ['Tracks the pace','先頭に続く','선두 추격','Sigue al líder'],
    '中段留力': ['Saves energy','中盤は温存','중반 힘 비축','Reserva energía'],
    '末段加速': ['Finishes fast','終盤に加速','종반 가속','Acelera al final'],
    '順序揀出第一、第二、第三名。': ['Pick the first three in exact order.','1〜3着を着順どおりに選びます。','1위부터 3위까지 순서대로 고르세요.','Elige los tres primeros en orden.'],
    '揀中頭三名，唔理次序。': ['Pick the first three in any order.','上位3頭を順不同で選びます。','순서와 무관하게 상위 3마리를 고르세요.','Elige los tres primeros en cualquier orden.'],
    '已揀滿，請先取消其中一匹。': ['Deselect a horse to change your picks.','選択を変更するには1頭外してください。','말을 바꾸려면 한 마리를 먼저 해제하세요.','Desmarca un caballo para cambiar la selección.'],
    '請減少投入或重置籌碼。': ['Use fewer chips or reset.','チップ数を減らすかリセットしてください。','칩을 줄이거나 초기화하세요.','Reduce o reinicia las fichas.'],
    '已按名次排好，可以起跑。': ['Order set. Ready to race.','着順を決定しました。出走できます。','순서가 정해졌습니다. 시작하세요.','Orden listo. Ya puedes empezar.'],
    '繼續揀馬': ['Back to selection','馬選びに戻る','선택으로 돌아가기','Volver a elegir'],
    '直接點賽道上嘅馬，或者喺排位表揀馬。記住馬號同綵衣，開閘後就可以跟住佢。': ['Tap a horse on the track or choose from the racecard. Follow its number and silks during the race.','コース上の馬を押すか出馬表で選択します。馬番と勝負服を目印にレースを追いましょう。','경주로의 말이나 출전표를 누르세요. 번호와 경주복으로 선택한 말을 찾을 수 있어요.','Toca un caballo en la pista o elígelo en la lista. Sigue su número y sus colores durante la carrera.'],
    '點選已揀嘅馬可以取消。玩三重彩時，揀馬順序就係預測名次。': ['Tap a selected horse to remove it. For Tierce, pick in the order you expect them to finish.','選択済みの馬を押すと解除できます。3連単では予想した着順で選びます。','선택한 말을 다시 누르면 해제돼요. 삼쌍승은 예상 도착 순서대로 고르세요.','Toca un caballo seleccionado para quitarlo. En la trifecta, elige en el orden de llegada que prevés.'],
    '揀好籌碼再開閘。賽後會解釋結果，完成五課就可以玩自由賽。': ['Choose your chips and start. See the result explained after the race. Complete all five lessons to unlock free races.','チップ数を選んでスタート。レース後に結果を解説します。5つのレッスン後にフリーレースが開放されます。','칩 수를 정하고 시작하세요. 경주 후 결과를 설명해 드려요. 5개 레슨을 마치면 자유 경주가 열려요.','Elige tus fichas y empieza. Al terminar verás la explicación del resultado. Completa las cinco lecciones para desbloquear el modo libre.'],
    '只用免費虛擬籌碼。示範派彩按玩法計算，已包括投入嘅籌碼。': ['Only free virtual chips are used. The payout depends on the lesson and includes your original chips.','無料の仮想チップのみ使用します。配当は遊び方ごとに決まり、使用したチップを含みます。','무료 가상 칩만 사용합니다. 모의 배당은 레슨에 따라 달라지며 사용한 칩이 포함됩니다.','Solo se usan fichas virtuales gratuitas. El pago depende de la modalidad e incluye las fichas utilizadas.']
  };
  const written = {
    '守好位・彎位轉向流暢': '保持有利位置・彎道轉向流暢',
    '狀態穩定・緊咬領放馬': '狀態穩定・緊跟領先馬匹',
    '長力充足・步幅均勻穩健': '耐力充足・步幅均勻穩健',
    '快活谷合腳法・貼內欄慳位': '適應跑馬地賽道・貼近內欄以節省路程',
    '遊戲冇回應': '遊戲未回應，請再試一次。',
    '比賽出錯': '比賽無法完成，請再試一次。',
    '估吓邊匹跑第一，點馬名或者賽道上嘅馬。': '猜猜哪匹馬會第一個抵達終點；點選馬名或賽道上的馬匹。',
    '點馬名或者賽道上嘅馬，揀出你嘅心水。': '點選馬名或賽道上的馬匹，選出你看好的馬。',
    '揀個虛擬籌碼數目，或者直接用預設值起跑。': '選擇虛擬籌碼數量，或直接使用預設數量起跑。',
    '按「開閘起跑」，跟住黃色馬號睇比賽。': '按「開閘起跑」，留意黃色馬號以追蹤你選的馬。',
    '睇賽果': '查看賽果',
    '揀心水馬': '選擇看好的馬',
    '順序揀出第一、第二、第三名。': '依序選出第一、第二、第三名。',
    '揀中頭三名，唔理次序。': '選出前三名，不分先後次序。',
    '已揀滿，請先取消其中一匹。': '已達選擇上限，請先取消其中一匹。',
    '繼續揀馬': '繼續選馬',
    '直接點賽道上嘅馬，或者喺排位表揀馬。記住馬號同綵衣，開閘後就可以跟住佢。': '直接點選賽道上的馬，或在出馬表選馬。記住馬號及綵衣，就能在起跑後追蹤牠。',
    '點選已揀嘅馬可以取消。玩三重彩時，揀馬順序就係預測名次。': '點選已選的馬即可取消。玩三重彩時，選馬順序就是預測名次。',
    '揀好籌碼再開閘。賽後會解釋結果，完成五課就可以玩自由賽。': '選好籌碼後即可起跑。賽後會解釋結果，完成五課即可解鎖自由賽。',
    '只用免費虛擬籌碼。示範派彩按玩法計算，已包括投入嘅籌碼。': '僅使用免費虛擬籌碼。示範派彩按玩法計算，已包含投入的籌碼。',
    '揀一隻，跑第一就中。': '選一匹馬，獲得第一名即命中。',
    '揀一隻，跑入頭三名就中。': '選一匹馬，跑進前三名即命中。',
    '揀兩隻，包辦頭兩名，唔理次序。': '選兩匹馬，包辦前兩名即命中，不分先後次序。',
    '揀兩隻，兩隻都入頭三。': '選兩匹馬，兩匹都必須跑進前三名。',
    '揀三隻：單 T 唔理次序，三重彩要連次序都啱。': '選三匹馬：單 T 不分先後次序；三重彩須連名次順序都正確。',
    '揀一隻馬，佢跑第一你就中。最簡單，但最難估。': '選一匹馬，牠獲得第一名即命中。規則最簡單，卻不容易猜中。',
    '揀一隻馬，跑入頭三名就中。中嘅機會大啲，但派彩通常少啲。出賽馬匹少嘅時候規則唔同，留意場內公布。': '選一匹馬，跑進前三名即命中。命中機會較高，但派彩通常較少。出賽馬匹較少時規則不同，請留意現場公布。',
    '揀兩隻馬，佢哋包辦頭兩名就中，邊隻先到都得。': '選兩匹馬，牠們包辦前兩名即命中，不分先後次序。',
    '揀兩隻馬，兩隻都跑入頭三名就中，唔理次序。': '選兩匹馬，兩匹都跑進前三名即命中，不分先後次序。',
    '揀三隻馬。單 T 只要佢哋係頭三名，唔理次序；三重彩要連次序都啱，難好多。': '選三匹馬。單 T 只要牠們包辦前三名，不分先後次序；三重彩則須連名次順序都正確，難度更高。'
  };
  packs.translateText = (raw, lang) => {
    if (typeof raw !== 'string') return original(raw, lang);
    const key = raw.trim();
    if ((lang === 'zh-TW' || lang === 'zh-CN') && Object.hasOwn(written, key)) return raw.replace(key, () => original(written[key], lang));
    const i = langs.indexOf(lang);
    if (i < 0) return original(raw,lang);
    let match = key.match(/^籌碼重置為 (\d+)$/);
    if (match) return raw.replace(key, () => [`Chips reset to ${match[1]}`, `チップを${match[1]}にリセットしました`, `칩을 ${match[1]}개로 초기화했습니다`, `Fichas reiniciadas a ${match[1]}`][i]);
    match = key.match(/^(\d+) 號 (.+)$/);
    if (match) return raw.replace(key, () => [`No. ${match[1]} ${original(match[2], lang)}`, `${match[1]}番 ${original(match[2], lang)}`, `${match[1]}번 ${original(match[2], lang)}`, `N.º ${match[1]} ${original(match[2], lang)}`][i]);
    if (!Object.hasOwn(copy,key)) return original(raw,lang);
    return raw.replace(key, copy[key][i]);
  };
})();
