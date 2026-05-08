// ===== DATA: 44 Vocabulary Items =====
const vocabulary = [
  {
    id: 1,
    group: 1,
    en: "IDE",
    cn: "集成开发环境",
    imageKey: "ide",
    explanation:
      'IDE就像一间工具齐全的工作室，桌子、灯光、电源都已经摆好，你进来就能干活。它是一个把写代码、运行程序、查错工具整合在一起的软件。在vibe coding里，它让你不用切来切去找工具，专注在"想法变代码"这件事上。',
  },
  {
    id: 2,
    group: 1,
    en: "VS Code",
    cn: "代码编辑器",
    imageKey: "vscode",
    explanation:
      "VS Code像一把瑞士军刀，轻便但功能很多。是IDE的一种，可以安装插件扩展功能。在vibe coding里，它是你最顺手的创作台，可以装AI插件直接对话式写代码。",
  },
  {
    id: 3,
    group: 1,
    en: "Terminal",
    cn: "终端",
    imageKey: "terminal",
    explanation:
      "终端就像黑色控制台，你输入命令，电脑立刻执行。它是通过文字指令直接操作系统和程序的界面。在vibe coding里，它让你用几行命令快速启动项目、安装工具、跑程序。",
  },
  {
    id: 4,
    group: 1,
    en: "Environment Variable",
    cn: "环境变量",
    imageKey: "env",
    explanation:
      "环境变量像是贴在机器旁边的说明标签，告诉它去哪找工具。它是系统中存储关键配置信息的地方，比如路径或密钥。在vibe coding里，它帮你安全地存API key，让AI工具正常工作而不暴露秘密。",
  },
  {
    id: 5,
    group: 1,
    en: "Global Folder",
    cn: "全局文件夹",
    imageKey: "global",
    explanation:
      "全局文件夹像一间公共仓库，所有项目都能进来拿工具。它是系统级别的存储位置，安装的内容可以被多个项目使用。在vibe coding里，它让常用工具一次安装，到处可用，不用每次重新配置。",
  },
  {
    id: 6,
    group: 1,
    en: "Node.js",
    cn: "Node.js",
    imageKey: "nodejs",
    explanation:
      "Node.js像一个发动机，让JavaScript不仅能在网页里跑，也能在电脑上跑。它是一个运行环境，使JavaScript可以执行后台程序。在vibe coding里，它让你用同一套语言写网页、写脚本、写AI自动化流程。",
  },
  {
    id: 7,
    group: 1,
    en: "npm",
    cn: "包管理器",
    imageKey: "npm",
    explanation:
      "npm像一个大型工具超市，你想要什么功能直接下载。它是Node.js的包管理器，用来安装和管理代码模块。在vibe coding里，它帮你快速接入现成功能，比如UI组件或AI接口。",
  },
  {
    id: 8,
    group: 1,
    en: "Dependency",
    cn: "依赖",
    imageKey: "dependency",
    explanation:
      "依赖就像做饭时必须用到的调料，没有它菜就做不成。它指的是项目运行所必须引用的外部代码或工具。在vibe coding里，它决定你的项目能不能顺利启动和运行。",
  },
  {
    id: 9,
    group: 1,
    en: "Local",
    cn: "本地",
    imageKey: "local",
    explanation:
      "本地像你家厨房，你在自己电脑上直接操作。它指程序在你自己的设备上运行。在vibe coding里，本地是你安全试错、随便实验的地方。",
  },
  {
    id: 10,
    group: 1,
    en: "Server",
    cn: "服务器",
    imageKey: "server",
    explanation:
      "服务器像一台24小时开机的机器，随时等着别人访问。它是一台专门用来存储数据和运行程序的远程计算机。在vibe coding里，它让你的作品不只存在你电脑，而是能被全世界访问。",
  },
  {
    id: 11,
    group: 1,
    en: "Deploy",
    cn: "部署",
    imageKey: "deploy",
    explanation:
      '部署像把做好的菜端到餐厅，让客人能点到。它是把本地开发完成的程序上传到服务器运行。在vibe coding里，部署是从"玩具项目"到"真实产品"的关键一步。',
  },

  {
    id: 12,
    group: 2,
    en: "Git",
    cn: "版本控制",
    imageKey: "git",
    explanation:
      "Git像一台时间机器，每次保存都会留下一个可回到的历史节点。它是一个版本管理工具，用来记录代码的每次改动。在vibe coding里，它让你大胆实验，因为随时可以回退。",
  },
  {
    id: 13,
    group: 2,
    en: "GitHub",
    cn: "代码托管平台",
    imageKey: "github",
    explanation:
      "GitHub像一个公开的代码仓库广场，所有人都可以协作。它是托管Git仓库的平台，用来存储和共享代码。在vibe coding里，它是展示作品和远程备份的地方。",
  },
  {
    id: 14,
    group: 2,
    en: "Repository",
    cn: "仓库",
    imageKey: "repository",
    explanation:
      "仓库像一个带目录的项目文件箱，所有代码都放在里面。它是存放项目代码和历史记录的容器。在vibe coding里，它是一个完整创作单位的载体。",
  },
  {
    id: 15,
    group: 2,
    en: "Commit",
    cn: "提交",
    imageKey: "commit",
    explanation:
      "提交像给文件拍一张快照，并贴上时间标签。它是一次代码保存记录，标记当前状态。在vibe coding里，它帮你把进度阶段性保存下来。",
  },
  {
    id: 16,
    group: 2,
    en: "Push",
    cn: "推",
    imageKey: "push",
    explanation:
      '推像把你电脑里的改动寄到远程仓库。它是把本地版本同步到"网上"在vibe coding里，它让你的创作成果同步到线上。',
  },
  {
    id: 17,
    group: 2,
    en: "Pull",
    cn: "拉",
    imageKey: "pull",
    explanation:
      '拉像从远程仓库把最新代码拽到自己电脑。它是把"网上"的更新同步到本地。在vibe coding里，它保证你总是在最新版本上继续创作。',
  },
  {
    id: 18,
    group: 2,
    en: "README",
    cn: "说明文档",
    imageKey: "readme",
    explanation:
      "README像项目门口的说明书，告诉别人怎么玩。它是一个介绍项目用途、安装方法的说明文件。在vibe coding里，它帮你把想法讲清楚，让AI或别人快速理解你的项目。",
  },
  {
    id: 19,
    group: 2,
    en: "Markdown",
    cn: "md文件",
    imageKey: "mdfile",
    explanation:
      "md文件像可自动排版的笔记本，写起来简单，看起来整齐。里面写的都是人话而非代码。在vibe coding里，它是写提示词、写说明、写AI工作流的常用格式。",
  },
  {
    id: 20,
    group: 2,
    en: "Path",
    cn: "路径",
    imageKey: "path",
    explanation:
      "路径像地图上的路线，告诉电脑文件在哪。它是文件在系统中的位置地址。在vibe coding里，正确路径能让程序找到模型、数据和脚本。",
  },
  {
    id: 21,
    group: 2,
    en: "JSON",
    cn: "数据格式",
    imageKey: "json",
    explanation:
      "JSON像一个结构清晰的快递清单，数据按键值配对摆放。它是一种常用的数据格式，用来传递信息。在vibe coding里，它常用于配置文件或AI接口数据交换。",
  },
  {
    id: 22,
    group: 2,
    en: "Script",
    cn: "脚本",
    imageKey: "script",
    explanation:
      "脚本像一段提前写好的指令清单，按顺序自动执行。它是一组可运行的命令，用来自动完成任务。在vibe coding里，它能把重复操作变成一键执行，提高创作效率。",
  },

  {
    id: 23,
    group: 3,
    en: "Frontend",
    cn: "前端",
    imageKey: "frontend",
    explanation:
      '前端像餐厅的大厅，是用户能直接看到的部分。它是负责界面展示和用户交互的代码。在vibe coding里，它决定你的想法能不能变成"看得见、点得动"的产品。',
  },
  {
    id: 24,
    group: 3,
    en: "Backend",
    cn: "后端",
    imageKey: "backend",
    explanation:
      "后端像餐厅的厨房，负责真正做菜。它是处理数据、逻辑和存储的程序部分。在vibe coding里，它支撑功能运转，比如存用户数据或处理AI请求。",
  },
  {
    id: 25,
    group: 3,
    en: "HTML",
    cn: "超文本标记语言",
    imageKey: "html",
    explanation:
      "HTML像建筑的钢筋骨架，决定网页结构。它是网页的基础标记语言，用来定义页面内容。在vibe coding里，它是你快速搭出页面原型的第一步。",
  },
  {
    id: 26,
    group: 3,
    en: "API",
    cn: "应用程序接口",
    imageKey: "api",
    explanation:
      "接口像服务窗口，你递请求，它给回应。它是不同系统之间交换数据的通道。在vibe coding里，它让你接入AI模型、支付系统或数据库。",
  },
  {
    id: 27,
    group: 3,
    en: "Supabase",
    cn: "后端服务",
    imageKey: "supabase",
    explanation:
      "Supabase像一个现成的数据仓库，帮你存数据和管理用户。它是一个后端服务平台，提供数据库和认证功能。在vibe coding里，它让你不用自己写复杂后端就能做出完整应用。",
  },
  {
    id: 28,
    group: 3,
    en: "Vercel",
    cn: "部署平台",
    imageKey: "vercel",
    explanation:
      "Vercel像一个自动发布平台，把代码一键上线。它是一个部署前端项目的云服务。在vibe coding里，它帮你把作品快速公开给别人访问。",
  },
  {
    id: 29,
    group: 3,
    en: "Plugin",
    cn: "插件",
    imageKey: "plugin",
    explanation:
      "插件像给软件装外挂功能，装上就能多一种能力。它是扩展程序功能的附加模块。在vibe coding里，插件能让你的编辑器直接连接AI或自动补全代码。",
  },
  {
    id: 30,
    group: 3,
    en: "Bug",
    cn: "程序错误",
    imageKey: "bug",
    explanation:
      "Bug像程序里的小裂缝，可能让整个系统出问题。它是代码中的错误或异常行为。在vibe coding里，发现Bug意味着你离稳定产品更近一步。",
  },
  {
    id: 31,
    group: 3,
    en: "Debug",
    cn: "调试",
    imageKey: "debug",
    explanation:
      "调试像排查故障的维修过程，一步步找出问题源头。它是定位并修复代码错误的过程。在vibe coding里，可以把报错信息发送给Claude让他帮忙分析。",
  },
  {
    id: 32,
    group: 3,
    en: "Workflow",
    cn: "工作流",
    imageKey: "workflow",
    explanation:
      '工作流像流水线，步骤按顺序自动运转。它是任务之间的执行顺序和连接方式。在vibe coding里，它能把"输入想法→调用AI→生成页面"自动串起来。',
  },
  {
    id: 33,
    group: 3,
    en: "MCP",
    cn: "模型上下文协议",
    imageKey: "mcp",
    explanation:
      "MCP像一个任务调度中心，统一管理多个能力模块。它是一种把多个功能组件组合调用的机制。在vibe coding里，它让多个AI能力协同工作，而不是各自为战。",
  },
  {
    id: 34,
    group: 3,
    en: "Claude",
    cn: "AI助手",
    imageKey: "claude",
    explanation:
      "Claude像一个坐在你面前的超级助理，你说话，它立刻思考并回应，并且可以直接调用工具修改测试代码，可以住在VScode或者终端里，帮你写代码、改Bug、设计结构。",
  },
  {
    id: 35,
    group: 3,
    en: "Prompt",
    cn: "提示词",
    imageKey: "prompt",
    explanation:
      "提示词像你给助理下达的指令条，你说清楚，它才会做对。它是你输入给AI的具体要求或问题。在vibe coding里，提示词质量直接决定输出质量。",
  },
  {
    id: 36,
    group: 3,
    en: "System Prompt",
    cn: "系统提示词",
    imageKey: "systemprompt",
    explanation:
      "系统提示词像写在助理脑子里的长期规则。它是在对话开始前设定AI行为方式的隐藏指令。在vibe coding里，它能稳定输出风格和逻辑结构。",
  },
  {
    id: 37,
    group: 3,
    en: "Chain-of-Thought",
    cn: "思维链",
    imageKey: "chainofthought",
    explanation:
      "思维链像老师解数学题时把步骤写出来。它是模型在回答复杂问题时展开推理过程的方式。在vibe coding里，它能帮你看清AI是怎么推理代码问题的。",
  },
  {
    id: 38,
    group: 3,
    en: "Context Window",
    cn: "上下文窗口",
    imageKey: "contextwindow",
    explanation:
      "上下文窗口像一张有限大小的记忆白板，写满就得擦掉旧内容。它是模型一次能读取和记住的文字长度范围。在vibe coding里，它决定你能给AI多少项目背景。",
  },
  {
    id: 39,
    group: 3,
    en: "Token",
    cn: "词元",
    imageKey: "token",
    explanation:
      "词元像拼装积木的最小块，一句话由很多小块组成。调用AI会消耗token越多越贵。在vibe coding里，它影响成本和输入长度限制。",
  },
  {
    id: 40,
    group: 3,
    en: "Multimodal",
    cn: "多模态",
    imageKey: "multimodal",
    explanation:
      "多模态像一个既能听、能看、还能读的助手。它是模型同时处理文字、图片甚至音频等多种输入的能力。在vibe coding里，它让你用图片或草图直接生成代码。",
  },
  {
    id: 41,
    group: 3,
    en: "Hallucination",
    cn: "幻觉",
    imageKey: "hallucination",
    explanation:
      "幻觉像一个自信但记错细节的人。它是模型在没有真实依据时编造内容的现象。在vibe coding里，它提醒你必须验证AI生成的代码。",
  },
  {
    id: 42,
    group: 3,
    en: "Agent",
    cn: "智能体",
    imageKey: "agent",
    explanation:
      "智能体像一个会主动执行任务的数字员工。除了能聊天还能调用工具完成任务。在vibe coding里，它能直接在你的IDE里面改代码做测试。",
  },
  {
    id: 43,
    group: 3,
    en: "Skill",
    cn: "技能",
    imageKey: "skill",
    explanation:
      "Skill像是AI掌握的技能包，里面包含说明文档，脚本和例子。让AI在特定任务上表现更稳定。在vibe coding里，它能让AI更稳定，更专业输出。",
  },
  {
    id: 44,
    group: 3,
    en: "Cloud",
    cn: "云端",
    imageKey: "cloud",
    explanation:
      "云端像一座远程机房，你不用买机器也能用算力。它是通过互联网运行和存储程序的远程服务器环境。在vibe coding里，它让你的AI应用持续在线运行，而不依赖你电脑开机。",
  },
];

const groupNames = {
  1: "C:\\Learning\\Env_Basics",
  2: "C:\\Learning\\Git_Projects",
  3: "C:\\Learning\\Web_Data_AI",
  4: "C:\\Learning\\AI_Tech",
};

// ===== STATE =====
let currentPage = 1;
let currentModalVocab = null;
let testQueue = [];
let testIndex = 0;
let testErrors = [];
let testCorrectCount = 0;
let currentTestVocab = null;
let isWrongTestMode = false;

// ===== STORAGE =====
const Storage = {
  getLearned() {
    return JSON.parse(localStorage.getItem("learnedVocab")) || [];
  },
  toggleLearned(id) {
    const learned = this.getLearned();
    const index = learned.indexOf(id);
    if (index > -1) learned.splice(index, 1);
    else learned.push(id);
    localStorage.setItem("learnedVocab", JSON.stringify(learned));
    return learned.includes(id);
  },
  getPage() {
    return parseInt(localStorage.getItem("currentPage")) || 1;
  },
  setPage(page) {
    localStorage.setItem("currentPage", page);
  },
  getWrongAnswers() {
    return JSON.parse(localStorage.getItem("wrongAnswers")) || [];
  },
  addWrongAnswer(id) {
    const wrong = this.getWrongAnswers();
    if (!wrong.includes(id)) {
      wrong.push(id);
      localStorage.setItem("wrongAnswers", JSON.stringify(wrong));
    }
  },
  removeWrongAnswer(id) {
    const wrong = this.getWrongAnswers();
    const index = wrong.indexOf(id);
    if (index > -1) {
      wrong.splice(index, 1);
      localStorage.setItem("wrongAnswers", JSON.stringify(wrong));
    }
  },
  getWrongCount() {
    return this.getWrongAnswers().length;
  },
  getFocusMode() {
    return localStorage.getItem("focusMode") === "true";
  },
  setFocusMode(val) {
    localStorage.setItem("focusMode", val);
  },
  getA11yMode() {
    return localStorage.getItem("a11yMode") || "default";
  },
  setA11yMode(val) {
    localStorage.setItem("a11yMode", val);
  },
};

// ===== RENDERING =====
function renderCards() {
  const grid = document.getElementById("cardGrid");
  const startId = (currentPage - 1) * 11 + 1;
  const endId = startId + 10;
  const pageVocabs = vocabulary.filter((v) => v.id >= startId && v.id <= endId);
  const learned = Storage.getLearned();

  grid.innerHTML = "";

  pageVocabs.forEach((vocab) => {
    const isLearned = learned.includes(vocab.id);
    const container = document.createElement("div");
    container.className = `card-container${isLearned ? " learned" : ""}`;
    container.dataset.id = vocab.id;
    container.draggable = true;
    container.ondragstart = (e) =>
      e.dataTransfer.setData("text/plain", vocab.id);
    container.onclick = () => handleCardClick(vocab);

    container.innerHTML = `
                    <div class="card">
                        <div class="card-face card-front">
                            <div>[ ${vocab.en.toUpperCase()} ]</div>
                        </div>
                    </div>
                `;
    grid.appendChild(container);
  });

  // Add the Recycle Bin
  const binContainer = document.createElement("div");
  binContainer.className = "card-container recycle-bin";
  binContainer.ondragover = (e) => {
    e.preventDefault();
    binContainer.style.transform = "scale(1.1)";
  };
  binContainer.ondragleave = (e) => {
    binContainer.style.transform = "scale(1)";
  };
  binContainer.ondrop = (e) => {
    e.preventDefault();
    binContainer.style.transform = "scale(1)";
    const id = parseInt(e.dataTransfer.getData("text/plain"));
    if (id) {
      const learned = Storage.getLearned();
      if (!learned.includes(id)) {
        Storage.toggleLearned(id);
        renderCards();
        closeModal(); // If open
      }
    }
  };

  binContainer.innerHTML = `
                <div class="card">
                    <div class="card-face card-front" style="color:var(--accent-muted); flex-direction:row; font-size:11px;">
                        <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='24' height='24' shape-rendering='crispEdges'><rect x='14' y='4' width='4' height='2' fill='%23b347a8'/><rect x='10' y='6' width='12' height='2' fill='%23b347a8'/><rect x='6' y='8' width='20' height='2' fill='%23b347a8'/><rect x='7' y='9' width='18' height='1' fill='%237a5cff'/><rect x='8' y='10' width='16' height='18' fill='%2316122b'/><rect x='7' y='10' width='1' height='18' fill='%23b347a8'/><rect x='24' y='10' width='1' height='18' fill='%23b347a8'/><rect x='8' y='28' width='16' height='1' fill='%23b347a8'/><rect x='11' y='12' width='2' height='14' fill='%237a5cff'/><rect x='15' y='12' width='2' height='14' fill='%237a5cff'/><rect x='19' y='12' width='2' height='14' fill='%237a5cff'/></svg>">
                        [ RECYCLE BIN ]
                    </div>
                </div>
            `;
  grid.appendChild(binContainer);

  updateUI();
}

function updateUI() {
  document.getElementById("pageIndicator").textContent =
    `SET ${currentPage} / 4`;

  const pBtn = document.getElementById("prevBtn");
  const nBtn = document.getElementById("nextBtn");
  if (currentPage === 1) pBtn.setAttribute("disabled", "true");
  else pBtn.removeAttribute("disabled");
  if (currentPage === 4) nBtn.setAttribute("disabled", "true");
  else nBtn.removeAttribute("disabled");
}

setInterval(() => {
  const now = new Date();
  let h = now.getHours();
  let m = now.getMinutes().toString().padStart(2, "0");
  let ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  document.getElementById("clockTime").textContent = `${h}:${m} ${ampm}`;
}, 1000);

// ===== PAGINATION =====
function changePage(delta) {
  const newPage = currentPage + delta;
  if (newPage >= 1 && newPage <= 4) {
    currentPage = newPage;
    Storage.setPage(currentPage);
    renderCards();
  }
}

// ===== CARD INTERACTION =====
function handleCardClick(vocab) {
  // Open modal instantly (Double-click/click effect)
  openModal(vocab);
}

// ===== MODAL =====
function openModal(vocab) {
  currentModalVocab = vocab;
  const learned = Storage.getLearned();
  const isLearned = learned.includes(vocab.id);

  document.getElementById("modalTitle").textContent = vocab.en;
  document.getElementById("modalSubtitle").textContent = vocab.cn;
  document.getElementById("modalExplanation").textContent = vocab.explanation;

  const imagesContainer = document.getElementById("modalImages");
  imagesContainer.innerHTML = `
                <img src="images/${vocab.imageKey}_screenshot.png" onerror="this.style.display='none'">
                <img src="images/${vocab.imageKey}_comic.png" onerror="this.style.display='none'">
            `;

  const btn = document.getElementById("modalLearnBtn");
  btn.textContent = isLearned ? "还原文件" : "移至回收站";
  btn.className = `modal-learn-btn${isLearned ? " learned" : ""}`;

  document.getElementById("modalOverlay").classList.add("active");
}

function closeModal(event) {
  if (event && event.target !== event.currentTarget) return;
  document.getElementById("modalOverlay").classList.remove("active");
  currentModalVocab = null;
}

function toggleLearnedFromModal() {
  if (!currentModalVocab) return;
  const isNowLearned = Storage.toggleLearned(currentModalVocab.id);
  renderCards();

  const btn = document.getElementById("modalLearnBtn");
  btn.textContent = isNowLearned ? "还原文件" : "移至回收站";
  btn.className = `modal-learn-btn${isNowLearned ? " learned" : ""}`;
}

// ===== TEST MODE =====
function getSecondSentence(explanation) {
  const sentences = explanation.split("。").filter((s) => s.trim());
  return sentences.length >= 2 ? sentences[1].trim() + "。" : explanation;
}

function openMav() {
  document.getElementById("mavOverlay").classList.remove("hidden");
}

function closeMav() {
  document.getElementById("mavOverlay").classList.add("hidden");
}

function startTest() {
  isWrongTestMode = false;
  const learned = Storage.getLearned();
  testQueue = vocabulary.filter((v) => !learned.includes(v.id));
  testErrors = [];
  testCorrectCount = 0;
  testIndex = 0;

  if (testQueue.length === 0) {
    alert("未发现病毒感染。所有文件系统均安全。");
    return;
  }

  testQueue = testQueue.sort(() => Math.random() - 0.5);
  document.getElementById("testOverlay").classList.remove("hidden");
  document.getElementById("testResults").classList.add("hidden");
  document
    .getElementById("testVocabEn")
    .parentElement.classList.remove("hidden");
  document.getElementById("testOptions").classList.remove("hidden");
  showTestVocab();
}

function startWrongTest() {
  const wrongIds = Storage.getWrongAnswers();

  if (wrongIds.length === 0) {
    alert("隔离日志为空。系统安全。");
    return;
  }

  isWrongTestMode = true;
  testQueue = vocabulary.filter((v) => wrongIds.includes(v.id));
  testErrors = [];
  testCorrectCount = 0;
  testIndex = 0;

  testQueue = testQueue.sort(() => Math.random() - 0.5);
  document.getElementById("testOverlay").classList.remove("hidden");
  document.getElementById("testResults").classList.add("hidden");
  document
    .getElementById("testVocabEn")
    .parentElement.classList.remove("hidden");
  document.getElementById("testOptions").classList.remove("hidden");
  showTestVocab();
}

function updateWrongCount() {
  const count = Storage.getWrongCount();
  const countEl = document.getElementById("wrongCount");
  countEl.textContent = count;
  countEl.dataset.count = count;

  const wrongBtn = document.querySelector(".wrong-btn");
  if (wrongBtn) wrongBtn.disabled = count === 0;
}

function showTestVocab() {
  if (testIndex >= testQueue.length) {
    showTestResults();
    return;
  }

  currentTestVocab = testQueue[testIndex];
  document.getElementById("testVocabEn").textContent =
    "> RUN " + currentTestVocab.en + ".EXE";
  document.getElementById("testVocabCn").textContent = currentTestVocab.cn;
  document.getElementById("testProgress").textContent =
    `正在扫描：${testIndex + 1} / ${testQueue.length}`;

  renderTestOptions();
}

function renderTestOptions() {
  const optionsContainer = document.getElementById("testOptions");
  optionsContainer.innerHTML = "";

  const wrongOptions = vocabulary
    .filter((v) => v.id !== currentTestVocab.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const options = [...wrongOptions, currentTestVocab].sort(
    () => Math.random() - 0.5,
  );

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "test-option";
    btn.textContent = getSecondSentence(opt.explanation);
    btn.onclick = () => selectOption(opt, btn);
    optionsContainer.appendChild(btn);
  });
}

function selectOption(selected, btn) {
  const isCorrect = selected.id === currentTestVocab.id;

  if (isCorrect) {
    btn.classList.add("correct");
    testCorrectCount++;
    testIndex++;

    if (isWrongTestMode) {
      Storage.removeWrongAnswer(currentTestVocab.id);
      updateWrongCount();
    }

    setTimeout(showTestVocab, 500);
  } else {
    btn.classList.add("wrong");
    testErrors.push({
      vocab: currentTestVocab,
      wrongAnswer: getSecondSentence(selected.explanation),
    });

    if (!isWrongTestMode) {
      Storage.addWrongAnswer(currentTestVocab.id);
      updateWrongCount();
    }

    btn.disabled = true;
    setTimeout(() => btn.classList.remove("wrong"), 500);
  }
}

function markTestVocabLearned() {
  Storage.toggleLearned(currentTestVocab.id);
  testQueue = testQueue.filter((v) => v.id !== currentTestVocab.id);
  renderCards();

  if (testIndex >= testQueue.length) showTestResults();
  else showTestVocab();
}

function showTestResults() {
  const total = testCorrectCount + testErrors.length;
  const accuracy = total > 0 ? Math.round((testCorrectCount / total) * 100) : 0;

  document.getElementById("testScore").textContent = `结果：${accuracy}%`;
  document.getElementById("testProgress").textContent = "扫描完成";

  const errorList = document.getElementById("errorList");
  errorList.innerHTML = "";

  if (testErrors.length > 0) {
    document.getElementById("testErrors").classList.remove("hidden");
    testErrors.forEach((err) => {
      const li = document.createElement("li");
      li.textContent = `致命错误: ${err.vocab.en} - 输出匹配为: ${err.wrongAnswer}`;
      errorList.appendChild(li);
    });
  } else {
    document.getElementById("testErrors").classList.add("hidden");
  }

  document.getElementById("testResults").classList.remove("hidden");
  document.getElementById("testVocabEn").parentElement.classList.add("hidden");
  document.getElementById("testOptions").classList.add("hidden");
}

function closeTest() {
  document.getElementById("testOverlay").classList.add("hidden");
  document
    .getElementById("testVocabEn")
    .parentElement.classList.remove("hidden");
  document.getElementById("testOptions").classList.remove("hidden");
}

function restartTest() {
  document
    .getElementById("testVocabEn")
    .parentElement.classList.remove("hidden");
  document.getElementById("testOptions").classList.remove("hidden");
  startTest();
}

// ===== KEYBOARD SUPPORT =====
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeTest();
  }
  if (e.key === "ArrowLeft") changePage(-1);
  if (e.key === "ArrowRight") changePage(1);
});

// ===== FOCUS MODE & A11Y =====
const A11Y_MODES = ["default", "high-contrast", "soft-mode"];
const A11Y_LABELS = ["A11Y", "HI-CON", "SOFT"];
let currentA11yIndex = 0;

function toggleFocusMode() {
  document.body.classList.toggle("focus-mode");
  const isActive = document.body.classList.contains("focus-mode");
  Storage.setFocusMode(isActive);
  const btn = document.getElementById("focusToggle");
  if (btn)
    btn.querySelector("span").textContent = isActive ? "NORMAL" : "FOCUS";
}

function cycleA11yMode() {
  document.body.classList.remove(...A11Y_MODES.filter((m) => m !== "default"));
  currentA11yIndex = (currentA11yIndex + 1) % A11Y_MODES.length;
  const mode = A11Y_MODES[currentA11yIndex];
  if (mode !== "default") {
    document.body.classList.add(mode);
  }
  Storage.setA11yMode(mode);
  const btn = document.getElementById("a11yToggle");
  if (btn)
    btn.querySelector("span").textContent = A11Y_LABELS[currentA11yIndex];
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  currentPage = Storage.getPage();
  renderCards();
  updateWrongCount();
  console.log(
    "%c🎴 EDUFLASH SYSTEM READY",
    "color: #b347a8; font-size: 14px; font-weight: bold;",
  );

  // Setup Desktop Recycle Bin drag & drop
  const rb = document.getElementById("desktop-recycle-bin");
  if (rb) {
    rb.ondragover = (e) => {
      e.preventDefault();
      rb.style.transform = "scale(1.1)";
    };
    rb.ondragleave = () => {
      rb.style.transform = "scale(1)";
    };
    rb.ondrop = (e) => {
      e.preventDefault();
      rb.style.transform = "scale(1)";
      const id = parseInt(e.dataTransfer.getData("text/plain"));
      if (id) {
        const learned = Storage.getLearned();
        if (!learned.includes(id)) {
          Storage.toggleLearned(id);
          renderCards();
          closeModal();
        }
      }
    };
  }

  // Restore focus mode
  if (Storage.getFocusMode()) {
    document.body.classList.add("focus-mode");
    const fb = document.getElementById("focusToggle");
    if (fb) fb.querySelector("span").textContent = "NORMAL";
  }

  // Restore a11y mode
  const savedMode = Storage.getA11yMode();
  if (savedMode && savedMode !== "default") {
    document.body.classList.add(savedMode);
    currentA11yIndex = A11Y_MODES.indexOf(savedMode);
    const ab = document.getElementById("a11yToggle");
    if (ab)
      ab.querySelector("span").textContent = A11Y_LABELS[currentA11yIndex];
  }
});
