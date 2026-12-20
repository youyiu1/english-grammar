/* =====================================================================
   词句视界 Word Atlas —— 交互与渲染
   依赖：../data/vocab.js（数据）
   ===================================================================== */
  /* ======================================================================
     数据区 A：句子成分
     ====================================================================== */
  const COMPONENTS = [
    {
      id: 'subject', no: '01', name: '主语', en: 'Subject', short: 'S', color: 'var(--mint)', cls: 'c-sub',
      alias: '句子的主角 —— 谁在做事 / 说的是谁',
      def: '句子所陈述、所说明的对象，通常回答「谁」或「什么」。一般放在句首（there be 句型例外）。',
      form: ['名词', '代词', '动名词', '不定式', '名词性从句'],
      how: '问「谁？什么？」；动作是谁发出的，那就是主语。',
      examples: [
        ['<b>The boy</b> runs fast.', '这个男孩跑得很快。', 'The boy = 名词作主语'],
        ['<b>She</b> is my sister.', '她是我姐姐。', 'She = 代词作主语'],
        ['<b>Swimming</b> is good for you.', '游泳对你有好处。', 'Swimming = 动名词作主语'],
        ['<b>To learn English</b> is important.', '学英语很重要。', 'To learn English = 不定式作主语'],
        ['<b>What he said</b> is true.', '他说的话是真的。', 'What he said = 名词性从句作主语'],
        ['<b>The old man</b> lives next door.', '那位老人住在隔壁。', 'the old man = 名词短语作主语']
      ],
      note: '主语常和谓语保持「主谓一致」（单复数一致），这是必考点。'
    },
    {
      id: 'predicate', no: '02', name: '谓语', en: 'Predicate', short: 'V', color: 'var(--cyan)', cls: 'c-verb',
      alias: '句子里的那个动作 / 状态',
      def: '说明主语「做什么」或「是什么」，是句子最核心的部分，必须由动词担任。',
      form: ['be 动词', '实义动词', '情态动词 + 动词', '助动词 + 动词'],
      how: '一个句子（并列句除外）只能有一个谓语；先找动词，再看它是不是「真正在做谓语」。',
      examples: [
        ['The girl <b>sings</b> well.', '这个女孩唱得好。', 'sings = 实义动词作谓语'],
        ['He <b>is</b> a doctor.', '他是个医生。', 'is = 系动词作谓语'],
        ['We <b>are reading</b> books.', '我们正在读书。', 'are reading = 进行时谓语'],
        ['She <b>has finished</b> her homework.', '她已经做完作业了。', 'has finished = 完成时谓语'],
        ['You <b>must listen</b> carefully.', '你必须仔细听。', 'must listen = 情态动词 + 动词'],
        ['We <b>do not like</b> coffee.', '我们不喜欢咖啡。', 'do not like = 否定式谓语']
      ],
      note: '「谓语」和「动词」不是一回事：非谓语动词（doing / to do / done）不叫谓语。'
    },
    {
      id: 'object', no: '03', name: '宾语', en: 'Object', short: 'O', color: 'var(--amber)', cls: 'c-obj',
      alias: '动作的承受者 —— 被做的东西',
      def: '及物动词或介词后面的成分，表示动作的对象或结果，回答「做了谁 / 做了什么」。',
      form: ['名词', '代词', '动名词', '不定式', '从句'],
      how: '在及物动词后面问「做了什么？」；跟在介词后面的叫介词宾语。',
      examples: [
        ['I like <b>English</b>.', '我喜欢英语。', 'English = 名词作宾语'],
        ['She saw <b>me</b> yesterday.', '她昨天看见我了。', 'me = 代词作宾语'],
        ['He gave <b>me a book</b>.', '他给了我一本书。', 'me = 间接宾语，a book = 直接宾语'],
        ['They enjoy <b>playing games</b>.', '他们喜欢玩游戏。', 'playing games = 动名词作宾语'],
        ['I want <b>to buy a car</b>.', '我想买辆车。', 'to buy a car = 不定式作宾语'],
        ['I know <b>what he means</b>.', '我知道他什么意思。', 'what he means = 宾语从句']
      ],
      note: '双宾语：give me a book → me 间接宾语（给谁），a book 直接宾语（给什么）。'
    },
    {
      id: 'predicative', no: '04', name: '表语', en: 'Predicative', short: 'P', color: 'var(--violet)', cls: 'c-pred',
      alias: '系动词后面说的话 —— 给主语贴标签',
      def: '系动词（be / look / become / seem 等）之后的成分，用来说明主语的身份、性质或状态。',
      form: ['名词', '形容词', '介词短语', '副词', '从句'],
      how: '看动词是不是「系动词」：主语 + 系动词 + 表语 = 主系表结构。',
      examples: [
        ['He is <b>a teacher</b>.', '他是老师。', 'a teacher = 名词作表语'],
        ['The cake tastes <b>good</b>.', '蛋糕尝起来很好吃。', 'good = 形容词作表语'],
        ['She looks <b>happy</b>.', '她看起来很开心。', 'happy = 形容词作表语'],
        ['The book is <b>on the desk</b>.', '书在桌子上。', 'on the desk = 介词短语作表语'],
        ['His dream is <b>to be a pilot</b>.', '他的梦想是当飞行员。', 'to be a pilot = 不定式作表语'],
        ['That is <b>why I came</b>.', '那就是我来的原因。', 'why I came = 从句作表语']
      ],
      note: '表语只跟「系动词」搭配；系动词后面的成分叫表语，不叫宾语。'
    },
    {
      id: 'attribute', no: '05', name: '定语', en: 'Attribute', short: 'Attr', color: 'var(--pink)', cls: 'c-attr',
      alias: '给名词戴帽子 —— 修饰名词的形容词',
      def: '修饰、限定名词或代词，说明「什么样的」「哪一个」。位置：前置（形容词）或后置（短语、从句）。',
      form: ['形容词', '名词', '数词', '代词', '介词短语', '分词', '定语从句'],
      how: '它永远贴着名词；问「哪一个 / 什么样的」。',
      examples: [
        ['a <b>red</b> apple', '一个红苹果', 'red = 形容词作定语'],
        ['the book <b>on the desk</b>', '桌上的那本书', 'on the desk = 介词短语作定语（后置）'],
        ['a <b>boy</b> student', '一个男学生', 'boy = 名词作定语'],
        ['my <b>first</b> lesson', '我的第一课', 'first = 数词作定语'],
        ['the girl <b>standing there</b>', '站在那里的女孩', 'standing there = 现在分词作定语'],
        ['the man <b>who lives next door</b>', '住隔壁的那个男人', 'who lives next door = 定语从句']
      ],
      note: '单个词常放名词前；短语 / 从句放名词后（后置定语）。'
    },
    {
      id: 'adverbial', no: '06', name: '状语', en: 'Adverbial', short: 'Adv', color: 'var(--coral)', cls: 'c-adv',
      alias: '时间 / 地点 / 方式 / 原因 —— 给动作打补丁',
      def: '修饰动词、形容词、副词或整个句子，说明动作发生的时间、地点、方式、原因、目的、结果、条件、让步等。',
      form: ['副词', '介词短语', '不定式', '分词短语', '状语从句'],
      how: '位置灵活，问「什么时候、在哪里、怎么样、为什么」。',
      examples: [
        ['I <b>always</b> get up early.', '我总起得很早。', 'always = 频度副词作状语'],
        ['He runs <b>very fast</b>.', '他跑得非常快。', 'very fast = 程度 + 方式状语'],
        ['We will meet <b>tomorrow</b>.', '我们明天见面。', 'tomorrow = 时间状语'],
        ['She sings <b>in the park</b>.', '她在公园唱歌。', 'in the park = 地点状语'],
        ['<b>To pass the exam</b>, he studies hard.', '为了及格，他努力学习。', 'To pass the exam = 目的状语'],
        ['<b>When I was a child</b>, I was shy.', '小时候我很害羞。', 'When I was a child = 时间状语从句']
      ],
      note: '状语常见三类：时间/地点（when, where）、方式（how）、原因/目的/条件（because, to do, if）。'
    },
    {
      id: 'complement', no: '07', name: '补语（宾语补足语）', en: 'Object Complement', short: 'OC', color: 'var(--lime)', cls: 'c-compl',
      alias: '把宾语说得更完整的那一句',
      def: '放在宾语后面，补充说明宾语「怎么样 / 是什么 / 做什么」，去掉后句子意思不完整。',
      form: ['名词', '形容词', '介词短语', '分词', '不定式'],
      how: '句子里有「make / let / find / keep / call + 宾语 + ?」时，那个「?」就是宾补。',
      examples: [
        ['We call him <b>Tom</b>.', '我们叫他汤姆。', 'Tom = 名词作宾补'],
        ['The news made us <b>happy</b>.', '这消息使我们很开心。', 'happy = 形容词作宾补'],
        ['I found the room <b>empty</b>.', '我发现房间是空的。', 'empty = 形容词作宾补'],
        ['She asked me <b>to help her</b>.', '她请我帮她。', 'to help her = 不定式作宾补'],
        ['We keep the classroom <b>clean</b>.', '我们保持教室干净。', 'clean = 形容词作宾补'],
        ['I saw him <b>cross the road</b>.', '我看见他过马路。', 'cross the road = 省略 to 的动词作宾补']
      ],
      note: '被动句里宾补会变成「主语补足语」：He was made <b>happy</b>。'
    },
    {
      id: 'appositive', no: '08', name: '同位语', en: 'Appositive', short: 'App', color: '#9ad7ff', cls: 'c-appos',
      alias: '和前面的名词说的是同一个人 / 同一件事',
      def: '与前面的名词或代词指同一事物、起解释说明作用，通常紧跟在名词后面，可用逗号隔开。',
      form: ['名词', '代词', '名词短语'],
      how: '去掉它句子依然成立；它和前面名词之间可以用「=」连接。',
      examples: [
        ['My friend <b>Tom</b> is a doctor.', '我的朋友汤姆是医生。', 'Tom = 同位语（= my friend）'],
        ['We <b>Chinese</b> love peace.', '我们中国人热爱和平。', 'Chinese = 同位语'],
        ['Mr. Smith, <b>our teacher</b>, is kind.', '史密斯先生，我们的老师，很和蔼。', 'our teacher = 同位语'],
        ['Beijing, <b>the capital of China</b>, is beautiful.', '北京，中国的首都，很美。', 'the capital of China = 同位语'],
        ['He, <b>a young man</b>, won the prize.', '他，一个年轻人，获奖了。', 'a young man = 同位语']
      ],
      note: '同位语和定语像但不同：定语是「修饰」，同位语是「解释说明 / 对等」。'
    }
  ];

  /* 补充小词类：介词 / 连词 / 感叹词 */
  const EXTRA_FUNCTIONS = [
    { name: '介词', en: 'Preposition', cls: 'c-prep', alias: '放在名词前「搭桥」的小词', def: '与后面的名词 / 代词（宾语）构成介词短语，表示时间、地点、方式、关系等。', examples: ['in the room（在房间里）', 'on Monday（在周一）', 'at 7:00（在七点）', 'with my friend（和朋友）', 'for you（给你）'] },
    { name: '连词', en: 'Conjunction', cls: 'c-conj', alias: '把词或句子连起来的「胶水」', def: '连接单词、短语或句子。and / but / or 是并列连词；because / when / if 是从属连词。', examples: ['Tom and Jerry（汤姆和杰瑞）', 'I’m tired but happy.', 'tea or coffee', 'because I like it', 'if it rains'] },
    { name: '感叹词', en: 'Interjection', cls: 'c-excl', alias: '表达情绪的小词，独立出来', def: '表示喜怒哀乐等情绪，不影响句子结构，常用逗号 / 感叹号隔开。', examples: ['Oh, I see.', 'Wow, how beautiful!', 'Oh dear!', 'Hello, everyone!', 'Hey, wait for me!'] }
  ];

  /* 五种基本句型 */
  const PATTERNS = [
    { code: 'S + V', name: '主 + 谓', zh: '主语 + 谓语（不及物动词）', ex: 'The sun rises.', exZh: '太阳升起。', note: '最简单：动词后面不用接东西。' },
    { code: 'S + V + O', name: '主 + 谓 + 宾', zh: '主语 + 谓语（及物）+ 宾语', ex: 'I like music.', exZh: '我喜欢音乐。', note: '有宾语的动词叫及物动词。' },
    { code: 'S + V + P', name: '主 + 系 + 表', zh: '主语 + 系动词 + 表语', ex: 'She is a nurse.', exZh: '她是护士。', note: '系动词：be / look / seem / become / feel。' },
    { code: 'S + V + IO + DO', name: '主 + 谓 + 间宾 + 直宾', zh: '主语 + 谓语 + 间接宾语 + 直接宾语', ex: 'He gave me a pen.', exZh: '他给了我一支笔。', note: '给谁（间接）+ 给什么（直接）。' },
    { code: 'S + V + O + C', name: '主 + 谓 + 宾 + 宾补', zh: '主语 + 谓语 + 宾语 + 宾语补足语', ex: 'We made him happy.', exZh: '我们让他开心。', note: '宾补把宾语补充完整。' }
  ];

  /* ======================================================================
     数据区 B：十六种时态
     ====================================================================== */
  const TENSES = [
    /* ---------- 现在 ---------- */
    {
      id: 't1', name: '一般现在时', en: 'Simple Present', t: '现在', a: '一般', level: 'core',
      formula: '主语 + 动词原形 / 第三人称单数（be 用 am / is / are，其他动词加 -s / -es）', neg: '否定：do / does + not + 动词原形',
      alias: '习惯性的日常 / 客观事实',
      desc: '表示经常性、习惯性的动作；客观真理、自然规律；目前的性格、能力、状态。',
      words: ['always', 'usually', 'often', 'every day', 'on Sundays', 'sometimes'],
      examples: [
        ['I <b>get</b> up at six.', '我六点起床。'],
        ['She <b>goes</b> to school by bus.', '她坐公交上学。'],
        ['The sun <b>rises</b> in the east.', '太阳从东方升起。'],
        ['He <b>speaks</b> three languages.', '他说三种语言。'],
        ['Water <b>boils</b> at 100℃.', '水在 100℃ 沸腾。'],
        ['They <b>play</b> basketball every Sunday.', '他们每周日打篮球。']
      ]
    },
    {
      id: 't2', name: '现在进行时', en: 'Present Continuous', t: '现在', a: '进行', level: 'core',
      formula: '主语 + am / is / are + 动词-ing', neg: '否定：be + not + 动词-ing',
      alias: '此刻正在做',
      desc: '说话时正在进行或发生的动作；也可表示现阶段在进行的动作、按计划要发生的将来事情。',
      words: ['now', 'look', 'listen', 'at the moment', 'these days'],
      examples: [
        ['I <b>am reading</b> a book now.', '我现在正在看书。'],
        ['They <b>are playing</b> football.', '他们正在踢足球。'],
        ['Look! She <b>is dancing</b>.', '看！她正在跳舞。'],
        ['He <b>is writing</b> a letter.', '他正在写信。'],
        ['It <b>is raining</b> now.', '现在正在下雨。'],
        ['We <b>are having</b> lunch.', '我们正在吃午饭。']
      ]
    },
    {
      id: 't3', name: '现在完成时', en: 'Present Perfect', t: '现在', a: '完成', level: 'core',
      formula: '主语 + have / has + 过去分词', neg: '否定：have / has + not + 过去分词',
      alias: '已经做完 / 到现在还在影响',
      desc: '动作发生在过去，但对现在有影响；或从过去持续到现在（常与 for / since 连用）。',
      words: ['already', 'yet', 'just', 'ever', 'never', 'since', 'for'],
      examples: [
        ['I <b>have finished</b> my homework.', '我把作业做完了。'],
        ['She <b>has lived</b> here for five years.', '她在这里住了五年。'],
        ['They <b>have already left</b>.', '他们已经走了。'],
        ['<b>Have</b> you <b>seen</b> the film?', '你看过这部电影吗？'],
        ['He <b>has been</b> to Beijing twice.', '他去过北京两次。'],
        ['We <b>have known</b> each other since 2020.', '我们自 2020 年就认识了。']
      ]
    },
    {
      id: 't4', name: '现在完成进行时', en: 'Present Perfect Continuous', t: '现在', a: '完成进行', level: 'normal',
      formula: '主语 + have / has been + 动词-ing', neg: '否定：have / has + not + been + 动词-ing',
      alias: '一直做，做着做着做到现在',
      desc: '从过去开始一直持续到现在的动作，强调动作的持续性，可能刚停、可能还在继续。',
      words: ['for + 时间段', 'since + 时间点', 'all day', 'these years'],
      examples: [
        ['I <b>have been waiting</b> for an hour.', '我已经等了一小时了。'],
        ['She <b>has been studying</b> all morning.', '她一早上都在学习。'],
        ['They <b>have been working</b> here since 2010.', '他们自 2010 年就在这里工作。'],
        ['My eyes <b>have been hurting</b> for two days.', '我眼睛疼了两天。'],
        ['He <b>has been learning</b> English for ten years.', '他学英语已经十年了。'],
        ['We <b>have been talking</b> for hours.', '我们已经聊了几个小时了。']
      ]
    },

    /* ---------- 过去 ---------- */
    {
      id: 't5', name: '一般过去时', en: 'Simple Past', t: '过去', a: '一般', level: 'core',
      formula: '主语 + 动词过去式', neg: '否定：did not + 动词原形',
      alias: '昨天做了 / 过去发生的事',
      desc: '过去某个时间发生的动作或存在的状态，常与表示过去的时间状语连用。',
      words: ['yesterday', 'last week', 'ago', 'in 2010', 'just now'],
      examples: [
        ['I <b>visited</b> my aunt yesterday.', '我昨天去看望了姑姑。'],
        ['She <b>was</b> a teacher five years ago.', '五年前她是老师。'],
        ['We <b>watched</b> a film last night.', '我们昨晚看了电影。'],
        ['He <b>went</b> to Beijing last week.', '他上周去了北京。'],
        ['They <b>were</b> at home just now.', '他们刚才在家。'],
        ['I <b>wrote</b> a letter to her.', '我给她写了一封信。']
      ]
    },
    {
      id: 't6', name: '过去进行时', en: 'Past Continuous', t: '过去', a: '进行', level: 'core',
      formula: '主语 + was / were + 动词-ing', neg: '否定：was / were + not + 动词-ing',
      alias: '那时候正做着',
      desc: '过去某个时刻或某段时间正在进行的动作，常用 when / while 引导的句子作时间状语。',
      words: ['at that time', 'at eight yesterday', 'when', 'while'],
      examples: [
        ['I <b>was watching</b> TV at eight yesterday.', '昨晚八点我在看电视。'],
        ['They <b>were playing</b> football at that time.', '那时他们正在踢球。'],
        ['When he <b>was reading</b>, the phone rang.', '他正在看书，电话响了。'],
        ['She <b>was cooking</b> when I came in.', '我进来时她正在做饭。'],
        ['We <b>were having</b> a meeting then.', '当时我们正在开会。'],
        ['It <b>was raining</b> all afternoon.', '整个下午都在下雨。']
      ]
    },
    {
      id: 't7', name: '过去完成时', en: 'Past Perfect', t: '过去', a: '完成', level: 'core',
      formula: '主语 + had + 过去分词', neg: '否定：had not + 过去分词',
      alias: '过去的过去',
      desc: '在过去某个时间或动作之前已经完成的动作，即「过去的过去」；也用于 by the time 句型。',
      words: ['by then', 'before', 'already', 'when', 'by the end of last year'],
      examples: [
        ['I <b>had finished</b> the work before he came.', '他来之前我已经做完工作了。'],
        ['She <b>had already left</b> when I arrived.', '我到的时候她已经走了。'],
        ['They <b>had lived</b> here for 10 years before they moved.', '搬走之前他们在这里住了十年。'],
        ['By the end of last term, we <b>had learned</b> 2,000 words.', '到上学期末，我们已经学了 2000 个单词。'],
        ['He said that he <b>had seen</b> the film.', '他说他看过这部电影。'],
        ['When the teacher came in, the students <b>had finished</b> the test.', '老师进来时，学生已经做完测验了。']
      ]
    },
    {
      id: 't8', name: '过去完成进行时', en: 'Past Perfect Continuous', t: '过去', a: '完成进行', level: 'rare',
      formula: '主语 + had been + 动词-ing', neg: '否定：had not been + 动词-ing',
      alias: '过去一直做，做到那件事为止',
      desc: '过去某时间之前一直在进行、并持续到那个时间的动作，强调持续过程。',
      words: ['for + 时间段', 'since + 时间点', 'all day before'],
      examples: [
        ['I <b>had been waiting</b> for two hours when she came.', '她来时我已经等了两个小时了。'],
        ['She <b>had been studying</b> all night before the exam.', '考试前她通宵学习。'],
        ['He <b>had been working</b> there for 20 years before he retired.', '退休前他在那里工作了 20 年。'],
        ['They <b>had been talking</b> for an hour when I arrived.', '我到时他们已经聊了一个小时了。'],
        ['It <b>had been raining</b> for three days.', '雨已经下了三天了。']
      ]
    },

    /* ---------- 将来 ---------- */
    {
      id: 't9', name: '一般将来时', en: 'Simple Future', t: '将来', a: '一般', level: 'core',
      formula: '主语 + will + 动词原形（或 be going to + 动词原形）', neg: '否定：will not (won’t) + 动词原形',
      alias: '明天要做 / 以后会发生',
      desc: '表示将来某个时间会发生的动作或存在的状态；be going to 表示打算、计划或迹象。',
      words: ['tomorrow', 'next week', 'soon', 'in two days', 'this evening'],
      examples: [
        ['I <b>will go</b> to Shanghai tomorrow.', '我明天要去上海。'],
        ['She <b>is going to</b> buy a bike.', '她打算买一辆自行车。'],
        ['We <b>will have</b> a meeting next Monday.', '我们下周一要开会。'],
        ['It <b>will be</b> hot tomorrow.', '明天会很热。'],
        ['They <b>are going to</b> plant trees this weekend.', '他们这个周末要植树。'],
        ['The sun <b>will rise</b> at six tomorrow.', '明天太阳六点升起。']
      ]
    },
    {
      id: 't10', name: '将来进行时', en: 'Future Continuous', t: '将来', a: '进行', level: 'normal',
      formula: '主语 + will be + 动词-ing', neg: '否定：will not be + 动词-ing',
      alias: '明天这个时候正在做',
      desc: '将来某一时刻正在进行的动作，或将来某段时间里按计划、预期要进行的动作。',
      words: ['at this time tomorrow', 'at 8 tomorrow', 'next week at this time'],
      examples: [
        ['I <b>will be waiting</b> for you at the gate.', '我将在门口等你。'],
        ['This time tomorrow I <b>will be flying</b> to Beijing.', '明天这个时候我正飞往北京。'],
        ['She <b>will be studying</b> at 8 tomorrow evening.', '明晚八点她将在学习。'],
        ['They <b>will be having</b> a class at nine.', '九点他们正在上课。'],
        ['The workers <b>will be building</b> the bridge next year.', '明年工人们将正在建这座桥。'],
        ['We <b>will be playing</b> basketball then.', '到那时我们正在打篮球。']
      ]
    },
    {
      id: 't11', name: '将来完成时', en: 'Future Perfect', t: '将来', a: '完成', level: 'normal',
      formula: '主语 + will have + 过去分词', neg: '否定：will not have + 过去分词',
      alias: '到将来某个时候已经做完了',
      desc: '到将来某个时间为止已经完成的动作，常与 by + 将来时间连用。',
      words: ['by + 将来时间', 'by the end of', 'by then'],
      examples: [
        ['I <b>will have finished</b> the work by noon.', '到中午我就把工作做完了。'],
        ['By 2050, we <b>will have built</b> many new roads.', '到 2050 年，我们将建好许多新路。'],
        ['She <b>will have graduated</b> next summer.', '明年夏天她就毕业了。'],
        ['By the end of the year, he <b>will have read</b> 50 books.', '到今年年底，他将读完 50 本书。'],
        ['They <b>will have arrived</b> in Paris by then.', '到那时他们已经到巴黎了。'],
        ['We <b>will have learned</b> 3,000 words by next month.', '到下个月我们将学会 3000 个单词。']
      ]
    },
    {
      id: 't12', name: '将来完成进行时', en: 'Future Perfect Continuous', t: '将来', a: '完成进行', level: 'rare',
      formula: '主语 + will have been + 动词-ing', neg: '否定：will not have been + 动词-ing',
      alias: '到将来某时已经一直做了多久',
      desc: '到将来某时为止一直持续进行的动作，强调持续时间，常与 by... for... 连用。',
      words: ['by + 时间 + for + 时间段', 'by next year'],
      examples: [
        ['By next year, I <b>will have been teaching</b> for ten years.', '到明年我就教了十年书了。'],
        ['By 2030, he <b>will have been living</b> here for 30 years.', '到 2030 年他在这里就住了 30 年。'],
        ['By noon, she <b>will have been working</b> for six hours.', '到中午她已经连续工作六小时了。'],
        ['By then, they <b>will have been waiting</b> for three hours.', '到那时他们已经等了三个小时了。'],
        ['By Friday, we <b>will have been studying</b> for a week.', '到周五我们已经学习一周了。']
      ]
    },

    /* ---------- 过去将来 ---------- */
    {
      id: 't13', name: '过去将来时', en: 'Past Future', t: '过去将来', a: '一般', level: 'normal',
      formula: '主语 + would + 动词原形（或 was / were going to）', neg: '否定：would not + 动词原形',
      alias: '从过去看，当时说以后要做',
      desc: '从过去某时间看将要发生的动作或打算，常用于宾语从句中，主句是过去时。',
      words: ['the next day', 'the following week', 'would', 'was going to'],
      examples: [
        ['He said he <b>would come</b> back soon.', '他说他很快就会回来。'],
        ['She told me she <b>was going to</b> travel.', '她告诉我她打算去旅行。'],
        ['I thought it <b>would rain</b>.', '我当时以为会下雨。'],
        ['They said they <b>would help</b> us.', '他们说会帮助我们。'],
        ['We knew he <b>would be</b> a doctor.', '我们知道他会成为医生。'],
        ['She <b>would visit</b> the museum the next day.', '她（当时说）第二天要去博物馆。']
      ]
    },
    {
      id: 't14', name: '过去将来进行时', en: 'Past Future Continuous', t: '过去将来', a: '进行', level: 'rare',
      formula: '主语 + would be + 动词-ing', neg: '否定：would not be + 动词-ing',
      alias: '从过去看，当时说以后某个时候正在做',
      desc: '从过去看将来某一时刻正在进行的动作。',
      words: ['at that time the next day', 'would be doing'],
      examples: [
        ['He said he <b>would be waiting</b> at the station.', '他说他会在车站等着。'],
        ['She said she <b>would be studying</b> at eight.', '她说她八点会在学习。'],
        ['I thought they <b>would be playing</b> football then.', '我以为那时他们正在踢球。'],
        ['He told me he <b>would be flying</b> to Tokyo.', '他告诉我他会飞往东京。'],
        ['We knew it <b>would be raining</b> the next day.', '我们知道第二天会下雨。']
      ]
    },
    {
      id: 't15', name: '过去将来完成时', en: 'Past Future Perfect', t: '过去将来', a: '完成', level: 'rare',
      formula: '主语 + would have + 过去分词', neg: '否定：would not have + 过去分词',
      alias: '从过去看，当时说以后某时已经做完',
      desc: '从过去看，到将来某时已经完成的动作。',
      words: ['by then', 'by the next year', 'would have done'],
      examples: [
        ['He said he <b>would have finished</b> it by noon.', '他说到中午他就做完了。'],
        ['She told me she <b>would have left</b> by then.', '她告诉我到那时她就走了。'],
        ['I thought they <b>would have arrived</b> by evening.', '我以为他们晚上就到了。'],
        ['He promised he <b>would have read</b> the book by Monday.', '他答应周一前读完这本书。'],
        ['We knew she <b>would have graduated</b> by 2027.', '我们知道到 2027 年她就毕业了。']
      ]
    },
    {
      id: 't16', name: '过去将来完成进行时', en: 'Past Future Perfect Continuous', t: '过去将来', a: '完成进行', level: 'none',
      formula: '主语 + would have been + 动词-ing', neg: '否定：would not have been + 动词-ing',
      alias: '从过去看，当时说以后某时已经一直做了多久',
      desc: '从过去看，到将来某时为止一直持续进行的动作 —— 日常几乎不用，专升本不考，了解即可。',
      words: ['would have been doing', 'by + 时间 + for + 时间段'],
      examples: [
        ['He said he <b>would have been teaching</b> for 20 years by then.', '他说到那时他已经教了 20 年书。'],
        ['She said she <b>would have been working</b> there for a year.', '她说那时她会在那里工作满一年。'],
        ['I thought they <b>would have been waiting</b> for hours.', '我以为他们已经等了几个小时了。'],
        ['He told me he <b>would have been living</b> there for 10 years.', '他告诉我那时他在那里住了 10 年。'],
        ['We believed it <b>would have been raining</b> for a week.', '我们相信那时雨已经下了一周了。']
      ]
    }
  ];

  /* 高频易错对比 */
  const TIPS = [
    {
      title: '一般过去时 vs 现在完成时',
      a: '一般过去时：只说过去发生的事，与现在无关。I <b>lost</b> my key.（我当时丢了钥匙）',
      b: '现在完成时：强调对现在的影响。I <b>have lost</b> my key.（钥匙丢了，现在还没找到）',
      tip: '看到 yesterday / last week / ago → 一般过去时；看到 since / for / already → 现在完成时。'
    },
    {
      title: '一般现在时 vs 现在进行时',
      a: '一般现在时表习惯：I <b>watch</b> TV every day.',
      b: '现在进行时表此刻：I <b>am watching</b> TV now.',
      tip: '看到 every day / usually → 一般现在时；看到 now / look / listen → 现在进行时。'
    },
    {
      title: 'for vs since',
      a: 'for + 时间段：for three years（三年）',
      b: 'since + 时间点：since 2020（自 2020 年）',
      tip: '两者都常和现在完成时连用：I have lived here for three years / since 2020.'
    },
    {
      title: '客观真理永远用一般现在时',
      a: 'The teacher told us the sun <b>rises</b> in the east.',
      b: '即使主句是过去时 told，从句描述自然规律仍用一般现在时。',
      tip: '常考：The earth goes around the sun. / Water boils at 100℃.'
    },
    {
      title: '过去完成时 = 过去的过去',
      a: 'When I arrived, the train <b>had left</b>.（到的时候，火车已经开走了）',
      b: '两个过去动作：先发生的用 had done，后发生的用一般过去时。',
      tip: '常见标志：by the time、before、when 前后两个动作。'
    },
    {
      title: '主将从现（条件 / 时间状语从句）',
      a: 'If it <b>rains</b> tomorrow, we <b>will stay</b> at home.',
      b: '主句用一般将来时，if / when / until / before / after 引导的从句用一般现在时。',
      tip: '例句：When I grow up, I will be a doctor.'
    }
  ];

  /* ======================================================================
     渲染
     ====================================================================== */

  /* ======================================================================
     数据区 0：词法 —— 十大词类（江西专升本英语）
     ====================================================================== */
  const WORD_CLASSES = [
    {
      id: 'wc-noun', no: '01', name: '名词', en: 'Noun', abbr: 'n.', emoji: '📦', color: '#69f0c8',
      alias: '人、物、地点、概念的名字',
      def: '表示人、事物、地点或抽象概念的名称。',
      points: ['可数 / 不可数', '复数变化', '名词所有格', '主谓一致'],
      examples: [
        ['The <b>dog</b> is my best friend.', '这条狗是我最好的朋友。', 'dog 名词作主语'],
        ['She bought two <b>apples</b>.', '她买了两个苹果。', 'apples 可数名词复数'],
        ['<b>Water</b> is important.', '水很重要。', 'water 不可数名词'],
        ['<b>Beijing</b> is a big city.', '北京是一座大城市。', 'Beijing 专有名词'],
        ['The <b>children’s</b> toys are here.', '孩子们的玩具在这里。', '名词所有格'],
        ['I lost my <b>keys</b>.', '我丢了钥匙。', 'keys 名词作宾语']
      ],
      note: '复数小规则：一般 +s；以 s / x / ch / sh 结尾 +es；辅音字母 + y → 变 y 为 i 加 es；f / fe → ves；不规则：man→men、child→children、foot→feet、tooth→teeth。'
    },
    {
      id: 'wc-pron', no: '02', name: '代词', en: 'Pronoun', abbr: 'pron.', emoji: '🔁', color: '#62d6ff',
      alias: '代替人或事物的「替身」',
      def: '用来替代名词或名词短语，避免重复。',
      points: ['人称代词', '物主代词', '反身代词', '指示代词', '不定代词', '疑问代词'],
      examples: [
        ['<b>I</b> am a student.', '我是一名学生。', 'I 人称代词主格'],
        ['This is <b>my</b> book.', '这是我的书。', 'my 形容词性物主代词'],
        ['The book is <b>mine</b>.', '这本书是我的。', 'mine 名词性物主代词'],
        ['She hurt <b>herself</b>.', '她伤到了自己。', 'herself 反身代词'],
        ['<b>These</b> apples are fresh.', '这些苹果很新鲜。', 'these 指示代词'],
        ['<b>Who</b> is that girl?', '那个女孩是谁？', 'who 疑问代词']
      ],
      note: '主格作主语（I / he），宾格作宾语（me / him）；形容词性物主代词后面要接名词（my book），名词性物主代词单独用（mine）。'
    },
    {
      id: 'wc-adj', no: '03', name: '形容词', en: 'Adjective', abbr: 'adj.', emoji: '🎨', color: '#f4cf78',
      alias: '给名词「上色」的词',
      def: '修饰名词或代词，表示人或事物的性质、特征或状态。',
      points: ['比较级 / 最高级', '作定语', '作表语'],
      examples: [
        ['a <b>good</b> student', '一个好学生', 'good 形容词作定语'],
        ['a <b>beautiful</b> garden', '一个美丽的花园', 'beautiful 形容词作定语'],
        ['The film is <b>interesting</b>.', '这部电影很有趣。', 'interesting 形容词作表语'],
        ['He is <b>taller</b> than me.', '他比我高。', 'taller 形容词比较级'],
        ['This is the <b>most important</b> lesson.', '这是最重要的一课。', 'most important 形容词最高级'],
        ['My new bike is <b>red</b>.', '我的新自行车是红色的。', 'red 形容词作表语']
      ],
      note: '比较级：tall→taller→tallest；big→bigger→biggest；easy→easier→easiest；good→better→best；bad→worse→worst。形容词修饰名词时放名词前，放系动词后作表语。'
    },
    {
      id: 'wc-adv', no: '04', name: '副词', en: 'Adverb', abbr: 'adv.', emoji: '⚡', color: '#ff9586',
      alias: '给动作「加特效」的词',
      def: '修饰动词、形容词、副词或整个句子，说明时间、地点、程度、方式等。',
      points: ['时间 / 频率', '地点', '方式', '程度'],
      examples: [
        ['He runs <b>quickly</b>.', '他跑得很快。', 'quickly 方式副词'],
        ['I <b>often</b> go swimming.', '我经常去游泳。', 'often 频度副词'],
        ['She is <b>very</b> kind.', '她非常善良。', 'very 程度副词'],
        ['They will arrive <b>soon</b>.', '他们很快就会到。', 'soon 时间副词'],
        ['Please speak <b>slowly</b>.', '请慢点说。', 'slowly 方式副词'],
        ['<b>Luckily</b>, we won the game.', '幸运的是，我们赢了比赛。', 'Luckily 修饰整句的副词']
      ],
      note: '形容词 + ly 常变副词：quick→quickly；但 friendly、lovely 是形容词。频度副词常放 be 动词后、实义动词前：He is always late. / He always works hard.'
    },
    {
      id: 'wc-verb', no: '05', name: '动词', en: 'Verb', abbr: 'v.', emoji: '🏃', color: '#a99cff',
      alias: '句子的「发动机」',
      def: '表示动作（walk, eat）或状态（be, seem）。',
      points: ['实义动词', '系动词', '助动词', '情态动词', '及物 / 不及物'],
      examples: [
        ['I <b>play</b> basketball every day.', '我每天打篮球。', 'play 实义动词'],
        ['She <b>is</b> a teacher.', '她是一名老师。', 'is 系动词'],
        ['We <b>have</b> finished our homework.', '我们已经做完作业了。', 'have 助动词'],
        ['You <b>can</b> speak English well.', '你能说好英语。', 'can 情态动词'],
        ['The flower <b>smells</b> sweet.', '这朵花香。', 'smells 系动词'],
        ['He <b>raised</b> his hand.', '他举起了手。', 'raised 及物动词']
      ],
      note: '系动词：be / look / seem / become / get / turn / feel / sound / taste / smell；情态动词后接动词原形。'
    },
    {
      id: 'wc-num', no: '06', name: '数词', en: 'Numeral', abbr: 'num.', emoji: '🔢', color: '#ff8fc7',
      alias: '数数、排队的词',
      def: '表示数目（基数词）或顺序（序数词）。',
      points: ['基数词', '序数词', '年份 / 日期', '分数 / 小数'],
      examples: [
        ['I have <b>two</b> brothers.', '我有两个兄弟。', 'two 基数词'],
        ['He was born on May <b>first</b>.', '他出生在五月一日。', 'first 序数词'],
        ['<b>One third</b> of the students are girls.', '三分之一的学生是女生。', 'one third 分数'],
        ['There are <b>twelve</b> months in a year.', '一年有十二个月。', 'twelve 基数词'],
        ['She won the <b>first</b> prize.', '她获得了一等奖。', 'first 序数词'],
        ['Choose the <b>second</b> answer.', '选择第二个答案。', 'second 序数词']
      ],
      note: '1 → first，2 → second，3 → third，21 → twenty-first；分数：分子用基数词、分母用序数词（1/3 = one third）。'
    },
    {
      id: 'wc-art', no: '07', name: '冠词', en: 'Article', abbr: 'art.', emoji: '🎩', color: '#b8e986',
      alias: '戴在名词头上的「小帽子」',
      def: '用在名词前，限定名词的意义，不能单独使用。',
      points: ['不定冠词 a / an', '定冠词 the', '零冠词'],
      examples: [
        ['She is <b>a</b> teacher.', '她是一名老师。', 'a 不定冠词'],
        ['I saw <b>an</b> elephant.', '我看见了一头大象。', 'an 用在元音音素前'],
        ['<b>The</b> sun is red.', '太阳是红色的。', 'the 定冠词（独一无二）'],
        ['Play <b>the</b> piano.', '弹钢琴。', 'the 用在乐器前'],
        ['We go to school <b>by bus</b>.', '我们坐公交上学。', '零冠词'],
        ['I like <b>apples</b>.', '我喜欢苹果。', '零冠词（泛指复数）']
      ],
      note: 'a 用在辅音音素前，an 用在元音音素前；the 表特指 / 独一无二 / 乐器前；零冠词：球类、三餐、学科、by + 交通工具。'
    },
    {
      id: 'wc-prep', no: '08', name: '介词', en: 'Preposition', abbr: 'prep.', emoji: '🔗', color: '#ffcf5c',
      alias: '放在名词前「搭桥」的词',
      def: '用于名词或代词前，表示它与其他词的关系（时间、地点、方向、方式等）。',
      points: ['地点 / 方向', '时间', '方式', '固定搭配'],
      examples: [
        ['The book is <b>on</b> the desk.', '书在桌子上。', 'on 地点介词'],
        ['She lives <b>in</b> Beijing.', '她住在北京。', 'in 地点介词'],
        ['I go to school <b>by</b> bus.', '我坐公交上学。', 'by 方式介词'],
        ['We will meet <b>at</b> eight.', '我们八点见。', 'at 时间介词'],
        ['He is good <b>at</b> English.', '他擅长英语。', 'at 固定搭配'],
        ['There is a tree <b>behind</b> the house.', '房子后面有一棵树。', 'behind 方位介词']
      ],
      note: '介词后接名词、代词宾格或动名词：be good at swimming。'
    },
    {
      id: 'wc-conj', no: '09', name: '连词', en: 'Conjunction', abbr: 'conj.', emoji: '🧩', color: '#ff9f7a',
      alias: '把词和句子「粘起来」的胶水',
      def: '用来连接词、短语或句子。',
      points: ['并列连词 and / but / or / so', '从属连词 when / if / because / although'],
      examples: [
        ['Tom <b>and</b> Jerry are friends.', '汤姆和杰瑞是朋友。', 'and 并列连词'],
        ['I like tea, <b>but</b> she likes coffee.', '我喜欢茶，但她喜欢咖啡。', 'but 转折连词'],
        ['Hurry up, <b>or</b> you will be late.', '快点，否则你会迟到。', 'or 否则'],
        ['He didn’t come <b>because</b> he was ill.', '他没来，因为他病了。', 'because 从属连词'],
        ['<b>When</b> it rains, we stay at home.', '下雨时我们就待在家里。', 'when 从属连词'],
        ['<b>Both</b> Tom <b>and</b> Jack are students.', '汤姆和杰克都是学生。', 'both…and… 并列连词']
      ],
      note: '并列连词连接平等的成分；从属连词引导从句，从句不能单独成句。'
    },
    {
      id: 'wc-int', no: '10', name: '感叹词', en: 'Interjection', abbr: 'int.', emoji: '💥', color: '#8fa3b8',
      alias: '脱口而出的「小情绪」',
      def: '独立于句子之外，表示喜怒哀乐等情感。',
      points: ['oh / well / wow', 'dear / hello / bye'],
      examples: [
        ['<b>Oh</b>, I see.', '哦，我明白了。', 'oh 感叹词'],
        ['<b>Well</b>, let me think.', '嗯，让我想想。', 'well 感叹词'],
        ['<b>Good heavens</b>!', '天哪！', '感叹词'],
        ['<b>Look out</b>!', '小心！', '感叹词'],
        ['<b>Hi</b>, everyone!', '大家好！', 'hi 感叹词'],
        ['<b>Bye</b> for now!', '回头见！', 'bye 感叹词']
      ],
      note: '感叹词通常独立于句子，用逗号或感叹号隔开，不影响句子结构。'
    }
  ];

  const WC_TABLES = {
    pronoun: {
      title: '代词五格速查表', sub: 'PRONOUN TABLE',
      head: ['人称', '主格', '宾格', '形容词性物主代词', '名词性物主代词', '反身代词'],
      rows: [
        ['第一人称单数', 'I', 'me', 'my', 'mine', 'myself'],
        ['第二人称单数', 'you', 'you', 'your', 'yours', 'yourself'],
        ['第三人称单数（he）', 'he', 'him', 'his', 'his', 'himself'],
        ['第三人称单数（she）', 'she', 'her', 'her', 'hers', 'herself'],
        ['第三人称单数（it）', 'it', 'it', 'its', 'its', 'itself'],
        ['第一人称复数', 'we', 'us', 'our', 'ours', 'ourselves'],
        ['第二人称复数', 'you', 'you', 'your', 'yours', 'yourselves'],
        ['第三人称复数', 'they', 'them', 'their', 'theirs', 'themselves']
      ]
    },
    compare: {
      title: '形容词比较级 / 最高级速查', sub: 'COMPARATIVE & SUPERLATIVE',
      head: ['变化规则', '原级', '比较级', '最高级'],
      rows: [
        ['一般情况 +er / +est', 'tall', 'taller', 'tallest'],
        ['重读闭音节，双写末尾字母', 'big', 'bigger', 'biggest'],
        ['辅音字母 + y，变 i 加 er / est', 'easy', 'easier', 'easiest'],
        ['多音节词，前加 more / most', 'important', 'more important', 'most important'],
        ['不规则变化', 'good', 'better', 'best'],
        ['不规则变化', 'bad', 'worse', 'worst'],
        ['不规则变化', 'many / much', 'more', 'most']
      ]
    },
    verbs: {
      title: '动词四大类', sub: 'FOUR KINDS OF VERBS',
      head: ['类别', '作用', '常用词'],
      rows: [
        ['实义动词', '有实在意义，可单独作谓语', 'run, eat, study, play'],
        ['系动词', '后接表语，说明主语的状态', 'be, look, seem, become, feel, smell'],
        ['助动词', '帮助构成时态、否定、疑问', 'do, have, will, be'],
        ['情态动词', '表示能力、许可、义务、推测', 'can, could, may, must, should']
      ]
    }
  };

  const WORD_BUILD = {
    prefix: [['un-', 'unhappy', '不高兴'], ['re-', 'redo', '重做'], ['dis-', 'dislike', '不喜欢'], ['im-', 'impossible', '不可能'], ['inter-', 'international', '国际的']],
    suffix: [['-er', 'teacher', '老师'], ['-tion', 'action', '行动'], ['-ful', 'helpful', '有帮助的'], ['-less', 'careless', '粗心的'], ['-ly', 'quickly', '快速地'], ['-ment', 'development', '发展']]
  };

  /* 语法小测题库：5 组 × 12 题 = 60 题 */
  const QUIZ_SETS = [{"name":"基础词性","items":[{"q":"下列单词中，哪一个是形容词？","opts":["quickly","beauty","beautiful","beautify"],"ans":2,"exp":"beautiful 是形容词（美丽的）；quickly 是副词，beauty 是名词，beautify 是动词。"},{"q":"在句子 “She sings beautifully.” 中，beautifully 是什么词性？","opts":["形容词","副词","名词","数词"],"ans":1,"exp":"它修饰动词 sings，所以是副词。"},{"q":"“I have two pencils.” 中的 two 属于______。","opts":["序数词","基数词","冠词","代词"],"ans":1,"exp":"表示数量多少是基数词；表示顺序才是序数词（first, second）。"},{"q":"“She is a teacher.” 中 a 是______。","opts":["定冠词","不定冠词","零冠词","代词"],"ans":1,"exp":"a / an 是不定冠词，表泛指；the 是定冠词，表特指。"},{"q":"“They enjoyed themselves at the party.” 中 themselves 是______。","opts":["人称代词","物主代词","反身代词","指示代词"],"ans":2,"exp":"反身代词：myself、yourself、himself、herself、itself、ourselves、yourselves、themselves。"},{"q":"“He has finished his homework.” 用了什么时态？","opts":["一般过去时","现在完成时","过去完成时","现在进行时"],"ans":1,"exp":"has + 过去分词 = 现在完成时，强调对现在的影响。"},{"q":"If it ______ tomorrow, we will stay at home.","opts":["rains","will rain","rained","was raining"],"ans":0,"exp":"主将从现：if 引导的条件状语从句用一般现在时表将来。"},{"q":"“The news made us happy.” 中 happy 是什么成分？","opts":["定语","状语","宾语补足语","表语"],"ans":2,"exp":"make + 宾语 + 形容词，happy 补充说明宾语 us，是宾语补足语。"},{"q":"“The book on the desk is mine.” 中 on the desk 是什么成分？","opts":["状语","定语","表语","同位语"],"ans":1,"exp":"on the desk 修饰名词 the book，作后置定语。"},{"q":"“She ______ TV when I came in.” 应填______。","opts":["watches","watched","was watching","is watching"],"ans":2,"exp":"when 引导的过去时间里，主句表示「那时正在做」，用过去进行时。"},{"q":"“Tom, our monitor, is a good boy.” 中 our monitor 是______。","opts":["主语","同位语","定语","表语"],"ans":1,"exp":"our monitor 与 Tom 指同一个人，是同位语。"},{"q":"下列哪一组词全部是副词？","opts":["careful, happy, quick","carefully, quickly, happily","careful, quickly, happiness","carefully, happy, quick"],"ans":1,"exp":"形容词 + ly 多数变成副词：carefully, quickly, happily。"}]},{"name":"词法基础","items":[{"q":"“There are three ______ in the room.”","opts":["woman","women","womans","womenes"],"ans":1,"exp":"woman 的复数是 women（不规则变化）。"},{"q":"“I bought two ______ of bread.”","opts":["piece","pieces","piece’s","piecees"],"ans":1,"exp":"可数名词 piece 的复数是 pieces：two pieces of bread。"},{"q":"“This is ______ useful book.”","opts":["a","an","the","/"],"ans":0,"exp":"useful 的读音以 /j/ 开头（辅音音素），所以用 a，不用 an。"},{"q":"“He is good ______ English.”","opts":["at","in","on","of"],"ans":0,"exp":"固定搭配 be good at...「擅长……」。"},{"q":"“She ______ to school every day.”","opts":["go","goes","going","went"],"ans":1,"exp":"一般现在时，主语 She 是第三人称单数，动词用 goes。"},{"q":"“Look! The children ______ in the playground.”","opts":["play","plays","are playing","played"],"ans":2,"exp":"Look! 提示动作正在发生，用现在进行时 are playing。"},{"q":"“I ______ my homework already.”","opts":["finish","finished","have finished","will finish"],"ans":2,"exp":"already 是现在完成时的标志词：have + 过去分词。"},{"q":"“They ______ football when the rain started.”","opts":["played","were playing","are playing","play"],"ans":1,"exp":"when 引导的过去时间点，主句用过去进行时表示「那时正在做」。"},{"q":"“If it ______ tomorrow, we will go for a picnic.”","opts":["rain","rains","will rain","rained"],"ans":1,"exp":"主将从现：if 从句用一般现在时，主句用一般将来时。"},{"q":"“The book ______ on the desk is mine.”","opts":["who","which","whose","what"],"ans":1,"exp":"先行词 book 是物，定语从句用 which 或 that 引导。"},{"q":"“She is ______ than her sister.”","opts":["tall","taller","tallest","more tall"],"ans":1,"exp":"than 前面用比较级：tall → taller。"},{"q":"“______ you like a cup of tea?”","opts":["Do","Would","Are","Have"],"ans":1,"exp":"Would you like...? 是表示客气邀请的固定句型。"}]},{"name":"时态与语态","items":[{"q":"He ______ to Beijing twice.","opts":["has gone","has been","went","goes"],"ans":1,"exp":"has been to 表示「去过（已经回来）」；has gone to 表示「去了（还没回来）」。"},{"q":"She ______ in this city since 2018.","opts":["lives","lived","has lived","will live"],"ans":2,"exp":"since + 时间点，用现在完成时 has lived，表示从 2018 持续到现在。"},{"q":"By the time I arrived, the film ______.","opts":["began","has begun","had begun","was begun"],"ans":2,"exp":"「到过去某时为止已经完成」用过去完成时 had + 过去分词。"},{"q":"The bridge ______ in 1990.","opts":["built","was built","builds","has built"],"ans":1,"exp":"桥是被建的，过去时被动语态：was built。"},{"q":"English ______ by many people around the world.","opts":["speaks","is spoken","speaking","was speaking"],"ans":1,"exp":"英语被说，一般现在时被动语态：is spoken。"},{"q":"We ______ to have a test next week.","opts":["tell","are told","telling","told"],"ans":1,"exp":"我们被告知，用一般现在时被动语态：are told。"},{"q":"The room ______ every day.","opts":["cleans","is cleaned","cleaning","clean"],"ans":1,"exp":"房间每天被打扫，一般现在时被动语态：is cleaned。"},{"q":"He said that he ______ the next day.","opts":["will come","would come","comes","came"],"ans":1,"exp":"主句是过去时，从句中的 will 要变成 would（过去将来时）。"},{"q":"This time tomorrow I ______ to Shanghai.","opts":["fly","will be flying","flew","have flown"],"ans":1,"exp":"将来某一时刻正在做，用将来进行时：will be flying。"},{"q":"By next year, she ______ from college.","opts":["graduates","will graduate","will have graduated","had graduated"],"ans":2,"exp":"by + 将来时间，用将来完成时：will have graduated。"},{"q":"I ______ my key. I can’t find it anywhere.","opts":["lost","have lost","am losing","will lose"],"ans":1,"exp":"强调对现在的影响（现在找不到钥匙），用现在完成时 have lost。"},{"q":"It ______ for two hours now.","opts":["has been raining","is raining","rained","rains"],"ans":0,"exp":"for + 时间段，表示动作持续到现在，用现在完成进行时：has been raining。"}]},{"name":"句子成分","items":[{"q":"在 “The little boy gave me a book.” 中，me 是什么成分？","opts":["主语","宾语","表语","状语"],"ans":1,"exp":"give sb sth 中 me 是间接宾语，属于宾语。"},{"q":"在 “She looks happy.” 中，happy 是什么成分？","opts":["定语","状语","表语","宾语补足语"],"ans":2,"exp":"look 是系动词，后面的 happy 说明主语 She 的状态，作表语。"},{"q":"在 “We planted trees yesterday.” 中，yesterday 是什么成分？","opts":["定语","状语","表语","主语"],"ans":1,"exp":"yesterday 表示动作发生的时间，是时间状语。"},{"q":"在 “The man in a black coat is my uncle.” 中，in a black coat 是什么成分？","opts":["定语","状语","表语","同位语"],"ans":0,"exp":"in a black coat 修饰名词 the man，作后置定语。"},{"q":"在 “My sister is a nurse.” 中，a nurse 是什么成分？","opts":["宾语","表语","定语","状语"],"ans":1,"exp":"is 是系动词，a nurse 说明主语的身份，作表语。"},{"q":"在 “My hobby is reading.” 中，reading 是什么成分？","opts":["主语","谓语","表语","宾语"],"ans":2,"exp":"is 是系动词；动名词 reading 作表语。"},{"q":"“The sun rises in the east.” 属于哪种基本句型？","opts":["S + V","S + V + O","S + V + P","S + V + O + C"],"ans":0,"exp":"rises 是不及物动词，后面不需要接宾语：主语 + 谓语（S + V）。"},{"q":"“She gave me a pen.” 属于哪种基本句型？","opts":["S + V","S + V + O","S + V + IO + DO","S + V + O + C"],"ans":2,"exp":"gave + 间接宾语 me + 直接宾语 a pen：S + V + IO + DO。"},{"q":"在 “We elected him our monitor.” 中，our monitor 是什么成分？","opts":["宾语","表语","宾语补足语","同位语"],"ans":2,"exp":"our monitor 补充说明宾语 him 的身份，是宾语补足语。"},{"q":"在 “The news made us excited.” 中，excited 是什么成分？","opts":["定语","状语","宾语补足语","表语"],"ans":2,"exp":"make + 宾语 us + 形容词 excited，excited 是宾语补足语。"},{"q":"在 “Tom, my best friend, is a doctor.” 中，my best friend 是什么成分？","opts":["主语","同位语","定语","表语"],"ans":1,"exp":"my best friend 与 Tom 指同一个人，是同位语。"},{"q":"在 “To learn English is important.” 中，To learn English 是什么成分？","opts":["主语","宾语","表语","状语"],"ans":0,"exp":"不定式短语 To learn English 位于句首，是句子的主语。"}]},{"name":"词形转换","items":[{"q":"The teacher’s ______ was clear to everyone.","opts":["explain","explanation","explaining","explained"],"ans":1,"exp":"形容词性物主代词 teacher’s 后面要接名词：explain → explanation。"},{"q":"“这是一本很有用的书。” This is a very ______ book.","opts":["useful","useless","use","used"],"ans":0,"exp":"修饰名词 book 用形容词：useful 有用的。"},{"q":"We should protect the ______ environment.","opts":["nature","natural","naturally","naturalize"],"ans":1,"exp":"名词 environment 前面用形容词：natural environment 自然环境。"},{"q":"She sings ______.","opts":["beautiful","beautifully","beauty","beautify"],"ans":1,"exp":"修饰动词 sings 要用副词：beautiful → beautifully。"},{"q":"There are many ______ in the park.","opts":["child","childs","children","childrens"],"ans":2,"exp":"child 的复数是 children（不规则复数）。"},{"q":"______, he passed the exam.","opts":["Luck","Lucky","Luckily","Unlucky"],"ans":2,"exp":"修饰整个句子要用副词：Luckily 幸运的是。"},{"q":"He made a ______ to study abroad.","opts":["decide","decision","deciding","decided"],"ans":1,"exp":"make a decision 做出决定，decision 是名词。"},{"q":"The film is ______; I feel ______.","opts":["boring; bored","bored; boring","boring; boring","bored; bored"],"ans":0,"exp":"-ing 形容词形容物（令人…），-ed 形容词形容人（感到…）：boring 的影片让人 bored。"},{"q":"My brother is a good ______.","opts":["driver","drive","driving","drove"],"ans":0,"exp":"a good 后面接表示人的名词：drive → driver 司机。"},{"q":"She has a good ______ of history.","opts":["know","knowledge","knowing","known"],"ans":1,"exp":"a good knowledge of… 对……有丰富的知识；knowledge 是名词。"},{"q":"The ______ is getting worse in this city.","opts":["pollute","pollution","polluted","polluting"],"ans":1,"exp":"定冠词 the 后面接名词：pollute → pollution 污染。"},{"q":"The students are ______ in the story.","opts":["interest","interested","interesting","interests"],"ans":1,"exp":"be interested in 对……感兴趣（人感到兴趣用 -ed 形容词）。"}]}];

  /* ======================================================================
     数据区 C：「为什么」讲解（时态 / 句子成分 / 词法）
     ====================================================================== */
  const TENSE_WHY = {
    t1: '为什么这样变：主语是 he / she / it 时，动词要加 -s / -es —— 这叫主谓一致；否定、疑问请 do / does 来扛，实义动词就还原成原形。',
    t2: '为什么加 be：be（am / is / are）只当「正在」的标记，本身不翻译；动作交给 be + doing。be 要跟着主语变：I am / you are / he is。',
    t3: '为什么加 have：have / has 是助动词，表示「已经（做完）」；后面的动词要用过去分词 done。主语是第三人称单数时用 has。',
    t4: '为什么加 been：have / has（已经）+ been（be 的过去分词，表「一直」）+ doing（进行）—— 完成 + 进行叠在一起，强调「一直持续到现在」。',
    t5: '为什么变过去式：动作发生在过去，动词要变成过去式（-ed / 不规则）把时间「写在词尾」。否定、疑问用 did，后面的动词还原。',
    t6: '为什么用 was / were：be 的过去式表示「那时正在」；后面接 doing。I / he / she / it 用 was，其余用 were。',
    t7: '为什么用 had：have 的过去式是 had，表示「在过去某时之前已经完成」—— 过去的过去；后面仍然用过去分词 done。',
    t8: '为什么用 had been：had（过去完成）+ been（be 的完成式，表一直）+ doing（进行）→ 过去某时之前一直进行。',
    t9: '为什么加 will：will 是情态助动词，只负责把时间推到将来，后面永远跟动词原形；be going to 后面同样接原形。',
    t10: '为什么 will be doing：will（将来）+ be（正在）+ doing（进行）→ 将来某一刻正在做。will 后面接的是 be，不是原形动词。',
    t11: '为什么 will have done：will（将来）+ have（已经）+ done（过去分词）→ 到将来某时已经做完。',
    t12: '为什么 will have been doing：will（将来）+ have been（一直）+ doing（进行）→ 到将来某时已一直持续多久。',
    t13: '为什么用 would：would 是 will 的过去式。主句是过去时，从句里「当时说将来」的 will 就要退成 would；后面接原形。',
    t14: '为什么 would be doing：would（will 的过去式）+ be + doing → 从过去看，将来某刻正在做。',
    t15: '为什么 would have done：would（will 的过去式）+ have（已经）+ done → 从过去看，到将来某时已做完。',
    t16: '为什么 would have been doing：would + have been + doing 三层叠加，表示「从过去看，到将来某时已一直做了多久」—— 几乎不用，专升本不考。'
  };

  const COMP_WHY = {
    subject: '为什么要有主语：说话得先交代「谁 / 什么」。没有主语，别人不知道你说的是谁。',
    predicate: '为什么谓语是句子的「心脏」：英语句子必须有谓语动词，它决定说「做什么」还是「是什么」。',
    object: '为什么要有宾语：及物动词的意思不完整（like 什么？）—— 要回答「对谁 / 做什么」才完整。',
    predicative: '为什么要有表语：系动词（is / look / become）只表示「是 / 像 / 变了」，后面必须接上说明主语身份或状态的词。',
    attribute: '为什么要有定语：名词太宽泛，要回答「哪一个 / 什么样的」—— 定语就是给名词缩范围的信息。',
    adverbial: '为什么要有状语：只说「他跑了」还不够，时间、地点、方式、原因要交代清楚，句子信息才完整。',
    complement: '为什么叫「补语」：make / call / keep + 宾语，意思还没说完（made us …？）—— 再补一句才通顺。',
    appositive: '为什么同位语可以删：它只是对前面名词做「=」的解释，删掉句子照样成立。'
  };

  const WORD_WHY = {
    'wc-noun': '为什么要分可数 / 不可数：英语用词尾 -s 和限定词表示数量，不像中文有「量词」。所以可数名词要会变复数，不可数名词不加 -s。',
    'wc-pron': '为什么要有代词：名词说一遍就够了 —— 再用 I / my / myself 这些「替身」把话变短，避免重复。',
    'wc-adj': '为什么形容词要变比较级：要说出「更… / 最…」的程度，就要用 -er / more 或 -est / most。',
    'wc-adv': '为什么副词常在形容词后加 -ly：形容词说「什么样的」，加 -ly 变成「怎么样地」，就能去修饰动词。',
    'wc-verb': '为什么动词分四类：有的动词能单独作谓语（实义动词），有的要接表语（系动词），有的只帮时态否定（助动词），有的表情态。',
    'wc-num': '为什么数词分基数词 / 序数词：回答「多少」用基数词（two），回答「第几」用序数词（second）。',
    'wc-art': '为什么冠词只有 a / an / the：a、an 表「一个、泛指」，the 表「特指、独一无二」；它们是名词前的小帽子。',
    'wc-prep': '为什么要有介词：要把名词和句子其他词的关系说清楚 —— in the room（在哪）、on Monday（何时）、by bus（怎么去）。',
    'wc-conj': '为什么要有连词：把两个词、两个句子「粘」到一起；没有连词，它们就成了两个孤立的句子。',
    'wc-int': '为什么感叹词不跟句子成分发生关系：它只表达情绪（Oh! Wow!），独立在句子之外。'
  };

  function searchBlob() {
    return Array.prototype.join.call(arguments, ' ').replace(/<[^>]+>/g, '').replace(/"/g, '').toLowerCase();
  }

  const $ = (sel, root = document) => root.querySelector(sel);

  function exampleItem(ex, i) {
    return `<li>
      <span class="n">${String(i + 1).padStart(2, '0')}</span>
      <span><span class="en">${ex[0]}</span>
        <span class="zh">${ex[1] || ''}${ex[2] ? ' · ' + ex[2] : ''}</span></span>
    </li>`;
  }

  function componentCard(c) {
    const shown = c.examples.slice(0, 3);
    const rest = c.examples.slice(3);
    const more = rest.length
      ? `<details class="example-more"><summary>展开再看 ${rest.length} 个例句 ▾</summary>
           <ul class="examples extra">${rest.map((e, i) => exampleItem(e, i + 4)).join('')}</ul></details>`
      : '';
    return `
      <article class="card ${c.cls}" style="--c:${c.color}" data-search="${searchBlob(c.name, c.en, c.alias, c.def, c.how, c.form.join(' '), c.examples.map(e => e.join(' ')).join(' '), c.note, COMP_WHY[c.id] || '')}">
        <div class="card-top">
          <h3 class="card-title">${c.no} · ${c.name}</h3>
          <span class="card-badge">${c.short}</span>
        </div>
        <div class="card-en"><span class="term-tag">专业术语</span>${c.en}</div>
        <p class="card-alias"><span class="term-tag">通俗说法</span><b>${c.alias}</b></p>
        <dl class="kv">
          <dt>是什么</dt><dd>${c.def}</dd>
          <dt>怎么认</dt><dd>${c.how}</dd>
        </dl>
        <div class="chips">${c.form.map(f => `<span class="chip">${f}</span>`).join('')}</div>
        <ul class="examples">${shown.map((e, i) => exampleItem(e, i)).join('')}</ul>
        ${more}
        <p class="why-line">❓ ${COMP_WHY[c.id] || ''}</p>
        <p class="card-alias" style="margin-top:10px;border-top:1px dashed var(--line);padding-top:8px">💡 ${c.note}</p>
      </article>`;
  }

  function tenseCard(t) {
    const lvMap = {
      core: ['rar-core', '★ 核心高频'],
      normal: ['rar-normal', '○ 常考'],
      rare: ['rar-rare', '△ 了解'],
      none: ['rar-none', '— 不考']
    };
    const lv = lvMap[t.level];
    const shown = t.examples.slice(0, 3);
    const rest = t.examples.slice(3);
    return `
      <article class="tense-card" id="${t.id}" data-search="${searchBlob(t.name, t.en, t.alias, t.desc, t.formula, t.words.join(' '), t.examples.map(e => e.join(' ')).join(' '), TENSE_WHY[t.id] || '')}">
        <div class="rowA">
          <div>
            <h3 class="tense-name">${t.name}</h3>
            <div class="tense-en"><span class="term-tag">专业术语</span>${t.en}</div>
          </div>
          <span class="tense-rarity ${lv[0]}">${lv[1]}</span>
        </div>
        <div class="tense-formula">${t.formula}<span class="neg">${t.neg}</span></div>
        <p class="why-line">❓ ${TENSE_WHY[t.id] || ''}</p>
        <p class="tense-alias"><span class="term-tag">通俗说法</span><b>${t.alias}</b></p>
        <p class="tense-desc">${t.desc}</p>        <div class="tense-tags">${t.words.map(w => `<span>${w}</span>`).join('')}</div>
        <ul class="examples">${shown.map((e, i) => exampleItem(e, i)).join('')}</ul>
        ${rest.length ? `<details class="example-more"><summary>展开再看 ${rest.length} 个例句 ▾</summary><ul class="examples extra">${rest.map((e, i) => exampleItem(e, i + 4)).join('')}</ul></details>` : ''}
      </article>`;
  }

  function section(id, no, title, desc, inner) {
    return `<section class="section" id="${id}">
      <div class="section-head">
        <div>
          <div class="section-no">${no}</div>
          <h2 class="section-title">${title}</h2>
        </div>
        <p class="section-desc">${desc}</p>
      </div>
      ${inner}
    </section>`;
  }


  /* ---------------- 词法卡片渲染 ---------------- */
  function wordCard(w) {
    const shown = w.examples.slice(0, 3);
    const rest = w.examples.slice(3);
    return `
      <article class="wc-card" id="${w.id}" style="--c:${w.color}" data-search="${searchBlob(w.name, w.en, w.abbr, w.alias, w.def, w.points.join(' '), w.examples.map(e => e.join(' ')).join(' '), w.note, WORD_WHY[w.id] || '')}">
        <div class="wc-head">
          <span class="wc-icon">${w.emoji}</span>
          <div>
            <h3 class="wc-name">${w.no} · ${w.name}<span class="wc-abbr">${w.abbr}</span></h3>
            <div class="card-en">${w.en}</div>
          </div>
        </div>
        <p class="card-alias" style="margin-top:8px"><span class="term-tag">通俗说法</span><b>${w.alias}</b></p>
        <p class="tense-desc">${w.def}</p>
        <div class="chips">${w.points.map(p => `<span class="chip hot">${p}</span>`).join('')}</div>
        <ul class="examples">${shown.map((e, i) => exampleItem(e, i)).join('')}</ul>
        ${rest.length ? `<details class="example-more"><summary>展开再看 ${rest.length} 个例句 ▾</summary><ul class="examples extra">${rest.map((e, i) => exampleItem(e, i + 4)).join('')}</ul></details>` : ''}
        <p class="why-line">❓ ${WORD_WHY[w.id] || ''}</p>
        <p class="wc-note">💡 ${w.note}</p>
      </article>`;
  }

  function miniTable(t) {
    return `<div class="mini-block">
      <h3 class="mini-title">${t.title}<small>${t.sub || ''}</small></h3>
      <table class="mini-table">
        <thead><tr>${t.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  const WC_STRIP = `<div class="wc-strip">${WORD_CLASSES.map(w => `<a class="wc-link" href="#${w.id}" style="--c:${w.color}"><span class="e">${w.emoji}</span>${w.name}<span class="a">${w.abbr}</span></a>`).join('')}</div>
    <button class="wc-random" id="wcRandom" type="button">🎲 随机抽一个词类</button>`;

  const WC_STEPS = `<div class="steps">
      <div class="step"><span class="sn">1</span><p><b>看它修饰谁</b>：修饰名词 → 形容词；修饰动词 / 形容词 / 整句 → 副词。</p></div>
      <div class="step"><span class="sn">2</span><p><b>看它在句中站哪儿</b>：主语 / 宾语 → 名词、代词；系动词后 → 表语。</p></div>
      <div class="step"><span class="sn">3</span><p><b>看词尾</b>：-tion / -ment / -ness → 名词；-ful / -less / -ous → 形容词；-ly → 副词。</p></div>
      <div class="step"><span class="sn">4</span><p><b>看词形</b>：有比较级 / 最高级 → 形容词、副词；能接宾语 → 及物动词。</p></div>
    </div>`;


  /* ======================================================================
     数据区 E：单词（专升本英语词汇 4,287 词）+ 词族 + 词变形
     ====================================================================== */


  const escTxt = (x) => String(x).replace(/[&<>"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch]));

  function vocabRow(v) {
    const w = v[0], d = v[1];
    const lines = String(d).split('\n').filter(Boolean).map(x => {
      const m = x.match(/^([A-Za-z][A-Za-z .]{0,8})\.\s*/);
      if (!m) return `<span class="vd-line">${escTxt(x)}</span>`;
      const pos = m[1].trim().toLowerCase();
      const cn = POS_CN[pos] ? `<span class="vd-poscn">${POS_CN[pos]}</span>` : '';
      return `<span class="vd-line"><span class="vd-pos">${escTxt(m[1])}.</span>${cn} ${escTxt(x.slice(m[0].length))}</span>`;
    }).join('');
    return `<div class="vword" data-search="${escTxt(searchBlob(w, d))}"><span class="vw-w">${escTxt(w)}</span><span class="vw-d">${lines}</span></div>`;
  }

  function buildVocabList() {
    const counts = {};
    VOCAB.forEach(v => { const k = (v[0][0] || '?').toUpperCase(); counts[k] = (counts[k] || 0) + 1; });
    const keys = Object.keys(counts).sort();
    const idx = keys.map(k => `<a href="#vg-${k}">${k}</a>`).join('');
    const body = keys.map(k => `<details class="vgroup" id="vg-${k}" data-letter="${k}"><summary>${k} <span class="vcount">${counts[k]} 词</span></summary><div class="vlist"></div></details>`).join('');
    return `<div class="vletter-index">${idx}</div>${body}`;
  }

  function fillVocabGroup(g) {
    const list = g.querySelector('.vlist');
    if (!list || list.childElementCount) return;
    const letter = g.dataset.letter;
    list.innerHTML = VOCAB.filter(v => ((v[0][0] || '?').toUpperCase()) === letter).map(vocabRow).join('');
  }

  function fillAllVocabGroups() {
    document.querySelectorAll('#vocabList .vgroup').forEach(fillVocabGroup);
  }

  let vocabListReady = false;
  function ensureVocabList() {
    if (vocabListReady) return;
    const box = document.getElementById('vocabList');
    if (!box) return;
    box.innerHTML = buildVocabList();
    const first = box.querySelector('.vgroup');
    if (first) { first.open = true; fillVocabGroup(first); }
    vocabListReady = true;
    initVocabFilter();
  }

  function vfamCard(f) {
    return `<article class="vfam" data-search="${escTxt(searchBlob(f.root, f.zh, f.affix, f.members.map(m => m[0] + ' ' + m[1]).join(' ')))}">
      <div class="vfam-head"><span class="vfam-root">${escTxt(f.root)}</span><span class="vfam-zh">${escTxt(f.zh)}</span><span class="vfam-affix">${escTxt(f.affix)}</span></div>
      <div class="vfam-members">${f.members.map(m => `<span class="vfam-chip"><b>${escTxt(m[0])}</b><span>${escTxt(m[1])}</span></span>`).join('')}</div>
    </article>`;
  }

  function mindMap(f) {
    return `<div class="mmap" data-search="${escTxt(searchBlob(f.root, f.zh, f.members.map(m => m[0]).join(' ')))}">
      <div class="mm-core"><b>${escTxt(f.root)}</b><span>${escTxt(f.zh)}</span></div>
      <div class="mm-side">${f.members.map(m => `<span class="mm-node"><b>${escTxt(m[0])}</b> <span>${escTxt(m[1])}</span></span>`).join('')}</div>
    </div>`;
  }

  const html = [];


  /* 总览页 */
  html.push(section('home-1', 'START HERE · 学习总览', '七个板块，一张图看全',
    '点击上方导航的任一 tab 切换页面 —— 一次只显示一个板块，页面不再长到翻不完。',
    `<div class="morph-grid">
       <a class="morph-card" href="#page-vocab"><span class="mc-no">01</span><h3>单词</h3><p>4,287 个专升本英语单词 · 58 组词族 · 8 张思维导图</p><small>词族速记 → 单词思维导图 → 单词总表</small></a>
       <a class="morph-card" href="#page-form"><span class="mc-no">02</span><h3>词变形</h3><p>179 个不规则动词 · -ed / -ing / -s 规则 · 其他特殊变形</p><small>原形 → 过去式 → 过去分词</small></a>
       <a class="morph-card" href="#page-wc"><span class="mc-no">03</span><h3>词法</h3><p>十大词类 · 词性判断四步法 · 构词法</p><small>名词 / 代词 / 形容词 / 副词 / 动词 / 数词 / 冠词 / 介词 / 连词 / 感叹词</small></a>
       <a class="morph-card" href="#page-dec"><span class="mc-no">04</span><h3>句子成分</h3><p>8 大成分 · 5 种基本句型 · 小词</p><small>主语 · 谓语 · 宾语 · 表语 · 定语 · 状语 · 补语 · 同位语</small></a>
       <a class="morph-card" href="#page-tense"><span class="mc-no">05</span><h3>时态</h3><p>16 种时态 · 4 时间 × 4 状态 · 时态为什么这样构成</p><small>一般现在时 → 过去将来完成进行时</small></a>
       <a class="morph-card" href="#page-tips"><span class="mc-no">06</span><h3>易错对比</h3><p>6 组高频易错 · 标志词口诀</p><small>一般过去时 vs 现在完成时 · for vs since</small></a>
       <a class="morph-card" href="#page-quiz"><span class="mc-no">07</span><h3>语法小测</h3><p>60 题题库 · 5 组自动换</p><small>点选项就出答案和解析</small></a>
     </div>
     <div class="callout">🧭 推荐顺序：<b>单词 → 词变形 → 词法 → 句子成分 → 时态 → 易错对比 → 语法小测</b>。也可以直接用顶部搜索框搜「名词 / 现在完成时 / abandon」。</div>`));

  /* ① 词法 · 十大词类 */
  html.push(section('wc-1', 'PART 03 · WORD CLASSES · 词法', '词法：英语十大词类',
    '词法 = 给单词办「身份证」。先认清 10 大词性，才能看懂句子成分和时态。',
    `<div class="callout" style="margin-top:16px">🔤 <b>十大词类速记：</b>名、代、形、副、动、数、冠、介、连、叹 —— 每个词都有自己的「岗位」，位置不同，词性也可能变。</div>
     <div class="why-panel">
       <h3>🧠 词法一句话：词性 = 词的「岗位」，词形 = 词的「工牌」</h3>
       <div class="why-grid">
         <div class="why-card"><span class="wn">1</span><b>为什么分十类？</b><p>同一个词在不同位置身份会变（water 名词 / water 动词）。位置决定词性，词性决定用法。</p></div>
         <div class="why-card"><span class="wn">2</span><b>为什么词要变形？</b><p>英语靠词尾传递信息：-s 表复数 / 三单，-er 表比较，-ed 表过去，-ing 表进行，-ly 变副词。</p></div>
         <div class="why-card"><span class="wn">3</span><b>为什么要先学词法？</b><p>知道一个词是名词还是动词，才能判断它在句子里做什么成分、时态怎么变。</p></div>
       </div>
     </div>
     ${WC_STRIP}
     <div class="wc-grid">${WORD_CLASSES.map(wordCard).join('')}</div>`));

  /* ② 词法拓展表 */
  html.push(section('wc-2', 'PART 03 · WORD CLASSES · 词法', '词法拓展：四张速查表 + 构词法',
    '代词五格表、形容词比较级表、动词四大类、构词法小课堂 —— 单选、完形的高频考点。',
    `${miniTable(WC_TABLES.pronoun)}
     ${miniTable(WC_TABLES.compare)}
     ${miniTable(WC_TABLES.verbs)}
     <div class="mini-block">
       <h3 class="mini-title">构词法小课堂<small>WORD BUILDING</small></h3>
       <div class="wb-grid">
         <div class="wb-col"><h4>前缀 prefix — 改变词义</h4><div class="wb-row">${WORD_BUILD.prefix.map(x => `<span class="wb-chip"><b>${x[0]}</b><span>${x[1]}（${x[2]}）</span></span>`).join('')}</div></div>
         <div class="wb-col"><h4>后缀 suffix — 决定词性</h4><div class="wb-row">${WORD_BUILD.suffix.map(x => `<span class="wb-chip"><b>${x[0]}</b><span>${x[1]}（${x[2]}）</span></span>`).join('')}</div></div>
       </div>
     </div>
     <h3 class="mini-title" style="margin-top:20px">词性判断四步法<small>HOW TO TELL</small></h3>
     ${WC_STEPS}`));

  /* ① 总览 + 带颜色标注的句子 */
  html.push(section('dec-1', 'PART 04 · SENTENCE ELEMENTS', '句子成分总览',
    '一个句子 = 主语 + 谓语 + …… 先把「零件」认全，再学句子结构。下面这句被拆成了 5 块。',
    `
    <div class="sentence-bar" aria-label="句子成分标注示例">
      <span class="tok c-sub"><span class="w mark">My sister</span><span class="tag">主语</span></span>
      <span class="tok c-verb"><span class="w mark">gave</span><span class="tag">谓语</span></span>
      <span class="tok c-obj"><span class="w mark">me</span><span class="tag">间宾</span></span>
      <span class="tok c-obj"><span class="w mark">a beautiful pen</span><span class="tag">直宾</span></span>
      <span class="tok c-adv"><span class="w mark">yesterday</span><span class="tag">状语</span></span>
    </div>
    <div class="legend">
      <span class="legend-item"><i style="background:var(--mint)"></i>主语</span>
      <span class="legend-item"><i style="background:var(--cyan)"></i>谓语</span>
      <span class="legend-item"><i style="background:var(--amber)"></i>宾语</span>
      <span class="legend-item"><i style="background:var(--violet)"></i>表语</span>
      <span class="legend-item"><i style="background:var(--pink)"></i>定语</span>
      <span class="legend-item"><i style="background:var(--coral)"></i>状语</span>
      <span class="legend-item"><i style="background:var(--lime)"></i>补语</span>
      <span class="legend-item"><i style="background:#9ad7ff"></i>同位语</span>
    </div>
    <p class="section-desc section-desc-left">一句话拆开就这 8 块：<b>主语、谓语、宾语、表语、定语、状语、补语、同位语</b>。
      另外的 <b>介词、连词、感叹词</b> 属于「小词」，见「句子成分」页的「小词」卡片。</p>
    <div class="why-panel">
      <h3>🧠 句子为什么一定要有「成分」？</h3>
      <div class="why-grid">
        <div class="why-card"><span class="wn">1</span><b>骨架：主 + 谓</b><p>说话先说「谁 + 做什么」。谓语是句子的心脏，没有谓语就不是完整句子（非谓语动词不算）。</p></div>
        <div class="why-card"><span class="wn">2</span><b>把话补完整</b><p>谓语后面要接宾语（做什么）、表语（是什么）、宾补（怎么样）—— 少了它句子没说完。</p></div>
        <div class="why-card"><span class="wn">3</span><b>给句子加细节</b><p>定语管名词（什么样的）、状语管动作（何时何地怎样）、同位语负责再说一遍名词。</p></div>
      </div>
      <p class="why-foot">💡 为什么有五种基本句型？看谓语后面「接什么」：不接 / 接宾语 / 接表语 / 接两个宾语 / 接宾语 + 宾补 —— 一共 5 种。</p>
    </div>
    <div class="card-grid">${COMPONENTS.slice(0, 3).map(componentCard).join('')}</div>
    `
  ));

  /* ② 表语 / 定语 / 状语 */
  html.push(section('dec-2', 'PART 04 · SENTENCE ELEMENTS', '表语 · 定语 · 状语',
    '三个「修饰 / 补充」角色：表语说主语是什么，定语说名词什么样，状语说动作怎么样。',
    `<div class="card-grid">${COMPONENTS.slice(3, 6).map(componentCard).join('')}</div>`));

  /* ③ 补语 / 同位语 + 小词 */
  html.push(section('dec-3', 'PART 04 · SENTENCE ELEMENTS', '补语 · 同位语 与 小词',
    '补语把宾语说完整，同位语解释名词；介词 / 连词 / 感叹词是句子的「胶水和小情绪」。',
    `<div class="card-grid">${COMPONENTS.slice(6).map(componentCard).join('')}</div>
     <div class="card-grid" style="margin-top:16px">${EXTRA_FUNCTIONS.map(f => `
       <article class="card ${f.cls}" data-search="${searchBlob(f.name, f.en, f.alias, f.def, f.examples.join(' '))}">
         <div class="card-top"><h3 class="card-title">${f.name}</h3><span class="card-badge">小词</span></div>
         <div class="card-en"><span class="term-tag">专业术语</span>${f.en}</div>
         <p class="card-alias"><span class="term-tag">通俗说法</span><b>${f.alias}</b></p>
         <p class="tense-desc">${f.def}</p>
         <ul class="examples">${f.examples.map((e, i) => `<li><span class="n">${String(i+1).padStart(2,'0')}</span><span><span class="en">${e}</span></span></li>`).join('')}</ul>
       </article>`).join('')}</div>`));

  /* ④ 五种基本句型 */
  html.push(section('dec-4', 'PART 04 · SENTENCE ELEMENTS', '英语句子的五种基本句型',
    '把 8 个成分拼起来，就得到 5 种句子骨架 —— 背熟它，长难句一眼看穿。',
    `<div class="card-grid">${PATTERNS.map(p => `
      <article class="card">
        <div class="card-top"><h3 class="card-title" style="font-family:var(--mono);font-size:15px;color:var(--cyan)">${p.code}</h3><span class="card-badge">${p.name}</span></div>
        <p class="tense-desc">${p.zh}</p>
        <p style="margin:8px 0 0"><span class="en" style="font-family:var(--serif);font-size:17px">${p.ex}</span></p>
        <p class="tense-desc" style="margin-top:0">${p.exZh}</p>
        <p class="tense-desc">💡 ${p.note}</p>
      </article>`).join('')}</div>`));

  /* ⑤ 时态总表 */
  const states = ['一般', '进行', '完成', '完成进行'];
  const times = ['现在', '过去', '将来', '过去将来'];
  const cellOf = (t, a) => TENSES.find(x => x.t === t && x.a === a);
  const lvBg = lv => lv === 'core' ? 'rgba(105,240,200,.10)' : lv === 'normal' ? 'rgba(98,214,255,.08)' :
    lv === 'rare' ? 'rgba(169,156,255,.08)' : 'rgba(255,255,255,.02)';
  const lvTxt = lv => lv === 'core' ? '★ 必考' : lv === 'normal' ? '○ 常考' : lv === 'rare' ? '△ 了解' : '— 不考';
  html.push(section('tense-1', 'PART 05 · TENSES', '时态总表：4 个时间 × 4 个状态 = 16 种',
    '时态 =「什么时候（时间）」+「做到哪一步（状态）」。横着看是时间，竖着看是状态。',
    `    <div class="why-panel">
      <h3>🧠 时态为什么这样构成：先选「时间」，再选「状态」，最后请助动词出场</h3>
      <div class="why-grid">
        <div class="why-card"><span class="wn">1</span><b>先选时间</b><p>现在 → 动词原形 / 三单；过去 → 过去式；将来 → will + 原形；过去将来 → will 的过去式 would + 原形。</p></div>
        <div class="why-card"><span class="wn">2</span><b>再选状态</b><p>一般 = 只陈述事实；进行 = be + doing（正在）；完成 = have + done（已经）；完成进行 = have been + doing（一直做）。</p></div>
        <div class="why-card"><span class="wn">3</span><b>为什么加词、为什么变形</b><p>be / have / will / do 是助动词，本身没多少意思，只负责「时态、否定、疑问」的语法标记；实义动词让位成 doing / done。谓语还要跟主语一致（he → -s），时间变了词形就变（-ed）。</p></div>
      </div>
      <div class="why-aux">
        <span><code>be → be + doing</code> 进行</span>
        <span><code>have → have + done</code> 完成</span>
        <span><code>will / would → + 原形</code> 将来</span>
        <span><code>do / does / did → + 原形</code> 否定疑问</span>
        <span><code>-s</code> 三单 · <code>-ed</code> 过去 · <code>doing</code> 进行 · <code>done</code> 过去分词</span>
      </div>
      <p class="why-foot">一句话：<b>助动词扛「时态」，实义动词变「形态」</b> —— 看到 be 想「进行」，看到 have 想「完成」，看到 will / would 想「将来」。</p>
    </div>
    <div class="matrix-wrap">
      <table class="matrix">
        <thead><tr><th style="width:84px"></th>${states.map(s => `<th>${s}</th>`).join('')}</tr></thead>
        <tbody>${times.map(t => `<tr>
          <th>${t}</th>
          ${states.map(s => { const x = cellOf(t, s);
            return `<td style="background:${lvBg(x.level)}">
              <a href="#${x.id}">${x.name}</a><span class="lv">${lvTxt(x.level)}</span></td>`; }).join('')}
        </tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="callout">⭐ 江西专升本英语最常考 8 种：<b>一般现在时、一般过去时、一般将来时、现在进行时、过去进行时、现在完成时、过去完成时、现在完成进行时</b>。表里标 ★ 和 ○ 的优先背。</div>`));

  /* ⑥⑦⑧⑨ 各时间组 */
  const groupBy = t => TENSES.filter(x => x.t === t);
  html.push(section('tense-2', 'PART 05 · TENSES · 现在', '现在时态（4 种）',
    '以「现在」为参照点：一般现在时、现在进行时、现在完成时、现在完成进行时。',
    `<div class="tense-grid">${groupBy('现在').map(tenseCard).join('')}</div>`));
  html.push(section('tense-3', 'PART 05 · TENSES · 过去', '过去时态（4 种）',
    '以「过去」为参照点；过去完成时是「过去的过去」。',
    `<div class="tense-grid">${groupBy('过去').map(tenseCard).join('')}</div>`));
  html.push(section('tense-4', 'PART 05 · TENSES · 将来', '将来时态（4 种）',
    '以「将来」为参照点：will + 动词原形起手。',
    `<div class="tense-grid">${groupBy('将来').map(tenseCard).join('')}</div>`));
  html.push(section('tense-5', 'PART 05 · TENSES · 过去将来', '过去将来时态（4 种）',
    '从过去某一时刻回看「将来」：would + 动词原形。掌握最重要的一般过去将来时即可。',
    `<div class="tense-grid">${groupBy('过去将来').map(tenseCard).join('')}</div>`));

  /* ⑩ 易错对比 */
  html.push(section('tips', 'PART 06 · EXAM TIPS', '高频易错对比（江西专升本必看）',
    '这 6 组一混就丢分，单独拎出来对比记忆。',
    `<div class="compare">${TIPS.map(t => `
      <div class="pair" data-search="${searchBlob(t.title, t.a, t.b, t.tip)}">
        <h4>${t.title}</h4>
        <p>${t.a}</p>
        <p>${t.b}</p>
        <p class="tip">💡 ${t.tip}</p>
      </div>`).join('')}</div>`));


  function quizItemHTML(q, i) {
    return `<div class="quiz-item" data-qi="${i}">
        <div class="quiz-q"><span class="quiz-no">Q${String(i + 1).padStart(2, '0')}</span><span>${q.q}</span></div>
        <div class="quiz-opts">${q.opts.map((o, j) => `<button type="button" class="quiz-opt" data-i="${j}"><span class="opt-letter">${'ABCD'[j]}</span><span>${o}</span></button>`).join('')}</div>
        <div class="quiz-exp">💡 <b>答案：${'ABCD'[q.ans]}.</b> ${q.exp}</div>
      </div>`;
  }

  /* ⑫ 语法小测：5 组 × 12 题 = 60 题，做完一组自动换下一组 */
  html.push(section('quiz', 'PART 07 · QUICK QUIZ', '语法小测：60 题题库 · 5 组自动换',
    '共 60 题，每 12 题一组。点选项就出对错和解析；做完一组自动进入下一组，也可点「下一组」。',
    `<div class="quiz-wrap">
      <div class="quiz-bar">
        <span class="quiz-set" id="quizSetLabel">第 1 / 5 组 · 基础词性</span>
        <span class="quiz-score" id="quizScore">答对 0 / 已答 0</span>
        <span class="quiz-tip">点选项 → 自动判对错</span>
        <button type="button" class="quiz-reset" id="quizReset">↺ 重来本组</button>
        <button type="button" class="quiz-reset quiz-next" id="quizNext">下一组 →</button>
      </div>
      <div id="quizList">${QUIZ_SETS[0].items.map(quizItemHTML).join('')}</div>
      <div class="quiz-done" id="quizDone" role="status" aria-live="polite"></div>
    </div>`));

  /* ⑬ 单词 · 词族速记 */
  html.push(section('vocab-1', 'PART 01 · VOCABULARY · 单词', '词族速记：基础词 + 字母 = 一串新词',
    '先背这些「词族」：认识一个基础词，就能顺带记住一串加字母变出来的同族词。',
    `<div class="callout" style="margin-top:16px">💡 <b>排列规则</b>：先看一个基础词，再看加前缀/后缀长出来的同族词 —— <b>-er / -or</b> 变「人」，<b>-ful / -less</b> 变形容词，<b>-ly</b> 变副词，<b>-tion / -ment</b> 变名词，<b>un- / dis- / im-</b> 变反义。</div>
     ${POS_LEGEND}
     <div class="vfam-grid">${VOCAB_FAMILIES.map(vfamCard).join('')}</div>`));

  /* ⑭ 单词 · 思维导图 */
  html.push(section('vocab-2', 'PART 01 · VOCABULARY · 单词', '单词思维导图：1 个基础词，长出一串词',
    '中心是基础词，四周是加字母变出来的同族词 —— 看懂这张图，一次记一串。',
    `${POS_LEGEND}<div class="mm-grid">${VOCAB_MIND_IDS.map(id => mindMap(VOCAB_FAMILIES.find(f => f.root === id))).filter(Boolean).join('')}</div>
     <div class="affix-tree">
       <div class="affix-node"><b>-er / -or / -ist</b> → 人：teacher 老师 · actor 演员 · artist 艺术家</div>
       <div class="affix-node"><b>-tion / -sion / -ment</b> → 名词：action 行动 · decision 决定 · development 发展</div>
       <div class="affix-node"><b>-ful / -less</b> → 形容词：helpful 有帮助的 · careless 粗心的</div>
       <div class="affix-node"><b>-ly</b> → 副词：quickly 快速地 · happily 快乐地</div>
       <div class="affix-node"><b>un- / dis- / im-</b> → 反义：unhappy 不快乐 · dislike 不喜欢 · impossible 不可能</div>
       <div class="affix-node"><b>-able / -ible</b> → 可…的：valuable 有价值的 · possible 可能的</div>
     </div>`));

  /* ⑮ 单词 · 总表 */
  html.push(section('vocab-3', 'PART 01 · VOCABULARY · 单词', '单词总表：4,287 个专升本英语单词',
    '按字母 A–Z 排列，每个词给全部词义（无音标）。用本页搜索或顶部搜索可快速定位。',
    `${POS_LEGEND}<div class="vocab-tools">
       <label class="vocab-search">🔍 <input id="vocabFilter" type="search" placeholder="在本页查单词或词义…" autocomplete="off"></label>
       <button type="button" class="small-btn" id="vocabToggleAll">展开全部</button>
       <button type="button" class="small-btn" id="vocabClear">清空</button>
       <span class="vocab-count" id="vocabFilterCount">共 4,287 个词</span>
     </div>
     <div id="vocabList"></div>`));

  /* ⑯ 词变形 · 总览 */
  html.push(section('form-1', 'PART 02 · WORD FORMS · 词变形', '词变形：五大变形总览',
    '词会变，句才活。先看五大类变形，再逐张表查。',
    `${POS_LEGEND}<div class="morph-grid">
      <a class="morph-card" href="#form-2"><span class="mc-no">01</span><h3>动词变形</h3><p>原形 → 过去式 → 过去分词 → 现在分词 → 三单</p><small>go → went → gone → going → goes</small></a>
      <a class="morph-card" href="#form-4"><span class="mc-no">02</span><h3>名词单复数</h3><p>规则复数 + 不规则复数</p><small>child → children · leaf → leaves</small></a>
      <a class="morph-card" href="#form-4"><span class="mc-no">03</span><h3>形容词 / 副词比较级</h3><p>原级 → 比较级 → 最高级</p><small>good → better → best</small></a>
      <a class="morph-card" href="#form-4"><span class="mc-no">04</span><h3>代词五格</h3><p>主格 → 宾格 → 物主 → 反身</p><small>I → me → my/mine → myself</small></a>
      <a class="morph-card" href="#vocab-1"><span class="mc-no">05</span><h3>词性派生</h3><p>加前缀 / 后缀，词性就变</p><small>help → helpful → helpless</small></a>
    </div>`));

  /* ⑰ 词变形 · 规则 */
  html.push(section('form-2', 'PART 02 · WORD FORMS · 词变形', '动词变形规则：-ed / -ing / -s 怎么加',
    '规则动词只要记住几条拼写规则；不规则的见下一张 179 词表。',
    `<div class="rule-grid">
      <div class="rule-card"><h4>过去式 / 过去分词：+ed</h4><p>一般：work → worked；play → played</p><p>以 e 结尾：live → lived；use → used</p><p>辅音字母 + y：study → studied；carry → carried</p><p>重读闭音节，双写末尾：stop → stopped；plan → planned</p><p>不规则：go → went → gone（看下一页）</p></div>
      <div class="rule-card"><h4>现在分词 -ing</h4><p>一般直接加：work → working；go → going</p><p>不发音的 e 去掉：make → making；write → writing</p><p>重读闭音节双写：run → running；swim → swimming；sit → sitting</p><p>ie 结尾变 y：lie → lying；die → dying</p><p>特殊：be → being；see → seeing</p></div>
      <div class="rule-card"><h4>第三人称单数 -s</h4><p>一般 +s：work → works；read → reads</p><p>s / x / ch / sh / o 结尾 +es：watch → watches；go → goes</p><p>辅音字母 + y：study → studies；fly → flies</p><p>特殊：have → has；be → is；do → does</p></div>
      <div class="rule-card"><h4>同形 / 特殊</h4><p>三态同形：put → put → put；cost → cost → cost</p><p>过去式 = 过去分词：buy → bought → bought</p><p>三态全不同：go → went → gone；see → saw → seen</p><p>be：am / is / are → was / were → been → being</p></div>
    </div>`));

  /* ⑱ 词变形 · 不规则动词表 */
  html.push(section('form-3', 'PART 02 · WORD FORMS · 词变形', '不规则动词表：179 个',
    '原形 → 过去式 → 过去分词；考纲词汇里的不规则动词，按字母排；多种形式用「/」分开，两种都对。',
    `${POS_LEGEND}<div class="verb-tools">
       <label class="vocab-search">🔍 <input id="irregFilter" type="search" placeholder="查动词：go / went / gone…" autocomplete="off"></label>
       <button type="button" class="type-btn active" data-type="all">全部 179</button>
       <button type="button" class="type-btn" data-type="AAA">AAA 20</button>
       <button type="button" class="type-btn" data-type="ABB">ABB 87</button>
       <button type="button" class="type-btn" data-type="ABC">ABC 50</button>
       <button type="button" class="type-btn" data-type="特殊">特殊 22</button>
       <button type="button" class="small-btn" id="irregClear">清空</button>
       <span class="verb-count" id="irregCount">共 179 个动词</span>
     </div>
     <div style="overflow-x:auto">
       <table class="verb-table" id="irregTable">
         <thead><tr><th>原形</th><th>过去式</th><th>过去分词</th><th>类型</th><th>意思</th></tr></thead>
         <tbody>${IRREG_VERBS.map(v => `<tr class="irrow" data-type="${v[4]}" data-search="${escTxt(searchBlob(v[0], v[1], v[2], v[3]))}"><td>${escTxt(v[0])}</td><td>${escTxt(v[1])}</td><td>${escTxt(v[2])}</td><td class="vtype">${escTxt(v[4])}</td><td>${escTxt(v[3])}</td></tr>`).join('')}</tbody>
       </table>
     </div>`));

  /* ⑲ 词变形 · 其他特殊变形 */
  html.push(section('form-4', 'PART 02 · WORD FORMS · 词变形', '其他特殊变形：名词 / 比较级 / 数词 / 代词',
    '不规则复数、比较级、序数词、代词变格 —— 单选、完形的高频易错点。',
    `<div class="mini-block">
      <h3 class="mini-title">不规则名词复数<small>IRREGULAR PLURALS</small></h3>
      <table class="num-table"><thead><tr><th>单数</th><th>复数</th><th>意思</th></tr></thead><tbody>${NOUN_PLURALS.map(x => `<tr><td>${escTxt(x[0])}</td><td>${escTxt(x[1])}</td><td>${escTxt(x[2])}</td></tr>`).join('')}</tbody></table>
     </div>
     <div class="mini-block">
      <h3 class="mini-title">形容词 / 副词比较级、最高级<small>COMPARATIVE & SUPERLATIVE</small></h3>
      <table class="num-table"><thead><tr><th>原级</th><th>比较级</th><th>最高级</th><th>意思</th></tr></thead><tbody>${COMPARATIVES.map(x => `<tr><td>${escTxt(x[0])}</td><td>${escTxt(x[1])}</td><td>${escTxt(x[2])}</td><td>${escTxt(x[3])}</td></tr>`).join('')}</tbody></table>
     </div>
     <div class="mini-block">
      <h3 class="mini-title">基数词 → 序数词<small>NUMERAL FORMS</small></h3>
      <table class="num-table"><thead><tr><th>基数词</th><th>序数词</th><th>意思</th></tr></thead><tbody>${NUMERALS.map(x => `<tr><td>${escTxt(x[0])}</td><td>${escTxt(x[1])}</td><td>${escTxt(x[2])}</td></tr>`).join('')}</tbody></table>
     </div>
     ${miniTable(WC_TABLES.pronoun)}`));

  $('#content').innerHTML = html.join('\n');
  /* ===================== 交互增强 ===================== */
  document.documentElement.classList.add('js');

  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ===================== 导航栏分页切换 ===================== */
  const PAGE_LABEL = { home: '总览', vocab: '单词', form: '词变形', wc: '词法', dec: '句子成分', tense: '时态', tips: '易错对比', quiz: '小测' };
  const PAGE_OF_SECTION = (id) => id.split('-')[0];
  const allSections = $$('#content > .section');
  allSections.forEach(sec => { sec.dataset.page = PAGE_OF_SECTION(sec.id); });
  let currentPage = 'home';

  function buildSubnav(page) {
    const box = document.getElementById('pageSubnav');
    if (!box) return;
    box.innerHTML = allSections.filter(sec => sec.dataset.page === page).map(sec => {
      const t = sec.querySelector('.section-title');
      return `<a href="#${sec.id}">${t ? t.textContent.trim() : sec.id}</a>`;
    }).join('');
  }

  function showPage(page, opts = {}) {
    if (!PAGE_LABEL[page]) page = 'home';
    if (document.body.classList.contains('is-searching')) {
      document.body.classList.remove('is-searching');
      document.querySelectorAll('.search-hide').forEach(n => n.classList.remove('search-hide'));
      const si = document.getElementById('siteSearch'); if (si) si.value = '';
      const sc = document.getElementById('searchCount'); if (sc) sc.textContent = '';
    }
    currentPage = page;
    allSections.forEach(sec => {
      const on = sec.dataset.page === page;
      sec.classList.toggle('page-hidden', !on);
      sec.classList.remove('page-enter');
      if (on) { void sec.offsetWidth; sec.classList.add('page-enter'); }
    });
    $$('.topnav .nav-tab').forEach(a => a.classList.toggle('active', a.dataset.page === page));
    document.body.dataset.view = page;
    if (page === 'vocab') ensureVocabList();
    buildSubnav(page);
    if (opts.scroll !== false) window.scrollTo(0, 0);
    try { history.replaceState(null, '', '#page-' + page); } catch (e) {}
  }

  /* 所有 # 链接：跨页先切页，再滚到目标 */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#top' || href === '#') return;
    if (href.indexOf('#page-') === 0) { e.preventDefault(); showPage(href.slice(6)); return; }
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    if (target.tagName === 'DETAILS') target.open = true;
    const sec = target.closest('.section');
    if (sec && sec.dataset.page && sec.dataset.page !== currentPage) {
      e.preventDefault();
      showPage(sec.dataset.page, { scroll: false });
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sec) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  /* 初始页面：支持 #page-xxx 与旧的 #wc-1 这类锚点 */
  (function initPageFromHash() {
    const h = location.hash || '';
    if (h.indexOf('#page-') === 0) { showPage(h.slice(6)); return; }
    if (h) {
      const t = document.getElementById(h.slice(1));
      if (t) {
        const sec = t.closest('.section');
        if (sec && sec.dataset.page) { showPage(sec.dataset.page, { scroll: false }); t.scrollIntoView(); return; }
      }
    }
    showPage('home');
  })();

  window.addEventListener('hashchange', () => {
    const h = location.hash || '';
    if (h.indexOf('#page-') === 0) { showPage(h.slice(6)); return; }
    const t = h ? document.getElementById(h.slice(1)) : null;
    if (t) {
      const sec = t.closest('.section');
      if (sec && sec.dataset.page) showPage(sec.dataset.page, { scroll: false });
      t.scrollIntoView();
    }
  });

  const progressFill = document.getElementById('progressFill');
  const toTop = document.getElementById('toTop');
  const topbar = document.getElementById('topbar');
  let scrollTicking = false;

  function onScrollFrame() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressFill.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    topbar.classList.toggle('is-stuck', window.scrollY > 8);
    toTop.classList.toggle('show', window.scrollY > 700);
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => { if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScrollFrame); } });
  onScrollFrame();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* 滚动显现 */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); } });
  }, { threshold: 0.05 });
  $$('.card, .tense-card, .pair, .wc-card, .mini-block, .step, .road-step').forEach(el => { el.classList.add('reveal'); revealIO.observe(el); });

  /* 搜索过滤 */
  (function initSearch() {
    const input = document.getElementById('siteSearch');
    const count = document.getElementById('searchCount');
    let nodes = $$('[data-search]');
    let timer;

    function clearSearchState() {
      nodes.forEach(n => n.classList.remove('search-hide'));
      document.body.classList.remove('is-searching');
      count.textContent = '';
    }

    function applySearch() {
      const q = input.value.trim().toLowerCase();
      if (!q) { clearSearchState(); showPage(currentPage, { scroll: false }); return; }
      ensureVocabList(); fillAllVocabGroups(); nodes = $$('[data-search]');
      document.body.classList.add('is-searching');
      let hit = 0;
      nodes.forEach(n => { const ok = (n.getAttribute('data-search') || '').toLowerCase().includes(q); n.classList.toggle('search-hide', !ok); if (ok) hit++; });
      allSections.forEach(sec => { sec.classList.toggle('page-hidden', !sec.querySelector('[data-search]:not(.search-hide)')); });
      document.querySelectorAll('#vocabList .vgroup').forEach(g => { if (g.querySelector('.vword:not(.search-hide)')) g.open = true; });
      count.textContent = hit ? '🔎 ' + hit + ' 个结果' : '没有找到';
      const hits = allSections.filter(sec => !sec.classList.contains('page-hidden'));
      document.getElementById('pageSubnav').innerHTML = '<span class="subnote">搜索一下：</span>' + hits.map(sec => `<a href="#${sec.id}">${sec.querySelector('.section-title').textContent.trim()}</a>`).join('');
    }

    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(applySearch, 100); });
    input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { input.value = ''; applySearch(); } });
  })();

  /* 随机抽词类 */
  const wcRandom = document.getElementById('wcRandom');
  if (wcRandom) wcRandom.addEventListener('click', () => {
    const w = WORD_CLASSES[Math.floor(Math.random() * WORD_CLASSES.length)];
    const el = document.getElementById(w.id);
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 1600);
  });


  /* 单词 / 词变形：共用过滤器工具 */
  function bindDebounced(input, fn, ms = 80) {
    let timer;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(fn, ms); });
    input.addEventListener('keydown', e => { if (e.key === 'Escape') { input.value = ''; fn(); } });
  }

  const textHits = (el, q) => !q || (el.getAttribute('data-search') || el.textContent || '').toLowerCase().includes(q);

  function initVocabFilter() {
    const inp = document.getElementById('vocabFilter');
    if (!inp) return;
    const root = document.getElementById('vocabList');
    const cnt = document.getElementById('vocabFilterCount');
    const toggle = document.getElementById('vocabToggleAll');
    const clearBtn = document.getElementById('vocabClear');

    root.addEventListener('toggle', e => {
      const g = e.target;
      if (g.classList && g.classList.contains('vgroup') && g.open) fillVocabGroup(g);
    }, true);

    function apply() {
      const q = inp.value.trim().toLowerCase();
      if (q) {
        const matches = VOCAB.filter(v => (v[0] + ' ' + v[1]).toLowerCase().includes(q));
        root.innerHTML = `<div class="vlist">${matches.map(vocabRow).join('')}</div>`;
        cnt.textContent = '🔎 ' + matches.length + ' / ' + VOCAB.length + ' 个词';
      } else {
        root.innerHTML = buildVocabList();
        const first = root.querySelector('.vgroup');
        if (first) { first.open = true; fillVocabGroup(first); }
        cnt.textContent = '共 ' + VOCAB.length + ' 个词';
      }
      if (toggle) toggle.textContent = '展开全部';
    }
    bindDebounced(inp, apply);
    if (toggle) toggle.addEventListener('click', () => {
      const groups = Array.from(root.querySelectorAll('.vgroup'));
      if (!groups.length) return;
      const allOpen = groups.every(g => g.open);
      groups.forEach(g => { g.open = !allOpen; if (!allOpen) fillVocabGroup(g); });
      toggle.textContent = allOpen ? '展开全部' : '收起全部';
    });
    if (clearBtn) clearBtn.addEventListener('click', () => { inp.value = ''; apply(); inp.focus(); });
  }

  function initIrregFilter() {
    const inp = document.getElementById('irregFilter');
    if (!inp) return;
    const rows = Array.from(document.querySelectorAll('#irregTable .irrow'));
    const cnt = document.getElementById('irregCount');
    const btns = Array.from(document.querySelectorAll('.verb-tools .type-btn'));
    let curType = 'all';

    function apply() {
      const q = inp.value.trim().toLowerCase();
      let hit = 0;
      rows.forEach(r => { const ok = (curType === 'all' || r.dataset.type === curType) && textHits(r, q); r.classList.toggle('search-hide', !ok); if (ok) hit++; });
      cnt.textContent = '共 ' + hit + ' 个动词';
    }
    bindDebounced(inp, apply);
    btns.forEach(b => b.addEventListener('click', () => { curType = b.dataset.type; btns.forEach(x => x.classList.toggle('active', x === b)); apply(); }));
    const clearBtn = document.getElementById('irregClear');
    if (clearBtn) clearBtn.addEventListener('click', () => { inp.value = ''; curType = 'all'; btns.forEach(x => x.classList.toggle('active', x.dataset.type === 'all')); apply(); });
    apply();
  }

  initIrregFilter();

  /* 语法小测（60 题题库 → 5 组 × 12 题，做完自动换组） */
  (function initQuiz() {
    const wrap = document.getElementById('quiz');
    const listEl = document.getElementById('quizList');
    const setLabel = document.getElementById('quizSetLabel');
    const scoreEl = document.getElementById('quizScore');
    const reset = document.getElementById('quizReset');
    const nextBtn = document.getElementById('quizNext');
    const doneEl = document.getElementById('quizDone');
    let setIdx = 0, answered = 0, correct = 0, autoTimer = 0;

    const cur = () => QUIZ_SETS[setIdx];
    const update = () => { scoreEl.textContent = '答对 ' + correct + ' / 已答 ' + answered; };

    function renderSet() {
      clearTimeout(autoTimer);
      answered = 0; correct = 0;
      listEl.innerHTML = cur().items.map(quizItemHTML).join('');
      setLabel.textContent = '第 ' + (setIdx + 1) + ' / ' + QUIZ_SETS.length + ' 组 · ' + cur().name;
      doneEl.className = 'quiz-done';
      doneEl.innerHTML = '';
      update();
    }

    function goNext() {
      setIdx = (setIdx + 1) % QUIZ_SETS.length;
      renderSet();
      document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-opt');
      if (!btn) return;
      const item = btn.closest('.quiz-item');
      if (item.classList.contains('answered')) return;
      const qi = Number(item.dataset.qi), chosen = Number(btn.dataset.i);
      const q = cur().items[qi];
      item.classList.add('answered');
      item.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
      if (chosen === q.ans) { btn.classList.add('correct'); correct++; }
      else { btn.classList.add('wrong'); item.querySelectorAll('.quiz-opt')[q.ans].classList.add('correct'); }
      answered++; update();
      if (answered === cur().items.length) {
        const isLast = setIdx === QUIZ_SETS.length - 1;
        doneEl.className = 'quiz-done show';
        doneEl.innerHTML = isLast
          ? '🎉 <b>第 ' + (setIdx + 1) + ' 组完成：答对 ' + correct + ' / ' + answered + '。</b>60 题全部刷完，即将回到第 1 组重新开始…'
          : '🎉 <b>第 ' + (setIdx + 1) + ' 组完成：答对 ' + correct + ' / ' + answered + '。</b>2 秒后自动进入第 ' + (setIdx + 2) + ' 组 · ' + QUIZ_SETS[(setIdx + 1) % QUIZ_SETS.length].name + '…';
        clearTimeout(autoTimer);
        autoTimer = setTimeout(goNext, 2200);
      }
    });
    reset.addEventListener('click', () => renderSet());
    nextBtn.addEventListener('click', () => { clearTimeout(autoTimer); goNext(); });
    renderSet();
  })();


  
  /* 主题切换：黑（原主题） ↔ 白（白色主题） */
  (function initTheme() {
    const btn = document.getElementById('themeToggle');
    const meta = document.querySelector('meta[name="theme-color"]');
    function sync() {
      const light = document.documentElement.dataset.theme === 'light';
      if (btn) {
        btn.textContent = light ? '☾ 黑' : '☀ 白';
        btn.setAttribute('aria-pressed', String(light));
        btn.setAttribute('aria-label', light ? '切换到黑色主题' : '切换到白色主题');
        btn.title = light ? '切换到黑色主题' : '切换到白色主题';
      }
      if (meta) meta.setAttribute('content', light ? '#f4f8fb' : '#070c14');
    }
    if (btn) btn.addEventListener('click', () => {
      const light = document.documentElement.dataset.theme === 'light';
      if (light) document.documentElement.removeAttribute('data-theme');
      else document.documentElement.dataset.theme = 'light';
      try { localStorage.setItem('wordatlas-theme', light ? 'dark' : 'light'); } catch (e) {}
      sync();
    });
    sync();
  })();

  /* 手机端导航折叠（☰ 菜单 / ✕ 关闭） */
  (function initNavToggle() {
    const btn = document.getElementById('navToggle');
    const nav = document.getElementById('topnav');
    if (!btn || !nav) return;
    function setOpen(open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? '✕ 关闭' : '☰ 菜单';
      btn.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    }
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !e.target.closest('#topnav') && !e.target.closest('#navToggle')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 980) setOpen(false); });
  })();
