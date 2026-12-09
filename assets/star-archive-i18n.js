/* Archive translations of the existing draft profiles, not independent fact checking.
   Load after data.js and i18n-packs.js, before i18n.js. Source caveats are retained. */
(() => {
  'use strict';
  const packs = window.MJP_I18N_PACKS;
  const stars = window.MJP?.stars;
  if (!packs || !stars || typeof packs.translateText !== 'function') return;
  const original = packs.translateText;
  const langs = ['en', 'ja', 'ko', 'es'];
  const copy = Object.create(null);
  const byId = Object.fromEntries(stars.nodes.map(node => [node.id, node]));
  const expand = (text, lang) => text.replace(/\{([a-z0-9]+)\}(은|는|을|를|과|와|이|가)?/g, (token, id, particle = '') => {
    if (!byId[id]) return token;
    const name = original(byId[id].name, lang);
    if (lang !== 'ko' || !particle) return name + particle;
    const spoken = name.replace(/\s*\([^)]*\)/g, '').trim();
    const syllable = spoken.codePointAt(spoken.length - 1);
    if (syllable < 0xAC00 || syllable > 0xD7A3) return name + particle;
    const finalConsonant = (syllable - 0xAC00) % 28 !== 0;
    const pairs = {은:['은','는'],는:['은','는'],을:['을','를'],를:['을','를'],과:['과','와'],와:['과','와'],이:['이','가'],가:['이','가']};
    return name + pairs[particle][finalConsonant ? 0 : 1];
  });
  const add = (source, translations) => {
    if (typeof source === 'string' && Array.isArray(translations)) copy[source] = translations.map((text, i) => expand(text, langs[i]));
  };
  // Stable IDs bind translations to exact source strings without modifying MJP data.
  const profiles = {
    kv: {
      bio: ['An emblematic champion of Hong Kong’s early professional era, {kv} was Horse of the Year three times. Successful over both short and long distances, he became the older generation’s enduring “iron horse”.', '香港競馬のプロ化初期を象徴する名馬{kv}は、年度代表馬に3度選ばれた。短距離から長距離まで活躍し、年配ファンにとって「鉄馬」の代名詞となった。', '홍콩 경마 프로화 초기의 대표 명마 {kv}는 올해의 말에 세 번 선정됐다. 단거리와 장거리에서 모두 활약하며 이전 세대 팬들에게 ‘철마’의 상징이 됐다.', '{kv}, figura de los inicios del profesionalismo en Hong Kong, fue Caballo del Año tres veces. Brilló en distancias cortas y largas y se convirtió en el «caballo de hierro» de toda una generación.'],
      fact: ['{kv} was the first horse to win Hong Kong Horse of the Year three times, an icon of the city’s racing in the 1970s.', '{kv}は香港年度代表馬を初めて3度受賞した馬で、1970年代の香港競馬を象徴する存在だった。', '{kv}는 홍콩 올해의 말에 세 번 선정된 최초의 경주마로, 1970년대 홍콩 경마의 상징이었다.', '{kv} fue el primer triple Caballo del Año de Hong Kong y un símbolo de las carreras de los años setenta.'],
      milestones: [
        ['Won the Champions & Chater Cup, beginning his reign.', 'チャンピオンズ＆チャターカップを制し、王者への道を開く。', '챔피언스 앤드 채터 컵 우승으로 전성기를 열었다.', 'Ganó la Champions & Chater Cup e inició su reinado.'],
        ['Named Hong Kong Horse of the Year in three consecutive seasons.', '3シーズン連続で香港年度代表馬に選出。', '세 시즌 연속 홍콩 올해의 말에 선정됐다.', 'Fue Caballo del Año de Hong Kong tres temporadas seguidas.'],
        ['Retired with honours and became a prominent subject in the Hong Kong Racing Museum.', '栄誉ある引退を迎え、香港競馬博物館の重要な展示題材となる。', '명예롭게 은퇴한 뒤 홍콩 경마박물관의 주요 전시 주제가 됐다.', 'Se retiró con honores y pasó a ocupar un lugar destacado en el Museo de las Carreras de Hong Kong.']
      ]
    },
    gn: {
      bio: ['A legendary Australian jockey before turning trainer, {gn} came to Hong Kong in the 1970s and won 11 trainers’ championships. He trained {kv} and passed his methods to his son {jm2}, shaping local racing for almost half a century.', 'オーストラリアの名騎手だった{gn}は1970年代に香港へ渡り、調教師王座を11度獲得。{kv}を育て、その理念を息子{jm2}へ受け継ぎ、香港競馬に約半世紀の影響を残した。', '호주의 전설적인 기수였던 {gn}는 1970년대 홍콩에 진출해 조교사 챔피언을 11차례 차지했다. {kv}를 키우고 아들 {jm2}에게 훈련 철학을 전하며 약 반세기 동안 홍콩 경마에 영향을 미쳤다.', 'Jinete legendario en Australia, {gn} llegó a Hong Kong en los años setenta y ganó 11 campeonatos de entrenadores. Preparó a {kv} y transmitió sus métodos a su hijo {jm2}, influyendo en el sector durante casi medio siglo.'],
      fact: ['Before becoming a trainer, {gn} was a world-class jockey and an Epsom Derby winner.', '{gn}は調教師になる前、英国のエプソムダービーも勝った世界的騎手だった。', '{gn}는 조교사가 되기 전 영국 엡섬 더비에서도 우승한 세계적인 기수였다.', 'Antes de ser entrenador, {gn} fue un jinete de élite y ganó el Derby de Epsom.'],
      milestones: [
        ['Started training in Hong Kong, introducing modern Australian methods.', '香港で開業し、近代的なオーストラリア式調教を導入。', '홍콩에서 조교사 생활을 시작하며 현대적인 호주식 훈련법을 도입했다.', 'Comenzó a entrenar en Hong Kong e introdujo métodos australianos modernos.'],
        ['Won the Hong Kong trainers’ championship 11 times.', '香港の調教師王座を計11度獲得。', '홍콩 조교사 챔피언을 총 11차례 차지했다.', 'Ganó 11 campeonatos de entrenadores de Hong Kong.'],
        ['Retired and handed the stable to his son {jm2}.', '引退し、息子{jm2}へ厩舎を引き継ぐ。', '은퇴하고 아들 {jm2}에게 마방을 넘겼다.', 'Se retiró y entregó la cuadra a su hijo {jm2}.']
      ]
    },
    rv: {
      bio: ['{rv} remains Hong Kong’s only horse to sweep the Stewards’ Cup, Hong Kong Gold Cup and Champions & Chater Cup in one season. A three-time Horse of the Year, he was one of Sha Tin’s defining names in the 1990s.', '{rv}はスチュワーズカップ、香港ゴールドカップ、チャンピオンズ＆チャターカップを同一シーズンに全勝した香港唯一の三冠馬。年度代表馬を3度受賞し、1990年代の沙田を代表した。', '{rv}는 한 시즌에 스튜어즈 컵, 홍콩 골드 컵, 챔피언스 앤드 채터 컵에서 모두 우승한 홍콩 유일의 삼관마다. 올해의 말에 세 차례 선정되며 1990년대 샤틴을 대표했다.', '{rv} sigue siendo el único caballo de Hong Kong que ganó en una temporada la Stewards’ Cup, la Hong Kong Gold Cup y la Champions & Chater Cup. Triple Caballo del Año, marcó el Sha Tin de los noventa.'],
      fact: ['The Triple Crown spans 1,600 to 2,400 metres and demands both speed and stamina. Thirty years later, no second horse had completed the feat.', '三冠は1600〜2400メートルに及び、速さと持久力の両方が必要。30年を経ても、同じ偉業を達成した2頭目は現れていない。', '삼관 경주는 1,600~2,400m에 걸쳐 속도와 지구력을 모두 요구한다. 30년이 지나도록 두 번째 달성마는 나오지 않았다.', 'La Triple Corona abarca de 1.600 a 2.400 metros y exige velocidad y resistencia. Treinta años después, ningún segundo caballo había repetido la hazaña.'],
      milestones: [
        ['Won the Hong Kong Derby, joining the elite stayers.', '香港ダービーを制し、一流の長距離馬へ。', '홍콩 더비 우승으로 정상급 장거리마 대열에 올랐다.', 'Ganó el Derby de Hong Kong y entró en la élite de fondo.'],
        ['Swept all three Triple Crown races in one season, a unique achievement.', '同一シーズンに三冠全3戦を制し、唯一の三冠馬となる。', '한 시즌 삼관 전 경주를 석권한 유일한 말이 됐다.', 'Ganó las tres pruebas de la Triple Corona en una temporada, una hazaña única.'],
        ['Represented Hong Kong in the Arlington Million in the United States.', '香港代表として米国アーリントンミリオンへ遠征。', '홍콩을 대표해 미국 알링턴 밀리언에 출전했다.', 'Representó a Hong Kong en el Arlington Million de Estados Unidos.']
      ]
    },
    ia: {
      bio: ['With a background in Singapore, Malaysia and Britain, {ia} won three Hong Kong trainers’ titles. His 2000 Yasuda Kinen victory with {iw} opened a new chapter for Hong Kong horses in overseas Group 1 racing.', 'シンガポール、マレーシア、英国に背景を持つ{ia}は、香港の調教師王座を3度獲得。2000年に{iw}で安田記念を制し、香港馬の海外G1挑戦に新たな道を開いた。', '싱가포르·말레이시아와 영국에서 경험을 쌓은 {ia}는 홍콩 조교사 챔피언을 세 번 차지했다. 2000년 {iw}와 야스다 기념에서 우승하며 홍콩 경주마의 해외 G1 진출에 새 장을 열었다.', 'Con trayectoria en Singapur, Malasia y Gran Bretaña, {ia} ganó tres títulos de entrenadores en Hong Kong. Su victoria con {iw} en el Yasuda Kinen de 2000 abrió una nueva etapa para los caballos hongkoneses en los G1 extranjeros.'],
      fact: ['His decision to take a Hong Kong horse to Japan, despite doubts, showed that locally trained runners could challenge the world’s best.', '周囲の疑問を押して香港馬を日本へ送り、地元調教馬でも世界の強豪に挑めることを示した。', '주변의 의문에도 홍콩 말을 일본으로 보내 현지에서 훈련한 말도 세계 강자에게 도전할 수 있음을 보여줬다.', 'Pese a las dudas, llevó un caballo de Hong Kong a Japón y demostró que la preparación local podía competir con los mejores.'],
      milestones: [
        ['Opened a Hong Kong stable and quickly rose through precise training methods.', '香港で開業し、緻密な調教ですぐに上位へ進出。', '홍콩에 마방을 열고 정밀한 훈련으로 빠르게 상위권에 올랐다.', 'Abrió cuadra en Hong Kong y destacó pronto por su preparación meticulosa.'],
        ['Sent {iw} to Tokyo to win the Yasuda Kinen, making an impact across Asia.', '{iw}を東京へ送り、安田記念制覇でアジア競馬界を驚かせた。', '{iw}를 도쿄에 보내 야스다 기념에서 우승하며 아시아 경마계를 놀라게 했다.', 'Envió a {iw} a Tokio y ganó el Yasuda Kinen, sorprendiendo a Asia.'],
        ['Retired with honours; his stable methods influenced later trainers.', '栄誉ある引退。厩舎運営の理念は後進にも影響を残す。', '명예롭게 은퇴했으며 마방 운영 철학은 후배 조교사들에게 영향을 남겼다.', 'Se retiró con honores y dejó métodos que influyeron en otros entrenadores.']
      ]
    },
    iw: {
      bio: ['A pioneer of Hong Kong’s international racing, {iw} produced a powerful late run to win the 2000 Yasuda Kinen in Tokyo. He became Hong Kong’s first representative to win an overseas Group 1, opening a new international chapter.', '香港競馬の国際進出を切り開いた{iw}。2000年、東京の安田記念を鋭い末脚で制し、海外G1を勝った初の香港代表となった。', '홍콩 경마의 국제 진출을 이끈 {iw}는 2000년 도쿄 야스다 기념에서 강력한 막판 추입으로 우승했다. 해외 G1에서 우승한 최초의 홍콩 대표가 되며 새 국제화 시대를 열었다.', 'Pionero de la proyección internacional de Hong Kong, {iw} ganó el Yasuda Kinen de 2000 en Tokio con una potente remontada. Fue el primer representante de Hong Kong en vencer en un G1 extranjero.'],
      fact: ['After his Yasuda Kinen win, many Hong Kong viewers vividly remembered news images of China’s national flag and Hong Kong’s flag together at the racecourse.', '安田記念優勝後、競馬場に中国国旗と香港の区旗が並ぶニュース映像が、多くの香港市民の記憶に残った。', '야스다 기념 우승 뒤 경마장에 중국 국기와 홍콩 깃발이 나란히 걸린 뉴스 장면은 많은 시민에게 깊은 인상을 남겼다.', 'Tras su victoria, muchos espectadores recordaron las imágenes de las banderas de China y Hong Kong juntas en el hipódromo.'],
      milestones: [
        ['Won the Hong Kong Sprint and emerged as a leading runner.', '香港スプリントを制し、頭角を現す。', '홍콩 스프린트 우승으로 두각을 나타냈다.', 'Ganó el Hong Kong Sprint y empezó a destacar.'],
        ['Won Japan’s Yasuda Kinen, a first in Hong Kong racing history.', '安田記念を制し、香港競馬史上初の偉業を達成。', '일본 야스다 기념 우승으로 홍콩 경마의 역사를 썼다.', 'Ganó el Yasuda Kinen de Japón, un hito para Hong Kong.'],
        ['Named Hong Kong Horse of the Year twice, establishing his early-millennium dominance.', '香港年度代表馬を2度受賞し、世紀初頭の主役となる。', '홍콩 올해의 말에 두 번 선정되며 새천년 초기의 강자로 자리 잡았다.', 'Fue Caballo del Año de Hong Kong dos veces y dominó el inicio del milenio.']
      ]
    },
    tc: {
      bio: ['A graduate of Hong Kong’s first professional-era apprentice school intake, {tc} won six jockeys’ titles. He then became a two-time champion trainer and developed {sw}, setting a local benchmark for the jockey-to-trainer career path.', '香港競馬プロ化後の見習騎手学校第1期生{tc}は、騎手として6度の王座を獲得。転身後は調教師王座を2度制し、{sw}を育て、地元の騎手から調教師への道の模範となった。', '홍콩 경마 프로화 이후 첫 기수학교 졸업생인 {tc}는 기수 챔피언을 여섯 번 차지했다. 조교사 전향 후에도 두 번 정상에 오르고 {sw}를 키우며 현지 기수의 경력 전환을 대표했다.', 'Miembro de la primera promoción de aprendices de la era profesional, {tc} ganó seis títulos de jockey. Después fue dos veces campeón de entrenadores y preparó a {sw}, ejemplo de esa transición profesional en Hong Kong.'],
      fact: ['The HKJC’s annual Tony Cruz Award for the best-performing local jockey is named after him.', '香港ジョッキークラブが毎年最優秀地元騎手に贈る「トニー・クルーズ賞」は彼にちなむ。', '홍콩 자키클럽이 매년 성적이 가장 좋은 현지 기수에게 수여하는 토니 크루즈 상은 그의 이름을 땄다.', 'El premio anual Tony Cruz del HKJC al mejor jinete local lleva su nombre.'],
      milestones: [
        ['Joined the first intake of Hong Kong’s apprentice jockey school.', '香港見習騎手学校の第1期生として入学。', '홍콩 기수학교 첫 기수로 입학했다.', 'Ingresó en la primera promoción de la escuela de aprendices de Hong Kong.'],
        ['Won six Hong Kong jockeys’ titles and established a reputation in Europe.', '香港騎手王座を6度獲得し、欧州でも名を上げる。', '홍콩 기수 챔피언을 여섯 번 차지하고 유럽에서도 명성을 얻었다.', 'Ganó seis títulos de jockey en Hong Kong y se hizo un nombre en Europa.'],
        ['Became a trainer, won two titles and guided {sw} through 17 straight wins.', '調教師に転身して2度の王座を獲得し、{sw}の17連勝を支えた。', '조교사로 전향해 두 차례 정상에 오르고 {sw}의 17연승을 이끌었다.', 'Se hizo entrenador, ganó dos títulos y llevó a {sw} a 17 victorias seguidas.']
      ]
    },
    sw: {
      bio: ['One of Hong Kong’s most celebrated sprinters, {sw} began his career with 17 straight wins and later won Japan’s Sprinters Stakes. His Sha Tin appearances drew huge crowds and gave many Hongkongers their defining image of a champion.', '香港を代表する伝説の短距離馬{sw}は、デビューから17連勝し、日本のスプリンターズステークスも制した。沙田の出走には大観衆が集まり、多くの香港人にとって名馬の原風景となった。', '홍콩의 전설적인 단거리마 {sw}는 데뷔부터 17연승을 기록하고 일본 스프린터스 스테이크스에서도 우승했다. 샤틴에 출전할 때마다 많은 관중이 몰렸으며 수많은 홍콩인에게 챔피언의 인상을 남겼다.', '{sw}, uno de los grandes velocistas de Hong Kong, inició su carrera con 17 triunfos seguidos y ganó el Sprinters Stakes de Japón. Sus actuaciones en Sha Tin atraían multitudes y definieron para muchos la imagen de un campeón.'],
      fact: ['A life-size bronze statue of {sw} stands at Sha Tin’s public entrance and remains a popular photo landmark.', '沙田競馬場の一般入場口には{sw}の等身大銅像があり、人気の撮影スポットとなっている。', '샤틴 경마장 일반석 입구의 실물 크기 {sw} 동상은 지금도 인기 촬영 장소다.', 'Una estatua de bronce de tamaño natural de {sw} preside la entrada pública de Sha Tin y sigue siendo un lugar popular para fotografiarse.'],
      milestones: [
        ['Won easily on debut, beginning his 17-race winning streak.', 'デビュー戦を楽勝し、17連勝の伝説を始める。', '데뷔전 완승으로 17연승의 전설을 시작했다.', 'Ganó con facilidad en su debut e inició la racha de 17 triunfos.'],
        ['Won successive Hong Kong Sprints and swept the Hong Kong Sprint Triple Crown.', '香港スプリントを連覇し、香港の短距離三冠も達成。', '홍콩 스프린트 연속 우승과 홍콩 단거리 삼관을 달성했다.', 'Ganó sucesivos Hong Kong Sprints y completó la Triple Corona de velocidad.'],
        ['Won the Group 1 Sprinters Stakes at Nakayama in Japan.', '日本の中山でG1スプリンターズステークスを制す。', '일본 나카야마에서 G1 스프린터스 스테이크스에서 우승했다.', 'Ganó el G1 Sprinters Stakes en Nakayama, Japón.']
      ]
    },
    fc: {
      bio: ['South African jockey {fc} was known in Hong Kong for calm, precise riding. He rode {sw} through almost the entire 17-win streak, illustrating the importance of lasting trust between horse and rider.', '南アフリカ出身の{fc}は、香港で長年、冷静で正確な騎乗を評価された。{sw}の17連勝期のほぼ全てに騎乗し、人馬の長い信頼関係の大切さを示した。', '남아프리카공화국 출신 {fc}는 홍콩에서 오랫동안 침착하고 정확한 기승으로 알려졌다. {sw}의 17연승 시기 거의 전 경주를 함께하며 말과 기수의 오랜 신뢰가 얼마나 중요한지 보여줬다.', 'El sudafricano {fc} destacó en Hong Kong por su calma y precisión. Montó a {sw} durante casi toda su racha de 17 triunfos, mostrando la importancia de una relación duradera entre caballo y jinete.'],
      fact: ['Years later, {fc} still spoke of {sw} in interviews as a once-in-a-lifetime experience of speed.', '何年後のインタビューでも、{fc}は{sw}との騎乗を一生に一度の速さの体験と語った。', '오랜 시간이 지난 인터뷰에서도 {fc}는 {sw}에 탄 경험을 평생 만나기 힘든 속도의 체험으로 회상했다.', 'Años después, {fc} seguía describiendo en entrevistas a {sw} como una experiencia de velocidad irrepetible.'],
      milestones: [
        ['Began a long Hong Kong riding career and became a mainstay of local racing.', '香港で長期の騎乗を始め、地元競馬の中核となる。', '홍콩에서 장기 기승을 시작하고 현지 경마의 주축이 됐다.', 'Comenzó una larga etapa en Hong Kong y se convirtió en un referente local.'],
        ['Partnered {sw} through 17 straight wins and victory in Japan’s Sprinters Stakes.', '{sw}と17連勝を達成し、日本のスプリンターズステークスも制覇。', '{sw}와 17연승 및 일본 스프린터스 스테이크스 우승을 달성했다.', 'Logró con {sw} 17 triunfos seguidos y el Sprinters Stakes japonés.'],
        ['Returned to South Africa and became a riding instructor for younger jockeys.', '南アフリカに戻り、後進の騎手を育てる指導者となる。', '남아공으로 돌아가 기승 지도자로 후배 기수를 육성했다.', 'Regresó a Sudáfrica y pasó a formar a jóvenes jockeys.']
      ]
    },
    df: {
      bio: ['A champion trainer in South Africa, {df} came to Hong Kong in 2003 and soon developed {vp}. Hong Kong Derby, QEII Cup and Dubai Sheema Classic victories helped bring local stayers onto the world stage.', '南アフリカのチャンピオン調教師{df}は2003年に来港し、{vp}を育てた。香港ダービー、クイーンエリザベスII世カップ、ドバイシーマクラシックの勝利で、香港の長距離馬を世界の舞台へ押し上げた。', '남아공 챔피언 조교사 {df}는 2003년 홍콩에 와서 {vp}를 키웠다. 홍콩 더비, 퀸 엘리자베스 2세 컵, 두바이 시마 클래식 우승을 통해 홍콩 장거리마를 세계무대로 이끌었다.', 'Campeón de entrenadores en Sudáfrica, {df} llegó a Hong Kong en 2003 y pronto preparó a {vp}. Sus victorias en el Derby de Hong Kong, la QEII Cup y el Dubai Sheema Classic proyectaron a los fondistas locales al mundo.'],
      fact: ['His son is jockey Luke Ferraris, a two-time champion apprentice in South Africa who later came to ride in Hong Kong.', '息子は騎手ルーク・フェラリス。南アフリカで最優秀見習騎手に2度輝き、その後香港で騎乗した。', '그의 아들은 기수 루크 페라리스다. 남아공 챔피언 견습기수에 두 번 오른 뒤 홍콩에서 기승했다.', 'Su hijo es el jockey Luke Ferraris, dos veces campeón de aprendices en Sudáfrica, que después vino a montar a Hong Kong.'],
      milestones: [
        ['Invited by the HKJC to open a training stable in Hong Kong.', '香港ジョッキークラブの招きで香港に厩舎を開業。', '홍콩 자키클럽의 초청으로 홍콩에 마방을 열었다.', 'El HKJC lo invitó a abrir cuadra en Hong Kong.'],
        ['Trained {vp} to win the World Racing Championships series.', '{vp}をワールドレーシングチャンピオンシップ総合優勝へ導く。', '{vp}를 월드 레이싱 챔피언십 종합 우승으로 이끌었다.', 'Preparó a {vp} para ganar la serie World Racing Championships.'],
        ['Took {vp} to Dubai to win the Sheema Classic.', '{vp}とドバイへ遠征し、シーマクラシックを制す。', '{vp}와 두바이에 원정해 시마 클래식에서 우승했다.', 'Llevó a {vp} a Dubái y ganó el Sheema Classic.']
      ]
    },
    vp: {
      bio: ['A leading Hong Kong stayer of the 2000s, {vp} won the 2005 World Racing Championships series and the 2007 Dubai Sheema Classic. Those victories challenged the idea that Hong Kong horses excelled only at sprinting.', '2000年代の香港を代表する長距離馬{vp}は、2005年のワールドレーシングチャンピオンシップ総合優勝、2007年のドバイシーマクラシック制覇を達成。香港馬は短距離だけという見方を覆した。', '2000년대 홍콩의 대표 장거리마 {vp}는 2005년 월드 레이싱 챔피언십 종합 우승과 2007년 두바이 시마 클래식 우승을 달성했다. 홍콩 말은 단거리에만 강하다는 고정관념을 깨뜨렸다.', '{vp}, gran fondista hongkonés de los años 2000, ganó la serie World Racing Championships de 2005 y el Dubai Sheema Classic de 2007. Sus triunfos cuestionaron la idea de que Hong Kong solo producía velocistas.'],
      fact: ['After retirement, {vp} moved to a farm in New Zealand and is still remembered as one of Hong Kong’s finest middle-distance and staying horses.', '引退後はニュージーランドの牧場で余生を送り、香港史上屈指の中長距離馬として記憶されている。', '은퇴 후 뉴질랜드 목장으로 옮긴 {vp}는 지금도 홍콩 역사상 최고의 중장거리마 중 하나로 기억된다.', 'Tras retirarse, {vp} se trasladó a una granja de Nueva Zelanda y sigue siendo recordado entre los mejores caballos hongkoneses de media y larga distancia.'],
      milestones: [
        ['Won the Hong Kong Derby, QEII Cup and Hong Kong Cup to take the World Racing Championships title.', '香港ダービー、クイーンエリザベスII世カップ、香港カップを制し、世界シリーズ総合優勝。', '홍콩 더비, QEII 컵, 홍콩 컵에서 우승하며 세계 시리즈 종합 챔피언이 됐다.', 'Ganó el Derby de Hong Kong, la QEII Cup y la Hong Kong Cup, y se llevó el título de la serie mundial.'],
        ['Won the Dubai Sheema Classic at Nad Al Sheba.', 'ナドアルシバでドバイシーマクラシックを制覇。', '나드 알 시바에서 두바이 시마 클래식에서 우승했다.', 'Ganó el Dubai Sheema Classic en Nad Al Sheba.'],
        ['Named Hong Kong Horse of the Year, cementing his staying reputation.', '香港年度代表馬に選出され、長距離の代表格となる。', '홍콩 올해의 말에 선정되며 대표 장거리마로 자리 잡았다.', 'Fue Caballo del Año de Hong Kong y consolidó su prestigio como fondista.']
      ]
    },
    dw: {
      bio: ['Nicknamed “Thirteen”, {dw} won 13 consecutive Hong Kong jockeys’ titles from 2000/01 to 2012/13 and recorded 1,813 local wins. He retired from riding in 2019 and became a trainer, following a path also taken by {tc}.', '「十三少」の愛称で知られる{dw}は、2000/01〜2012/13に香港騎手王座を13連覇し、通算1813勝を記録。2019年に騎手を引退して調教師となり、{tc}と同じ転身の道を歩んだ。', '‘13연패의 사나이’로 불린 {dw}는 2000/01~2012/13 시즌 홍콩 기수 챔피언을 13연속 차지하고 현지 통산 1,813승을 기록했다. 2019년 기수 은퇴 후 {tc}처럼 조교사로 전향했다.', 'Apodado «Trece», {dw} ganó 13 títulos consecutivos de jockey entre 2000/01 y 2012/13 y sumó 1.813 victorias en Hong Kong. Se retiró de la monta en 2019 y se hizo entrenador, como {tc}.'],
      fact: ['During his riding career, {dw} was central to fans’ choices almost every raceday; “back Whyte” became a familiar phrase at Hong Kong racecourses.', '騎手時代はほぼ毎開催ファンの注目を集め、「韋達を買う」が香港競馬場の流行語になった時期もあった。', '기수 시절 {dw}는 거의 매 경마일 팬들의 주목을 받았으며 ‘와이트에게 걸어라’가 홍콩 경마장의 유행어가 되기도 했다.', 'Durante su etapa de jockey era una referencia casi cada jornada; «apostar por Whyte» llegó a ser una expresión habitual en los hipódromos.'],
      milestones: [
        ['Won an unprecedented 13 consecutive Hong Kong jockeys’ championships.', '前例のない香港騎手王座13連覇を達成。', '전례 없는 홍콩 기수 챔피언 13연패를 달성했다.', 'Ganó 13 campeonatos consecutivos de jockey, algo sin precedentes.'],
        ['Retired with 1,813 Hong Kong wins and received a trainer’s licence.', '香港1813勝で騎手を引退し、調教師免許を取得。', '홍콩 1,813승으로 기수 생활을 마치고 조교사 면허를 받았다.', 'Se retiró con 1.813 victorias y obtuvo licencia de entrenador.'],
        ['As trainer, won the Hong Kong Gold Cup and Champions & Chater Cup with Russian Emperor.', '調教師としてロシアンエンペラーで香港ゴールドカップとチャンピオンズ＆チャターカップを制す。', '조교사로 러시안 엠퍼러와 홍콩 골드 컵 및 챔피언스 앤드 채터 컵에서 우승했다.', 'Como entrenador ganó con Russian Emperor la Hong Kong Gold Cup y la Champions & Chater Cup.']
      ]
    },
    jm2: {
      bio: ['Known locally as “Big Moore”, {jm2} inherited his father {gn}’s stable and ran it for 35 years. With 1,735 Hong Kong wins and champions including {aq} and {bt}, he became one of modern local racing’s most influential trainers.', '「大摩」の愛称を持つ{jm2}は父{gn}の厩舎を継ぎ、35年間運営。香港通算1735勝、{aq}や{bt}などの名馬を育て、現代香港競馬を代表する調教師となった。', '‘큰 무어’라는 애칭의 {jm2}는 아버지 {gn}의 마방을 이어 35년간 운영했다. 홍콩 통산 1,735승과 {aq}, {bt} 같은 명마를 배출하며 현대 홍콩 경마의 주요 조교사가 됐다.', 'Conocido como «Big Moore», {jm2} heredó la cuadra de su padre {gn} y la dirigió 35 años. Sus 1.735 triunfos en Hong Kong y campeones como {aq} y {bt} lo convirtieron en uno de los entrenadores modernos más influyentes.'],
      fact: ['Moore excelled at sourcing high-quality privately purchased horses overseas for Hong Kong’s biggest races, collecting numerous Derby and international trophies.', '海外で個別に購入した優秀な競走馬を香港の大レースへ導入する手腕に優れ、ダービーや国際競走の多数のトロフィーを手にした。', '무어는 해외의 우수한 개인 구매마를 홍콩의 주요 경주에 데려오는 데 능해 더비와 국제경주 트로피를 수없이 모았다.', 'Moore destacó al buscar caballos de compra privada en el extranjero para las grandes pruebas de Hong Kong, acumulando trofeos del Derby y de carreras internacionales.'],
      milestones: [
        ['Took over his father {gn}’s stable, starting the John Moore era.', '父{gn}の厩舎を継ぎ、大摩時代を始める。', '아버지 {gn}의 마방을 이어받으며 존 무어 시대를 열었다.', 'Heredó la cuadra de {gn} e inició la era de John Moore.'],
        ['Developed highly rated {aq} and two-time Horse of the Year {bt}.', '世界的な高評価馬{aq}と年度代表馬2度の{bt}を育成。', '국제 고평가마 {aq}와 두 차례 올해의 말 {bt}를 키웠다.', 'Preparó al muy valorado {aq} y al doble Caballo del Año {bt}.'],
        ['Retired with 1,735 wins, a milestone in Hong Kong training.', '1735勝で引退し、香港調教師史に節目を刻む。', '1,735승으로 은퇴하며 홍콩 조교사 역사에 이정표를 세웠다.', 'Se retiró con 1.735 victorias, un hito para los entrenadores de Hong Kong.']
      ]
    }
  };
  Object.assign(profiles, {
    aq: {
      bio: ['A giant of the mile division in the mid-2010s, {aq} combined a huge frame with an exceptional stride. He dominated the 2014 Hong Kong Mile and reached an international rating of 127, then a record for a Hong Kong horse.', '2010年代半ばのマイル路線を席巻した巨漢{aq}は、大きな体と驚異的なストライドを兼備。2014年香港マイルを圧勝し、当時の香港馬最高となる国際レーティング127を記録した。', '2010년대 중반 마일 경주를 흔든 거구 {aq}는 큰 체격과 놀라운 보폭을 갖췄다. 2014년 홍콩 마일에서 압도적으로 우승하고 당시 홍콩 경주마 최고 국제 레이팅인 127을 기록했다.', 'Gigante de la milla a mediados de los años 2010, {aq} combinaba una enorme corpulencia con una zancada excepcional. Dominó la Hong Kong Mile de 2014 y alcanzó un rating internacional de 127, entonces récord hongkonés.'],
      fact: ['A chestnut weighing more than 1,300 pounds, {aq} made an imposing sight when accelerating down Sha Tin’s long straight.', '栗毛で体重1300ポンド超の{aq}が沙田の長い直線を駆け抜ける姿は、圧倒的な迫力だった。', '밤색 털에 체중 1,300파운드가 넘는 {aq}가 샤틴의 긴 직선에서 가속하는 모습은 압도적이었다.', 'Alazán de más de 1.300 libras, {aq} imponía al acelerar por la larga recta de Sha Tin.'],
      milestones: [
        ['Won the Hong Kong Mile in dominant fashion.', '圧倒的な走りで香港マイルを制す。', '압도적인 경주로 홍콩 마일에서 우승했다.', 'Ganó la Hong Kong Mile de forma dominante.'],
        ['Named Horse of the Year and rated among the world’s best turf milers.', '年度代表馬に選ばれ、世界最高評価の芝マイラーの一角となる。', '올해의 말에 선정되고 세계 최고 평가의 잔디 마일러 중 하나가 됐다.', 'Fue Caballo del Año y uno de los mileros de césped mejor valorados del mundo.'],
        ['Represented Hong Kong in the Queen Anne Stakes at Royal Ascot.', '香港代表としてロイヤルアスコットのクイーンアンステークスへ。', '홍콩 대표로 로열 애스콧 퀸 앤 스테이크스에 출전했다.', 'Representó a Hong Kong en el Queen Anne Stakes de Royal Ascot.']
      ]
    },
    jm3: {
      bio: ['Brazilian-born {jm3}, nicknamed “Thunder God”, arrived in Hong Kong in 2013 and won his first Hong Kong jockeys’ title in 2014/15. He set records of eight wins in a day and 170 in a season, with an explosive, dramatic riding style.', 'ブラジル生まれで「雷神」と呼ばれる{jm3}は2013年に来港し、2014/15シーズンに香港騎手王座を初獲得。1日8勝、シーズン170勝の記録を築き、爆発力と劇的な騎乗で知られた。', '브라질 태생으로 ‘뇌신’이라 불리는 {jm3}는 2013년 홍콩에 와서 2014/15 시즌 첫 홍콩 기수 챔피언을 차지했다. 하루 8승과 한 시즌 170승을 기록했고 폭발적이고 극적인 기승으로 알려졌다.', 'El brasileño {jm3}, apodado «Dios del Trueno», llegó a Hong Kong en 2013 y ganó su primer título de jockey en 2014/15. Marcó récords de ocho victorias en un día y 170 en una temporada con un estilo explosivo y espectacular.'],
      fact: ['The long-running championship rivalry between Moreira and Purton was one of Hong Kong racing’s biggest attractions in the 2010s.', 'モレイラとパートンの長年の騎手王座争いは、2010年代香港競馬の大きな見どころだった。', '모레이라와 퍼튼의 오랜 기수 챔피언 경쟁은 2010년대 홍콩 경마의 가장 큰 볼거리 중 하나였다.', 'La larga rivalidad por el campeonato entre Moreira y Purton fue uno de los grandes atractivos de las carreras de Hong Kong en los años 2010.'],
      milestones: [
        ['Won his first Hong Kong jockeys’ title and formed a standout partnership with {aq}.', '香港騎手王座を初獲得し、{aq}と黄金コンビを形成。', '첫 홍콩 기수 챔피언을 차지하고 {aq}와 황금 콤비를 이뤘다.', 'Ganó su primer título de jockey en Hong Kong y formó una gran pareja con {aq}.'],
        ['Won 170 races in a season and eight on one Sha Tin card.', 'シーズン170勝と沙田1日8勝を記録。', '한 시즌 170승과 샤틴 하루 8승을 기록했다.', 'Ganó 170 carreras en una temporada y ocho en una jornada en Sha Tin.'],
        ['Left Hong Kong for international riding assignments, returning for major races.', '香港を離れて世界各地で騎乗し、大レースには来港を続ける。', '홍콩을 떠나 세계 각지에서 기승하며 주요 경주 때 홍콩을 찾았다.', 'Dejó Hong Kong para montar internacionalmente y siguió regresando para las grandes carreras.']
      ]
    },
    bt: {
      bio: ['A forceful front-running miler, {bt} won ten consecutive races across seasons and two Horse of the Year titles. His notable fast times over Sha Tin’s 1,600 metres linked the eras of {aq} and {gs}.', '積極的な逃げで知られるマイル王{bt}は、シーズンをまたぐ10連勝と年度代表馬2度を達成。沙田1600メートルの優秀な時計でも名を残し、{aq}から{gs}へ時代をつないだ。', '강력한 선행형 마일러 {bt}는 시즌을 넘겨 10연승을 기록하고 올해의 말에 두 번 선정됐다. 샤틴 1,600m의 뛰어난 기록을 남기며 {aq}와 {gs} 사이의 시대를 이었다.', 'Milero de fuerte iniciativa, {bt} encadenó diez victorias entre temporadas y dos títulos de Caballo del Año. Sus grandes tiempos en los 1.600 metros de Sha Tin enlazaron las épocas de {aq} y {gs}.'],
      fact: ['{bt} was a classic front-running champion, contrasting sharply with {gs}’s later trademark late charges.', '典型的な逃げ型王者{bt}は、後の{gs}の鋭い追い込みと鮮やかな対照をなした。', '{bt}의 전형적인 선행 스타일은 이후 {gs}의 강력한 막판 추입과 뚜렷한 대비를 이뤘다.', '{bt} era un campeón que dominaba desde delante, en claro contraste con las remontadas finales de {gs}.'],
      milestones: [
        ['Upset the field in the Hong Kong Mile, beginning his mile reign.', '香港マイルで波乱の勝利を挙げ、マイル王朝を始める。', '홍콩 마일에서 예상 밖의 우승을 거두며 마일 시대를 열었다.', 'Sorprendió en la Hong Kong Mile e inició su reinado en la milla.'],
        ['Went unbeaten in eight starts that season and retained Horse of the Year.', 'シーズン8戦全勝で歴史を作り、年度代表馬を連続受賞。', '시즌 8전 전승을 기록하고 올해의 말 타이틀을 지켰다.', 'Terminó invicto en ocho salidas y revalidó el título de Caballo del Año.'],
        ['Reached ten straight wins and became Hong Kong’s leading prize-money earner at the time.', '10連勝に達し、当時の香港獲得賞金首位に。', '10연승에 도달하고 당시 홍콩 최고 상금 획득마가 됐다.', 'Llegó a diez victorias seguidas y lideró entonces las ganancias de Hong Kong.']
      ]
    },
    fl: {
      bio: ['A former Hong Kong apprentice jockey, {fl} worked his way through stable roles to become a trainer. Known for protecting horses’ health and avoiding rushed preparation, he sustained {gs}’s peak form and won his first trainers’ title in 2023/24.', '香港の見習騎手出身の{fl}は、厩舎の助手から段階を踏んで調教師へ。健康を重視し、無理に仕上げない方針で{gs}の全盛期を支え、2023/24に初の調教師王座を獲得した。', '홍콩 견습기수 출신 {fl}는 마방 보조부터 차근차근 올라 조교사가 됐다. 말의 건강을 지키고 무리한 훈련을 피하는 방식으로 {gs}의 전성기를 유지했고 2023/24 시즌 첫 조교사 챔피언을 차지했다.', 'Antiguo aprendiz de Hong Kong, {fl} ascendió desde puestos auxiliares de cuadra hasta entrenador. Conocido por cuidar la salud y no forzar la preparación, mantuvo a {gs} en la élite y ganó su primer título en 2023/24.'],
      fact: ['Despite the attention around his champion, Lui kept {gs} on a measured racing schedule, enabling him to win a Group 1 at eight.', '大きな注目を浴びても出走数を抑え、{gs}が8歳でもG1を勝てるよう管理した。', '챔피언에게 쏠린 관심 속에서도 출전 횟수를 조절해 {gs}가 8세에도 G1에서 우승하도록 관리했다.', 'Pese a la atención que recibía su campeón, Lui limitó las salidas de {gs}, que aún ganó un G1 con ocho años.'],
      milestones: [
        ['Debuted as an apprentice jockey, gaining practical racing experience.', '見習騎手としてデビューし、現場経験を積む。', '견습기수로 데뷔해 현장 경험을 쌓았다.', 'Debutó como aprendiz y adquirió experiencia directa en carreras.'],
        ['Received a Hong Kong trainer’s licence and took charge of his own stable.', '香港調教師免許を取得し、独立した厩舎を運営。', '홍콩 조교사 면허를 받고 독립 마방을 운영했다.', 'Obtuvo la licencia de entrenador y abrió su propia cuadra.'],
        ['Set records with {gs} and won the 2023/24 trainers’ championship.', '{gs}と数々の記録を築き、2023/24調教師王座へ。', '{gs}와 기록을 거듭 세우고 2023/24 조교사 챔피언이 됐다.', 'Batió récords con {gs} y ganó el campeonato de entrenadores 2023/24.']
      ]
    },
    gs: {
      bio: ['The first Hong Kong horse to combine three Horse of the Year titles with 26 wins, {gs} was a legend built by the all-local Chinese partnership of trainer {fl} and jockey {vh}. His trademark late acceleration won over countless younger fans.', '年度代表馬3度と香港26勝を両立した初の香港馬{gs}。地元華人の調教師{fl}と騎手{vh}が築いた伝説で、得意の末脚は多くの若いファンを魅了した。', '홍콩 올해의 말 3회와 26승을 함께 달성한 최초의 홍콩 말 {gs}는 현지 중국계 조교사 {fl}와 기수 {vh}가 함께 만든 전설이다. 특유의 막판 가속은 수많은 젊은 팬을 사로잡았다.', 'Primer caballo de Hong Kong en combinar tres títulos de Caballo del Año con 26 triunfos, {gs} fue una leyenda creada por la pareja local china de {fl} y {vh}. Su aceleración final conquistó a numerosos aficionados jóvenes.'],
      fact: ['{gs} won 26 of 31 starts and earned more than HK$167 million, setting a Hong Kong racing record.', '{gs}は31戦26勝、獲得賞金1億6700万香港ドル超で香港競馬の記録を築いた。', '{gs}는 31전 26승과 1억 6,700만 홍콩달러 이상의 상금으로 홍콩 경마 기록을 세웠다.', '{gs} ganó 26 de 31 carreras y superó los 167 millones de dólares de Hong Kong en premios, un récord local.'],
      milestones: [
        ['Swept the Four-Year-Old Classic Series, including the Hong Kong Derby.', '香港ダービーを含む4歳クラシックシリーズ三冠を達成。', '홍콩 더비를 포함한 4세마 클래식 시리즈 삼관을 달성했다.', 'Completó las tres pruebas de la serie clásica de cuatro años, incluido el Derby.'],
        ['Won three consecutive Horse of the Year titles and three Hong Kong Miles.', '年度代表馬3連続受賞と香港マイル3勝を達成。', '올해의 말 3회 연속 수상과 홍콩 마일 3승을 달성했다.', 'Logró tres títulos seguidos de Caballo del Año y tres Hong Kong Miles.'],
        ['Retired with a major farewell ceremony at Sha Tin.', '沙田の盛大な送別式で引退を迎える。', '샤틴의 성대한 환송식과 함께 은퇴했다.', 'Se retiró con una gran ceremonia de despedida en Sha Tin.']
      ]
    },
    vh: {
      bio: ['Born and raised in Hong Kong and trained at the HKJC apprentice school, {vh} represents a new local generation. He partnered {gs} for all 26 wins and became the first Hong Kong Chinese jockey to win the LONGINES International Jockeys’ Championship, drawing younger audiences to racing.', '香港生まれで見習騎手学校に育った{vh}は、地元の新世代を代表する。{gs}の全26勝に騎乗し、香港華人初のロンジン・インターナショナルジョッキーズチャンピオンシップ優勝で、若者の競馬への関心も広げた。', '홍콩에서 태어나 자키클럽 기수학교에서 성장한 {vh}는 현지의 새 세대를 대표한다. {gs}의 26승을 모두 함께했고 홍콩 중국계 기수 최초로 론진 국제기수 챔피언십에서 우승하며 젊은 층의 관심을 모았다.', 'Nacido y formado en Hong Kong, {vh} representa a una nueva generación local. Montó a {gs} en sus 26 triunfos y fue el primer jockey chino de Hong Kong en ganar el LONGINES International Jockeys’ Championship, atrayendo a público joven.'],
      fact: ['Ho regularly rides in Japan, Britain and elsewhere to refine his skills, and is among the Hong Kong jockeys to win major races abroad.', '日本や英国などへ定期的に遠征して腕を磨き、海外の大レースも勝つ数少ない香港騎手の一人。', '호는 일본과 영국 등에서 정기적으로 기승하며 기술을 갈고닦고, 해외 주요 경주에서도 우승한 소수의 홍콩 기수 중 하나다.', 'Ho monta regularmente en Japón, Gran Bretaña y otros lugares para perfeccionarse, y es uno de los pocos jockeys de Hong Kong con grandes triunfos fuera.'],
      milestones: [
        ['Returned from overseas training to start as an apprentice and soon became champion apprentice.', '海外研修後に香港で見習騎手となり、早くも最優秀見習騎手へ。', '해외 연수를 마치고 홍콩에서 견습기수로 데뷔해 빠르게 최고 견습기수가 됐다.', 'Volvió de su formación exterior, debutó como aprendiz y pronto fue el mejor de su categoría.'],
        ['Partnered {gs} through three Horse of the Year titles and won four Tony Cruz Awards.', '{gs}の年度代表馬3度を支え、トニー・クルーズ賞を4度受賞。', '{gs}의 올해의 말 3회 수상을 함께하고 토니 크루즈 상을 네 번 받았다.', 'Acompañó a {gs} en sus tres títulos y ganó cuatro premios Tony Cruz.'],
        ['Beat leading international riders at Happy Valley to win the International Jockeys’ Championship.', '跑馬地で世界の名手を破り、国際騎手選手権を初制覇。', '해피밸리에서 세계 정상 기수들을 꺾고 국제기수 챔피언십에서 우승했다.', 'Superó a grandes figuras en Happy Valley y ganó el campeonato internacional de jockeys.']
      ]
    },
    zp: {
      bio: ['Australian jockey {zp} arrived in Hong Kong in 2007, won multiple championships and surpassed {dw}’s long-standing total-win record. From {bt} to rising star {kr}, his career runs through more than a decade of major local contests.', 'オーストラリア出身の{zp}は2007年に来港し、騎手王座を何度も獲得、{dw}の長年の通算勝利記録も更新した。{bt}から新星{kr}まで、十数年の主要競走を彩ってきた。', '호주 출신 {zp}는 2007년 홍콩에 와 여러 차례 기수 챔피언이 되고 {dw}의 오랜 통산 승수 기록을 넘었다. {bt}부터 신성 {kr}까지 십여 년간 주요 경주의 중심에 있었다.', 'El australiano {zp} llegó a Hong Kong en 2007, ganó múltiples campeonatos y superó el récord histórico de victorias de {dw}. Desde {bt} hasta {kr}, su carrera recorre más de una década de grandes duelos locales.'],
      fact: ['Known for frequent race appearances and precise pace judgement, Purton is one of the dominant figures in contemporary Hong Kong racing.', '高い出走頻度と正確なペース判断で知られ、現在の香港競馬を代表する存在。', '잦은 출전과 정확한 페이스 판단으로 알려진 퍼튼은 현재 홍콩 경마를 지배하는 기수 중 하나다.', 'Conocido por su gran actividad y precisión al medir el ritmo, Purton es una figura dominante de las carreras actuales de Hong Kong.'],
      milestones: [
        ['Won his first Hong Kong jockeys’ title, ending years of dominance by a rival.', '香港騎手王座を初獲得し、長年の独占を終わらせる。', '첫 홍콩 기수 챔피언을 차지하며 오랜 독주를 끝냈다.', 'Ganó su primer título de jockey y puso fin a años de dominio de un rival.'],
        ['Won multiple championships, setting new seasonal and career win totals.', '複数の騎手王座を獲得し、シーズン勝利数と通算勝利数を伸ばす。', '여러 차례 챔피언이 되며 시즌과 통산 승수 기록을 높였다.', 'Sumó varios campeonatos y nuevos registros de victorias por temporada y de carrera.'],
        ['Partnered {kr} in repeated Sha Tin 1,200-metre track records.', '{kr}とのコンビで沙田1200メートルの記録を繰り返し更新。', '{kr}와 샤틴 1,200m 기록을 거듭 경신했다.', 'Batió repetidamente con {kr} el récord de 1.200 metros de Sha Tin.']
      ]
    },
    dh: {
      bio: ['An Australian Racing Hall of Fame trainer, {dh} first came to Hong Kong in 1996 and won two titles. Returning in 2020, he developed {kr}, the new sprint star who repeatedly broke Sha Tin records.', 'オーストラリア競馬殿堂入り調教師{dh}は1996年に初来港し、2度の王座を獲得。2020年の復帰後は、沙田の短距離記録を塗り替える新星{kr}を育てた。', '호주 경마 명예의 전당 조교사 {dh}는 1996년 처음 홍콩에 와 두 번 챔피언이 됐다. 2020년 복귀 후 샤틴 단거리 기록을 거듭 깬 신성 {kr}를 키웠다.', 'Miembro del Salón de la Fama australiano, {dh} llegó a Hong Kong en 1996 y ganó dos títulos. Regresó en 2020 y preparó a {kr}, la nueva estrella de velocidad que batió repetidamente los récords de Sha Tin.'],
      fact: ['Already prominent in 1990s Hong Kong, Hayes returned two decades later and still produced a top-class sprint champion.', '1990年代に香港で名を上げたヘイズは、約20年後の復帰でも一流の短距離王を育てた。', '1990년대부터 홍콩에서 명성을 떨친 헤이스는 약 20년 뒤 돌아와서도 정상급 단거리 챔피언을 배출했다.', 'Hayes ya destacó en el Hong Kong de los noventa y, al volver dos décadas después, volvió a producir un campeón de velocidad.'],
      milestones: [
        ['Won two Hong Kong trainers’ titles during his first stint.', '最初の香港滞在で調教師王座を2度獲得。', '첫 홍콩 활동 기간에 조교사 챔피언을 두 번 차지했다.', 'Ganó dos títulos de entrenadores durante su primera etapa en Hong Kong.'],
        ['Returned to train in Hong Kong, bringing renewed energy to local racing.', '香港で再び開業し、地元競馬に新たな活力をもたらす。', '홍콩으로 돌아와 마방을 열고 현지 경마에 새 활력을 불어넣었다.', 'Regresó a entrenar en Hong Kong y aportó nueva energía al circuito.'],
        ['Trained {kr} to win major races and lower the Sha Tin 1,200-metre record.', '{kr}で大レースを連勝し、沙田1200メートルの記録を更新。', '{kr}를 주요 경주 연승과 샤틴 1,200m 기록 경신으로 이끌었다.', 'Llevó a {kr} a ganar grandes pruebas y rebajar el récord de 1.200 metros de Sha Tin.']
      ]
    },
    kr: {
      bio: ['One of Hong Kong’s most closely watched new sprint stars, {kr} combines exceptional early speed with a strong finish. Repeated Sha Tin 1,200-metre records have made him a global prospect to follow in {sw}’s footsteps.', '注目を集める香港の新世代短距離王{kr}は、抜群の先行力と終盤の余力を兼備。沙田1200メートルの記録を何度も更新し、{sw}に続く存在として世界から期待を集める。', '홍콩의 주목받는 신세대 단거리마 {kr}는 놀라운 초반 속도와 막판 여력을 갖췄다. 샤틴 1,200m 기록을 거듭 경신하며 세계적으로 {sw}를 이을 기대주로 꼽혔다.', '{kr}, una de las nuevas estrellas de velocidad más seguidas de Hong Kong, combina gran salida y fuerte remate. Sus récords de 1.200 metros en Sha Tin lo han proyectado como posible sucesor de {sw}.'],
      fact: ['In several major races, {kr} was well clear with 100 metres left, allowing his jockey to ease him before the line.', '複数の大レースで残り100メートルから大きく抜け出し、騎手が手綱を緩めてゴールできるほどだった。', '여러 주요 경주에서 {kr}는 결승선 100m 전부터 크게 앞서 기수가 힘을 빼고 통과할 수 있었다.', 'En varias grandes carreras, {kr} ya aventajaba ampliamente a sus rivales a 100 metros de meta, permitiendo que su jinete aflojara antes de la llegada.'],
      milestones: [
        ['Broke a long-standing Sha Tin turf 1,200-metre record.', '長年破られなかった沙田芝1200メートル記録を更新。', '샤틴 잔디 1,200m의 오랜 기록을 경신했다.', 'Batió un antiguo récord de 1.200 metros sobre césped en Sha Tin.'],
        ['Won the Group 1 Hong Kong Sprint at the LONGINES international meeting.', 'ロンジン香港国際競走でG1香港スプリントを制す。', '론진 홍콩 국제경주에서 G1 홍콩 스프린트에서 우승했다.', 'Ganó el G1 Hong Kong Sprint en la reunión internacional LONGINES.'],
        ['Swept Hong Kong’s major sprint-series races and pursued the world’s top sprint ranking.', '香港の主要短距離シリーズを席巻し、世界最優秀スプリンターを目指す。', '홍콩의 주요 단거리 시리즈를 석권하며 세계 최고 단거리마 자리에 도전했다.', 'Arrasó en la serie de velocidad de Hong Kong y aspiró a ser el mejor velocista del mundo.']
      ]
    },
    ds: {
      bio: ['{ds} progressed from apprentice jockey through work rider and assistant trainer, learning Hong Kong stable operations in depth. His campaigns with {rw} in Melbourne, Tokyo and Dubai demonstrate the precision needed for international preparation.', '{ds}は見習騎手、調教騎乗員、副調教師を経て、香港の厩舎運営を熟知。{rw}をメルボルン、東京、ドバイへ送り、海外遠征に必要な緻密な準備を示してきた。', '{ds}은 견습기수, 조교 기승원, 보조 조교사를 거치며 홍콩 마방 운영을 깊이 익혔다. {rw}와 멜버른, 도쿄, 두바이로 원정하며 정밀한 국제경주 준비 능력을 보여줬다.', '{ds} pasó de aprendiz a jinete de trabajo y asistente de entrenador, conociendo a fondo las cuadras de Hong Kong. Sus campañas con {rw} en Melbourne, Tokio y Dubái muestran la precisión necesaria para preparar viajes internacionales.'],
      fact: ['Overseas campaigns involve quarantine, long-haul cargo flights, left-handed tracks and different turf, making them a carefully coordinated team operation as well as a training challenge.', '海外遠征では調教だけでなく、検疫、長距離貨物便、左回りコース、現地の芝への適応も必要で、チーム全体の緻密な作業となる。', '해외 원정은 훈련뿐 아니라 검역, 장거리 화물 항공편, 좌회전 주로와 현지 잔디 적응까지 팀 전체의 정밀한 준비가 필요하다.', 'Las campañas exteriores exigen coordinar cuarentenas, vuelos de carga largos y adaptación a pistas a izquierdas y céspedes distintos: un trabajo de todo el equipo.'],
      milestones: [
        ['Received his trainer’s licence and began an independent training career.', '調教師免許を取得し、独立して厩舎を運営。', '조교사 면허를 받고 독립적인 훈련 경력을 시작했다.', 'Recibió su licencia e inició una carrera independiente como entrenador.'],
        ['Won the King’s Stand Stakes at Royal Ascot with Little Bridge.', 'リトルブリッジでロイヤルアスコットのキングズスタンドステークスを制す。', '리틀 브리지와 로열 애스콧 킹스 스탠드 스테이크스에서 우승했다.', 'Ganó el King’s Stand Stakes de Royal Ascot con Little Bridge.'],
        ['Trained {rw} to win the Hong Kong Cup, Cox Plate and Yasuda Kinen.', '{rw}で香港カップ、コックスプレート、安田記念を制覇。', '{rw}를 홍콩 컵, 콕스 플레이트, 야스다 기념 우승으로 이끌었다.', 'Preparó a {rw} para ganar la Hong Kong Cup, la Cox Plate y el Yasuda Kinen.']
      ]
    },
    rw: {
      bio: ['A modern middle-distance champion carrying Hong Kong onto the world stage, {rw} came through the HKJC International Sale. Wins in the Hong Kong Cup, Australia’s Cox Plate and Japan’s Yasuda Kinen demonstrated the world-class quality of Hong Kong training.', '香港競馬を世界へ広げる現代の中距離王{rw}は、香港ジョッキークラブの国際セール出身。香港カップ、豪州コックスプレート、日本の安田記念を制し、香港調教馬の世界水準を示した。', '홍콩을 세계무대로 이끄는 현대 중거리 챔피언 {rw}는 자키클럽 국제경매 출신이다. 홍콩 컵, 호주 콕스 플레이트, 일본 야스다 기념 우승으로 홍콩 훈련마의 세계적 수준을 입증했다.', 'Campeón moderno de media distancia, {rw} salió de la Venta Internacional del HKJC. Sus victorias en la Hong Kong Cup, la Cox Plate australiana y el Yasuda Kinen japonés mostraron la calidad mundial de la preparación hongkonesa.'],
      fact: ['Bought at the Hong Kong International Sale, {rw} was not initially an exceptionally expensive blue-blood purchase, yet became a world-class champion.', '香港国際セールで購入された{rw}は、当初は超高額の名門血統馬ではなかったが、世界級の王者に成長した。', '홍콩 국제경매에서 구매한 {rw}는 처음부터 초고가 명문 혈통마는 아니었지만 세계적인 챔피언이 됐다.', 'Comprado en la Venta Internacional de Hong Kong, {rw} no era inicialmente una adquisición de élite a precio desorbitado, pero terminó siendo un campeón mundial.'],
      milestones: [
        ['Won the Hong Kong Derby and his first LONGINES Hong Kong Cup over 2,000 metres.', '香港ダービーと2000メートルのロンジン香港カップ初制覇。', '홍콩 더비와 2,000m 론진 홍콩 컵 첫 우승을 달성했다.', 'Ganó el Derby y su primera LONGINES Hong Kong Cup, sobre 2.000 metros.'],
        ['Narrowly won the historic Cox Plate at Moonee Valley in Australia.', '豪州ムーニーバレーで伝統のコックスプレートを僅差で制す。', '호주 무니밸리에서 역사적인 콕스 플레이트에서 근소한 차로 우승했다.', 'Ganó por un estrecho margen la histórica Cox Plate en Moonee Valley, Australia.'],
        ['Won Tokyo’s Yasuda Kinen and completed a Hong Kong Cup hat-trick at year-end.', '東京で安田記念を制し、年末に香港カップ3連覇を達成。', '도쿄 야스다 기념 우승 후 연말 홍콩 컵 3연패를 달성했다.', 'Ganó el Yasuda Kinen en Tokio y cerró el año con su tercera Hong Kong Cup consecutiva.']
      ]
    },
    jm: {
      bio: ['New Zealand-born {jm} is a leading jockey in Australia and around the world. His visits to Hong Kong and campaigns with {rw} in Japan, Australia and Dubai illustrate the partnership between local stables and top international riders.', 'ニュージーランド生まれの{jm}は豪州で長く活躍する世界的騎手。香港への遠征や{rw}との日本、豪州、ドバイでの騎乗は、地元厩舎と世界の名手の連携を象徴する。', '뉴질랜드 태생 {jm}는 호주에서 오랫동안 활약한 세계 정상급 기수다. 홍콩 방문과 {rw}의 일본·호주·두바이 원정 기승은 현지 마방과 국제 정상 기수의 협력을 보여준다.', 'Nacido en Nueva Zelanda, {jm} es un jinete de referencia en Australia y el mundo. Sus visitas a Hong Kong y campañas con {rw} en Japón, Australia y Dubái ilustran la alianza entre cuadras locales y grandes jockeys internacionales.'],
      fact: ['Major Hong Kong racedays regularly bring together leading riders from Australia, Europe and Japan, one reason the competition is so strong.', '香港の大レース日には豪州、欧州、日本の一流騎手が集まり、それが高い競走水準を支える一因となっている。', '홍콩의 주요 경마일에는 호주·유럽·일본의 정상급 기수들이 함께 경쟁하며, 이는 높은 경기 수준을 뒷받침하는 이유 중 하나다.', 'Las grandes jornadas de Hong Kong reúnen regularmente a jockeys de Australia, Europa y Japón, una de las razones del alto nivel de competición.'],
      milestones: [
        ['Already a young New Zealand champion jockey, moved on to success in Sydney.', '若くしてニュージーランドの騎手王者となり、その後シドニーでも成功。', '젊은 나이에 뉴질랜드 기수 챔피언이 된 뒤 시드니에서도 성공했다.', 'Ya campeón de jockeys en Nueva Zelanda de joven, pasó a triunfar en Sídney.'],
        ['Named LONGINES World’s Best Jockey and began a lasting partnership with {rw}.', 'ロンジン・ワールドベストジョッキーに選ばれ、{rw}との継続的なコンビを開始。', '론진 세계 최고 기수에 선정되고 {rw}와 장기 파트너십을 시작했다.', 'Fue LONGINES World’s Best Jockey e inició una asociación duradera con {rw}.'],
        ['Rode {rw} to the Cox Plate, Yasuda Kinen and three consecutive Hong Kong Cups.', '{rw}でコックスプレート、安田記念、香港カップ3連覇を達成。', '{rw}와 콕스 플레이트, 야스다 기념, 홍콩 컵 3연패를 달성했다.', 'Llevó a {rw} a ganar la Cox Plate, el Yasuda Kinen y tres Hong Kong Cups seguidas.']
      ]
    }
  });
  for (const [id, profile] of Object.entries(profiles)) {
    const node = byId[id];
    if (!node) continue;
    add(node.bio, profile.bio);
    add(node.fact, profile.fact);
    profile.milestones?.forEach((translations, index) => add(node.milestones?.[index]?.[1], translations));
  }
  packs.translateText = (raw, lang) => {
    const index = langs.indexOf(lang);
    if (index < 0 || typeof raw !== 'string') return original(raw, lang);
    const key = raw.trim();
    if (!key || !Object.hasOwn(copy, key)) return original(raw, lang);
    const start = raw.indexOf(key);
    return raw.slice(0, start) + copy[key][index] + raw.slice(start + key.length);
  };
})();
