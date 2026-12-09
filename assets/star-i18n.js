/* Chart, directory and profile controls. Keep stored IDs and search aliases language-independent. */
(() => {
  const packs = window.MJP_I18N_PACKS;
  const original = packs.translateText;
  const langs = ['en','ja','ko','es'];
  const copy = {
    '名駒':['Horse','名馬','경주마','Caballo'],
    '練馬師':['Trainer','調教師','조교사','Entrenador'],
    '騎師':['Jockey','騎手','기수','Jinete'],
    '已探索':['Explored','閲覧済み','탐색 완료','Vistos'],
    '顯示方式':['View','表示方法','보기 방식','Vista'],
    '關係圖':['Connections','つながり','관계도','Conexiones'],
    '全景':['All stars','全体図','전체 지도','Panorama'],
    '列表':['List','リスト','목록','Lista'],
    '搜尋人馬':['Find a name','名前を検索','이름 검색','Buscar'],
    '搜尋人物或名駒':['Search people or horses','人物や馬を検索','인물 또는 경주마 검색','Buscar personas o caballos'],
    '人馬關係星圖':['Horses and people on the star chart','人と馬の相関図','경주마와 인물 관계도','Mapa de personas y caballos'],
    '返回上一顆星':['Back','前の星に戻る','이전 별로','Volver'],
    '點選周邊人馬，探索彼此的關係':['Pick a nearby star to follow a connection.','周りの星を選んで、つながりをたどりましょう。','주변의 별을 눌러 관계를 살펴보세요.','Elige una estrella cercana para explorar sus vínculos.'],
    '選擇一顆星，查看相關人馬':['Pick a star to see its connections.','星を選ぶと関係する人や馬が表示されます。','별을 선택해 관련 인물과 경주마를 확인하세요.','Elige una estrella para ver sus conexiones.'],
    '點選人馬或連線':['Select a star or line','星や線を選択','별이나 선 선택','Elige una estrella o línea'],
    '連線圖例':['Connection key','線の凡例','연결선 범례','Leyenda de conexiones'],
    '訓練':['Training','調教','조교','Entrenamiento'],
    '策騎':['Riding','騎乗','기승','Monta'],
    '馬王先後':['Title order','年度代表馬の順','수상 순서','Orden de títulos'],
    '人物關係':['Personal ties','人物の縁','인물 관계','Vínculos'],
    '由騎轉練':['Jockey to trainer','騎手から調教師へ','기수 출신 조교사','De jinete a entrenador'],
    '曾訓練的馬':['Horse trained','管理馬','조교한 말','Caballo entrenado'],
    '曾策騎的馬':['Horse ridden','騎乗馬','기승한 말','Caballo que montó'],
    '較早的馬王':['Earlier champion','先に受賞','먼저 수상','Campeón anterior'],
    '較後的馬王':['Later champion','後に受賞','나중에 수상','Campeón posterior'],
    '同為騎師出身':['Both ex-jockeys','ともに元騎手','둘 다 기수 출신','Ambos exjinetes'],
    '兒子':['Son','息子','아들','Hijo'],
    '父親':['Father','父','아버지','Padre'],
    '曾任其助理':['His assistant','元助手','전 조교보','Fue su ayudante'],
    '曾跟隨的練馬師':['Head trainer','師事した調教師','스승인 조교사','Entrenador jefe'],
    '告東尼獎得主':['Award winner','受賞者','수상자','Premiado'],
    '獎項以他命名':['Award namesake','賞名の由来','상의 주인공','Da nombre al premio'],
    '縮小':['Zoom out','縮小','축소','Alejar'],
    '放大':['Zoom in','拡大','확대','Acercar'],
    '重設視角':['Reset view','表示をリセット','화면 초기화','Restablecer vista'],
    '人馬名錄':['People and horses','人物・名馬一覧','인물과 경주마 목록','Directorio de personas y caballos'],
    '篩選身份':['Filter by role','役割で絞り込み','역할 필터','Filtrar por función'],
    '找不到符合的人馬':['No matching people or horses','該当する人物や馬がいません','검색 결과가 없습니다','No hay coincidencias'],
    '清除搜尋及篩選':['Clear search and filters','検索と絞り込みを解除','검색 및 필터 지우기','Borrar búsqueda y filtros'],
    '在星圖顯示':['Show on chart','星図で表示','별자리에서 보기','Mostrar en el mapa'],
    '查看檔案':['View profile','詳細を見る','프로필 보기','Ver perfil'],
    '關閉檔案':['Close profile','詳細を閉じる','프로필 닫기','Cerrar perfil'],
    '導讀路線':['Guided tours','ガイド','추천 경로','Recorridos'],
    '上一顆星':['Previous star','前の星','이전 별','Anterior'],
    '← 上一顆星':['← Previous','← 前の星','← 이전 별','← Anterior'],
    '下一顆星 →':['Next star →','次の星 →','다음 별 →','Siguiente →'],
    '完成導讀':['Finish tour','ガイドを終了','탐색 완료','Finalizar'],
    '退出導讀':['Leave tour','ガイドを閉じる','경로 닫기','Salir del recorrido'],
    '已探索全部 24 顆香港馬場星體！':['You’ve explored all 24 racing stars!','24の星をすべて巡りました！','별 24개를 모두 탐색했습니다!','¡Has explorado las 24 estrellas!'],
    '相關人物與名駒':['People and horses connected to this story','ゆかりのある人物と名馬','관련 인물과 경주마','Personas y caballos relacionados'],
    '血統譜系':['Pedigree','血統','혈통','Pedigrí'],
    '外祖父':['Damsire','母父','외조부','Abuelo materno'],
    '重要里程碑':['Career highlights','主な歩み','주요 기록','Hitos de su carrera'],
    '名駒故事':['The horse’s story','名馬の物語','경주마 이야기','Su historia'],
    '人物故事':['Biography','人物紹介','인물 이야기','Biografía'],
    '去落場體驗賽馬 →':['Try a practice race →','レースを体験する →','연습 경주 체험하기 →','Probar una carrera →'],
    '幕後故事與冷知識':['Behind the scenes','知られざるエピソード','비하인드 스토리','Entre bastidores'],
    '參考：':['Image credit','写真提供','사진 출처','Crédito de imagen'],
    'Wikimedia Commons · 香港賽馬博物館展品 (CC)':['Wikimedia Commons · Hong Kong Racing Museum exhibit (CC)','Wikimedia Commons · 香港競馬博物館の展示品 (CC)','Wikimedia Commons · 홍콩 경마 박물관 전시물 (CC)','Wikimedia Commons · Pieza del Museo de Carreras de Hong Kong (CC)'],
    '參考示意：Ricky Kwok (CC BY-SA 4.0)':['Illustrative photo by Ricky Kwok (CC BY-SA 4.0)','参考写真 Ricky Kwok (CC BY-SA 4.0)','참고 사진 Ricky Kwok (CC BY-SA 4.0)','Imagen de referencia de Ricky Kwok (CC BY-SA 4.0)'],
    '1996 至今':['1996–present','1996年〜現在','1996년~현재','1996–actualidad'],
    '資料來源：':['Source','出典','출처','Fuente'],
    '香港賽馬會公開史料（待研究組覆核）':['Hong Kong Jockey Club archives (pending team review)','香港ジョッキークラブの公開史料（チーム確認待ち）','홍콩 자키클럽 공개 사료(팀 검토 예정)','Archivos del Hong Kong Jockey Club (pendiente de revisión)'],
    '香港賽馬會公開紀錄（待研究組覆核）':['Hong Kong Jockey Club records (pending team review)','香港ジョッキークラブの公開記録（チーム確認待ち）','홍콩 자키클럽 공개 기록(팀 검토 예정)','Registros del Hong Kong Jockey Club (pendiente de revisión)'],
    '公開賽馬史料（待研究組覆核）':['Public racing archives (pending team review)','競馬の公開史料（チーム確認待ち）','경마 공개 사료(팀 검토 예정)','Archivos hípicos públicos (pendiente de revisión)'],
    '馬':['H','馬','말','C'], '練':['T','調','조','E'], '騎':['J','騎','기','J']
  };
  for (const {pedigree} of window.MJP.stars.nodes) {
    if (!pedigree) continue;
    const year = pedigree.foaled;
    copy[year+' 年生']=['Foaled '+year,year+'年生まれ',year+'년생','Nació en '+year];
  }
  // Labels describe the other endpoint. The sentence keeps the original subject in either direction.
  const relations = {
    trains: [['曾訓練的馬','練馬師'], [
      '{a}曾訓練「{b}」。','{a} trained {b}.','{a}は{b}を管理した。',
      '{b} 담당 조교사는 {a}입니다.','{a} entrenó a {b}.']],
    rides: [['曾策騎的馬','騎師'], [
      '{a}曾策騎「{b}」。','{a} rode {b}.','{a}は{b}に騎乗した。',
      '{b}에 기승한 기수는 {a}입니다.','{a} montó a {b}.']],
    era: [['較後的馬王','較早的馬王'], [
      '「{a}」比「{b}」早獲選香港馬王。','{a} was Hong Kong Horse of the Year before {b}.',
      '{a}は{b}より先に香港年度代表馬に選ばれた。','{b}보다 먼저 홍콩 올해의 말로 뽑힌 경주마는 {a}입니다.',
      '{a} fue Caballo del Año en Hong Kong antes que {b}.']],
    career: [['同為騎師出身','同為騎師出身'], [
      '{a}和{b}都由騎師轉做練馬師。','{a} and {b} both went from riding to training horses.',
      '{a}も{b}も騎手から調教師に転身した。','{a}, {b} 두 사람 모두 기수에서 조교사로 전향했습니다.',
      '{a} y {b} pasaron de jinetes a entrenadores.']],
    'gn-jm2': [['兒子','父親'], [
      '{a}是{b}的父親。','{a} was the father of {b}.','{a}は{b}の父。','{b}의 아버지는 {a}입니다.','{a} era el padre de {b}.']],
    'tc-vh': [['告東尼獎得主','獎項以他命名'], [
      '{b}曾獲以{a}命名的「告東尼獎」。','{b} won the Tony Cruz Award, named after {a}.',
      '{b}は{a}の名を冠したトニー・クルーズ賞を受賞した。','{b} 기수는 {a}의 이름을 딴 토니 크루즈상을 받았습니다.',
      '{b} recibió el premio que lleva el nombre de {a}.']],
    'ia-ds': [['曾任其助理','曾跟隨的練馬師'], [
      '{b}曾在{a}的馬房擔任助理練馬師。','{b} worked as assistant trainer to {a}.',
      '{b}は{a}厩舎で調教助手を務めた。','{b} 조교사는 {a} 마방에서 조교보로 일했습니다.',
      '{b} fue ayudante del entrenador {a}.']]
  };
  const names = new Map(window.MJP.stars.nodes.map(n => [n.id,n.name]));
  const descriptions = new Map();
  for (const [a,b,type] of window.MJP.stars.edges) {
    const [labels,templates] = relations[a+'-'+b] || relations[type];
    const [sentence,...localized] = templates.map((template,i) => template.replace(/\{([ab])\}/g, (_,slot) => {
      const name = names.get(slot==='a' ? a : b);
      return i ? original(name,langs[i-1]) : name;
    }));
    copy[sentence] = localized;
    descriptions.set(a+'-'+b,{label:labels[0],sentence,forward:true});
    descriptions.set(b+'-'+a,{label:labels[1],sentence,forward:false});
  }
  window.describeStarLink = (a,b) => descriptions.get(a+'-'+b);
  // Extra characters in the historical records that are absent from the site-wide converter.
  const simplified = {倉:'仓',備:'备',傳:'传',僅:'仅',問:'问',堯:'尧',壟:'垄',屢:'屡',帥:'帅',從:'从',愛:'爱',敗:'败',棗:'枣',業:'业',猶:'犹',畢:'毕',聞:'闻'};
  packs.translateText = (raw,lang) => {
    if (lang==='zh-CN' && typeof raw==='string') return original(raw,lang).replace(/[倉備傳僅問堯壟屢帥從愛敗棗業猶畢聞]/g,c=>simplified[c]);
    const i = langs.indexOf(lang);
    if (i<0 || typeof raw!=='string') return original(raw,lang);
    const key = raw.trim();
    return Object.hasOwn(copy,key) ? raw.replace(key,copy[key][i]) : original(raw,lang);
  };
})();
