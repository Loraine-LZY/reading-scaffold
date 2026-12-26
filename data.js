/* 译林版高中英语必修一～必修三 Reading 阅读脚手架数据
 * 依据教材课文整理，仅收录标题、读前问题、精选词句与教学分析，供教学示范使用。
 * 课文原文版权归原出版方所有，教师可在平台中替换/导入自编文本。
 */
window.SCAFFOLD_DATA = {
  meta: {
    title: "英阅脚手架 · ReadScaffold",
    subtitle: "高中英语 Reading 分层数智化阅读支架平台",
    books: ["必修第一册", "必修第二册", "必修第三册"],
    stages: [
      { id: "pre", name: "读前 · 激活图式", en: "Activate", icon: "①", desc: "预测 · 背景 · K-W-L" },
      { id: "decode", name: "读中 · 语言支架", en: "Decode", icon: "②", desc: "词汇 · 句法 · 听读" },
      { id: "structure", name: "读中 · 语篇支架", en: "Analyze", icon: "③", desc: "结构 · 逻辑 · 信息" },
      { id: "thinking", name: "读中 · 思维支架", en: "Evaluate", icon: "④", desc: "Bloom 层级提问" },
      { id: "post", name: "读后 · 迁移产出", en: "Produce", icon: "⑤", desc: "概要 · 表达 · 评价" }
    ]
  },

  units: [
    /* ==================== 必修第一册 ==================== */
    {
      id: "b1u1", book: "必修第一册", unit: "Unit 1",
      title: "Realizing your potential",
      cnTitle: "发掘你的潜能",
      genre: "开学典礼演讲稿", theme: "人与自我 · 认识自我与自我提升",
      words: 360, minutes: 8,
      lead: "新校长 Mr. Xu 在开学第一天向高一新生发表演讲，阐释什么是潜能、如何发掘潜能。",
      preQuestions: [
        "How do you think senior high school will be different from junior high school?",
        "What do you think the principal will talk about in his speech?",
        "What does the phrase 'realize your potential' mean to you in your own words?"
      ],
      background: "演讲语篇（speech transcript）面向特定听众（new senior high school students），常用呼告、设问、排比与祈使句，兼具信息性与鼓动性。",
      strategy: "读标题与配图预测演讲主题；关注开篇问候语与结尾号召，快速把握演讲目的。",
      vocab: [
        { w: "potential", p: "n.", c: "潜能；潜力", s: "You will discover your potential while you develop as a student and as a person." },
        { w: "acquire", p: "v.", c: "获得；习得", s: "You will have the opportunity to acquire great knowledge." },
        { w: "promising", p: "adj.", c: "有前途的", s: "the start of a promising future" },
        { w: "make the most of", p: "phr.", c: "充分利用", s: "It is important for you to make the most of our school resources." },
        { w: "take advantage of", p: "phr.", c: "利用", s: "Take advantage of your classes, learn from your teachers and classmates." },
        { w: "facility", p: "n.", c: "设施；设备", s: "Make use of our school facilities." },
        { w: "of equal importance", p: "phr.", c: "同样重要的是", s: "Of equal importance are good study habits, useful skills and a positive attitude." },
        { w: "well-rounded", p: "adj.", c: "全面发展的", s: "growing into a well-rounded individual" },
        { w: "a journey of a thousand miles begins with a single step", p: "prov.", c: "千里之行，始于足下", s: "As Lao-Zu wisely said..." },
        { w: "senior high school", p: "n.", c: "高中", s: "Welcome to senior high school!" },
        { w: "opportunity", p: "n.", c: "机会；机遇", s: "You will have the opportunity to acquire great knowledge." },
        { w: "challenge", p: "n.", c: "挑战", s: "a world full of challenges" },
        { w: "individual", p: "n.", c: "个人；个体", s: "growing into a well-rounded individual" },
        { w: "confidence", p: "n.", c: "信心；自信", s: "Be confident and believe in your own potential." },
        { w: "make us proud", p: "phr.", c: "让我们引以为豪", s: "Be confident, do your best and make us proud!" }
      ],
      sentences: [
        { en: "Of equal importance are good study habits, useful skills and a positive attitude.", type: "完全倒装", note: "表语 Of equal importance 置于句首，主语为后面并列名词，起强调与衔接作用。", cn: "同样重要的是良好的学习习惯、实用的技能和积极的态度。" },
        { en: "The path before you leads to a world full of challenges: a new environment, new knowledge and new ways of thinking.", type: "比喻 + 排比", note: "path 隐喻高中三年历程，冒号后三项并列具体化 challenges。", cn: "你们面前的道路通向一个充满挑战的世界：新环境、新知识、新思维方式。" },
        { en: "Put simply, potential is your natural ability that can be developed when you try hard enough.", type: "定语从句 + 时间状语从句", note: "Put simply 为插入语；that 引导定语从句修饰 ability，when 引导时间状语从句。", cn: "简言之，潜能是你只要足够努力就能开发出来的天赋能力。" },
        { en: "As Lao-Zu wisely said, 'A journey of a thousand miles begins with a single step.'", type: "as 引导非限制性定语从句", note: "As 指代后文引语内容，引导非限制性定语从句，常译作“正如”，位置灵活。", cn: "正如老子所言：“千里之行，始于足下。”" }
      ],
      structure: [
        { label: "Para 1 开场欢迎", text: "欢迎入学，点明“新学期、三年旅程、光明未来”" },
        { label: "Para 2 机遇与挑战", text: "新环境/新知识/新思维 → 积极心态 → 潜能与成长" },
        { label: "Para 3 定义潜能", text: "设问 What is potential? → 潜能靠努力开发 → 可能性无穷" },
        { label: "Para 4 善用资源", text: "课程、师生、设施、社团与运动" },
        { label: "Para 5 习惯与态度", text: "习惯、目标与平衡、沟通与解题、永不失去希望" },
        { label: "Para 6 引用号召", text: "老子名言 + “Be confident, do your best and make us proud!”" }
      ],
      logic: ["Today", "However", "Most importantly", "To fully realize your potential", "Of equal importance", "Last but not least", "In time"],
      questions: [
        { level: "理解", q: "According to the principal, what is \"potential\"?", hint: "定位 Para 3 中 Put simply 之后的句子。" },
        { level: "分析", q: "How does the principal organize the advice on realizing potential? List three aspects.", hint: "关注 Para 4、Para 5 的主题句与连接词。" },
        { level: "评价", q: "Which piece of advice is most useful to you as a Senior One student? Give reasons.", hint: "结合个人入学适应经历，用 Because... / For example... 展开。" },
        { level: "创造", q: "Write a 3-sentence school motto for your own \"three-year journey\".", hint: "尝试用比喻或排比，呼应演讲语体。" }
      ],
      tasks: [
        { level: "基础", text: "用 60 词概括校长演讲的三个主要建议（使用 First, Besides, Most importantly）。" },
        { level: "提升", text: "以 \"My first week at senior high\" 为题写 100 词短文，试着引用一句演讲中的话。" },
        { level: "挑战", text: "以班长身份仿写一段 80 词的开学欢迎词，至少使用一个设问句和一个倒装句。" }
      ],
      cloze: {
        text: "Welcome to senior high school! Today is the start of a new term, {{1}} marks the beginning of a three-year journey {{2}} will shape your future. The path before you leads to a world full of challenges {{3}} you should face with a positive attitude. Put simply, potential is your natural ability {{4}} can be developed when you try hard enough. {{5}} is important for you to make the most of school resources: your classes, teachers, classmates {{6}} facilities. Good study habits and a positive attitude are {{7}} equal importance. {{8}} Lao-Zu said, a journey of a thousand miles begins with a single step. Be confident, do {{9}} best and make us proud!",
        answers: ["which", "that|which", "that|which", "that|which", "It", "and", "of", "As", "your"],
        hints: ["关系代词，引导非限制性定语从句，指代前面整句", "关系代词，引导定语从句修饰 a three-year journey", "关系代词，作 face 的宾语，修饰 challenges", "关系代词，作主语，修饰 natural ability", "形式主语，指代后面的不定式 to make the most of...", "并列连词，连接 classmates 与 facilities", "固定搭配 be of + 抽象名词 = be + 形容词", "关系代词，引导非限制性定语从句，译作“正如”", "物主代词，与主语 you 呼应：do one's best"]
      }
    },
    {
      id: "b1u2", book: "必修第一册", unit: "Unit 2",
      title: "Strangers under the same roof?",
      cnTitle: "同一屋檐下的陌生人？",
      genre: "杂志说明议论文", theme: "人与自我 · 青春期身心变化与亲子沟通",
      words: 430, minutes: 10,
      lead: "杂志文章剖析青春期亲子冲突的生理与心理成因，并给出坦诚沟通的解决路径。",
      preQuestions: [
        "What physical and mental changes do you experience as you become a teenager? How do you deal with them?",
        "What do you think \"strangers under the same roof\" means?",
        "Why do you think teenagers and parents sometimes find it hard to talk calmly with each other?"
      ],
      background: "标题以隐喻（metaphor）制造反差：同住一屋却彼此陌生，指向“渴望独立又需要支持”的青春期矛盾心理。",
      strategy: "识别 Problem—Cause—Solution（问题—成因—对策）说明议论文模式；抓标题隐喻与段首主题句。",
      vocab: [
        { w: "heated arguments", p: "phr.", c: "激烈的争吵", s: "Heated arguments and cold silences are common between teenagers and their parents." },
        { w: "guarded", p: "adj.", c: "戒备的；谨慎的", s: "Have your once warm and open conversations become cold and guarded?" },
        { w: "result in", p: "phr.", c: "导致", s: "Teenagers' physical changes may result in such family tensions." },
        { w: "leave ... far behind", p: "phr.", c: "把……远远甩在后面", s: "You may feel anxious that you are developing at a different rate to your friends, shooting up in height or getting left far behind." },
        { w: "middle ground", p: "phr.", c: "中间地带；折中状态", s: "You enter a strange middle ground—no longer a small child but not quite an adult." },
        { w: "rough ride", p: "phr.", c: "艰难的历程", s: "They forget that growing up is a rough ride." },
        { w: "breakdown", p: "n.", c: "（关系）破裂；崩溃", s: "All of this can lead to a breakdown in your relationship." },
        { w: "see ... from their point of view", p: "phr.", c: "从他们的角度看", s: "Try to understand the situation from your parents' point of view." },
        { w: "calm down", p: "phr.", c: "冷静下来", s: "Take a minute to calm down." },
        { w: "back down", p: "phr.", c: "退让；让步", s: "You will learn when to back down and when to ask your parents to relax their control." },
        { w: "desire for independence", p: "phr.", c: "对独立的渴望", s: "You have both a new desire for independence and a continued need for your parents' love." },
        { w: "continued", p: "adj.", c: "持续的；不变的", s: "a continued need for your parents' support" },
        { w: "get along", p: "phr.", c: "相处；进展", s: "Although it seems impossible to get along as a family, you can take action." },
        { w: "take action", p: "phr.", c: "采取行动", s: "The key is to take action to improve the situation." },
        { w: "think it through", p: "phr.", c: "想透；仔细考虑", s: "After you have thought it through, explain your actions calmly." },
        { w: "go through", p: "phr.", c: "经历；度过", s: "This stormy period will not last, and you will go through it." }
      ],
      sentences: [
        { en: "You have both a new desire for independence and a continued need for your parents' love and support.", type: "both...and... 并列", note: "用并列结构精准呈现青春期的双重矛盾需求，是全文逻辑的枢纽句。", cn: "你既渴望独立，又继续需要父母的爱与支持。" },
        { en: "Although it seems impossible to get along as a family, you can take action to improve the situation.", type: "让步状语从句", note: "Although 先承认困境再转向解决方案，标志文章由“分析”转入“建议”。", cn: "尽管家庭相处似乎不可能融洽，你仍可以采取行动改善局面。" },
        { en: "It is normal to feel hurt when your parents do not approve of your choices, but try to see things from their point of view.", type: "并列复合句", note: "It 作形式主语，真正主语为 to feel hurt...；when 引导时间状语从句，but 连接两个并列分句。", cn: "当父母不认可你的选择时感到受伤是正常的，但试着换位思考。" },
        { en: "The key to getting along with your parents is to communicate openly and calmly.", type: "介词 to + 动名词", note: "The key to (doing) sth 中 to 是介词，后接动名词；is 后接不定式作表语。", cn: "与父母相处的关键是坦诚、冷静地沟通。" }
      ],
      structure: [
        { label: "Para 1 现象导入", text: "连续设问：晚餐变争吵、对话变冷淡，点明并非个例" },
        { label: "Para 2 生理成因", text: "身高、变声、体重、运动等变化 → 情绪易向父母发泄" },
        { label: "Para 3 心理成因", text: "middle ground：独立欲 vs 依恋需求；父母不总认同" },
        { label: "Para 4 冲突升级", text: "被当小孩又要求像成人 → 关系 breakdown" },
        { label: "Para 5 解决对策", text: "定期坦诚沟通：冷静、换位、解释、倾听、各让一步" },
        { label: "Para 6 安抚展望", text: "压力正常、父母愿共同改善、风雨终会过去" }
      ],
      logic: ["Although", "Unfortunately", "When it all gets too much", "Although", "The key to", "When you disagree", "After you have thought it through", "Just remember"],
      questions: [
        { level: "理解", q: "What is the \"middle ground\" mentioned in Para 3?", hint: "破折号后即为解释。" },
        { level: "分析", q: "Why do teenagers often take out their anger on their parents?", hint: "回看 Para 2 末句与 Para 3 的双重需求。" },
        { level: "评价", q: "Do you agree that \"regular and honest communication\" is the key? Why?", hint: "可结合 Para 5 的具体步骤举证。" },
        { level: "创造", q: "Draft a 4-line \"peace talk\" opener to start a calm conversation with your parents.", hint: "用 I feel... / I hope... 句式，避免指责语气。" }
      ],
      tasks: [
        { level: "基础", text: "完成 Problem—Cause—Solution 三栏表格，每栏至少填 2 条原文信息。" },
        { level: "提升", text: "以 \"A letter to my parents\" 写 100 词，说明一个真实感受并提出一条可行建议。" },
        { level: "挑战", text: "为学校心理角设计一页英汉双语“亲子沟通 4 步法”海报文案。" }
      ],
      cloze: {
        text: "Many teenagers feel {{1}} they are no longer close to their parents. {{2}} is not unusual for family members to argue heatedly, {{3}} can leave everyone feeling hurt. As you grow up, you experience physical changes {{4}} may make you self-conscious, and you want more independence. {{5}} they still see you as a child and worry about {{6}} choices, conflicts easily arise. The key {{7}} improving the situation is honest communication. When you disagree, try to calm down and see things {{8}} your parents' point of view. {{9}} you explain your feelings patiently, they will listen.",
        answers: ["that", "It", "which", "that|which", "Although|Though|While", "your", "to", "from", "When|If"],
        hints: ["连词，引导 feel 后的宾语从句，可省略", "形式主语，指代后面的不定式 to argue", "关系代词，引导非限制性定语从句，指代前面整句", "关系代词，作主语，修饰 physical changes", "让步连词，译作“尽管；虽然”", "物主代词，与主语 you 呼应，修饰 choices", "介词，the key to (doing) sth 中 to 为介词", "介词，固定搭配 from one's point of view", "连词，引导时间/条件状语从句"]
      }
    },
    {
      id: "b1u3", book: "必修第一册", unit: "Unit 3",
      title: "Friendship on the rocks: please advise!",
      cnTitle: "友谊触礁：求建议！",
      genre: "网络论坛发帖与回帖", theme: "人与社会 · 友谊维护与网络求助",
      words: 380, minutes: 9,
      lead: "Amy 发帖倾诉好友失信，Cindy 与 David 分别从“挽回”与“放手”给出不同建议。",
      preQuestions: [
        "Do you think there are \"friends for life\"? Why or why not?",
        "Would you turn to online communities for advice about maintaining friendship? Why or why not?",
        "What would you do first if a close friend shared your private words with others?"
      ],
      background: "论坛语篇（forum exchange）含发帖人、时间戳、点赞/评论数及多声部回帖；观点多元、语气口语化，适合训练“区分事实与观点”。",
      strategy: "先梳理时间线（八年友谊→周六失约→咖啡馆偶遇→发帖），再对比 Cindy 与 David 的立场差异。",
      vocab: [
        { w: "on the rocks", p: "idiom", c: "（关系）濒于破裂", s: "Friendship on the rocks: please advise!" },
        { w: "pick up the pieces", p: "idiom", c: "收拾残局；恢复常态", s: "She broke my heart, and I'm still picking up the pieces." },
        { w: "be dying to", p: "phr.", c: "极想；渴望", s: "I was dying to see the film." },
        { w: "a horrible surprise", p: "phr.", c: "令人震惊的意外", s: "Today, however, I received a horrible surprise." },
        { w: "at a loss", p: "phr.", c: "不知所措", s: "I'm at a loss what to do next." },
        { w: "worth saving", p: "phr.", c: "值得挽回", s: "This friendship is worth saving: eight years is a long time!" },
        { w: "have a full and frank talk", p: "phr.", c: "坦诚深谈", s: "Find an opportunity to have a full and frank talk with her." },
        { w: "value ... equally", p: "phr.", c: "同样珍视", s: "I know you value your friendship and want your friend to value it equally." },
        { w: "move on", p: "phr.", c: "继续前行；放下", s: "It's sad to move on, but you have to accept that friends come and go in life." },
        { w: "hang out", p: "phr.", c: "闲逛；一起玩", s: "We often just hang out at the weekend." },
        { w: "be out of one's sight", p: "phr.", c: "不在某人视线内", s: "We're hardly out of each other's sight." },
        { w: "let sb down", p: "phr.", c: "让某人失望", s: "I felt really let down when she lied to me." },
        { w: "jump to conclusions", p: "phr.", c: "仓促下结论", s: "Don't jump to conclusions before she has a chance to explain." },
        { w: "frank", p: "adj.", c: "坦率的；直率的", s: "Have a full and frank talk with your friend." },
        { w: "ignore", p: "v.", c: "忽视；不理会", s: "If your friend ignores your feelings, it may be time to move on." }
      ],
      sentences: [
        { en: "Whether we're walking to school, doing homework or just hanging out at the weekend, we're hardly out of each other's sight.", type: "Whether...or... 让步并列", note: "三个并列现在分词短语铺陈亲密日常，与后文决裂形成反差。", cn: "无论是一起走路上学、做作业，还是周末一起玩，我们几乎形影不离。" },
        { en: "The stress of this situation is killing me, and I'm at a loss what to do next.", type: "夸张 + 疑问词+不定式", note: "is killing me 为口语夸张表达；what to do next 作 at a loss 的补足语。", cn: "这种局面的压力快让我崩溃了，我完全不知道接下来该怎么办。" },
        { en: "Cindy suggests that Amy should not judge Jenny too quickly before she has a chance to explain.", type: "宾语从句 + 时间状语从句", note: "suggest 后接 that 宾语从句，从句谓语用 (should) + 动词原形；before 引导时间状语从句。", cn: "Cindy 建议 Amy 别急着评判 Jenny，先给她解释的机会。" },
        { en: "If you find that your friend does not value your friendship equally, it is okay to let go.", type: "条件从句 + 形式主语", note: "If 引导条件状语从句，find 后接 that 宾语从句；主句中 it 作形式主语，真正主语是不定式 to let go。", cn: "若发现朋友并不同样珍视这段友谊，放手也是可以接受的。" }
      ],
      structure: [
        { label: "Amy 帖 · 背景", text: "八年挚友，从小学到高中，像姐妹一样亲密" },
        { label: "Amy 帖 · 事件", text: "借口语化取消看电影 → 同学爆料她在咖啡馆与别人约会 → 情绪爆发" },
        { label: "Cindy 回帖", text: "共情 + 主张挽回：勿急于评判，找机会坦诚沟通" },
        { label: "David 回帖", text: "共情 + 主张重估：若对方无视感受，学会体面放手" }
      ],
      logic: ["Since then", "But last Saturday", "However", "In any case", "However", "It's sad to... but..."],
      questions: [
        { level: "理解", q: "What exactly made Amy angry with Jenny?", hint: "区分“谎称感冒”与“在咖啡馆与人聊天”两件事。" },
        { level: "分析", q: "What are the differences between Cindy's and David's advice?", hint: "从“是否值得挽回”“下一步行动”两维度对比。" },
        { level: "评价", q: "Whose advice would you follow? Why?", hint: "立场开放，需给出基于文本与个人价值观的理由。" },
        { level: "创造", q: "Write a third reply (60–80 words) offering a different practical solution.", hint: "模仿论坛语气：共情 + 建议 + 祝愿。" }
      ],
      tasks: [
        { level: "基础", text: "用表格整理 Amy 帖中的 Facts 与 Emotions 各 3 条。" },
        { level: "提升", text: "写 100 词回帖，给 Amy 提出一条改进沟通的具体建议。" },
        { level: "挑战", text: "开展 3 分钟小组辩论：\"Should Amy give Jenny a second chance?\" 记录双方论据。" }
      ],
      cloze: {
        text: "Amy and Jenny have been close friends for eight years. Jenny is the friend {{1}} Amy has known since primary school, and {{2}} are almost like sisters. {{3}} last Saturday, a classmate told Amy that Jenny had met another girl at a café, {{4}} came as a horrible surprise. Amy was {{5}} a loss, {{6}} she turned to an online forum for advice. Cindy, {{7}} reply was full of sympathy, suggested a full and frank talk, while David advised Amy to value {{8}} and move on {{9}} Jenny kept ignoring her feelings.",
        answers: ["whom|who|that", "they", "But", "which", "at", "so", "whose", "herself", "if|when"],
        hints: ["关系代词，作 has known 的宾语，指人", "人称代词，指代 Amy and Jenny", "转折连词，引出 last Saturday 发生的事", "关系代词，引导非限制性定语从句，指代前面整句", "介词，固定搭配 at a loss 不知所措", "结果连词，译作“于是；所以”", "关系代词，表所属关系，修饰 reply", "反身代词，与主语 Amy 同指：珍视自己", "连词，引导条件/时间状语从句"]
      }
    },
    {
      id: "b1u4", book: "必修第一册", unit: "Unit 4",
      title: "Teen faints after skipping meals",
      cnTitle: "少女不吃饭晕倒",
      genre: "新闻报道", theme: "人与自我 · 健康饮食与身体意象",
      words: 400, minutes: 9,
      lead: "15 岁女生 Jennifer 因节食晕倒，报道借专家数据警示极端减肥危害，倡导健康生活方式。",
      preQuestions: [
        "Do you think senior high school students should pay much attention to their weight? Why or why not?",
        "What do you think are healthy ways of losing weight?",
        "Where do teenagers usually get ideas about dieting and body shape, and can those sources be trusted?"
      ],
      background: "英语新闻常采用“倒金字塔（inverted pyramid）”结构：标题 + 电头 + 导语先给核心事实，随后补充细节、引语与背景数据。",
      strategy: "圈画 5W1H；分清事实（fact）、数据（data）、引语（quote）与观点（opinion）。",
      vocab: [
        { w: "skip meals", p: "phr.", c: "不吃饭；省餐", s: "A teenage girl fainted yesterday at Stonechester High School after skipping meals." },
        { w: "faint", p: "v.", c: "昏厥", s: "Jennifer Jones, 15, told friends... that she had passed out in her morning PE lesson." },
        { w: "dangerously low blood sugar", p: "phr.", c: "危险的低血糖", s: "Jennifer was found to have dangerously low blood sugar levels." },
        { w: "make a full recovery", p: "phr.", c: "完全康复", s: "She will make a full recovery in a day or two." },
        { w: "target weight", p: "phr.", c: "目标体重", s: "Jennifer thought that skipping meals would be a simple way to reach her target weight." },
        { w: "reminder", p: "n.", c: "警示；提醒", s: "Jennifer's case is a reminder of the dangers of the unhealthy weight-loss habits..." },
        { w: "quick-fix methods", p: "phr.", c: "速效方法", s: "These so-called \"quick-fix methods\" prove to be harmful to teenagers." },
        { w: "balanced diet", p: "phr.", c: "均衡饮食", s: "It is important to have a healthy balanced diet." },
        { w: "get into shape", p: "phr.", c: "强身健体；塑形", s: "...the safest and most effective way to get into shape." },
        { w: "weight-loss", p: "adj.", c: "减肥的", s: "unhealthy weight-loss habits among teenagers" },
        { w: "blood sugar", p: "n.", c: "血糖", s: "She suffered from dangerously low blood sugar." },
        { w: "regular", p: "adj.", c: "规律的；定期的", s: "A balanced diet and regular exercise are the safest way." },
        { w: "expert", p: "n.", c: "专家", s: "Experts warn that quick-fix methods can be harmful." },
        { w: "prove to be", p: "phr.", c: "证明是；结果是", s: "These so-called 'quick-fix methods' prove to be harmful." }
      ],
      sentences: [
        { en: "Jennifer's case is a reminder of the dangers of the unhealthy weight-loss habits that have become common among teenagers of both sexes.", type: "定语从句", note: "that 引导限定性定语从句修饰 habits，把个案上升为普遍现象。", cn: "Jennifer 的案例警示了在男女青少年中已很常见的健康减肥陋习的危害。" },
        { en: "\"These so-called 'quick-fix methods' prove to be harmful to teenagers.\"", type: "引语 + 系动词 prove", note: "prove to be 意为“证明是”；so-called 带保留/否定意味。", cn: "“这些所谓的‘速效方法’被证明对青少年有害。”" },
        { en: "According to a recent survey, about one in five teenagers has tried dieting, and one in ten exercises too much.", type: "并列句 + 分数表达", note: "According to 引出数据来源；one in five / one in ten 为常见分数表达，谓语与主语 one 保持一致。", cn: "根据近期调查，约五分之一的青少年尝试过节食，十分之一的人运动过量。" },
        { en: "What's more, some teenagers even take weight-loss pills, which can do serious harm to their health.", type: "非限制性定语从句", note: "What's more 表递进；which 指代前面整句，引导非限制性定语从句；do harm to 对……有害。", cn: "更重要的是，有些青少年甚至服用减肥药，这会严重损害健康。" }
      ],
      structure: [
        { label: "标题 + 电头", text: "Teen faints after skipping meals / STONECHESTER — 概括核心事件" },
        { label: "导语与细节", text: "15 岁女生体育课晕倒、送医、低血糖、脱险" },
        { label: "背景与证言", text: "同学与好友 Laura 的讲述：长期饮食困扰、拒绝劝告" },
        { label: "数据与专家", text: "1/5 节食、1/10 过量运动、4% 服药；专家警示" },
        { label: "建议与号召", text: "均衡饮食、规律作息、充足运动 = 最安全有效之道" }
      ],
      logic: ["yesterday", "yesterday", "the night before", "Fortunately", "According to a recent survey", "However", "What's more", "We strongly encourage"],
      questions: [
        { level: "理解", q: "What directly caused Jennifer to faint in PE class?", hint: "结合低血糖诊断与前一天饮食情况。" },
        { level: "分析", q: "Why does the report include the survey figures in Para 4?", hint: "从“个案→群体”“用数据增强说服力”角度思考。" },
        { level: "评价", q: "How can we balance \"paying attention to health\" and \"avoiding body-image anxiety\"?", hint: "联系专家对 \"slightly overweight\" 的态度。" },
        { level: "创造", q: "Design a 3-bullet healthy-lifestyle tip card for your classmates in English.", hint: "用祈使句，控制在 40 词内。" }
      ],
      tasks: [
        { level: "基础", text: "标注文章 5W1H，并摘录 2 处引语、2 处数据。" },
        { level: "提升", text: "以校报记者身份写 80 词短讯，报道班级“健康早餐周”活动。" },
        { level: "挑战", text: "写 100 词议论文：\"Is social media to blame for teens' weight anxiety?\"" }
      ],
      cloze: {
        text: "Fifteen-year-old Jennifer fainted in her PE lesson yesterday and was rushed to hospital. Doctors found {{1}} blood sugar was dangerously low, {{2}} she had skipped meals for days. {{3}} friend Laura was worried and had tried to persuade {{4}} to eat properly, but Jennifer would not listen. According to a recent survey, one in five teenagers skip meals, {{5}} is a worrying trend. Experts warn {{6}} these so-called 'quick-fix methods' prove harmful to teenagers' {{7}} health. {{8}} is a balanced diet, along with regular exercise, {{9}} can help teens stay healthy.",
        answers: ["her", "because|as|since", "Her", "her", "which", "that", "their", "It", "that"],
        hints: ["物主代词，指代 Jennifer 的血糖", "原因连词，说明血糖过低的缘由", "物主代词，指代 Jennifer 的朋友", "宾格人称代词，作 persuade 的宾语", "关系代词，引导非限制性定语从句，指代前面整句", "连词，引导 warn 后的宾语从句（that 可省略）", "物主代词，指代 teenagers 的健康", "强调句形式主语 It is ... that ...", "强调句结构中的 that，强调主语"]
      }
    },

    /* ==================== 必修第二册 ==================== */
    {
      id: "b2u1", book: "必修第二册", unit: "Unit 1",
      title: "Behind the scenes",
      cnTitle: "幕后花絮",
      genre: "影展讲座词", theme: "人与社会 · 影视艺术与幕后工作者",
      words: 420, minutes: 10,
      lead: "影评人在校园电影节上介绍音效、视觉特效与道具三大电影制作要素，致敬幕后团队。",
      preQuestions: [
        "What elements of a film can you think of?",
        "Which element do you think is the most important in making a successful film?",
        "If you were making a short film at school, which behind-the-scenes job would you like to try and why?"
      ],
      background: "讲座词（lecture transcript）面向现场听众，常用口语化开场、设问、举例（Jurassic Park / Star Trek / Harry Potter / Titanic）与比喻。",
      strategy: "抓 To begin with / Another aspect / Props also 等分述信号词；理解“冰山”比喻的深层含义。",
      vocab: [
        { w: "behind the scenes", p: "phr.", c: "在幕后", s: "most of which takes place behind the scenes" },
        { w: "sound effects", p: "n.", c: "音效", s: "To begin with, I'd like to draw your attention to an important factor of a film—sound effects." },
        { w: "CGI (computer-generated imagery)", p: "n.", c: "计算机生成图像", s: "CGI has been frequently used in film-making as a special effects technology." },
        { w: "green screen", p: "n.", c: "绿幕", s: "Generally, scenes requiring CGI are filmed in front of a green screen in the studio." },
        { w: "attach great importance to", p: "phr.", c: "高度重视", s: "Another aspect I attach great importance to is visual special effects." },
        { w: "props", p: "n.", c: "（影视）道具", s: "Props also contribute to a film's success." },
        { w: "not to mention", p: "phr.", c: "更不用说", s: "...to build the fine model, not to mention the thousands of props inside." },
        { w: "do justice to", p: "phr.", c: "充分体现；公正评价", s: "My lecture today may not be able to do justice to all the work people have done..." },
        { w: "the tip of the iceberg", p: "idiom", c: "冰山一角", s: "...what we see on the cinema screen is just the tip of the huge iceberg of film-making." },
        { w: "post-production", p: "n.", c: "后期制作", s: "Sound effects are added in post-production." },
        { w: "roar", p: "n./v.", c: "吼叫；咆哮", s: "The sound team created the roar of a dinosaur." },
        { w: "visual effects", p: "n.", c: "视觉特效", s: "Visual effects are created with green screens and CGI." },
        { w: "film-making", p: "n.", c: "电影制作", s: "the huge iceberg of film-making" },
        { w: "research", p: "v./n.", c: "考证；研究", s: "They spent six months researching the real ship." },
        { w: "salute", p: "v.", c: "向……致敬", s: "Let's salute the talented people behind the scenes." }
      ],
      sentences: [
        { en: "Whatever your answer is, there's always a lot more to it than first meets the eye.", type: "Whatever 让步 + 比较", note: "以“不止于表面”设置悬念，引出幕后主题。", cn: "无论你的答案是什么，电影里总有远比初见更多的东西。" },
        { en: "Just as the poor passengers on the real Titanic saw the tip of the iceberg, what we see on the cinema screen is just the tip of the huge iceberg of film-making.", type: "明喻 Just as + 主语从句", note: "把泰坦尼克号冰山与电影制作冰山类比，收束全篇并升华主旨。", cn: "正如当年泰坦尼克号上的乘客只看到冰山一角，我们在银幕上看到的也只是庞大电影制作工程的冰山一角。" },
        { en: "To create the roar of a dinosaur, the sound team mixed the cries of several animals together.", type: "不定式作目的状语", note: "To create ... 置于句首作目的状语；mix ... together 把……混合在一起。", cn: "为制造恐龙的吼叫，音效团队把几种动物的叫声混在了一起。" },
        { en: "For the film Titanic, it took the props team six months to research the ship before they made a single object.", type: "it 作形式主语", note: "It takes sb + 时间 + to do sth 表示“花费某人多长时间做某事”；before 引导时间状语从句。", cn: "为拍摄《泰坦尼克号》，道具团队花了六个月考证这艘船，才动手制作第一件道具。" }
      ],
      structure: [
        { label: "Para 1 开场设问", text: "从“看电影 first notice 什么”引入幕后工作" },
        { label: "Para 2 音效", text: "后期合成；Jurassic Park 恐龙吼叫、Star Trek 开门声" },
        { label: "Para 3 视觉特效", text: "绿幕 + CGI；Harry Potter；指环王巧妙机位" },
        { label: "Para 4 道具", text: "Titanic：6 个月考证、500 工人 100 天、数千道具" },
        { label: "Para 5 总结升华", text: "冰山比喻 + 致敬幕后人才" }
      ],
      logic: ["To begin with", "For example", "Another aspect", "Generally", "However", "Props also", "just as", "Hopefully"],
      questions: [
        { level: "理解", q: "How was the sound of doors opening in Star Trek made?", hint: "Para 2 末句，细节题。" },
        { level: "分析", q: "Why did Peter Jackson use clever camera angles instead of CGI?", hint: "联系 Para 3 中 \"the aid of computers isn't always preferred\"。" },
        { level: "评价", q: "What does \"the tip of the iceberg\" suggest about the audience's view of film-making?", hint: "结合 Titanic 冰山意象与幕后工作量。" },
        { level: "创造", q: "Introduce one Chinese film's behind-the-scenes achievement in 80 words.", hint: "可模仿例证法：要素 + 具体例子 + 感受。" }
      ],
      tasks: [
        { level: "基础", text: "完成“要素—影片—做法”三栏信息表（至少 4 组）。" },
        { level: "提升", text: "写 100 词影评片段，介绍你最喜欢的一部电影的一项幕后技术。" },
        { level: "挑战", text: "以校园电影节主持人身份写一段 80 词英文开场白。" }
      ],
      cloze: {
        text: "{{1}} you watch a film, you probably notice the actors first. {{2}}, there is always a lot more to it than first meets the eye. Sound effects, {{3}} are added in post-production, can create a dinosaur's roar or a strange door sound. Visual effects, often made with green screens and CGI, bring to life worlds {{4}} the audience could only imagine. Props are {{5}} great importance: for Titanic, hundreds of workers made thousands of objects {{6}} looked real. {{7}} the real passengers on Titanic saw only the tip of the iceberg, {{8}} we see on the cinema screen is just the tip of the huge iceberg of film-making. {{9}} is why we should salute everyone working behind the scenes.",
        answers: ["When", "However", "which", "that|which", "of", "that|which", "Just as", "what", "That|This"],
        hints: ["连词，引导时间状语从句：当……时", "转折副词，与上一句形成对比", "关系代词，引导非限制性定语从句，修饰 Sound effects", "关系代词，引导定语从句，作 imagine 的宾语", "介词，be of + 抽象名词 = be + 形容词", "关系代词，作主语，修饰 objects", "方式连词，译作“正如；就像”", "连接代词，引导主语从句，作 see 的宾语", "指示代词，指代前面整句内容"]
      }
    },
    {
      id: "b2u2", book: "必修第二册", unit: "Unit 2",
      title: "A beginner's guide to exercise",
      cnTitle: "新手健身指南",
      genre: "指南类说明文", theme: "人与自我 · 科学锻炼与健康生活",
      words: 410, minutes: 10,
      lead: "围绕“锻炼益处—计划制定—饮食补水—防伤”四方面，为运动新手提供可操作指导。",
      preQuestions: [
        "What might prevent people from starting exercise?",
        "What kind of information do you think this guide will give?",
        "How do you usually decide whether a piece of advice about exercise is reliable?"
      ],
      textbookTip: "Predicting the main idea of a text: Before reading a text, take a brief look at the title, subheadings or pictures in it. Then try to guess what important information the text is going to give. By making predictions, you connect the text with your background knowledge and become a more active reader.",
      background: "指南（guide）大量使用小标题、祈使句与分类说明；教材在本单元专门给出“看标题、小标题与图片预测主旨”的阅读策略 Tip。",
      strategy: "先看四个小标题与三幅配图完成预测，再逐一验证；用表格归纳 aerobic / strength / flexibility 三类运动。",
      vocab: [
        { w: "assume", p: "v.", c: "假定；认为", s: "Most people assume that regular exercise does wonders for the body and mind." },
        { w: "do wonders", p: "phr.", c: "创造奇迹；效果显著", s: "regular exercise does wonders for the body and mind" },
        { w: "immune system", p: "n.", c: "免疫系统", s: "active people tend to have better immune systems" },
        { w: "aerobic", p: "adj.", c: "有氧的", s: "Aerobic activities, like jogging, swimming and skiing, develop your heart and lungs." },
        { w: "strength training", p: "n.", c: "力量训练", s: "Strength training, such as pull-ups and weightlifting, increases muscle strength." },
        { w: "flexibility", p: "n.", c: "柔韧性", s: "Flexibility training... helps stretch your muscles and improve your body's range of movement." },
        { w: "carbohydrate", p: "n.", c: "碳水化合物", s: "your body burns carbohydrates for energy" },
        { w: "protein", p: "n.", c: "蛋白质", s: "you need to eat foods rich in protein" },
        { w: "warm up", p: "phr.", c: "热身", s: "remember to warm up before exercising and stretch at the end of your workout." },
        { w: "benefit", p: "n.", c: "益处；好处", s: "What exactly are its health benefits?" },
        { w: "immune", p: "adj.", c: "免疫的", s: "Regular exercise strengthens the immune system." },
        { w: "mental health", p: "n.", c: "心理健康", s: "Exercise is good for both physical and mental health." },
        { w: "stick with", p: "phr.", c: "坚持（做）", s: "Choose activities you enjoy so you are more likely to stick with them." },
        { w: "stay hydrated", p: "phr.", c: "补充水分", s: "Remember to stay hydrated before and after exercise." },
        { w: "gradually", p: "adv.", c: "逐渐地", s: "Increase the intensity of your training gradually." }
      ],
      sentences: [
        { en: "Most people assume that regular exercise does wonders for the body and mind—but what exactly are its health benefits?", type: "宾语从句 + 设问过渡", note: "先立普遍假设，再用设问引出分述，实现段落衔接。", cn: "多数人认为规律锻炼对身心大有裨益——但具体有哪些健康益处呢？" },
        { en: "Above all, choose activities you enjoy because, in this way, you're more likely to stick with them.", type: "省略关系词的定语从句 + 原因状语", note: "Above all 突出最关键建议；stick with 意为“坚持”。", cn: "最重要的是，选择自己喜欢的运动，因为这样你才更可能坚持下去。" },
        { en: "When you plan your exercise routine, include a mix of aerobic exercise, strength training and flexibility training.", type: "时间状语从句 + 祈使句", note: "When 引导时间状语从句；主句为祈使句；a mix of ... 表示“……的组合”。", cn: "制定锻炼计划时，要搭配有氧、力量和柔韧三类训练。" },
        { en: "Like cars that run on petrol, our bodies need the right fuel to work well, so what we eat matters.", type: "定语从句 + 主语从句", note: "that run on petrol 修饰 cars；what we eat 为主语从句；so 连接结果分句。", cn: "就像烧汽油的汽车，我们的身体也需要合适的燃料才能运转良好，所以饮食很重要。" }
      ],
      structure: [
        { label: "标题 + 开头", text: "A beginner's guide to exercise；祝贺迈出第一步" },
        { label: "小标题 1 益处", text: "心肺效率、免疫系统、心理健康、大脑功能与学业表现" },
        { label: "小标题 2 计划", text: "有氧 / 力量 / 柔韧三类搭配 + 选择所爱" },
        { label: "小标题 3 饮食", text: "碳水供能、蛋白修复、运动前 1.5–2.5 小时进食、补水" },
        { label: "小标题 4 防伤", text: "着装、循序渐进、热身与拉伸" },
        { label: "结尾号召", text: "What are you waiting for?" }
      ],
      logic: ["To start with", "It has also been proven that", "Moreover", "When you plan", "Above all", "Like cars that run on petrol", "In general", "To prevent", "Finally"],
      questions: [
        { level: "理解", q: "How long before exercise should you eat a meal, and how long after a typical routine?", hint: "定位 Eating and drinking right 中的时间数字。" },
        { level: "分析", q: "What is the function of the four subheadings?", hint: "结合教材 Tip 思考预测与检索作用。" },
        { level: "评价", q: "Which advice is most often ignored by teenagers in your class?", hint: "联系真实作息与体育课习惯举例。" },
        { level: "创造", q: "Make a one-week beginner exercise plan (English, 5 bullet points).", hint: "覆盖三种运动类型与热身/饮食提醒。" }
      ],
      tasks: [
        { level: "基础", text: "用教材 Tip 的方法先看标题/小标题/图片写出 3 条预测，读完后核对准确度。" },
        { level: "提升", text: "写 100 词 \"My exercise routine\"，至少使用 3 个指南中的建议。" },
        { level: "挑战", text: "为班级公众号写 80 词英文 \"Sports Day Safety Reminder\"。" }
      ],
      cloze: {
        text: "Most people assume {{1}} regular exercise does wonders for the body and mind. To start with, it improves heart efficiency and strengthens {{2}} immune system. {{3}} has also been proven that exercise reduces stress and improves brain function. When you plan your routine, include aerobic exercise, strength training {{4}} flexibility training. Above all, choose activities {{5}} you enjoy, {{6}} you are more likely to stick with them. Like cars {{7}} run on petrol, our bodies need carbohydrates for energy, {{8}} protein helps repair muscles. Finally, remember to warm up {{9}} working out to prevent injuries.",
        answers: ["that", "the|your", "It", "and", "that|which", "so|because", "that|which", "while|and", "before"],
        hints: ["连词，引导 assume 后的宾语从句", "冠词或物主代词，修饰 immune system", "形式主语，指代后面的 that 从句", "并列连词，连接三类训练", "关系代词，作 enjoy 的宾语，修饰 activities", "连词，引出结果/原因（选择所爱以便坚持）", "关系代词，作主语，修饰 cars", "并列/对比连词，连接碳水与蛋白的作用", "介词，运动前先热身：before + 动名词"]
      }
    },
    {
      id: "b2u3", book: "必修第二册", unit: "Unit 3",
      title: "Alex around the world",
      cnTitle: "Alex 环游世界",
      genre: "旅行日志", theme: "人与社会 · 异域风俗与文化体验",
      words: 450, minutes: 10,
      lead: "旅行作家 Alex Zhang 记录印度婚礼与里约狂欢节两场节庆，呈现不同文化的热情与仪式感。",
      preQuestions: [
        "How can you learn about foreign customs and traditions?",
        "Describe a festival you have experienced. What happened? What was it like?",
        "What is one custom from another culture that you find fascinating or surprising?"
      ],
      background: "旅行日志（travel journal）以第一人称、时间+地点小标题组织，兼有客观观察与主观感受，是跨文化比较的优质语料。",
      strategy: "按日期与地点构建双线时间轴；区分“看到的习俗（what）”与“作者的感受（how）”。",
      vocab: [
        { w: "wedding ceremony", p: "n.", c: "婚礼仪式", s: "The wedding ceremony took place in a brightly decorated hotel room." },
        { w: "eye-catching", p: "adj.", c: "引人注目的", s: "the bride was wearing an eye-catching red silk sari" },
        { w: "entrance", p: "n.", c: "入场", s: "One was the bridegroom's entrance on a beautiful white horse." },
        { w: "ordinary", p: "adj.", c: "寻常的；普通的", s: "The customs that followed were anything but ordinary." },
        { w: "Carnival", p: "n.", c: "狂欢节", s: "the Carnival was in the air!" },
        { w: "in the merry crowd", p: "phr.", c: "在欢乐的人群中", s: "I took my place in the merry crowd." },
        { w: "energetic", p: "adj.", c: "充满活力的", s: "The band started playing an energetic samba beat." },
        { w: "be caught up in", p: "phr.", c: "沉浸于；被卷入", s: "I was so caught up in the party fever that I hardly noticed five hours fly by!" },
        { w: "sari", p: "n.", c: "（印度）纱丽", s: "The bride wore a beautiful red sari." },
        { w: "sacred", p: "adj.", c: "神圣的", s: "The couple walked around a sacred fire four times." },
        { w: "vow", p: "n.", c: "誓言", s: "They took seven vows during the wedding ceremony." },
        { w: "samba", p: "n.", c: "桑巴舞", s: "A samba band played in the street." },
        { w: "merry", p: "adj.", c: "欢乐的；兴高采烈的", s: "Dancers and tourists joined in the merry crowd." },
        { w: "decorate", p: "v.", c: "装饰；布置", s: "The wedding took place in a brightly decorated hotel room." },
        { w: "make a deep impression on", p: "phr.", c: "给……留下深刻印象", s: "A few customs made a deep impression on me." }
      ],
      sentences: [
        { en: "I did not understand all of the traditional customs, but a few made a deep impression on me.", type: "转折并列", note: "由“不理解全部”转向“几处印象深刻”，引出下文具体习俗描写。", cn: "我并非理解全部传统习俗，但有几处给我留下了深刻印象。" },
        { en: "I was so caught up in the party fever that I hardly noticed five hours fly by!", type: "so...that... 结果状语", note: "用“五小时飞逝”侧面烘托狂欢气氛，比直接说 exciting 更生动。", cn: "我完全沉浸在狂欢热潮中，几乎没察觉五个小时一晃而过！" },
        { en: "According to tradition, the newly-weds walk around a sacred fire four times and take seven vows.", type: "介词短语 + 并列谓语", note: "According to tradition 作状语；and 连接两个并列谓语 walk 与 take。", cn: "按照传统，新人绕圣火四圈并立下七重誓言。" },
        { en: "Even as I lay in bed that night, the sights and sounds of the Carnival were still fresh in my mind.", type: "让步意味的时间状语从句", note: "Even as ... 引导带让步意味的时间状语从句；be fresh in one's mind 意为“记忆犹新”。", cn: "即便那晚躺在床上，狂欢节的景象与声音仍历历在目。" }
      ],
      structure: [
        { label: "10 January · 印度", text: "受邀参加 Nadim 姐姐婚礼 → 盛装与红纱丽 → 白马入场、绕火四圈、七步誓言 → 跳舞祝福" },
        { label: "26 February · 巴西", text: "抵达里约 → 街头派对、桑巴乐队与舞者 → 色彩、音乐、美食与五小时狂欢 → 余韵回味" }
      ],
      logic: ["When", "According to tradition", "One was... Another was...", "After the ceremony", "To experience... for myself", "Luckily", "Then there was", "Even as I lay in bed"],
      questions: [
        { level: "理解", q: "What seven promises did the couple make during the Indian wedding?", hint: "Para 3 中 with each step made a different promise..." },
        { level: "分析", q: "How does Alex describe the atmosphere of the two festivals differently?", hint: "对比 romantic / deep impression 与 explosion of colours / party fever。" },
        { level: "评价", q: "What attitude towards foreign customs does Alex show? Find evidence.", hint: "关注 \"I did not understand..., but...\" 与 \"It reminded me of...\"。" },
        { level: "创造", q: "Write a 90-word journal entry about a Chinese festival for a foreign pen pal.", hint: "包含时间地点、一个具体习俗、一句个人感受。" }
      ],
      tasks: [
        { level: "基础", text: "填制“印度婚礼 / 里约狂欢节”对比表：地点、服饰、活动、感受。" },
        { level: "提升", text: "以 \"A festival I will never forget\" 写 100 词日志。" },
        { level: "挑战", text: "为外国同学设计一份 80 词英文“中国春节体验小贴士”。" }
      ],
      cloze: {
        text: "As a travel writer, I was invited to Nadim's sister's wedding in India, {{1}} was a wonderful experience. The bride wore a red sari {{2}} looked eye-catching, and the groom arrived on a white horse. {{3}} tradition, the couple walked around a sacred fire four times, {{4}} is the most important part of the ceremony. {{5}} it was over, friends and relatives danced and sent {{6}} good wishes to the newly-weds. Months later, I reached Rio just in time for Carnival. I was so caught up in the party fever {{7}} I hardly noticed five hours fly by! Even as I lay in bed, the music was still ringing in {{8}} ears. These journeys taught {{9}} to respect and enjoy different cultures.",
        answers: ["which", "that|which", "By", "which", "After|When", "their", "that", "my", "me"],
        hints: ["关系代词，引导非限制性定语从句，指代前面整句", "关系代词，作主语，修饰 a red sari", "介词，固定搭配 by tradition 按照传统", "关系代词，引导非限制性定语从句，指代绕火仪式", "连词，引导时间状语从句：在……之后", "物主代词，指代 friends and relatives 的祝愿", "固定结构 so ... that ... 如此……以至于", "物主代词，与第一人称 I 呼应", "宾格人称代词，作 taught 的宾语"]
      }
    },
    {
      id: "b2u4", book: "必修第二册", unit: "Unit 4",
      title: "The wonder of literature",
      cnTitle: "文学的魅力",
      genre: "文学评论 / 散文", theme: "人与社会 · 文学欣赏与审美素养",
      words: 440, minutes: 11,
      lead: "由“孩子听贝壳”的故事切入，阐释文学的真与美、情感与想象、永恒性三大特质。",
      preQuestions: [
        "What qualities do you think a great work of literature should have?",
        "What are some of the benefits of reading literature?",
        "Can you think of a line from a book or poem that has stayed with you? Why?"
      ],
      background: "改编自 William J. Long 的 English Literature: Its History and Its Significance；以叙事导入抽象议论，采用“总—分—总”与排比、倒装等修辞。",
      strategy: "找出三个品质主题句（The first / second / third quality...），体会“以故事讲道理”的导入方式。",
      vocab: [
        { w: "in store for", p: "phr.", c: "为……准备着；即将发生", s: "Some such experience as this lies in store for us when we begin the study of literature." },
        { w: "appeal to", p: "phr.", c: "吸引；诉诸", s: "a little song appeal to the ear, or a great book to the heart" },
        { w: "significant qualities", p: "phr.", c: "重要特质", s: "The first step is to determine some of its significant qualities." },
        { w: "sensitive", p: "adj.", c: "敏感的；细腻的", s: "until a sensitive human soul brings them to our attention" },
        { w: "imagination", p: "n.", c: "想象力", s: "Its attraction lies more in what it awakens in us than what it says." },
        { w: "permanence", p: "n.", c: "永恒性", s: "The third quality of literature... is its permanence." },
        { w: "universal interest", p: "phr.", c: "普遍旨趣", s: "it should contain two elements: universal interest and personal style" },
        { w: "personal style", p: "phr.", c: "个人风格", s: "no writer can describe human life without reflecting his own life and experiences" },
        { w: "seashell", p: "n.", c: "海贝壳", s: "A child held a seashell to his ear." },
        { w: "literature", p: "n.", c: "文学；文学作品", s: "The wonder of literature lies in its lasting power." },
        { w: "awaken", p: "v.", c: "唤醒；激起", s: "Its attraction lies in what it awakens in us." },
        { w: "universal", p: "adj.", c: "普遍的；共通的", s: "Permanence comes from universal interest and personal style." },
        { w: "insight", p: "n.", c: "洞见；深刻见解", s: "Great books offer insight into human nature." },
        { w: "soul", p: "n.", c: "灵魂；心灵", s: "Literature is the history of the human soul." }
      ],
      sentences: [
        { en: "Behind every book is a man, behind the man is the race, and behind the race are the natural and social environments.", type: "三连完全倒装 + 排比", note: "层层递进：书→作者→民族→环境，说明理解文学须理解其语境。", cn: "每本书背后是一个人，人背后是民族，民族背后是自然与社会环境。" },
        { en: "Its attraction lies more in what it awakens in us than what it says.", type: "more...than... + 名词性从句", note: "强调文学的感染力在于唤醒读者，而不只是字面所说。", cn: "它的魅力更多在于它在我们内心唤起的东西，而非它说了什么。" },
        { en: "The first quality of literature is its description of truth and beauty, which can lift us out of our daily lives.", type: "非限制性定语从句", note: "which 指代前面内容，引导非限制性定语从句；lift sb out of ... 使某人摆脱……。", cn: "文学的第一个特质是对真与美的描写，它能把我们带出日常生活的琐碎。" },
        { en: "In summary, literature is a record of human thought and feeling, and the history of the human soul.", type: "并列表语", note: "In summary 作总结性衔接；and 连接两个并列表语，强调文学的双重价值。", cn: "总之，文学是人类思想感情的记录，也是人类灵魂的历史。" }
      ],
      structure: [
        { label: "Para 1 故事导入", text: "海边孩子与贝壳：未察觉的“旧日音乐” → 类比文学体验" },
        { label: "Para 2 总起", text: "进入文学新世界；需了解作者、民族与环境；提出“确定重要特质”" },
        { label: "Para 3 特质一", text: "真与美（描写真与美；诗人见“昨日之花”）" },
        { label: "Para 4 特质二", text: "唤起情感与想象（浮士德与海伦）" },
        { label: "Para 5 特质三", text: "永恒性 = 普遍旨趣 + 个人风格" },
        { label: "Para 6 总结", text: "文学是“以真与美表现生活、人类思想感情的记录与人类灵魂的历史”" }
      ],
      logic: ["Some such experience", "In a word", "The first quality", "just as", "The second quality", "The third quality", "To achieve this", "In summary"],
      questions: [
        { level: "理解", q: "What are the three qualities of literature mentioned in the article?", hint: "抓 The first / second / third quality 主题句。" },
        { level: "分析", q: "Why does the author begin with the story of the child and the shell?", hint: "从“引出话题、类比、激发兴趣”三个角度分析。" },
        { level: "评价", q: "How do you understand \"universal interest and personal style\"? Illustrate with a writer you know.", hint: "可举李白、鲁迅或莎士比亚，说明共通情感+独特表达。" },
        { level: "创造", q: "Write a 60-word mini-comment on a poem or novel you love, using one of the three qualities.", hint: "先亮观点，再举一个文本细节。" }
      ],
      tasks: [
        { level: "基础", text: "完成“三大特质—原文例证—我的理解”三栏表。" },
        { level: "提升", text: "写 100 词短文 \"Why I read literature\"，至少引用一个文中观点。" },
        { level: "挑战", text: "仿写一段 80 词英文，用具体意象（如一首歌、一幅画）导入一个抽象道理。" }
      ],
      cloze: {
        text: "Once a child held a seashell to his ear and heard 'the old, old music of the sea', {{1}} opened a door to a new world. In much the same way, literature has something {{2}} store for {{3}} who enter its world. Behind every book {{4}} a person, and behind that person {{5}} a race with its own history. To understand a work fully, we should learn about {{6}} author and the times {{7}} he lived in. Great literature has three qualities: truth and beauty, the power {{8}} awakens our feelings and imagination, and permanence, {{9}} comes from universal interest and personal style.",
        answers: ["which", "in", "those", "is", "is", "the", "when", "that|which", "which"],
        hints: ["关系代词，引导非限制性定语从句，指代前面整句", "介词，固定搭配 in store for 为……准备着", "代词，those who ... 意为“……的人”", "倒装句中的系动词，与单数主语 a person 一致", "倒装句中的系动词，与单数主语 a race 一致", "定冠词，特指该作品的作者", "关系副词，引导定语从句修饰 the times", "关系代词，作主语，修饰 the power", "关系代词，引导非限制性定语从句，修饰 permanence"]
      }
    },

    /* ==================== 必修第三册 ==================== */
    {
      id: "b3u1", book: "必修第三册", unit: "Unit 1",
      title: "The Amazon rainforest: a natural treasure",
      cnTitle: "亚马孙雨林：天然宝藏",
      genre: "纪录片脚本", theme: "人与自然 · 热带雨林生态与保护",
      words: 470, minutes: 11,
      lead: "以纪录片解说词形式介绍亚马孙雨林的地理、分层生态、物种食物链、固碳产氧功能与生存危机。",
      preQuestions: [
        "What plants or animals do you know about? What is special about them?",
        "What do you think this script is about judging from the title and pictures?",
        "Why might the Amazon rainforest be called 'the lungs of the earth'?"
      ],
      background: "纪录片脚本（documentary script）常以 Welcome to... 开场，使用第二人称、列数字、作比较与空间顺序，兼具画面感与科普性。",
      strategy: "绘制“雨林垂直分层图”与“美洲豹食物链图”；关注数字与比较对象（6 million km² / 20% oxygen / 17% disappeared）。",
      vocab: [
        { w: "be alive with", p: "phr.", c: "充满……的生机", s: "a huge sea of green alive with the sounds of animals" },
        { w: "play a significant role in", p: "phr.", c: "在……中起重要作用", s: "it plays a significant role in maintaining the fine balance of the Earth's ecosystem." },
        { w: "ecosystem", p: "n.", c: "生态系统", s: "the Earth's ecosystem" },
        { w: "biodiversity", p: "n.", c: "生物多样性", s: "They give this area the richest biodiversity on the Earth." },
        { w: "species", p: "n.", c: "物种", s: "one in ten known species in the world can be found here" },
        { w: "towering", p: "adj.", c: "高耸的", s: "the towering ancient hardwoods" },
        { w: "food chain", p: "n.", c: "食物链", s: "they are only one element of this forest's food chain" },
        { w: "microorganisms", p: "n.", c: "微生物", s: "a tiny army of microorganisms helps break down its body" },
        { w: "fix carbon", p: "phr.", c: "固碳", s: "by fixing carbon and producing over 20 per cent of all the Earth's oxygen" },
        { w: "the lungs of the planet", p: "metaphor", c: "地球之肺", s: "it is often known as the \"lungs of the planet\"" },
        { w: "canopy", p: "n.", c: "（森林）树冠层", s: "The canopy of tall trees forms a green roof." },
        { w: "irreplaceable", p: "adj.", c: "不可替代的", s: "These irreplaceable plants and animals are under threat." },
        { w: "release oxygen", p: "phr.", c: "释放氧气", s: "Trees fix carbon and release oxygen." },
        { w: "break down", p: "phr.", c: "分解", s: "Dead leaves are broken down by microorganisms." },
        { w: "jaguar", p: "n.", c: "美洲豹", s: "The jaguar sits near the top of the food chain." },
        { w: "deforestation", p: "n.", c: "森林砍伐", s: "Deforestation is destroying the rainforest at an alarming rate." }
      ],
      sentences: [
        { en: "Welcome to the jungle, a huge sea of green alive with the sounds of animals.", type: "同位语 + 形容词短语后置", note: "a huge sea of green 为 jungle 的同位语，比喻营造镜头感。", cn: "欢迎来到丛林，这是一片充满动物鸣叫的绿色汪洋。" },
        { en: "Yet there is one major danger to these irreplaceable plants and animals: us.", type: "转折 + 冒号点题", note: "用冒号把矛头直指人类，形成强烈的反思冲击力。", cn: "然而，对这些不可替代的动植物来说，有一个重大威胁：我们人类。" },
        { en: "As the largest rainforest in the world, the Amazon plays a significant role in maintaining the earth's ecological balance.", type: "介词短语 + 动名词", note: "As ... 作身份状语；play a role in doing 在……中起作用，in 后接动名词。", cn: "作为世界最大的雨林，亚马孙在维持地球生态平衡中发挥着重要作用。" },
        { en: "Over the past 50 years, about 17% of the Amazon rainforest has disappeared, mainly because of human activity.", type: "现在完成时 + 原因状语", note: "Over the past 50 years 常与现在完成时连用；because of 后接名词短语，区别于 because 接从句。", cn: "过去 50 年间，约 17% 的亚马孙雨林已经消失，主要源于人类活动。" }
      ],
      structure: [
        { label: "Para 1 总述", text: "欢迎语 + 地球生态平衡中的重要作用" },
        { label: "Para 2 地理概况", text: "跨越 8 国、600 万 km²、亚马孙河与长江对比、1/10 已知物种" },
        { label: "Para 3 植物分层", text: "390,000 植物 species → 根系 / 落叶层 / 灌木 / 高大硬木 / 树冠" },
        { label: "Para 4 动物食物链", text: "1,300 鸟类、400 哺乳类；美洲豹→青蛙→昆虫→落叶；微生物分解" },
        { label: "Para 5 生态功能与危机", text: "固碳、20% 氧气、“地球之肺”；50 年消失 17%；设问收尾" }
      ],
      logic: ["As the largest", "With an area of", "On the one hand / At the bottom / Above that / Then / Finally", "While", "Thus", "Moreover", "Yet", "Over the past 50 years"],
      questions: [
        { level: "理解", q: "How many layers of the rainforest are described, and what lives in each?", hint: "按 At the bottom / Above that / Then / Finally 逐层列出。" },
        { level: "分析", q: "Why does the script compare the Amazon River with the Yangtze River?", hint: "体会列数字与作比较如何让说明更直观。" },
        { level: "评价", q: "What does the ending question \"can we afford to damage the lungs of the planet?\" achieve?", hint: "从修辞效果（反问、呼吁）与读者责任分析。" },
        { level: "创造", q: "Write a 70-word documentary opening line about a local wetland or park.", hint: "模仿 Welcome to... + 同位语 + 数字/功能。" }
      ],
      tasks: [
        { level: "基础", text: "绘制雨林垂直分层与食物链示意图（可用英文标注）。" },
        { level: "提升", text: "写 100 词短文 \"Why the Amazon matters to us\"，至少用 2 组数据。" },
        { level: "挑战", text: "设计 3 条英文环保口号，呼吁保护身边的湿地/森林。" }
      ],
      cloze: {
        text: "Welcome to the Amazon, a huge sea of green {{1}} is alive with the sounds of animals. {{2}} an area of about six million square kilometres, it stretches across eight countries and is home to more than one tenth of all known {{3}}. The forest is made up of several layers, at the bottom of {{4}} dead leaves are broken down by microorganisms. {{5}} that grow shrubs and tall trees, {{6}} canopy forms a green roof over the forest. A complex food chain links animals, plants {{7}} microorganisms, {{8}} keeps the ecosystem balanced. {{9}} its trees fix carbon and release oxygen, it is known as 'the lungs of the planet'. Yet 17% of the rainforest has disappeared in the past 50 years — and the biggest threat is us.",
        answers: ["that|which", "With", "species", "it", "Above", "whose", "and", "which", "As|Since|Because"],
        hints: ["关系代词，作主语，修饰 a huge sea of green", "介词，with an area of ... 面积达……", "名词，与前文 one tenth of all known... 呼应（物种）", "代词，作介词 of 的宾语，指代 the forest", "介词，与 that 构成 Above that，表示“在其上方”", "关系代词，表所属，修饰 canopy（树冠）", "并列连词，连接 food chain 的三方", "关系代词，引导非限制性定语从句，指代前面整句", "原因连词，译作“因为；由于”"]
      }
    },
    {
      id: "b3u2", book: "必修第三册", unit: "Unit 2",
      title: "Pupils' lives spared during Falmont earthquake / Girl saves 100 from tsunami",
      cnTitle: "地震中幸存的学子 / 女孩救下百人",
      genre: "双篇自然灾害新闻报道", theme: "人与自然 · 防灾避险与冷静应对",
      words: 480, minutes: 11,
      lead: "两则新闻分别讲述地震中有序避险与海啸前冷静预警，共同印证“平时演练 + 冷静判断”的价值。",
      preQuestions: [
        "What do you know about the signs of a natural disaster?",
        "What would you do during an earthquake?",
        "Why do you think knowing safety procedures in advance can save lives in a disaster?"
      ],
      background: "同主题双语篇（two news reports）适合开展对比阅读：比较灾害类型、避险动作、关键人物与共同启示。",
      strategy: "用 5W1H 表格分别提取两篇信息，再归纳共同点（preparedness / calm / quick action）。",
      vocab: [
        { w: "spare", p: "v.", c: "使免遭；饶过", s: "Pupils' lives spared during Falmont earthquake" },
        { w: "current figures", p: "phr.", c: "最新统计数字", s: "despite the current figures of 7 killed and over 200 injured" },
        { w: "slight injuries", p: "phr.", c: "轻伤", s: "Only 5 students suffered slight injuries." },
        { w: "in an orderly line", p: "phr.", c: "有序排队", s: "exit the classroom in an orderly line" },
        { w: "roll call", p: "n.", c: "点名", s: "After a roll call confirmed that all were safe and sound" },
        { w: "safety procedures", p: "phr.", c: "安全流程", s: "We practise earthquake safety procedures twice a year." },
        { w: "a series of", p: "phr.", c: "一系列", s: "a series of huge waves caused by an undersea earthquake" },
        { w: "keep one's head", p: "idiom", c: "保持镇定", s: "Sabrina was frightened, but she soon kept her head." },
        { w: "to one's great relief", p: "phr.", c: "令某人深感欣慰的是", s: "To her great relief, the officer immediately realized the coming danger." },
        { w: "evacuate", p: "v.", c: "疏散；撤离", s: "The safety officer ordered everyone to evacuate the beach." },
        { w: "roll call", p: "n.", c: "点名", s: "The teacher did a roll call after the earthquake." },
        { w: "tsunami", p: "n.", c: "海啸", s: "The girl's warning saved about 100 people from the tsunami." },
        { w: "procedure", p: "n.", c: "程序；步骤", s: "We practise earthquake safety procedures twice a year." },
        { w: "doubtful", p: "adj.", c: "怀疑的", s: "Her parents were doubtful at first, but soon believed her." },
        { w: "at large", p: "phr.", c: "整个；总体上", s: "Over 200 were injured in the disaster area at large." }
      ],
      sentences: [
        { en: "Only 5 students suffered slight injuries, despite the current figures of 7 killed and over 200 injured in the disaster area at large.", type: "对比 + despite 让步", note: "以全校零重伤对比灾区整体伤亡，凸显避险教育成效。", cn: "仅有 5 名学生受轻伤，而灾区总体已有 7 人遇难、200 余人受伤。" },
        { en: "Sabrina was frightened, but she soon kept her head.", type: "转折并列", note: "先承认恐惧再突出冷静，使人物真实可信。", cn: "Sabrina 很害怕，但很快镇定下来。" },
        { en: "The moment the sea began to pull back from the beach, Sabrina realised something was wrong.", type: "the moment 引导时间状语从句", note: "The moment ... 意为“一……就……”，引导时间状语从句；realised 后接省略 that 的宾语从句。", cn: "海水刚一反常退去，Sabrina 就意识到不对劲。" },
        { en: "To her great relief, her warning was taken seriously and about 100 people reached safety before the wave arrived.", type: "并列谓语 + 时间状语从句", note: "To one's great relief 令某人大大松口气的是；and 连接两个并列谓语；before 引导时间状语从句。", cn: "令她大为欣慰的是，她的警告被认真对待，约 100 人在海浪到来前撤到了安全地带。" }
      ],
      structure: [
        { label: "新闻一 · 导语", text: "Falmont 地震：476 名学生与 36 名教师安全脱险，仅 5 人轻伤" },
        { label: "新闻一 · 经过", text: "Alice Brown 老师授课时学生迅速躲桌下护头；震停后有序撤离、点名、安抚" },
        { label: "新闻一 · 引语", text: "“We practise earthquake safety procedures twice a year...”" },
        { label: "新闻二 · 导语", text: "海底地震引发海啸，Goldshore Beach 零死亡，10 岁 Sabrina 助约 100 人脱险" },
        { label: "新闻二 · 经过", text: "发现潮水反常退去 → 联想地理课所学 → 警告父母并说服安全员 → 及时疏散" }
      ],
      logic: ["On 17 March", "when the floor began to shake", "At the same time", "The moment", "Within one minute", "On 20 December", "until", "However", "To her great relief", "just before"],
      questions: [
        { level: "理解", q: "What did Miss Brown's students do the moment the floor began to shake?", hint: "按动作顺序提取 3 个动词短语。" },
        { level: "分析", q: "What made Sabrina realize a tsunami was coming?", hint: "把海水异常现象与 Geography lesson 联系起来。" },
        { level: "评价", q: "What common factors helped people survive in both reports?", hint: "归纳 preparation / knowledge / calm / quick action。" },
        { level: "创造", q: "Write a 5-step English \"Earthquake Safety Card\" for your classroom.", hint: "用祈使句，按室内—撤离—集合顺序。" }
      ],
      tasks: [
        { level: "基础", text: "完成两篇新闻的 5W1H 对比表与共同点归纳。" },
        { level: "提升", text: "写 100 词短文 \"What I learned from two survival stories\"。" },
        { level: "挑战", text: "以校广播员身份写 80 词英文应急广播稿（地震或海啸任选其一）。" }
      ],
      cloze: {
        text: "On 17 March, the floor began to shake during Alice Brown's class. Her students hid under their desks at once, {{1}} was exactly what they had practised twice a year. {{2}} the shaking stopped, they left the building in an orderly line, and Alice did a roll call to check {{3}} everyone was safe. Only five students suffered slight injuries. Twelve days later, ten-year-old Sabrina saw the sea pull back strangely from Goldshore Beach. She remembered {{4}} she had learned in her geography lesson and warned {{5}} parents. {{6}} they were doubtful at first, she kept calm and insisted until the safety officer acted. {{7}} her great relief, about 100 people escaped before the tsunami hit, {{8}} was a remarkable achievement for a young girl. {{9}} story proves that preparation and a clear head can save lives.",
        answers: ["which", "When|After", "whether|if", "what", "her", "Although|Though|While", "To", "which", "Her|This"],
        hints: ["关系代词，引导非限制性定语从句，指代躲桌下这一动作", "连词，引导时间状语从句：震动停止后", "连接词，引导 check 后的宾语从句：是否", "连接代词，引导 remembered 后的宾语从句，作 learned 的宾语", "物主代词，指代 Sabrina 的父母", "让步连词，译作“尽管；虽然”", "介词，固定搭配 to one's great relief", "关系代词，引导非限制性定语从句，指代前面整句", "物主/指示代词，指代 Sabrina 的故事"]
      }
    },
    {
      id: "b3u3", book: "必修第三册", unit: "Unit 3",
      title: "The Internet: a world without frontiers",
      cnTitle: "互联网：一个没有国界的世界",
      genre: "议论文", theme: "人与社会 · 互联网利弊与数字责任",
      words: 450, minutes: 10,
      lead: "从信息获取、生活便利、维系社会关系三方面论述互联网优势，并辩证提醒安全与责任。",
      preQuestions: [
        "What do you often do on the Internet?",
        "What effects do you think the Internet has on your life?",
        "What would your day look like if the Internet suddenly stopped working?"
      ],
      background: "典型议论文：总起（Para1）→ 分论三点（Para2–4）→ 让步转折（Para5）→ 点题收束；善用举例与 No wonder 等评价表达。",
      strategy: "用“优势—风险—态度”三栏梳理；特别关注 However, while... 引导的辩证转折，训练批判性思维。",
      vocab: [
        { w: "frontier", p: "n.", c: "边界；前沿", s: "a world without frontiers" },
        { w: "reach beyond", p: "phr.", c: "延伸到……之外", s: "the Internet enables people to reach beyond their villages" },
        { w: "access to", p: "phr.", c: "获取……的渠道", s: "with access to the Internet come some truly life-changing advantages" },
        { w: "at one's fingertips", p: "idiom", c: "触手可及", s: "the world's knowledge is all at our fingertips" },
        { w: "e-commerce", p: "n.", c: "电子商务", s: "all sorts of goods and services provided by electronic commerce, more commonly known as e-commerce" },
        { w: "physical distance", p: "phr.", c: "物理距离", s: "physical distance no longer gets in the way" },
        { w: "instant message", p: "n.", c: "即时消息", s: "An instant message, a group chat, a video call..." },
        { w: "be aware of", p: "phr.", c: "意识到", s: "we must be aware of these problems" },
        { w: "responsibly", p: "adv.", c: "负责任地", s: "be careful to use the Internet properly and responsibly" },
        { w: "search engine", p: "n.", c: "搜索引擎", s: "A search engine gives answers within seconds." },
        { w: "mobile payment", p: "n.", c: "移动支付", s: "Mobile payment has changed how we shop." },
        { w: "instant", p: "adj.", c: "即时的", s: "Instant messages keep friends connected across the world." },
        { w: "click", p: "n./v.", c: "点击", s: "With the click of a mouse, the whole world is at our fingertips." },
        { w: "community", p: "n.", c: "社群；社区", s: "Online communities bring people with shared interests together." },
        { w: "misinformation", p: "n.", c: "虚假信息", s: "We should be aware of misinformation online." }
      ],
      sentences: [
        { en: "No wonder the Internet has now become the first place that the majority of people turn to for information.", type: "No wonder + 定语从句", note: "No wonder 承接前文举例作总结；that 引导定语从句修饰 the first place。", cn: "难怪互联网如今已成为大多数人获取信息的首选之地。" },
        { en: "However, while the Internet brings many valuable advantages, being connected has its problems.", type: "while 让步 + 动名词作主语", note: "while 表“尽管”，引出辩证段；being connected 作主语。", cn: "然而，尽管互联网带来诸多宝贵优势，保持在线也有其问题。" },
        { en: "Gone are the days when we had to queue in banks or carry cash everywhere.", type: "完全倒装 + 定语从句", note: "Gone are the days 为表语前置的完全倒装；when 引导定语从句修饰 the days。", cn: "去银行排队、随身带现金的日子一去不返了。" },
        { en: "No matter where we are, we can stay in touch with the people who matter most to us.", type: "让步状语从句 + 定语从句", note: "No matter where ... 引导让步状语从句；who 引导定语从句修饰 the people。", cn: "无论身在何处，我们都能与最重要的人保持联系。" }
      ],
      structure: [
        { label: "Para 1 总起", text: "互联网连接全球、打破乡村阻隔，带来改变生活的优势" },
        { label: "Para 2 优势一", text: "信息获取快捷：搜索引擎 vs 图书馆找书" },
        { label: "Para 3 优势二", text: "生活便利（e-commerce）：外卖、比价、打车、旅行、移动支付" },
        { label: "Para 4 优势三", text: "维系社会联系：即时通讯、群组、视频、兴趣社群" },
        { label: "Para 5 转折与倡议", text: "须警惕问题、负责任使用，方能成为“ discovery, wonder and inspiration”之地" }
      ],
      logic: ["One of the greatest advantages", "With the click of a mouse", "No wonder", "The Internet has also", "Gone are the days", "Above all else", "No matter where we are", "However, while...", "Only in this way"],
      questions: [
        { level: "理解", q: "List three advantages of the Internet with one example for each.", hint: "对应 Para 2、3、4 各找一例。" },
        { level: "分析", q: "How does Para 5 change the tone of the argument? Why is it necessary?", hint: "从“单边赞美”到“辩证审视”，体现论证严密性。" },
        { level: "评价", q: "Do you think the Internet really makes the world \"without frontiers\"? Why or why not?", hint: "可联系数字鸿沟、算法茧房、信息安全等现实问题。" },
        { level: "创造", q: "Write a 4-rule \"Responsible Digital Citizen Charter\" for your class.", hint: "用祈使句或 must/should，覆盖隐私、友善、辨伪、时长。" }
      ],
      tasks: [
        { level: "基础", text: "完成“优势 / 例证 / 风险”三栏论证结构图。" },
        { level: "提升", text: "写 100 词短文 \"The Internet in my daily life\"，须包含一句辩证转折。" },
        { level: "挑战", text: "小组辩论 3 分钟：\"Does the Internet bring us closer or farther apart?\"" }
      ],
      cloze: {
        text: "The Internet is {{1}} world without frontiers, {{2}} connects people across the globe. {{3}} the click of a mouse, we can get access {{4}} vast amounts of information, {{5}} is why it has become the first place {{6}} most people turn to for answers. It also makes daily life far more convenient: we can order food, compare prices and pay {{7}} our phones. {{8}} all else, it keeps us connected with friends and family {{9}} live far away. However, being online has its problems, so we must use it responsibly.",
        answers: ["a", "which", "With", "to", "which", "that|where", "on|via|with", "Above", "who|that"],
        hints: ["不定冠词，a world without frontiers 一个没有国界的世界", "关系代词，引导非限制性定语从句，指代 The Internet", "介词，固定搭配 with the click of a mouse 只需点击鼠标", "介词，固定搭配 get access to 得以使用/获取", "关系代词，引导非限制性定语从句，指代前面整句", "关系词，引导定语从句修饰 the first place（作 turn to 的宾语）", "介词，表示“通过手机支付”", "固定表达 above all else 最重要的是", "关系代词，作主语，修饰 friends and family"]
      }
    },
    {
      id: "b3u4", book: "必修第三册", unit: "Unit 4",
      title: "Chinese scientist wins 2015 Nobel Prize",
      cnTitle: "中国科学家获 2015 年诺贝尔奖",
      genre: "人物新闻报道", theme: "人与社会 · 科学精神与文化自信",
      words: 460, minutes: 11,
      lead: "报道屠呦呦发现青蒿素、获 2015 年诺贝尔奖的历程，展现坚守、创新与中医药智慧。",
      preQuestions: [
        "What do you know about the Nobel Prize?",
        "What important scientific discoveries in history have you heard about?",
        "Why do you think some scientific discoveries take many years and repeated failures?"
      ],
      background: "人物新闻以时间顺序（chronological order）推进，用精确年份、失败次数与细节（190 failures / household water containers / volunteered to test）塑造科学家人格。",
      strategy: "绘制时间线（1930 → 1951–55 → 1969 → 190 failures → 1971.10.4 → 1972.11 → 2015），体会“以事实见精神”。",
      vocab: [
        { w: "award", p: "v.", c: "授予；颁发", s: "awarded for her contribution to the fight against malaria" },
        { w: "malaria", p: "n.", c: "疟疾", s: "malaria patients all over the world" },
        { w: "acquire", p: "v.", c: "获得（知识/技能）", s: "acquiring a broad knowledge of both traditional Chinese medicine and Western medicine" },
        { w: "extract", p: "n./v.", c: "提取物；提取", s: "made hundreds of extracts from different herbs" },
        { w: "refer to", p: "phr.", c: "查阅；参考", s: "Tu referred to the ancient books of traditional Chinese medicine again" },
        { w: "redesign", p: "v.", c: "重新设计", s: "Tu redesigned the experiments and tried extracting the herb at a low temperature" },
        { w: "trial and error", p: "phr.", c: "反复试验；试错", s: "through trial and error, they successfully discovered qinghaosu" },
        { w: "pay off", p: "phr.", c: "取得成功；得到回报", s: "The efforts of Tu and her team finally paid off." },
        { w: "the treasure house of traditional Chinese medicine", p: "phr.", c: "中医药宝库", s: "further explore the treasure house of traditional Chinese medicine" },
        { w: "artemisinin", p: "n.", c: "青蒿素", s: "The discovery of artemisinin saved millions of lives." },
        { w: "Nobel Prize", p: "n.", c: "诺贝尔奖", s: "Tu Youyou won the 2015 Nobel Prize in Physiology or Medicine." },
        { w: "ancient", p: "adj.", c: "古代的；古老的", s: "She drew inspiration from an ancient medical book." },
        { w: "container", p: "n.", c: "容器", s: "The team used household water containers for extraction." },
        { w: "volunteer", p: "v.", c: "自愿（做）", s: "Team members volunteered to test the extract on themselves." },
        { w: "persistence", p: "n.", c: "坚持不懈", s: "Their persistence finally paid off." }
      ],
      sentences: [
        { en: "Born in 1930, in Ningbo, Zhejiang Province, Tu studied medicine at university in Beijing between 1951 and 1955.", type: "过去分词作状语", note: "Born in... 作时间/背景状语，是人物报道常见开篇句式。", cn: "屠呦呦 1930 年生于浙江宁波，1951 至 1955 年在北京大学学习医学。" },
        { en: "Even with large amounts of qinghao extract produced, however, they still faced another problem.", type: "with 复合结构 + 转折", note: "Even with... however 强化“攻克一关又遇一关”的科研艰难。", cn: "然而，即便已提取出大量青蒿提取物，他们仍面临另一个难题。" },
        { en: "After graduation, she worked at the Academy of Traditional Chinese Medicine in Beijing, where she studied both Western medicine and TCM.", type: "非限制性定语从句", note: "where 引导非限制性定语从句，修饰地点名词；both ... and ... 连接两个并列宾语。", cn: "毕业后，她在北京中医研究院工作，同时钻研西医与中医。" },
        { en: "Even with large amounts of qinghao extract produced, however, they still faced another problem: how to test its safety quickly.", type: "让步状语 + 疑问词 + 不定式", note: "Even with ... 表让步；how to test ... 为“疑问词 + 不定式”结构作同位语，解释 problem。", cn: "然而，即便已提取出大量青蒿提取物，他们仍面临另一难题：如何快速验证其安全性。" }
      ],
      structure: [
        { label: "Para 1 导语", text: "首位获诺奖的中国本土女科学家；青蒿素显著提升疟疾患者生存率" },
        { label: "Para 2 生平教育", text: "1930 宁波出生；兼通中医与西医" },
        { label: "Para 3 立项攻关", text: "1969 带队；2,000 余古方、数百提取物、190 次失败后转向古籍" },
        { label: "Para 4 低温突破", text: "受 1,600 年前古籍启发，1971.10.4 低温提取成功" },
        { label: "Para 5 条件与坚持", text: "缺乏设备，用家用容器，昼夜工作、健康受损也不放弃" },
        { label: "Para 6 以身试药", text: "为加快与安全验证，团队自愿先试" },
        { label: "Para 7 成果与寄语", text: "1972.11 发现青蒿素、惠及 2 亿患者；2015 诺奖；寄语青年探索中医药宝库" }
      ],
      logic: ["Thanks to", "Born in", "After graduation", "In the 1960s", "When they failed", "Inspired by", "Even with... however", "When there was no", "Even with... still", "In November 1972", "More than 40 years after"],
      questions: [
        { level: "理解", q: "What inspired Tu to redesign the extraction at a low temperature?", hint: "Para 4 中 an over 1,600-year-old text。" },
        { level: "分析", q: "What qualities of Tu and her team can you infer from the numbers and details?", hint: "从 190 failures、household water containers、volunteered to test 推断。" },
        { level: "评价", q: "Why is this story also about \"cultural confidence\"?", hint: "联系古代医籍与现代科学发现的关系。" },
        { level: "创造", q: "Write a 70-word award citation for a scientist you admire.", hint: "模仿新闻导语：贡献 + 影响 + 一句评价。" }
      ],
      tasks: [
        { level: "基础", text: "按年份绘制屠呦呦科研时间线，标注至少 6 个关键节点。" },
        { level: "提升", text: "写 100 词短文 \"What I learned from Tu Youyou\"，用 2 个具体细节支撑观点。" },
        { level: "挑战", text: "以 \"A scientist who changed my view\" 为题做 2 分钟英文演讲稿。" }
      ],
      cloze: {
        text: "Tu Youyou, {{1}} was born in Ningbo in 1930, is the first Chinese scientist {{2}} won a Nobel Prize for her discovery of artemisinin. In 1969 she led a team {{3}} task was to find a cure for malaria. They made hundreds of extracts, {{4}} the first 190 all failed. Inspired by an ancient medical book, Tu redesigned the extraction method {{5}} used a low temperature. {{6}} there was no proper equipment, {{7}} team had to use household water containers and worked day and night. To speed up the safety test, the members volunteered to try {{8}} on themselves {{9}} giving it to patients. Their persistence finally paid off, and millions of lives have been saved.",
        answers: ["who", "that|who", "whose", "but|yet", "that|which", "Although|Though|While", "the", "it", "before"],
        hints: ["关系代词，引导非限制性定语从句，指人且作主语", "关系代词，作主语，修饰有序数词 the first 限定的 scientist", "关系代词，表所属，修饰 task（团队的任务）", "转折连词，连接“数百种提取物”与“前190次均失败”", "关系代词，作主语，修饰 the extraction method", "让步连词，译作“尽管；虽然”", "定冠词，特指前文提到的 team", "代词，指代 qinghao extract，作 try 的宾语", "介词，在给病人使用之前先亲身试验"]
      }
    }
  ]
};
