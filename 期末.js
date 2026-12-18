/* ===================== 电影数据 ===================== */
const movies = [
  {
    id: "frozen",
    emoji: "❄️",
    title: "冰雪奇缘",
    en: "Frozen",
    year: 2013,
    runtime: "102 分钟",
    category: "fairy",
    categoryName: "冰雪童话",
    score: 8.4,
    gradient: "linear-gradient(135deg, #a3c8ef 0%, #b9a6e0 45%, #eab4d2 100%)",
    brief: "一场冰封魔法，让两颗姐妹心重新靠近。",
    plot: "阿伦黛尔王国的长公主艾莎天生拥有冰雪魔法，却因无法控制这份力量而被恐惧束缚。加冕典礼上意外失控，整个王国陷入永冬。妹妹安娜与冰贩子克里斯托夫、驯鹿斯温和雪人雪宝一同踏上寻找姐姐的旅程。当爱成为化解坚冰的唯一钥匙，艾莎终于学会接纳自己——真正的魔法不是隐藏，而是相信。",
    highlights: [
      { title: "姐妹情的核心", desc: "影片把童话里的“真爱之吻”改写为姐妹之间的爱，主题更现代。" },
      { title: "《Let It Go》名场面", desc: "艾莎登上雪山、建起冰晶宫殿的整段演唱，是迪士尼音乐动画的代表作。" },
      { title: "角色弧光完整", desc: "艾莎从压抑到释怀，安娜从依赖到勇敢，两人的成长形成镜像对照。" }
    ],
    quote: { text: "“爱就是把别人看得比自己更重要。”", from: "—— 艾莎" },
    characters: [
      { emoji: "👑", name: "艾莎", en: "Elsa", role: "长公主 · 冰雪魔法", img: "图片/光影迪士尼-图片素材/01_冰雪奇缘/艾莎.jpg", desc: "表面冷静克制，内心温柔而孤独。天生能操控冰雪，却因害怕伤到妹妹而长期压抑自我，最终学会与力量和解。" },
      { emoji: "🌻", name: "安娜", en: "Anna", role: "妹妹 · 勇气担当", img: "图片/光影迪士尼-图片素材/01_冰雪奇缘/安娜.jpg", desc: "活泼、话多、行动力强。她不怕挫折，一次次主动出发去寻找姐姐，是整部影片最坚定的那束暖光。" },
      { emoji: "🛷", name: "克里斯托夫", en: "Kristoff", role: "冰贩子 · 同行伙伴", img: "图片/光影迪士尼-图片素材/01_冰雪奇缘/克里斯托夫.jpg", desc: "憨厚实在的山地少年，和驯鹿斯温一起生活。嘴上不擅表达，但关键时刻从不退缩。" },
      { emoji: "⛄", name: "雪宝", en: "Olaf", role: "雪人 · 快乐担当", img: "图片/光影迪士尼-图片素材/01_冰雪奇缘/雪宝.jpg", fit: "contain", desc: "被魔法造出的小雪人，天真又幽默。他向往夏天，用一句“有些人值得为之融化”打动了无数观众。" },
      { emoji: "🦌", name: "斯温", en: "Sven", role: "驯鹿 · 忠实搭档", img: "图片/光影迪士尼-图片素材/01_冰雪奇缘/斯温.png", fit: "contain", desc: "克里斯托夫的驯鹿伙伴，不会说话却表情丰富，是队伍里最可靠的运输担当。" },
      { emoji: "🤵", name: "汉斯", en: "Hans", role: "南方王子 · 反派", img: "图片/光影迪士尼-图片素材/01_冰雪奇缘/汉斯.jpg", desc: "登场时风度翩翩、善解人意，实则为夺取王位步步算计，是影片最典型的伪善型反派。" }
    ]
  },
  {
    id: "lionking",
    emoji: "🦁",
    title: "狮子王",
    en: "The Lion King",
    year: 1994,
    runtime: "88 分钟",
    category: "adventure",
    categoryName: "冒险成长",
    score: 9.1,
    gradient: "linear-gradient(135deg, #f2b45c 0%, #e08a52 48%, #c9614f 100%)",
    brief: "从逃跑到归来，一只小狮子学会担起自己的名字。",
    plot: "荣耀国的国王木法沙将刚出生的小狮子辛巴展示给万兽，而弟弟刀疤心怀怨恨。一场峡谷阴谋夺走木法沙的生命，辛巴负疚逃离，在远方与丁满、彭彭过着“无所事事”的悠闲日子。多年后，儿时玩伴娜娜出现，在父亲灵魂的提醒下，辛巴终于回到荣耀石，直面过去，接过王位。",
    highlights: [
      { title: "开场“Circle of Life”", desc: "万兽朝拜、阳光点亮荣耀石的镜头语言，几乎是动画开场的教科书。" },
      { title: "父亲之死的重量", desc: "辛巴的自责与逃避真实得惊人，让成长主题有了疼痛的底色。" },
      { title: "哈库拉玛塔塔", desc: "丁满与彭彭用“无忧无虑”哲学接住了辛巴，也贡献了全片最轻快的段落。" }
    ],
    quote: { text: "“过去是会痛的，但你可以选择逃避，也可以选择从中学习。”", from: "—— 辛巴" },
    characters: [
      { emoji: "🦁", name: "辛巴", en: "Simba", img: "图片/光影迪士尼-图片素材/02_狮子王/辛巴.png", fit: "contain", role: "主角 · 王位继承人", desc: "小时候好奇又莽撞，成年后要学会面对内疚。他的成长线就是整部电影的骨架。" },
      { emoji: "👑", name: "木法沙", en: "Mufasa", img: "图片/光影迪士尼-图片素材/02_狮子王/木法沙.png", fit: "contain", role: "国王 · 父亲", desc: "威严而慈爱，教给辛巴“勇敢不等于找麻烦”。他的死亡是全片最重要的转折。" },
      { emoji: "🖤", name: "刀疤", en: "Scar", img: "图片/光影迪士尼-图片素材/02_狮子王/刀疤.png", fit: "contain", role: "反派 · 叔叔", desc: "野心勃勃又擅长挑拨，用优雅的嗓音做着最阴狠的事，是迪士尼最经典的反派之一。" },
      { emoji: "🐾", name: "娜娜", en: "Nala", img: "图片/光影迪士尼-图片素材/02_狮子王/娜娜.png", fit: "contain", role: "青梅竹马 · 战友", desc: "勇敢果断，长大后的她主动离开领地寻找帮助，成了把辛巴拉回故乡的关键人物。" },
      { emoji: "🦫", name: "丁满", en: "Timon", img: "图片/光影迪士尼-图片素材/02_狮子王/丁满.png", fit: "contain", role: "伙伴 · 话多机灵", desc: "一只精明的丛林小动物，嘴快心软，口头禅是“哈库拉玛塔塔”。" },
      { emoji: "🐗", name: "彭彭", en: "Pumbaa", img: "图片/光影迪士尼-图片素材/02_狮子王/彭彭.png", fit: "contain", role: "伙伴 · 憨厚暖男", desc: "体型大、脾气好，笑点密集，和丁满组成了全片最讨喜的搭档组合。" }
    ]
  },
  {
    id: "soul",
    emoji: "🎷",
    title: "心灵奇旅",
    en: "Soul",
    year: 2020,
    runtime: "100 分钟",
    category: "music",
    categoryName: "音乐歌舞",
    score: 8.7,
    gradient: "linear-gradient(135deg, #5b7fd6 0%, #8f6bd8 48%, #e8a0c8 100%)",
    brief: "一位爵士钢琴手，用一场意外找到了活着的意义。",
    plot: "纽约的中学音乐老师乔·加德纳教了半辈子琴，终于等来梦寐以求的爵士乐演出机会，却在演出当天意外坠入下水道，灵魂来到“生之来处”。在那里他遇见了待了上千年、怎么都不肯投胎的灵魂22号，两人阴差阳错回到人间，乔借着一具不属于自己的身体重新走过再熟悉不过的街道，才发现那些被忽略的日常——一片落叶、一口披萨、地铁里的一段歌声——本来就是生命的答案。最后，他把那张通往梦想的门票让给了22号。",
    highlights: [
      { title: "爵士乐的真实质感", desc: "片中钢琴段落由爵士乐手实际演奏录音，音乐本身就是叙事的一部分。" },
      { title: "大命题的轻表达", desc: "“人为什么活着”这种哲思，被一片落叶和一颗糖果讲明白了。" },
      { title: "双主角互补", desc: "乔执着于目标，22号抗拒开始，两个人的错位正好互相成全。" }
    ],
    quote: { text: "“我不想死，我才刚刚找到自己的人生。”", from: "—— 乔·加德纳" },
    characters: [
      { emoji: "🎷", name: "乔·加德纳", en: "Joe Gardner", img: "图片/光影迪士尼-图片素材/03_心灵奇旅/乔·加德纳.jpg", role: "主角 · 爵士钢琴手", desc: "技术扎实却总差一个机会的中年音乐老师。他以为人生价值只在成功那一刻，最后学会了享受过程本身。" },
      { emoji: "✨", name: "22号", en: "Twenty-Two", img: "图片/光影迪士尼-图片素材/03_心灵奇旅/22号.jpg", role: "关键角色 · 不愿投胎的灵魂", desc: "在生之来处待了上千年，试遍所有领域都提不起兴趣，透过乔的眼睛第一次尝到活着的滋味。" },
      { emoji: "🎺", name: "多萝西娅", en: "Dorothea Williams", img: "图片/光影迪士尼-图片素材/03_心灵奇旅/多萝西娅.jpg", role: "配角 · 乐队领队", desc: "干练果决的爵士音乐人，给了乔梦寐以求的演出机会，也是他心里最高的那把尺。" },
      { emoji: "💈", name: "迪兹", en: "Dez", img: "图片/光影迪士尼-图片素材/03_心灵奇旅/迪兹.jpg", role: "配角 · 理发师", desc: "社区理发店老板，一边剪发一边听人说话，是乔生活里最暖的一块拼图。" },
      { emoji: "👩", name: "莉芭", en: "Libba Gardner", img: "图片/光影迪士尼-图片素材/03_心灵奇旅/莉芭.jpg", role: "配角 · 乔的母亲", desc: "务实又操心，嘴上反对儿子搞音乐，其实只是怕他吃苦、怕他没饭吃。" },
      { emoji: "🎓", name: "科里", en: "Curley", img: "图片/光影迪士尼-图片素材/03_心灵奇旅/科里.jpg", role: "配角 · 老同学", desc: "多年不见的老同学，一通电话把乔推上了那次面试演出，是剧情里最关键的“推一把”。" }
    ]
  },
  {
    id: "stitch",
    emoji: "👽",
    title: "星际宝贝",
    en: "Lilo & Stitch",
    year: 2002,
    runtime: "85 分钟",
    category: "comedy",
    categoryName: "喜剧治愈",
    score: 8.4,
    gradient: "linear-gradient(135deg, #6fc8d8 0%, #8fb8e0 48%, #f0b48f 100%)",
    brief: "一只外星实验生物，被一个小女孩收养成了家人。",
    plot: "夏威夷的小姑娘莉萝性格古怪，在学校里不被接纳，和姐姐娜尼两人相依为命。为了让莉萝开心，姐姐带她去收容所领养了一只宠物，她给这只蓝色“小狗”取名史迪奇。可它其实是外星球第 626 号基因实验品，为了躲避追捕才逃到地球。两个同样孤独、同样被当成“麻烦”的生命碰到一起，在冲浪板、草裙舞和猫王的老歌里，慢慢长出了自己的家。",
    highlights: [
      { title: "水彩背景的夏威夷", desc: "全片用手绘水彩画热带海岛，是迪士尼二维动画里最独特的一次尝试。" },
      { title: "“Ohana”的含义", desc: "“Ohana 就是家人，家人永远不会被遗弃或被忘记”，这句话撑起了整部电影。" },
      { title: "唯一无公主的迪士尼", desc: "没有公主、没有王子，讲的是姐妹、孤独与归属，主题反而更贴近现实。" }
    ],
    quote: { text: "“Ohana 就是家人。家人永远不会被遗弃，也不会被忘记。”", from: "—— 莉萝" },
    characters: [
      { emoji: "👧", name: "莉萝", en: "Lilo Pelekai", img: "图片/光影迪士尼-图片素材/04_星际宝贝/莉萝.png", role: "主角 · 夏威夷小女孩", desc: "古灵精怪、不合群，用自己的方式坚持着相信。她给了史迪奇一个家，也治愈了自己。" },
      { emoji: "👽", name: "史迪奇", en: "Stitch", img: "图片/光影迪士尼-图片素材/04_星际宝贝/史迪奇.png", fit: "contain", role: "主角 · 626 号实验品", desc: "被设计成只会破坏的生物，脾气暴、破坏力强，最后学到的却是一件程序里没有的东西——爱。" },
      { emoji: "👩", name: "娜尼", en: "Nani Pelekai", img: "图片/光影迪士尼-图片素材/04_星际宝贝/娜尼.png", role: "配角 · 姐姐兼监护人", desc: "父母离世后独自抚养妹妹，一边打工一边硬撑，是全片最沉的那条线。" },
      { emoji: "🎸", name: "大卫", en: "David Kawena", img: "图片/光影迪士尼-图片素材/04_星际宝贝/大卫.jpg", role: "配角 · 冲浪伙伴", desc: "憨厚又热心的邻居男孩，会冲浪、会跳舞，是娜尼身边最稳定的支撑。" },
      { emoji: "🧪", name: "强霸博士", en: "Dr. Jumba", img: "图片/光影迪士尼-图片素材/04_星际宝贝/强霸博士.png", fit: "contain", role: "配角 · 疯狂科学家", desc: "史迪奇的创造者，负责追捕却总有笑点，一口奇怪口音是全片喜剧来源。" },
      { emoji: "🛸", name: "咕咕舰长", en: "Captain Gantu", img: "图片/光影迪士尼-图片素材/04_星际宝贝/咕咕舰长.png", fit: "contain", role: "反派 · 外星舰长", desc: "体型巨大的追捕者，任务失败就暴跳如雷，气势和倒霉程度成反比。" }
    ]
  },
  {
    id: "toystory",
    emoji: "🤠",
    title: "玩具总动员",
    en: "Toy Story",
    year: 1995,
    runtime: "81 分钟",
    category: "comedy",
    categoryName: "喜剧治愈",
    score: 8.5,
    gradient: "linear-gradient(135deg, #7fc8e8 0%, #a8c8e8 45%, #f2c96a 100%)",
    brief: "当新玩具进门，旧玩具学会了不嫉妒。",
    plot: "安迪最喜欢的玩具是牛仔胡迪，直到生日会上出现的太空人巴斯光年抢走了所有风头。胡迪的嫉妒让他设计“意外”，却把两人一起困在了邻居家。在逃离的路上，巴斯发现自己不过是量产玩具、无法真的起飞，一度崩溃。胡迪最终说出“你是我的好朋友”，两人才一起赶上搬家的车。",
    highlights: [
      { title: "第一部全 CG 长篇动画", desc: "1995 年上映，CG 动画史上的里程碑，技术意义重大。" },
      { title: "“我不是真的能飞”", desc: "巴斯发现真相后坐在楼梯上的那段沉默，是全片最动人的一刻。" },
      { title: "玩具视角叙事", desc: "用玩具的眼睛看人类世界，孩子气又温柔，成年观众也看得进去。" }
    ],
    quote: { text: "“飞向宇宙，浩瀚无垠！”", from: "—— 巴斯光年" },
    characters: [
      { emoji: "🤠", name: "胡迪", en: "Woody", img: "图片/光影迪士尼-图片素材/05_玩具总动员/胡迪.png", fit: "contain", role: "主角 · 牛仔玩偶", desc: "安迪最喜欢的旧玩具，责任心强却爱争宠，整部影片的成长就是学会分享“被爱”。" },
      { emoji: "🚀", name: "巴斯光年", en: "Buzz Lightyear", img: "图片/光影迪士尼-图片素材/05_玩具总动员/巴斯光年.png", fit: "contain", role: "主角 · 太空人玩具", desc: "一度真以为自己能飞、能拯救宇宙，认清真相后才明白当玩具也是一种使命。" },
      { emoji: "👢", name: "杰西", en: "Jessie", img: "图片/光影迪士尼-图片素材/05_玩具总动员/杰西.png", fit: "contain", role: "重要配角 · 牛仔女孩", desc: "热情外放、胆子大，第二部里她“被遗忘”的经历让整个系列变得更厚重。" },
      { emoji: "🦖", name: "抱抱龙", en: "Rex", img: "图片/光影迪士尼-图片素材/05_玩具总动员/抱抱龙.png", fit: "contain", role: "配角 · 恐龙玩偶", desc: "神经质的恐龙，总担心自己不够吓人，是紧张氛围的搞笑来源。" },
      { emoji: "🐷", name: "火腿猪", en: "Hamm", img: "图片/光影迪士尼-图片素材/05_玩具总动员/火腿猪.png", fit: "contain", role: "配角 · 存钱罐", desc: "话痨加毒舌担当，动不动就来一句冷静的吐槽。" },
      { emoji: "🐶", name: "弹簧狗", en: "Slinky Dog", img: "图片/光影迪士尼-图片素材/05_玩具总动员/弹簧狗.png", fit: "contain", role: "配角 · 弹簧玩具", desc: "尾巴能拉长的小狗，性格温和忠诚，是最早支持胡迪的那批玩具之一。" }
    ]
  },
  {
    id: "beauty",
    emoji: "🌹",
    title: "美女与野兽",
    en: "Beauty and the Beast",
    year: 1991,
    runtime: "84 分钟",
    category: "fairy",
    categoryName: "冰雪童话",
    score: 8.5,
    gradient: "linear-gradient(135deg, #d9a3c4 0%, #b48fd8 50%, #8f7bd1 100%)",
    brief: "爱不是看脸，是看见对方心里那个还愿意温柔的人。",
    plot: "小镇少女贝儿爱读书、不合群。父亲误闯野兽的城堡被囚，贝儿自愿留下交换父亲的自由。城堡里的烛台、茶壶都被施了魔法，只有野兽学会爱人、且被爱，才能解除诅咒。与此同时，自恋的猎人加斯顿一直纠缠贝儿，甚至煽动全镇去攻打城堡。",
    highlights: [
      { title: "《Be Our Guest》", desc: "餐具集体起舞的段落，是迪士尼歌舞动画里最具想象力的场面之一。" },
      { title: "“她看见的是我”", desc: "贝儿在图书馆为野兽读书的一段，是情感转折最关键的场景。" },
      { title: "反派加斯顿", desc: "用“肌肉与自我”当笑点的反派，把自负写得又可笑又危险。" }
    ],
    quote: { text: "“我们越长大，越需要有人告诉我们，爱可以不用讲条件。”", from: "—— 贝儿与野兽" },
    characters: [
      { emoji: "📚", name: "贝儿", en: "Belle", img: "图片/光影迪士尼-图片素材/06_美女与野兽/贝儿.png", fit: "contain", role: "主角 · 爱读书的少女", desc: "独立、好奇、不随大流。她不看外表，也不怕在众人面前做自己。" },
      { emoji: "🐻", name: "野兽", en: "Beast", img: "图片/光影迪士尼-图片素材/06_美女与野兽/野兽.png", fit: "contain", role: "男主 · 被诅咒的王子", desc: "外表凶猛、内心柔软。脾气背后是长年的自卑，一旦被善待就会显露温柔。" },
      { emoji: "💪", name: "加斯顿", en: "Gaston", img: "图片/光影迪士尼-图片素材/06_美女与野兽/加斯顿.png", fit: "contain", role: "反派 · 小镇猎人", desc: "被全镇吹捧得自负到极点，把贝儿的拒绝当成侮辱，最终走向掠夺与攻击。" },
      { emoji: "🕯️", name: "卢米亚", en: "Lumiere", img: "图片/光影迪士尼-图片素材/06_美女与野兽/卢米亚.png", fit: "contain", role: "烛台管家 · 外交官", desc: "热情洋溢的烛台，永远在安排饭局，是城堡里最乐观的一位。" },
      { emoji: "🫖", name: "茶壶太太", en: "Mrs. Potts", img: "图片/光影迪士尼-图片素材/06_美女与野兽/茶壶太太.png", fit: "contain", role: "茶壶 · 温柔长辈", desc: "像母亲一样照顾野兽，也照顾贝儿，声音温和，是城堡的定心丸。" },
      { emoji: "☕", name: "小茶杯奇奇", en: "Chip", img: "图片/光影迪士尼-图片素材/06_美女与野兽/小茶杯奇奇.png", fit: "contain", role: "茶杯 · 小可爱", desc: "活泼好问的小茶杯，被贝儿当成第一个朋友，贡献了大量萌点。" }
    ]
  },
  {
    id: "zootopia",
    emoji: "🐰",
    title: "疯狂动物城",
    en: "Zootopia",
    year: 2016,
    runtime: "108 分钟",
    category: "adventure",
    categoryName: "冒险成长",
    score: 9.2,
    gradient: "linear-gradient(135deg, #9fd8b8 0%, #7fc8d8 48%, #f0c98f 100%)",
    brief: "在这座城市，谁都能成为任何样子——前提是真的有机会。",
    plot: "兔子朱迪是动物城第一位兔子警官，被安排去当交通协管。为了证明自己，她主动接下寻找失踪动物的悬案，还以录音把狐狸尼克“绑”进队伍。两人在调查中逐步发现，案件背后是一场针对食肉动物的构陷与操控。最终朱迪与尼克直面偏见，也让这座“乌托邦”露出了需要修补的地方。",
    highlights: [
      { title: "城市系统设计", desc: "雨林、沙漠、冰川、鼠城分区设计精巧，本身就是一场世界观展示。" },
      { title: "“闪电”树懒", desc: "车管所一段的树懒出场，用最慢的节奏制造了全场最响的笑声。" },
      { title: "偏见议题", desc: "影片用动物世界映射现实成见，不止是萌，也给出了思考空间。" }
    ],
    quote: { text: "“任何人都可以成为任何样子。”", from: "—— 朱迪" },
    characters: [
      { emoji: "🐰", name: "朱迪", en: "Judy Hopps", img: "图片/光影迪士尼-图片素材/07_疯狂动物城/朱迪.png", fit: "contain", role: "主角 · 兔子警官", desc: "小个子、大能量。执行力强、爱较真，被质疑时从不低头，但也会为自己的偏见付出代价。" },
      { emoji: "🦊", name: "尼克", en: "Nick Wilde", img: "图片/光影迪士尼-图片素材/07_疯狂动物城/尼克.png", fit: "contain", role: "主角 · 狐狸骗子", desc: "嘴上滑、心里软。靠街头智慧活得体面，直到被朱迪的真诚一点点松动。" },
      { emoji: "🐃", name: "牛局长", en: "Chief Bogo", img: "图片/光影迪士尼-图片素材/07_疯狂动物城/牛局长.png", fit: "contain", role: "上司 · 牛警官", desc: "严厉不近人情，把朱迪当摆设，后来也用行动认可了她的实力。" },
      { emoji: "🦥", name: "闪电", en: "Flash", img: "图片/光影迪士尼-图片素材/07_疯狂动物城/闪电.png", role: "配角 · 树懒", desc: "动作慢到让人抓狂的车管所员工，是影片最著名的喜剧角色。" },
      { emoji: "🐑", name: "羊副市长", en: "Bellwether", img: "图片/光影迪士尼-图片素材/07_疯狂动物城/羊副市长.png", fit: "contain", role: "反派 · 副市长", desc: "表面温和勤恳的羊，实为借机操控局势的幕后推手，反派设定相当反套路。" },
      { emoji: "🦌", name: "狮市长", en: "Mayor Lionheart", img: "图片/光影迪士尼-图片素材/07_疯狂动物城/狮市长.png", fit: "contain", role: "配角 · 市长", desc: "高调讲“和谐”的市长，私下藏着难言之隐，是城市真相的入口人物。" }
    ]
  },
  {
    id: "cinderella",
    emoji: "👠",
    title: "灰姑娘",
    en: "Cinderella",
    year: 1950,
    runtime: "74 分钟",
    category: "fairy",
    categoryName: "冰雪童话",
    score: 8.0,
    gradient: "linear-gradient(135deg, #cfc0ea 0%, #e0b4d8 48%, #f2d8e6 100%)",
    brief: "善良不是软弱，是仍愿意相信美好的那种力量。",
    plot: "辛德瑞拉失去母亲后，父亲再娶，继母与两个继姐妹把她当成仆人。王宫舞会的邀请送到家里，继母却撕碎她的裙子、禁止她出席。仙女教母出现，用南瓜、老鼠与魔法为她变出马车与长裙，并叮嘱午夜前必须离开。慌乱中她只留下一只水晶鞋，王子便拿着它找遍全国。",
    highlights: [
      { title: "水晶鞋的象征", desc: "一只鞋，成了“被认出与被找回”的符号，童话叙事的经典结构。" },
      { title: "魔法变装场面", desc: "南瓜变马车、老鼠变小马的那段，是 1950 年代动画技术的展示场。" },
      { title: "善良的人设", desc: "辛德瑞拉的顺从始终带着自我尊严，并非单纯的软弱。" }
    ],
    quote: { text: "“要勇敢，要善良，梦想总会实现的。”", from: "—— 仙女教母" },
    characters: [
      { emoji: "👠", name: "辛德瑞拉", en: "Cinderella", img: "图片/光影迪士尼-图片素材/08_灰姑娘/辛德瑞拉.png", fit: "contain", role: "主角 · 灰姑娘", desc: "温柔坚韧，身处不公却不怨怼，把希望守住到最后，是经典公主形象的原点。" },
      { emoji: "🤴", name: "王子", en: "Prince Charming", img: "图片/光影迪士尼-图片素材/08_灰姑娘/灰姑娘-王子.png", role: "男主 · 王宫继承人", desc: "不满足于被安排婚事，执意要靠一只鞋找回舞会那晚的心动。" },
      { emoji: "🧚", name: "仙女教母", en: "Fairy Godmother", img: "图片/光影迪士尼-图片素材/08_灰姑娘/仙女教母.png", fit: "contain", role: "助力者 · 魔法担当", desc: "一句“即使世界让你失望，也要相信奇迹”，是整部影片的温暖来源。" },
      { emoji: "🖤", name: "继母", en: "Lady Tremaine", img: "图片/光影迪士尼-图片素材/08_灰姑娘/继母.png", fit: "contain", role: "反派 · 继母", desc: "冷漠而算计，用“规矩”的名义压制辛德瑞拉，是童话里最真实的一种坏。" },
      { emoji: "🐱", name: "鲁斯佛", en: "Lucifer", img: "图片/光影迪士尼-图片素材/08_灰姑娘/鲁斯佛.png", fit: "contain", role: "配角 · 坏猫", desc: "继母养的猫，专门欺负小老鼠葛斯，充当反派的日常爪牙。" },
      { emoji: "🐭", name: "葛斯与杰克", en: "Gus & Jaq", img: "图片/光影迪士尼-图片素材/08_灰姑娘/葛斯与杰克.png", role: "伙伴 · 小老鼠", desc: "被魔法变成小马的两只老鼠，胆子小却拼命帮忙，是全片最萌的助力团。" }
    ]
  },
  {
    id: "coco",
    emoji: "💀",
    title: "寻梦环游记",
    en: "Coco",
    year: 2017,
    runtime: "105 分钟",
    category: "music",
    categoryName: "音乐歌舞",
    score: 9.1,
    gradient: "linear-gradient(135deg, #f2a05c 0%, #e0788a 48%, #b06898 100%)",
    brief: "真正的死亡，是被世界彻底忘记。",
    plot: "墨西哥小镇男孩米格热爱音乐，家族却因祖辈往事严禁碰乐器。亡灵节当晚，他误拨曾祖母可可的吉他，被一道光送进亡灵世界。在那里他遇见落魄乐手赫克托，也发现曾祖父埃内斯托当年竟是为了音乐梦想抛弃家人。为了回到人间，米格必须在黎明前得到家人的祝福。",
    highlights: [
      { title: "《Remember Me》", desc: "这首歌在三个场景反复出现，最后一次由可可奶奶哼唱，是全片情感爆点。" },
      { title: "亡灵世界的视觉", desc: "万寿菊花瓣大桥、色彩艳丽的亡灵城，把死亡表现得温暖而不阴森。" },
      { title: "记忆即存在", desc: "影片用“被遗忘即消散”的设定，重新解释了祭祖与家族的意义。" }
    ],
    quote: { text: "“被记住，就是另一种活着。”", from: "—— 赫克托" },
    characters: [
      { emoji: "🎸", name: "米格", en: "Miguel", img: "图片/光影迪士尼-图片素材/09_寻梦环游记/米格.png", fit: "contain", role: "主角 · 爱音乐的男孩", desc: "天赋好、心也软。他一开始只想证明自己，最后明白了音乐该是为家人而唱。" },
      { emoji: "💀", name: "赫克托", en: "Hector", img: "图片/光影迪士尼-图片素材/09_寻梦环游记/赫克托.png", fit: "contain", role: "关键角色 · 落魄乐手", desc: "亡灵世界里被遗忘得快要消散的乐手，看似滑头，其实一辈子没能回家。" },
      { emoji: "👵", name: "可可曾祖母", en: "Coco", img: "图片/光影迪士尼-图片素材/09_寻梦环游记/可可曾祖母.png", fit: "contain", role: "情感核心 · 记忆守护者", desc: "几乎不出场，却是整个故事的锚点。她记得父亲，才让那个人没有真正消失。" },
      { emoji: "🎺", name: "德拉库斯", en: "Ernesto de la Cruz", img: "图片/光影迪士尼-图片素材/09_寻梦环游记/德拉库斯.png", role: "反派 · 昔日歌王", desc: "被捧上神坛的明星，实际靠剽窃朋友的作品上位，是“虚荣 vs 真情”的对照。" },
      { emoji: "👩", name: "伊美尔达", en: "Imelda", img: "图片/光影迪士尼-图片素材/09_寻梦环游记/伊美尔达.png", role: "曾祖母 · 家族长辈", desc: "强势能干的制鞋匠，对家族禁令守得最严，也最需要被重新理解。" },
      { emoji: "🐕", name: "但丁", en: "Dante", img: "图片/光影迪士尼-图片素材/09_寻梦环游记/但丁.png", fit: "contain", role: "伙伴 · 小狗", desc: "跟着米格一起掉进亡灵世界的狗，负责向导与搞笑两项工作。" }
    ]
  },
  {
    id: "snowwhite",
    emoji: "🍎",
    title: "白雪公主",
    en: "Snow White and the Seven Dwarfs",
    year: 1937,
    runtime: "83 分钟",
    category: "fairy",
    categoryName: "冰雪童话",
    score: 7.9,
    gradient: "linear-gradient(135deg, #a8c8ef 0%, #d0a8d8 48%, #eab4c0 100%)",
    brief: "迪士尼第一部动画长片，童话电影从这里开始。",
    plot: "王后因嫉妒白雪公主的美貌而屡次加害她，公主逃进森林，被七个小矮人收留。王后从魔镜得知她还活着，化身老妇送去毒苹果。白雪公主咬下苹果后陷入沉睡，直到王子的一个吻将她唤醒，也让这个“电影童话”有了标准结局。",
    highlights: [
      { title: "动画史起点", desc: "1937 年上映，是史上第一部长篇动画电影，建立了整套叙事与作画范式。" },
      { title: "小矮人的性格分工", desc: "七个矮人各有名字与性格（打喷嚏、害羞、暴躁……），让配角不再是背景板。" },
      { title: "“Heigh-Ho”劳动歌", desc: "小矮人下矿的合唱场面，是早期动画音乐与动作结合的典范。" }
    ],
    quote: { text: "“魔镜魔镜，谁是世界上最美的人？”", from: "—— 王后" },
    characters: [
      { emoji: "🍎", name: "白雪公主", en: "Snow White", img: "图片/光影迪士尼-图片素材/10_白雪公主/白雪公主.png", fit: "contain", role: "主角 · 纯善公主", desc: "心地干净、信任他人，用温柔赢得森林与小矮人的守护，是经典公主的原型。" },
      { emoji: "👑", name: "邪恶王后", en: "The Evil Queen", img: "图片/光影迪士尼-图片素材/10_白雪公主/邪恶王后.png", fit: "contain", role: "反派 · 继母", desc: "被美貌执念吞噬的王后，为了“最美”可以毁掉别人，是迪士尼第一个大反派。" },
      { emoji: "🤴", name: "王子", en: "The Prince", img: "图片/光影迪士尼-图片素材/10_白雪公主/白雪公主-王子.png", fit: "contain", role: "男主 · 破局者", desc: "舞会上与白雪公主相遇，最后以真爱之吻结束诅咒。" },
      { emoji: "🧙", name: "猎人", en: "The Huntsman", img: "图片/光影迪士尼-图片素材/10_白雪公主/猎人.png", role: "配角 · 良心转折", desc: "奉命杀害白雪公主，却在最后一刻放走她，是影片里第一个善念的选择。" },
      { emoji: "⛏️", name: "七个小矮人", en: "Seven Dwarfs", img: "图片/光影迪士尼-图片素材/10_白雪公主/七个小矮人.png", fit: "contain", role: "群像 · 森林守护", desc: "打喷嚏、害羞、暴躁、开心、瞌睡、糊涂、老学究——七个人七种性格，撑起了全片笑点。" },
      { emoji: "🔮", name: "魔镜", en: "Magic Mirror", img: "图片/光影迪士尼-图片素材/10_白雪公主/魔镜.png", role: "道具角色 · 剧情推进", desc: "永远说真话的魔镜，是王后行动的发令枪，也是童话里最经典的道具设定。" }
    ]
  }
];

/* ===================== 电影海报图片 ===================== */
const posters = {
  frozen: "图片/光影迪士尼-图片素材/01_冰雪奇缘/冰雪奇缘_海报.jpg",
  lionking: "图片/光影迪士尼-图片素材/02_狮子王/狮子王_海报.jpg",
  soul: "图片/光影迪士尼-图片素材/03_心灵奇旅/心灵奇旅_海报.jpg",
  stitch: "图片/光影迪士尼-图片素材/04_星际宝贝/星际宝贝_海报.jpg",
  toystory: "图片/光影迪士尼-图片素材/05_玩具总动员/玩具总动员_海报.jpg",
  beauty: "图片/光影迪士尼-图片素材/06_美女与野兽/美女与野兽_海报.jpg",
  zootopia: "图片/光影迪士尼-图片素材/07_疯狂动物城/疯狂动物城_海报.jpg",
  cinderella: "图片/光影迪士尼-图片素材/08_灰姑娘/灰姑娘_海报.jpg",
  coco: "图片/光影迪士尼-图片素材/09_寻梦环游记/寻梦环游记_海报.jpg",
  snowwhite: "图片/光影迪士尼-图片素材/10_白雪公主/白雪公主_海报.jpg"
};

/* ===================== 影片档案补充信息 ===================== */
const extras = {
  frozen: { director: "克里斯·巴克 / 珍妮弗·李", studio: "华特迪士尼动画工作室", theme: "Let It Go", source: "安徒生《白雪皇后》" },
  lionking: { director: "罗杰·阿勒斯 / 罗伯·明可夫", studio: "华特迪士尼动画工作室", theme: "Circle of Life", source: "原创剧本" },
  soul: { director: "彼特·道格特", studio: "皮克斯动画工作室", theme: "爵士配乐（原创）", source: "原创剧本" },
  stitch: { director: "克里斯·桑德斯 / 迪恩·德布洛斯", studio: "华特迪士尼动画工作室", theme: "He Mele No Lilo", source: "原创剧本" },
  toystory: { director: "约翰·拉塞特", studio: "皮克斯动画工作室", theme: "You've Got a Friend in Me", source: "原创剧本" },
  beauty: { director: "加里·特鲁斯代尔 / 柯克·怀斯", studio: "华特迪士尼动画工作室", theme: "Be Our Guest", source: "博蒙夫人童话" },
  zootopia: { director: "拜伦·霍华德 / 瑞奇·摩尔", studio: "华特迪士尼动画工作室", theme: "Try Everything", source: "原创剧本" },
  cinderella: { director: "克莱德·杰洛尼米 等", studio: "华特迪士尼动画工作室", theme: "A Dream Is a Wish", source: "佩罗童话" },
  coco: { director: "李·昂克里奇", studio: "皮克斯动画工作室", theme: "Remember Me", source: "原创剧本" },
  snowwhite: { director: "大卫·汉德 等", studio: "华特迪士尼动画工作室", theme: "Someday My Prince", source: "格林兄弟童话" }
};

/* ===================== 元素引用 ===================== */
const movieGrid = document.getElementById("movieGrid");
const filterBar = document.getElementById("filterBar");
const mainNav = document.getElementById("mainNav");
const detailContent = document.getElementById("detailContent");
const rankList = document.getElementById("rankList");
const timelineList = document.getElementById("timelineList");
const watchGrid = document.getElementById("watchGrid");
const watchEmpty = document.getElementById("watchEmpty");
const backTop = document.getElementById("backTop");

/* ===================== 工具：切换视图 ===================== */
let lastListView = "home"; // 记录详情页是从哪个列表进来的

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById("view-" + viewName);
  if (target) target.classList.add("active");

  // 详情页不动导航高亮，保持在原列表页的高亮状态
  if (viewName !== "detail") {
    lastListView = viewName;
    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ===================== 观影清单存取 ===================== */
const WATCH_KEY = "disney_watchlist";

function getWatch() {
  try {
    return JSON.parse(localStorage.getItem(WATCH_KEY)) || [];
  } catch (err) {
    return [];
  }
}

function setWatch(list) {
  localStorage.setItem(WATCH_KEY, JSON.stringify(list));
}

function toggleWatch(id) {
  let list = getWatch();
  if (list.includes(id)) {
    list = list.filter(item => item !== id);
  } else {
    list.push(id);
  }
  setWatch(list);
  if (list.includes(id)) addDust(1);
  renderMovies(currentCategory);
  renderWatchlist();
  return list.includes(id);
}

/* ===================== 卡片模板 ===================== */
function makeCard(m) {
  const saved = getWatch().includes(m.id);
  return `
    <div class="card" data-id="${m.id}">
      <div class="card-poster">
        <img src="${posters[m.id]}" alt="${m.title} 海报">
        <button class="watch-btn ${saved ? "on" : ""}" data-watch="${m.id}">
          ${saved ? "★ 已在清单" : "☆ 想看"}
        </button>
      </div>
      <div class="card-body">
        <h3>${m.title}</h3>
        <div class="card-en">${m.en} · ${m.year}</div>
        <p>${m.brief}</p>
        <div class="card-foot">
          <span class="tag">${m.categoryName}</span>
          <span class="card-score">⭐ ${m.score}</span>
        </div>
      </div>
    </div>
  `;
}

/* 绑定卡片点击与「想看」按钮 */
function bindCards(container) {
  container.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => openDetail(card.dataset.id));
  });

  container.querySelectorAll(".watch-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation(); // 不触发卡片跳转
      toggleWatch(btn.dataset.watch);
    });
  });
}

/* ===================== 首页：渲染电影卡片 ===================== */
let currentCategory = "all";

function renderMovies(category) {
  currentCategory = category;
  const list = category === "all" ? movies : movies.filter(m => m.category === category);
  movieGrid.innerHTML = list.map(makeCard).join("");
  bindCards(movieGrid);
}

/* ===================== 经典排行：领奖台 + 评分条 ===================== */
function renderRank() {
  const sorted = [...movies].sort((a, b) => b.score - a.score);
  const top3 = sorted.slice(0, 3);
  const rest = sorted.slice(3);

  /* 领奖台：银 - 金 - 铜 的站位顺序 */
  const podiumOrder = [top3[1], top3[0], top3[2]];
  const medals = ["2", "1", "3"];
  const podium = document.getElementById("podium");
  podium.innerHTML = podiumOrder.map((m, i) => {
    const place = i === 1 ? 1 : (i === 0 ? 2 : 3);
    return `
    <div class="pod pod-${place}" data-id="${m.id}">
      <span class="pod-medal">${medals[i]}</span>
      ${place === 1 ? '<span class="pod-ribbon">口碑冠军</span>' : ""}
      <div class="pod-poster"><img src="${posters[m.id]}" alt="${m.title}海报" loading="lazy"></div>
      <div class="pod-info">
        <h3>${m.title}</h3>
        <p>${m.en} · ${m.year}</p>
        <div class="pod-score"><b>${m.score.toFixed(1)}</b><span>分</span></div>
      </div>
    </div>`;
  }).join("");

  podium.querySelectorAll(".pod").forEach(el => {
    el.addEventListener("click", () => openDetail(el.dataset.id));
  });

  /* 榜单：4 名往后，评分条按相对高低取值 */
  const lo = Math.min(...sorted.map(m => m.score));
  const hi = Math.max(...sorted.map(m => m.score));
  const pct = v => Math.round(18 + ((v - lo) / Math.max(hi - lo, 0.1)) * 82);

  rankList.innerHTML = rest.map((m, i) => `
    <div class="rank-item" data-id="${m.id}">
      <span class="rank-no">${i + 4}</span>
      <span class="rank-thumb"><img src="${posters[m.id]}" alt="${m.title}海报" loading="lazy"></span>
      <div class="rank-main">
        <h3>${m.title}</h3>
        <span>${m.en} · ${m.year} · ${m.categoryName}</span>
      </div>
      <div class="rank-meter">
        <span class="meter-bar"><i data-w="${pct(m.score)}"></i></span>
        <b>${m.score.toFixed(1)}</b>
      </div>
    </div>
  `).join("");

  rankList.querySelectorAll(".rank-item").forEach(item => {
    item.addEventListener("click", () => openDetail(item.dataset.id));
  });

  /* 进页面时评分条从 0 长出来 */
  requestAnimationFrame(() => {
    rankList.querySelectorAll(".meter-bar i").forEach(bar => {
      bar.style.width = bar.dataset.w + "%";
    });
  });
}

/* ===================== 观影清单渲染 ===================== */
function renderWatchlist() {
  const ids = getWatch();
  const list = movies.filter(m => ids.includes(m.id));

  watchEmpty.classList.toggle("hide", list.length > 0);
  watchGrid.innerHTML = list.map(makeCard).join("");
  bindCards(watchGrid);
}

/* ===================== 影史时间线：横向编年带 ===================== */
const tlScroll = document.getElementById("tlScroll");
const tlProgress = document.getElementById("tlProgress");
const tlPrev = document.getElementById("tlPrev");
const tlNext = document.getElementById("tlNext");

/* 按年份划分时代，给每张卡片一个时代标签 */
function eraOf(year) {
  if (year <= 1960) return { name: "黄金时代", cls: "era-gold" };
  if (year <= 1988) return { name: "沉寂年代", cls: "era-quiet" };
  if (year <= 1999) return { name: "文艺复兴", cls: "era-revival" };
  if (year <= 2010) return { name: "千禧年代", cls: "era-2000" };
  return { name: "新黄金期", cls: "era-new" };
}

let tlSavedScroll = 0;
let tlRestoreScroll = false;

function renderTimeline() {
  const sorted = [...movies].sort((a, b) => a.year - b.year);

  timelineList.innerHTML = sorted.map(m => `
    <div class="tl-node" data-id="${m.id}">
      <span class="tl-year">${m.year}</span>
      <span class="tl-pin"></span>
      <span class="tl-stem"></span>
      <div class="tl-card">
        <div class="tl-poster"><img src="${posters[m.id]}" alt="${m.title} 海报" loading="lazy"></div>
        <span class="tl-era ${eraOf(m.year).cls}">${eraOf(m.year).name}</span>
        <h3>${m.title}</h3>
        <p class="tl-en">${m.en}</p>
        <div class="tl-meta">⭐ ${m.score} · ${m.runtime}</div>
      </div>
    </div>
  `).join("");

  timelineList.querySelectorAll(".tl-node").forEach(item => {
    item.addEventListener("click", () => {
      if (tlMoved > 6) return;   // 刚拖动过，不算点击
      if (tlScroll) tlSavedScroll = tlScroll.scrollLeft;
      tlRestoreScroll = true;
      openDetail(item.dataset.id);
    });
  });

  if (tlScroll) {
    tlScroll.scrollLeft = tlRestoreScroll ? tlSavedScroll : 0;
    tlRestoreScroll = false;
  }
  updateTlProgress();
}

/* 进度条 + 箭头可用状态 */
function updateTlProgress() {
  if (!tlScroll || !tlProgress) return;
  const max = tlScroll.scrollWidth - tlScroll.clientWidth;
  const ratio = max > 0 ? tlScroll.scrollLeft / max : 0;
  const barW = Math.max(15, Math.min(100, (tlScroll.clientWidth / tlScroll.scrollWidth) * 100));
  tlProgress.style.width = barW + "%";
  tlProgress.style.left = ratio * (100 - barW) + "%";
  if (tlPrev) tlPrev.disabled = tlScroll.scrollLeft <= 4;
  if (tlNext) tlNext.disabled = tlScroll.scrollLeft >= max - 4;
}

/* 拖动 / 滚轮 / 箭头 */
let tlDown = false, tlStartX = 0, tlStartLeft = 0, tlMoved = 0;

if (tlScroll) {
  tlScroll.addEventListener("scroll", updateTlProgress);

  tlScroll.addEventListener("mousedown", e => {
    tlDown = true; tlMoved = 0;
    tlStartX = e.pageX;
    tlStartLeft = tlScroll.scrollLeft;
    tlScroll.classList.add("dragging");
  });

  window.addEventListener("mousemove", e => {
    if (!tlDown) return;
    const dx = e.pageX - tlStartX;
    tlMoved = Math.abs(dx);
    tlScroll.scrollLeft = tlStartLeft - dx;
  });

  window.addEventListener("mouseup", () => {
    if (!tlDown) return;
    tlDown = false;
    tlScroll.classList.remove("dragging");
    setTimeout(() => { tlMoved = 0; }, 30);
  });

  /* 滚轮：页面滚不动了才转成横向 */
  tlScroll.addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const max = tlScroll.scrollWidth - tlScroll.clientWidth;
    const canRight = e.deltaY > 0 && tlScroll.scrollLeft < max - 2;
    const canLeft = e.deltaY < 0 && tlScroll.scrollLeft > 2;
    if (canRight || canLeft) {
      tlScroll.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  /* 触屏滑动交给浏览器原生处理 */
  tlScroll.addEventListener("touchstart", () => { tlMoved = 0; }, { passive: true });
  tlScroll.addEventListener("touchmove", () => { tlMoved = 20; }, { passive: true });
}

function tlJump(dir) {
  if (!tlScroll) return;
  tlScroll.scrollBy({ left: dir * 600, behavior: "smooth" });
}
if (tlPrev) tlPrev.addEventListener("click", () => tlJump(-1));
if (tlNext) tlNext.addEventListener("click", () => tlJump(1));
window.addEventListener("resize", updateTlProgress);

/* ===================== 详情页：渲染完整介绍 ===================== */
function openDetail(id) {
  const m = movies.find(item => item.id === id);
  if (!m) return;

  const ex = extras[m.id] || {};
  let sims = movies.filter(x => x.category === m.category && x.id !== m.id);
  if (sims.length < 3) {
    const others = movies
      .filter(x => x.id !== m.id && !sims.includes(x))
      .sort((a, b) => b.score - a.score);
    sims = sims.concat(others).slice(0, 3);
  }
  sims = sims.slice(0, 3);

  detailContent.innerHTML = `
    <!-- 详情大 Banner -->
    <div class="detail-hero" style="background:${m.gradient}">
      <img class="detail-poster" src="${posters[m.id]}" alt="${m.title} 海报">
      <div class="detail-title-box">
        <h1>${m.title}</h1>
        <p class="detail-en">${m.en}</p>
        <div class="detail-meta">
          <span>${m.year} 年</span>
          <span>${m.runtime}</span>
          <span>${m.categoryName}</span>
          <span>⭐ ${m.score}</span>
        </div>
        <div class="detail-overview">
          <h2>剧情简介</h2>
          <p>${m.plot}</p>
        </div>
      </div>
    </div>

    <!-- 影片档案 -->
    <div class="detail-block">
      <h2>影片档案</h2>
      <div class="fact-table">
        <div class="fact-row"><em>导演</em><b>${ex.director || "—"}</b></div>
        <div class="fact-row"><em>制作公司</em><b>${ex.studio || "—"}</b></div>
        <div class="fact-row"><em>代表歌曲</em><b>${ex.theme || "—"}</b></div>
        <div class="fact-row"><em>故事来源</em><b>${ex.source || "—"}</b></div>
        <div class="fact-row"><em>上映年份</em><b>${m.year} 年</b></div>
        <div class="fact-row"><em>片长</em><b>${m.runtime}</b></div>
      </div>
    </div>

    <!-- 人物介绍 -->
    <div class="detail-block">
      <h2>人物介绍</h2>
      <div class="character-grid">
        ${m.characters.map(c => `
          <div class="character-card">
            <div class="char-avatar ${c.img && c.fit === "contain" ? "contain" : ""}" style="background:${m.gradient}">
              ${c.img ? `<img src="${c.img}" alt="${c.name}">` : c.emoji}
            </div>
            <div class="char-info">
              <h3>${c.name}</h3>
              <p class="char-en">${c.en}</p>
              <span class="char-role">${c.role}</span>
              <p>${c.desc}</p>
            </div>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- 精彩看点 -->
    <div class="detail-block">
      <h2>精彩看点</h2>
      <div class="highlight-list">
        ${m.highlights.map(h => `
          <div class="highlight-item">
            <strong>${h.title}</strong>
            <span>${h.desc}</span>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- 经典台词 -->
    <div class="quote-box">
      <p>${m.quote.text}</p>
      <span>${m.quote.from}</span>
    </div>

    <!-- 相似推荐 -->
    <div class="detail-block">
      <h2>你可能还喜欢</h2>
      <div class="similar-grid">
        ${sims.map(s => `
          <div class="similar-card" data-id="${s.id}">
            <div class="similar-emoji" style="background:${s.gradient}">${s.emoji}</div>
            <div>
              <h3>${s.title}</h3>
              <span>${s.year} · ⭐ ${s.score}</span>
            </div>
          </div>
        `).join("")}
      </div>
    </div>

    <!-- 返回 -->
    <div class="back-bar">
      <button class="back-btn" id="backList">← 返回列表</button>
      <button class="back-btn watch-toggle ${getWatch().includes(m.id) ? "on" : ""}" id="detailWatch">
        ${getWatch().includes(m.id) ? "★ 已在观影清单" : "☆ 加入观影清单"}
      </button>
    </div>
  `;

  // 相似推荐点击 → 跳到对应详情
  detailContent.querySelectorAll(".similar-card").forEach(card => {
    card.addEventListener("click", () => openDetail(card.dataset.id));
  });

  // 返回按钮：回到进来时的那个列表
  document.getElementById("backList").addEventListener("click", () => {
    switchView(lastListView);
    if (lastListView === "watchlist") renderWatchlist();
    if (lastListView === "rank") renderRank();
    if (lastListView === "timeline") renderTimeline();
  });

  // 详情页的「加入清单」按钮
  const dw = document.getElementById("detailWatch");
  dw.addEventListener("click", () => {
    const on = toggleWatch(m.id);
    dw.classList.toggle("on", on);
    dw.textContent = on ? "★ 已在观影清单" : "☆ 加入观影清单";
  });

  switchView("detail");
  addDust(1);
}

/* ===================== 分类筛选 ===================== */
filterBar.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;

  filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderMovies(btn.dataset.category);
});

/* ===================== 顶部导航切换 ===================== */
mainNav.addEventListener("click", e => {
  const btn = e.target.closest(".nav-btn");
  if (!btn) return;

  const view = btn.dataset.view;
  switchView(view);

  if (view === "rank") renderRank();
  if (view === "timeline") renderTimeline();
  if (view === "watchlist") renderWatchlist();
  if (view === "play") initPlay();
  if (view === "home") {
    filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    filterBar.querySelector('[data-category="all"]').classList.add("active");
    renderMovies("all");
  }
});

/* ===================== 回到顶部 ===================== */
window.addEventListener("scroll", () => {
  backTop.classList.toggle("show", window.scrollY > 300);
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===================== 背景音乐：春日剪影循环 ===================== */
const bgmBtn = document.getElementById("bgmBtn");
const bgmAudio = document.getElementById("bgmAudio");
const BGM_PREF = "disney_bgm_on";
const BGM_VOLUME = 0.5;

const bgm = { on: false, fadeTimer: null };

/* 音量渐变，开关时不炸耳朵 */
function bgmFadeTo(target, done) {
  if (bgm.fadeTimer) clearInterval(bgm.fadeTimer);
  const from = bgmAudio.volume;
  const steps = 20;
  let i = 0;
  bgm.fadeTimer = setInterval(() => {
    i++;
    bgmAudio.volume = Math.min(1, Math.max(0, from + (target - from) * (i / steps)));
    if (i >= steps) {
      clearInterval(bgm.fadeTimer);
      bgm.fadeTimer = null;
      if (done) done();
    }
  }, 45);
}

/* 按钮状态 */
function bgmPaint(on, persist) {
  bgm.on = on;
  bgmBtn.classList.toggle("on", on);
  bgmBtn.classList.remove("hint");
  bgmBtn.textContent = on ? "🎶" : "🎵";
  bgmBtn.title = on ? "暂停背景音乐" : "播放背景音乐";
  bgmBtn.setAttribute("aria-label", on ? "暂停背景音乐" : "播放背景音乐");
  if (persist === false) return;   // 被浏览器拦下时只改外观，不记成“用户关了音乐”
  try { localStorage.setItem(BGM_PREF, on ? "1" : "0"); } catch (e) {}
}

/* 播放成败以播放器的真实结果为准，被浏览器拦下就不把按钮装成“正在播放” */
function bgmStart() {
  if (bgm.on) return;
  bgmAudio.volume = 0;
  const ok = () => {
    bgmFadeTo(BGM_VOLUME);
    bgmPaint(true);
  };
  const fail = () => {
    bgmPaint(false, false);
    bgmTried = false;   // 这次手势没被认，留给下一次点按再试
  };
  const p = bgmAudio.play();
  if (p && p.then) p.then(ok).catch(fail);
  else ok();
}

function bgmStop() {
  if (!bgm.on) return;
  bgmFadeTo(0, () => bgmAudio.pause());
  bgmPaint(false);
}

bgmBtn.addEventListener("click", e => {
  e.stopPropagation();
  bgm.on ? bgmStop() : bgmStart();
});

bgmAudio.addEventListener("error", () => bgmPaint(false, false));

/* 进站后第一次点按就开声；手势没被认下来就等下一次，不会卡住 */
let bgmTried = false;
function bgmAutoStart(e) {
  if (e && e.target && e.target.closest && e.target.closest("#bgmBtn")) return;
  if (bgmTried || bgm.on) return;
  bgmTried = true;
  let pref = "1";
  try { pref = localStorage.getItem(BGM_PREF) || "1"; } catch (err) {}
  if (pref !== "0") bgmStart();
}
["pointerdown", "touchstart", "click"].forEach(type => {
  // 捕获阶段监听：页面里任何元素自己 stopPropagation 也不会漏掉第一次点按
  document.addEventListener(type, bgmAutoStart, { passive: true, capture: true });
});

/* 进站时轻轻跳两下，提示这里有音乐 */
setTimeout(() => {
  let ever = "1";
  try { ever = localStorage.getItem(BGM_PREF) || "1"; } catch (e) {}
  if (ever !== "0" && !bgm.on) bgmBtn.classList.add("hint");
}, 2200);

/* ===================== 联系表单 ===================== */
const contactForm = document.getElementById("contactForm");
const formTip = document.getElementById("formTip");
if (contactForm && formTip) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    // 纯前端演示：没有接后端接口，提交后只做页面提示
    formTip.textContent = "提交成功，感谢你的反馈！";
    formTip.classList.add("show");
    contactForm.reset();
    setTimeout(() => formTip.classList.remove("show"), 3500);
  });
}

/* ===================== 趣味互动：标签切换 ===================== */
const playTabs = document.querySelectorAll(".play-tab");
playTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    playTabs.forEach(t => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".play-pane").forEach(pane => {
      pane.classList.toggle("active", pane.id === "pane-" + tab.dataset.play);
    });
  });
});

/* ===================== 本命角色抽卡：星尘制三选一 ===================== */
const drawRow = document.getElementById("drawRow");
const drawBtn = document.getElementById("drawBtn");
const drawDust = document.getElementById("drawDust");
const drawCount = document.getElementById("drawCount");
const drawGallery = document.getElementById("drawGallery");
const drawChosen = document.getElementById("drawChosen");
const drawPickTip = document.getElementById("drawPickTip");

const DRAW_KEY = "disney_draw_got";
const DUST_KEY = "disney_dust";
const DUST_MAX = 6;

const draw = { cards: [], revealed: false, picked: -1, busy: false };

function getDust() {
  const v = parseInt(localStorage.getItem(DUST_KEY), 10);
  return isNaN(v) ? 3 : v;
}

function setDust(v) {
  const c = Math.max(0, Math.min(DUST_MAX, v));
  localStorage.setItem(DUST_KEY, String(c));
  return c;
}

function addDust(n) {
  const now = setDust(getDust() + n);
  refreshDrawUI();
  return now;
}

function getDrawn() {
  try {
    return JSON.parse(localStorage.getItem(DRAW_KEY)) || [];
  } catch (err) {
    return [];
  }
}

function setDrawn(list) {
  localStorage.setItem(DRAW_KEY, JSON.stringify(list));
}

function rarityOf(score) {
  if (score >= 9) return "ssr";
  if (score >= 8.4) return "sr";
  return "r";
}

const RARITY_NAME = { ssr: "SSR", sr: "SR", r: "R" };

function renderGallery() {
  const got = getDrawn();
  drawCount.textContent = `${got.length} / ${movies.length}`;
  drawGallery.innerHTML = movies.map(m => {
    if (got.includes(m.id)) {
      const ch = m.characters[0];
      const fit = ch.fit === "contain" ? " contain" : "";
      return `<div class="gal-slot got" title="${m.title} · ${ch.name}">
        <img class="${fit.trim()}" src="${ch.img}" alt="${ch.name}">
      </div>`;
    }
    return '<div class="gal-slot">?</div>';
  }).join("");
}

/* 从卡池里抽三张互不相同的 */
function pickThree() {
  const pool = [...movies];
  const out = [];
  while (out.length < 3 && pool.length) {
    const i = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

function cardBackHTML() {
  return '<div class="dcard-inner">' +
    '<div class="dcard-face dc-back"><span>?</span></div>' +
    '<div class="dcard-face dc-front"></div>' +
    '</div>';
}

function cardFrontHTML(m) {
  const ch = m.characters[0];
  const rar = rarityOf(m.score);
  const fit = ch.fit === "contain" ? " contain" : "";
  return `
    <span class="dc-badge">${RARITY_NAME[rar]}</span>
    <span class="dc-portrait"><img class="${fit.trim()}" src="${ch.img}" alt="${ch.name}"></span>
    <p class="dc-name">${ch.name}</p>
    <p class="dc-film">《${m.title}》· ${m.year}</p>
    <p class="dc-role">${ch.role}</p>
    <p class="dc-score">⭐ ${m.score.toFixed(1)}</p>`;
}

function refreshDrawUI() {
  const dust = getDust();
  drawDust.textContent = `${dust} / ${DUST_MAX}`;

  const pendingPick = draw.revealed && draw.picked === -1;
  if (pendingPick) {
    drawBtn.textContent = "先留一张";
    drawBtn.disabled = true;
    drawPickTip.textContent = "三张都翻开了 · 点一张，把它留下来";
  } else if (dust < 1) {
    drawBtn.textContent = "星尘不够了";
    drawBtn.disabled = true;
    drawPickTip.textContent = "去看一部电影，或把片子加进观影清单，就能攒星尘";
  } else {
    drawBtn.textContent = "抽三张（1 颗星尘）";
    drawBtn.disabled = false;
    drawPickTip.textContent = "翻开三张，只能留一张 · 每次消耗 1 颗星尘";
  }
}

function resetCards() {
  draw.cards = [];
  draw.revealed = false;
  draw.picked = -1;
  draw.busy = false;
  drawRow.innerHTML = [0, 1, 2].map(i => `<button class="dcard" data-i="${i}">${cardBackHTML()}</button>`).join("");
  drawChosen.classList.remove("show");
  drawChosen.innerHTML = "";
}

function startDraw() {
  if (draw.busy) return;
  if (draw.revealed && draw.picked === -1) return;
  if (getDust() < 1) return;

  draw.busy = true;
  setDust(getDust() - 1);
  refreshDrawUI();

  draw.cards = pickThree();
  draw.picked = -1;
  drawRow.innerHTML = draw.cards.map((m, i) =>
    `<button class="dcard ${rarityOf(m.score)}" data-i="${i}">${cardBackHTML()}</button>`
  ).join("");

  const cards = drawRow.querySelectorAll(".dcard");
  cards.forEach((card, i) => {
    setTimeout(() => {
      card.querySelector(".dc-front").innerHTML = cardFrontHTML(draw.cards[i]);
      card.classList.add("flipped");
      if (i === cards.length - 1) {
        draw.revealed = true;
        draw.busy = false;
        drawPickTip.textContent = "三张都翻开了 · 点一张，把它留下来";
      }
    }, 260 + i * 320);
  });
}

function chooseCard(i) {
  if (!draw.revealed || draw.picked !== -1) return;
  draw.picked = i;
  const m = draw.cards[i];
  const ch = m.characters[0];

  drawRow.querySelectorAll(".dcard").forEach((card, k) => {
    card.classList.toggle("picked", k === i);
    card.classList.toggle("dim", k !== i);
  });

  const got = getDrawn();
  const isNew = !got.includes(m.id);
  if (isNew) {
    got.push(m.id);
    setDrawn(got);
    renderGallery();
  }

  const inList = getWatch().includes(m.id);
  drawChosen.innerHTML = `
    <h4>你留下了 ${ch.name} · 《${m.title}》</h4>
    <p>${ch.role}。<b>值得一看：</b>${m.brief}${isNew ? "" : "<br>（这位之前已经收过了）"}</p>
    <div class="draw-actions">
      <button class="fun-btn sm" data-act="go">去看这部</button>
      <button class="fun-btn sm ghost" data-act="add">${inList ? "★ 已在清单" : "☆ 加入清单"}</button>
    </div>`;
  drawChosen.classList.add("show");
  refreshDrawUI();
  drawPickTip.textContent = `还剩 ${getDust()} 颗星尘 · 看完一部电影能再攒回来`;

  drawChosen.querySelector('[data-act="go"]').addEventListener("click", () => openDetail(m.id));
  const addBtn = drawChosen.querySelector('[data-act="add"]');
  addBtn.addEventListener("click", () => {
    const on = toggleWatch(m.id);
    addBtn.textContent = on ? "★ 已在清单" : "☆ 加入清单";
  });
}

drawBtn.addEventListener("click", startDraw);

drawRow.addEventListener("click", e => {
  const card = e.target.closest(".dcard");
  if (!card) return;
  const i = Number(card.dataset.i);
  if (!draw.revealed) return;
  chooseCard(i);
});

/* ===================== 人格测试：八题加权 ===================== */
const quizData = [
  {
    q: "周末忽然空出一整天，你会怎么过？",
    opts: [
      { t: "一个人待着，把喜欢的事慢慢做透", k: { soul: 2, beauty: 1 } },
      { t: "出门找点新鲜事，越刺激越好", k: { lionking: 2, stitch: 1 } },
      { t: "把攒下的计划往前推一推", k: { zootopia: 2, beauty: 1 } },
      { t: "回家陪家人吃顿饭", k: { coco: 2, toystory: 1 } }
    ]
  },
  {
    q: "碰上搞不定的事，你的第一反应是？",
    opts: [
      { t: "先自己躲起来消化，不想让人看见", k: { frozen: 2, soul: 1 } },
      { t: "硬着头皮冲上去，做了再说", k: { lionking: 2, zootopia: 1 } },
      { t: "查资料、列方案，一步一步来", k: { zootopia: 2, beauty: 1 } },
      { t: "找朋友聊聊，听听别人怎么说", k: { toystory: 2, coco: 1 } }
    ]
  },
  {
    q: "别人这么对你，你最受不了哪一种？",
    opts: [
      { t: "把你当成一个怪人", k: { frozen: 2, stitch: 1 } },
      { t: "嘴上答应得好好的，转头就忘", k: { toystory: 2, coco: 1 } },
      { t: "拿一堆规矩压你", k: { stitch: 2, lionking: 1 } },
      { t: "敷衍你，连话都没听你说完", k: { soul: 2, beauty: 1 } }
    ]
  },
  {
    q: "朋友形容你，最常听到哪一句？",
    opts: [
      { t: "看着冷淡，其实心特别软", k: { frozen: 2, beauty: 1 } },
      { t: "嘴上没停过，哪儿都少不了我", k: { toystory: 2, stitch: 1 } },
      { t: "有点轴，认准了就不回头", k: { zootopia: 2, lionking: 1 } },
      { t: "想得比做得多，爱一个人琢磨", k: { soul: 2, coco: 1 } }
    ]
  },
  {
    q: "你更希望被记住的是哪一件事？",
    opts: [
      { t: "我把一件真心喜欢的事做到了极致", k: { soul: 2, beauty: 1 } },
      { t: "我护住了身边那些重要的人", k: { coco: 2, toystory: 1 } },
      { t: "我让待过的地方变好了一点点", k: { zootopia: 2, frozen: 1 } },
      { t: "我活得跟别人都不一样", k: { stitch: 2, lionking: 1 } }
    ]
  },
  {
    q: "深夜睡不着，脑子里多半在想什么？",
    opts: [
      { t: "今天有句话，好像没说出口", k: { frozen: 2, soul: 1 } },
      { t: "明天的事、后天的安排", k: { zootopia: 2, toystory: 1 } },
      { t: "家里那些人、那间老房子", k: { coco: 2, beauty: 1 } },
      { t: "一片空白，只想有个人在旁边", k: { stitch: 2, lionking: 1 } }
    ]
  },
  {
    q: "朋友遇上麻烦来找你，你会？",
    opts: [
      { t: "先递纸巾，安静陪着", k: { soul: 2, coco: 1 } },
      { t: "直接上，先把事情摆平", k: { lionking: 2, zootopia: 1 } },
      { t: "一条条帮他理清楚", k: { zootopia: 2, beauty: 1 } },
      { t: "讲个笑话，先把气氛撑住", k: { toystory: 2, stitch: 1 } }
    ]
  },
  {
    q: "如果给你一次“重新开始”的机会，你会？",
    opts: [
      { t: "换个完全陌生的地方生活", k: { stitch: 2, lionking: 1 } },
      { t: "回到最需要我的那个人身边", k: { coco: 2, frozen: 1 } },
      { t: "还是走这条路，只求走得更好", k: { zootopia: 2, toystory: 1 } },
      { t: "哪儿也不去，就停在现在", k: { soul: 2, beauty: 1 } }
    ]
  }
];

const quizTags = {
  frozen: ["克制", "温柔", "外冷内热"],
  lionking: ["要强", "念旧", "敢回头"],
  zootopia: ["倔强", "理想主义", "行动派"],
  coco: ["顾家", "有梦", "重情"],
  soul: ["细腻", "慢热", "会享受"],
  toystory: ["靠谱", "心软", "操心命"],
  beauty: ["好奇", "独立", "爱琢磨"],
  stitch: ["不合群也自在", "直球", "护家"]
};

const quizLines = {
  frozen: "你像艾莎：看起来清冷，其实把在意藏得很深，只是不轻易让人看见。",
  lionking: "你像辛巴：先跑了一段远路，绕了一圈才明白自己要回去担什么。",
  zootopia: "你像朱迪：倔、认死理，可那股不服输的劲，最后总能把事办成。",
  coco: "你像米格：梦想和家人都攥在手里，一个都不肯放。",
  soul: "你像乔：在再普通不过的一天里，被一片落叶点醒。",
  toystory: "你像胡迪：总站在别人身后，把一群人的场子稳稳撑住。",
  beauty: "你像贝儿：别人看外表，你偏要翻到书里去，找更有意思的那一层。",
  stitch: "你像史迪奇：一开始谁都管不住，遇到对的人之后，把整个家都护住了。"
};

const quizBox = document.getElementById("quizBox");
const quizQ = document.getElementById("quizQ");
const quizOpts = document.getElementById("quizOpts");
const quizProgress = document.getElementById("quizProgress");
const quizStep = document.getElementById("quizStep");
const quizBackBtn = document.getElementById("quizBack");
const quizResult = document.getElementById("quizResult");

let quizIndex = 0;
let quizTally = {};
const quizAnswers = [];

function resetQuizState() {
  quizIndex = 0;
  quizTally = {};
  quizAnswers.length = 0;
  movies.forEach(m => { quizTally[m.id] = 0; });
}

function renderQuiz() {
  resetQuizState();
  quizResult.classList.remove("show");
  quizBox.style.display = "";
  quizProgress.innerHTML = quizData.map(() => "<i></i>").join("");
  showQuestion();
}

function showQuestion() {
  const item = quizData[quizIndex];
  quizStep.textContent = `第 ${quizIndex + 1} / ${quizData.length} 题`;
  quizProgress.querySelectorAll("i").forEach((bar, i) => {
    bar.classList.toggle("done", i < quizIndex);
  });
  quizQ.textContent = item.q;
  quizOpts.innerHTML = item.opts.map((o, i) => {
    const picked = quizAnswers[quizIndex] === i ? " picked" : "";
    return `<button class="quiz-opt${picked}" data-i="${i}">${o.t}</button>`;
  }).join("");
  quizBackBtn.classList.toggle("hide", quizIndex === 0);
}

function addTally(k, sign) {
  Object.keys(k).forEach(id => {
    quizTally[id] = (quizTally[id] || 0) + k[id] * sign;
  });
}

quizOpts.addEventListener("click", e => {
  const btn = e.target.closest(".quiz-opt");
  if (!btn) return;
  const i = Number(btn.dataset.i);
  const opt = quizData[quizIndex].opts[i];

  // 重复点同一题时，先撤掉上一次的计分
  if (typeof quizAnswers[quizIndex] === "number") {
    addTally(quizData[quizIndex].opts[quizAnswers[quizIndex]].k, -1);
  }
  quizAnswers[quizIndex] = i;
  addTally(opt.k, 1);

  btn.classList.add("picked");

  setTimeout(() => {
    if (quizIndex < quizData.length - 1) {
      quizIndex++;
      showQuestion();
    } else {
      showQuizResult();
    }
  }, 220);
});

quizBackBtn.addEventListener("click", () => {
  if (quizIndex === 0) return;
  quizIndex--;
  showQuestion();
});

/* 结果/题目滚动到固定顶栏下方，避免被导航遮住 */
function scrollUnderHeader(el) {
  if (!el) return;
  const head = document.querySelector(".site-header");
  const off = (head ? head.offsetHeight : 64) + 18;
  const y = el.getBoundingClientRect().top + window.scrollY - off;
  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
}

function showQuizResult() {
  quizProgress.querySelectorAll("i").forEach(bar => bar.classList.add("done"));
  quizStep.textContent = "已完成";

  const ranked = movies
    .map(m => ({ m, v: quizTally[m.id] || 0 }))
    .sort((a, b) => b.v - a.v);

  const best = ranked[0].m;
  const second = ranked[1].m;
  const maxScore = quizData.length * 2;
  const pct = Math.min(98, 58 + Math.round((ranked[0].v / maxScore) * 40));

  document.getElementById("qrPoster").src = posters[best.id];
  document.getElementById("qrPoster").alt = best.title + "海报";
  document.getElementById("qrMatch").textContent = pct + "% 契合";
  document.getElementById("qrTitle").textContent = best.title;
  document.getElementById("qrMeta").textContent = `${best.en} · ${best.year} · ${best.categoryName} · ⭐ ${best.score.toFixed(1)}`;
  document.getElementById("qrTags").innerHTML = (quizTags[best.id] || [])
    .map(t => `<span>${t}</span>`).join("");
  document.getElementById("qrQuote").textContent = best.quote.text + " " + best.quote.from;
  document.getElementById("qrBrief").textContent = quizLines[best.id] || best.brief;
  const secEl = document.getElementById("qrSecond");
  const secChar = second.characters[0];
  const secName = (secChar.name || "").split("·")[0].trim();
  secEl.innerHTML = `
    <img src="${posters[second.id]}" alt="${second.title}海报">
    <p>你也有点像 <b>《${second.title}》</b> 里的 ${secName}
      <span class="qs-sub">${second.year} · ${secChar.role || "主角"}</span></p>
    <span class="qs-more">看看 →</span>`;
  secEl.onclick = () => openDetail(second.id);

  const goBtn = document.getElementById("qrGo");
  goBtn.onclick = () => openDetail(best.id);

  const addBtn = document.getElementById("qrAdd");
  addBtn.textContent = getWatch().includes(best.id) ? "★ 已在清单" : "☆ 加入清单";
  addBtn.onclick = () => {
    const on = toggleWatch(best.id);
    addBtn.textContent = on ? "★ 已在清单" : "☆ 加入清单";
  };

  quizBox.style.display = "none";
  quizResult.classList.add("show");
  scrollUnderHeader(quizResult);
}

document.getElementById("qrRetry").addEventListener("click", () => {
  renderQuiz();
  scrollUnderHeader(document.getElementById("quizBox"));
});

/* 首次进入趣味互动页时初始化抽卡与测试 */
let playInited = false;
function initPlay() {
  if (playInited) return;
  playInited = true;
  resetCards();
  refreshDrawUI();
  renderGallery();
  renderQuiz();
}

/* ===================== 初始渲染 ===================== */
renderMovies("all");
