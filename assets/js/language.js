(() => {
  const translations = {
  "Henry Huang — Engineering & Music": "Henry Huang — 工程与音乐",
  "Skip to main content": "跳到正文",
  "Henry Huang home": "Henry Huang 首页",
  "Main navigation": "主导航",
  "Projects": "项目",
  "Experience": "经历",
  "About": "关于我",
  "Gallery": "相册",
  "Tools": "工具",
  "Photo printing": "照片排版",
  "Audio transcription": "语音转写",
  "Flight analysis": "飞行分析",
  "Get in touch": "联系我",
  "Résumé": "简历",
  "Open menu": "打开菜单",
  "Hi, I’m Henry Huang.": "你好，我是 Henry Huang。",
  "Hi, I’m": "你好，我是",
  "Huang.": "Huang",
  "Electrical & Computer Engineering student at SMU.": "我在南卫理公会大学（SMU）学习电子与计算机工程。",
  "Saxophonist, cyclist, and student pilot.": "我吹萨克斯、骑公路车，也在学开飞机。",
  "Explore my work": "看看我的作品",
  "About me": "关于我",
  "Henry smiling and pointing at the camera by the water": "Henry 在水边笑着指向镜头",
  "That’s me!": "这是我！",
  "Henry performing on saxophone under blue stage lights": "Henry 在舞台灯光下演奏萨克斯",
  "Henry resting on the grass beside his road bike": "Henry 骑行后躺在自行车旁的草地上",
  "Henry giving a thumbs-up beside a small aircraft": "Henry 在一架小飞机旁竖起大拇指",
  "Dallas, TX": "美国得州 · 达拉斯",
  "Local time in Dallas": "达拉斯当地时间",
  "Pause automatic shuffle": "暂停自动换图",
  "Shuffle photos": "换一组照片",
  "Projects and research": "项目与研究",
  "Selected work": "作品选集",
  "Filter projects": "筛选项目",
  "Featured": "精选",
  "Hardware": "硬件",
  "Research": "研究",
  "All": "全部",
  "Avionics · Chip testing · Research": "航空电子 · 芯片测试 · 研究",
  "How much of a factory chip test can run on the aircraft itself? Explore my comparison of two ways to test an avionics controller.": "芯片出厂时做的测试，有多少能在飞机上自行完成？我用一款航空电子控制器，对比了两种测试方法。",
  "Bike Computer Mount": "自行车码表支架",
  "CAD · 3D printing": "CAD · 3D 打印",
  "I designed Wahoo and Garmin mounts for a Canyon cockpit and simulated a 25 N downward load in Fusion 360. My final PA 12 print weighed about 30 g.": "我为 Canyon 一体把设计了 Wahoo 和 Garmin 两款码表支架，并在 Fusion 360 中模拟了 25 牛顿的向下载荷。用 PA 12 尼龙打印的成品重约 30 克。",
  "3,758 downloads · 131 likes on Thingiverse · Dec 2026": "Thingiverse 上有 3,758 次下载、131 个赞 · 截至 2026 年 12 月",
  "Fit two Instax Mini photos on a 4 × 6 print. Crop each shot and export a JPEG or PNG without uploading your photos.": "在一张 4 × 6 英寸相纸上排下两张 Instax Mini 照片。裁剪和导出 JPEG 或 PNG 都在本地完成，无需上传照片。",
  "Miata ECU Repair": "Miata 发动机控制单元维修",
  "Automotive electronics": "汽车电子",
  "A friend’s 1995 Mazda Miata had a faulty engine controller. I traced the circuit faults, soldered in replacement parts, and verified the repair.": "朋友的 1995 款马自达 Miata 发动机控制单元出了故障。我沿着电路排查，焊上新元件，再通电验证维修效果。",
  "I built a transcription tool for friends who only need it now and then. Bring your own API key and pay for the audio you transcribe.": "我给偶尔需要把录音转成文字的朋友做了这个工具。使用自己的 API 密钥，只需为实际转写的音频付费。",
  "Protocol Analysis Published Research": "通信协议分析 · 已发表论文",
  "I compared the ways UART, SPI, and I²C move data between devices and presented the paper at IEEE EEBDA in 2023.": "我比较了 UART、SPI 和 I²C 在设备之间传输数据的方式，并于 2023 年在 IEEE EEBDA 会议上报告了这项研究。",
  "Echoes of Change": "变迁的回响",
  "Music History · Research": "音乐史 · 研究",
  "A look at Mariya Takeuchi and the rise of city pop in Japan in the 1980s.": "从竹内玛莉亚的音乐出发，回看 20 世纪 80 年代日本城市流行乐（City Pop）的兴起。",
  "I built a browser tool to split a day of ADS-B data into individual flights and trace each aircraft’s path from a CSV file.": "我做了一个浏览器工具，可以把一整天的 ADS-B 数据拆成单次飞行记录，再从 CSV 文件还原每架飞机的航迹。",
  "View all 8 projects": "查看全部 8 个项目",
  "View résumé": "查看简历",
  "Sep 2026 – Present": "2026 年 9 月至今",
  "Safran Electronics & Defense": "赛峰电子与防务",
  "Electrical Engineering Intern, Avionics MRO · Grand Prairie, TX": "电气工程实习生 · 航电维修与大修（MRO）· 得州大草原城",
  "Sometimes my job is to cut the power. The trick is knowing exactly when to turn it back on. At Safran, I developed an asynchronous power interrupt method. An external test bench times each cut to last about 100 milliseconds, triggering eight power supply test patterns during programming.": "有时候，我的工作就是断电。真正考验技术的是，什么时候把电接回去。在赛峰，我设计了一种异步断电方法，让外部测试台精确控制每次约 100 毫秒的断电时间，在编程过程中触发八种电源测试模式。",
  "Test bench": "测试台",
  "I draw schematics for an avionics test box and reverse-engineer the communication protocols the equipment uses.": "我为航电测试箱绘制电路原理图，并通过逆向分析弄清设备之间的通信协议。",
  "Fault isolation": "故障定位",
  "I use each bench result to decide what to test next, narrowing down the possible causes of a fault.": "每次台架测试的结果都决定着下一步测什么。我就这样一步步缩小范围，直到找到故障根源。",
  "Repair decisions": "维修决策",
  "For critical repairs, I work with local teams and engineering headquarters in France. I guide technicians through troubleshooting and issue engineering dispositions and repair approvals.": "遇到关键维修任务，我会与当地团队和法国工程总部协作，指导技术人员排查故障，出具工程处置意见和维修批准文件。",
  "Summer 2026": "2026 年夏",
  "Beckhoff Automation": "倍福自动化",
  "Engineering intern": "工程实习生",
  "I worked on machines that had to see, decide, and move in sync. On one line, a camera located each part and a conveyor carried it to a rotary cutter. I calibrated the camera and connected it to the motion controls in TwinCAT.": "我参与调试的机器需要把视觉识别、判断和运动控制同步起来。在一条生产线上，相机定位零件，传送带再把零件送往旋转切刀。我负责标定相机，并在 TwinCAT 中接入运动控制系统。",
  "Writing robot": "写字机器人",
  "I used Python and ADS to feed G-code to a PLC. The tricky part was keeping the pen moves and buffer updates in step across repeated runs.": "我用 Python 和 ADS 向 PLC 发送 G 代码。最难的是让机器人反复书写时，笔尖的动作始终跟得上缓冲区的更新。",
  "Delta robot": "Delta 机器人",
  "I coordinated three linked axes, a rotary axis, and conveyors using a virtual Cartesian coordinate system.": "我用虚拟笛卡尔坐标系统协调三个联动轴、一个旋转轴和传送带的运动。",
  "Industrial AI": "工业人工智能",
  "I tested how an AI agent could inspect a TwinCAT project and its hardware configuration through MCP tools.": "我测试了 AI 智能体如何通过 MCP 工具检查 TwinCAT 项目及其硬件配置。",
  "Aug 2025 – May 2026": "2025 年 8 月至 2026 年 5 月",
  "Automotive Radar with Texas Instruments": "与德州仪器合作开发车载雷达",
  "Senior Design": "毕业设计",
  "A radar can see several cars at once. Which one matters to the driver? I wrote range, relative velocity, and target selection logic for a forward collision warning system and tested it on the road using TI’s 77 GHz AWR2944P radar.": "雷达能同时看到好几辆车，哪一辆最值得驾驶员注意？我为前向碰撞预警系统编写了测距、相对速度计算和目标选择逻辑，并用德州仪器的 77 GHz AWR2944P 雷达进行了道路测试。",
  "SMU Lyle School of Engineering": "SMU 莱尔工程学院",
  "Researcher and TA @ Semiconductor Department": "半导体系研究员兼助教",
  "I tested digital logic in Siemens Tessent and helped 20 students set up lab equipment and troubleshoot their experiments. In a separate fabrication course, I learned how a transistor goes from a drawing to a device on a wafer.": "我用 Siemens Tessent 测试数字逻辑电路，也帮助 20 名学生搭建实验设备、排查问题。在另一门芯片制造课上，我学到了如何把图纸上的晶体管做在晶圆上。",
  "Explore the chip test study": "了解芯片测试研究",
  "May – Aug 2024": "2024 年 5 月至 8 月",
  "SMU Physics Laboratory": "SMU 物理实验室",
  "Research assistant · ATLAS": "研究助理 · ATLAS 实验",
  "I automated optical fiber reliability tests for the ATLAS experiment at CERN. Python and PyVISA let me run the same measurements across instruments with different connections, then track down calibration and communication issues.": "我为欧洲核子研究中心（CERN）的 ATLAS 实验开发了光纤可靠性自动测试程序。借助 Python 和 PyVISA，我让不同接口的仪器执行相同的测量，再逐一排查校准和通信问题。",
  "ATLAS instrumentation at Southern Methodist University": "SMU 的 ATLAS 实验仪器",
  "2026 – Present": "2026 年至今",
  "Flight training & ADS-B": "飞行训练与 ADS-B",
  "Student pilot · Marcus Air": "飞行学员 · Marcus Air",
  "I’m learning to fly a Cessna 172 in Mesquite, Texas. Between lessons I’ve been building an ESP32 aircraft display and comparing how well different ADS-B sources cover the same stretch of sky.": "我在得州梅斯基特学习驾驶塞斯纳 172。课余时间，我用 ESP32 制作飞机动态显示屏，比较不同 ADS-B 数据源对同一片空域的覆盖情况。",
  "Open smartADSB": "打开 smartADSB",
  "IEEE & live production": "IEEE 与现场制作",
  "Student leadership": "学生组织工作",
  "As secretary of SMU’s IEEE Student Branch, I organized engineering events and managed our digital outreach. In high school I led a stage crew, mixing live sound and coordinating lighting, recording, and scene changes.": "担任 SMU IEEE 学生分会秘书期间，我组织工程活动，也负责线上宣传。高中时我带领舞台团队，负责现场混音，协调灯光、录制和转场。",
  "SMU IEEE students showing a hardware project": "SMU IEEE 学生展示硬件项目",
  "Spatial computing": "空间计算",
  "Independent exploration": "个人探索",
  "I’m experimenting with AR on iOS. I use 3D models to explore how someone might place and manipulate a digital object in a real room.": "我在 iOS 上尝试增强现实（AR），用三维模型探索如何在真实房间里摆放和操控虚拟物体。",
  "View Mustang Band photo": "查看 Mustang 乐队照片",
  "Henry playing saxophone with the Mustang Band": "Henry 在 Mustang 乐队演奏萨克斯",
  "I’m Shenqiu Huang. My friends call me Henry. I grew up in Shanghai and now live in Dallas, where I study electrical and computer engineering at Southern Methodist University and minor in saxophone performance.": "我叫 Shenqiu Huang，朋友们都叫我 Henry。我在上海长大，现在住在达拉斯，就读于南卫理公会大学（SMU），主修电子与计算机工程，辅修萨克斯演奏。",
  "I fell in love with aviation when I started studying ECE. In the lab, I learned how devices talk to each other by tracing signals on an oscilloscope. When I started flying, I found myself just as fascinated by the Garmin display in the cockpit.": "刚开始学电子与计算机工程时，我就迷上了航空。在实验室里，我盯着示波器上的波形，琢磨设备之间是怎么“对话”的。后来开始学飞，我又迷上了驾驶舱里的 Garmin 显示屏。",
  "I could spend hours studying how one screen brings pitch, bank angle, and altitude together. To me, the art of avionics is turning analog signals into a digital picture a pilot can read at a glance. That’s the kind of precision I want to bring to my own work.": "俯仰角、坡度、高度，这么多信息，怎么就能在同一块屏幕上显示得如此清楚？光是研究这一点，我就能看上好几个小时。把模拟信号变成飞行员一眼就能读懂的数字画面，这就是我眼中航电的艺术。我也希望自己做事，能像飞机上的仪表一样精准。",
  "Away from my work at Safran and the lab at SMU, you’ll find me cycling around White Rock Lake, learning to fly a Cessna 172 at KHQZ, or planning a trip to visit friends.": "离开赛峰的工作台和学校的实验室，你多半会在白岩湖畔看到我骑车，或是在 KHQZ 机场看到我学开塞斯纳 172。再不然，我大概正在筹划下一趟去看朋友的旅行。",
  "Say hello": "打个招呼",
  "Photo gallery": "相册",
  "Life in frames": "生活掠影",
  "Previous photo": "上一张照片",
  "Next photo": "下一张照片",
  "Filter photos": "筛选照片",
  "Portraits": "我的肖像",
  "Other": "其他",
  "On stage": "舞台上",
  "A group of cyclists training on a closed road": "一群骑手在封闭道路上训练",
  "Cycling training": "骑行训练",
  "An open Miata engine control unit next to a multimeter": "工作台上打开的 Miata 发动机控制单元和万用表",
  "On the workbench": "工作台上",
  "On the apron": "停机坪上",
  "Henry in a blue bow tie and Mustang Band uniform": "Henry 戴着蓝色领结，身穿 Mustang 乐队制服",
  "In the stands": "看台上",
  "By the water": "水边",
  "After the ride": "骑行之后",
  "A road bike leaning against a bench at White Rock Lake": "一辆靠在白岩湖畔长椅上的公路车",
  "White Rock Lake": "白岩湖",
  "Henry sitting at the controls of a parked airliner": "Henry 坐在停靠中的客机驾驶舱里",
  "Flight deck visit": "探访驾驶舱",
  "Henry working underneath a car on a lift": "Henry 在举升机下检修汽车",
  "Under the car": "车底检修",
  "People walking along the shops near Sensō-ji in Tokyo": "行人走在浅草寺附近的商店街上",
  "Sensō-ji, Tokyo": "东京 · 浅草寺",
  "Henry playing saxophone with the SMU Mustang Band": "Henry 与 SMU Mustang 乐队一起演奏萨克斯",
  "Mustang Band": "Mustang 乐队",
  "A group portrait with the Mustang Band in the stadium": "Mustang 乐队成员在体育场看台合影",
  "Game night": "比赛之夜",
  "Henry laughing beneath a starry sky": "Henry 在星空下开怀大笑",
  "Under the stars": "星空下",
  "A wooden pier stretching into a lake at sunset": "黄昏时伸向湖面的木栈桥",
  "Last light": "最后一缕光",
  "Copy email address": "复制邮箱地址",
  "Social profiles": "社交平台",
  "Back to top": "返回顶部",
  "Close photo": "关闭照片",
  "Previous image": "上一张",
  "Next image": "下一张",
  "Open PDF": "打开 PDF",
  "Download": "下载",
  "Close résumé": "关闭简历",
  "Open original résumé PDF": "打开简历原件",
  "One-page résumé for Shenqiu (Henry) Huang. Open the PDF for the full text.": "Shenqiu (Henry) Huang 的单页简历。打开 PDF 阅读全文。",
  "Close project": "关闭项目",
  "Open ARINC 429 PDF": "打开 ARINC 429 研究报告",
  "I compared factory tests with self-tests built into an ARINC 429 controller. Adding 32 test points let the chip detect 86.46% of the faults the factory test found, up from 50.97% with the same 256 test patterns.": "我比较了 ARINC 429 控制器的出厂测试和芯片内建自测试。同样使用 256 组测试向量，增加 32 个测试点后，自测试能检出的出厂测试已知故障比例从 50.97% 提高到 86.46%。",
  "Project details": "项目详情",
  "Open Echoes of Change PDF": "打开《变迁的回响》论文",
  "What gave Mariya Takeuchi’s “Plastic Love” its sound, and why did it find a new audience decades later? I traced the song from Japan’s 1980s city pop scene to its revival online, looking at the lyrics, instruments and production along the way.": "竹内玛莉亚的《Plastic Love》为何听起来如此独特？几十年后，它又如何遇到一批新听众？我从歌词、配器和制作入手，追溯这首歌从 20 世纪 80 年代日本城市流行乐兴起到在网上重新走红的历程。",
  "The open ECU and multimeter on my workbench": "拆开的发动机控制单元和工作台上的万用表",
  "Summer 2025 · Electronics": "2025 年夏 · 电子维修",
  "When a friend’s 1995 Mazda Miata needed an ECU repair, I took the engine controller to my workbench. I traced the faults on the board, replaced the failed components, and checked that the controller worked again.": "朋友的 1995 款马自达 Miata 需要维修发动机控制单元，我便把它带回工作台。沿着电路板找到故障、更换失效元件后，我又测试了一遍，确认控制单元恢复正常。"
};
  const key = 'portfolio-language';
  const url = new URL(location.href);
  let language = url.searchParams.get('lang');
  try { language ??= localStorage.getItem(key); } catch {}
  const chinese = language === 'zh';
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  for (const button of document.querySelectorAll('[data-language]')) {
    const code = button.dataset.language;
    button.setAttribute('aria-pressed', String(code === (chinese ? 'zh' : 'en')));
    button.addEventListener('click', () => {
      try { localStorage.setItem(key, code); } catch {}
      if (document.documentElement.lang.startsWith(code)) {
        button.closest('details').open = false;
        return;
      }
      const target = new URL(location.href);
      target.searchParams.set('lang', code);
      location.replace(target);
    });
  }
  if (!chinese) return;
  // Translate before the title animation and gallery read their initial text.
  const translate = text => Object.hasOwn(translations,text) ? translations[text] : text;
  document.title = translate(document.title);
  document.querySelector('meta[name="description"]').content = 'Henry Huang 的个人主页。记录我在达拉斯学习电子与计算机工程、演奏萨克斯、骑行和学飞的经历，分享工程项目、研究与摄影作品。';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script,style,noscript,svg')) continue;
    const text = node.data.trim();
    if (Object.hasOwn(translations,text)) node.data = node.data.replace(text, translations[text]);
  }
  for (const el of document.querySelectorAll('[aria-label], img[alt], [title]')) {
    for (const attr of ['aria-label','alt','title']) {
      const value = el.getAttribute(attr);
      if (!value) continue;
      const prefix = 'View photo — ';
      el.setAttribute(attr, value.startsWith(prefix) ? '查看照片 · ' + translate(value.slice(prefix.length)) : translate(value));
    }
  }
})();
