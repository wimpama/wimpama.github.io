const records = ["cargo run -p seed-drivers --example 01_capability_taint_guard|||=== 1. Secret Vault: Credentials Never Enter Model Context ===\n  [BLOCKED] Model attempted TrustedInput::from_human -> Err(NotHuman)\n  [PASS]    Human stored secret -> opaque ref \"s-18ed79ee6cdf3df8-9170-0-1\", Debug view = Vault(1 entries, <redacted>)\n\n=== 2. Taint Tracking & Control-Flow Isolation ===\n  [PASS]    Data taint blocks_auto_mutation = false\n  [BLOCKED] Control-tainted route blocks_auto_mutation = true\n  [BLOCKED] Program cannot write SubscriptionKind::Own (routes=true) or self-open GoalState::Proposed\n\n=== 3. Narrowest AuthScope + CommitIntent Binding ===\n  [PASS]    Staging run inside narrowest AuthScope -> 0 violations\n  [BLOCKED] Swapping staging -> prod binding rejected: [ResourceInstanceNew { slot: \"ledger\" }]\n  [BLOCKED] Escalating reversibility/visibility rejected: [IrreversibleNotAllowed, VisibleToOthersNotAllowed]\n  [BLOCKED] Expired Ask or bait-and-switch draft fails CommitIntent::approves_commit\n\n=== 4. SQLite AST Allow-List: Rejects Unrecognized/Injected SQL ===\n  [PASS]    Clean parameterized SELECT harvested\n  [BLOCKED] Rejected multi_stmt: NotSelect\n  [BLOCKED] Rejected ddl_dml: NotSelect\n  [BLOCKED] Rejected union_exfil: Unsupported(\"集合运算或非 SELECT\")\n  [BLOCKED] Rejected or_param: UnresolvedParam(\":oid\")","cargo run -p seed-drivers --example 02_tristate_receipt_replay|||=== 1. Tri-State Outcome & Fact-Plane Redaction ===\n  [PASS]    HTTP write timeout -> Outcome::Unconfirmed(UnobservableFailure)\n  [PASS]    Fact-plane projection redacted raw message -> {\"Unconfirmed\":{\"cause\":\"UnobservableFailure\",\"detail\":{\"phase\":\"Process\",\"code\":\"Undeclared\"}}}\n\n=== 2. Exclusive State Machine, Expect OCC & Activity Idempotency ===\n  [BLOCKED] Exclusive write without Expect -> ExclusiveWithoutExpect\n  [BLOCKED] Illegal state jump pending -> refunded -> TransitionDenied\n  [BLOCKED] Crash-recovery replay with same activity key -> DuplicateActivity(TxId(3))\n  [BLOCKED] Concurrent stale writer -> ExpectationFailed(current=charged)\n\n=== 3. As-Of Temporal Replay & 3-Stage Value-Plane Erasure ===\n  [PASS]    As-of query: TxId(2) = Kw(Keyword(\"pending\")), TxId(3) = Kw(Keyword(\"charged\"))\n  [PASS]    Value-plane stream erased immediately on erase_begin; hash chain verified OK","cargo run -p seed-drivers --example 03_compiled_hotpath|||=== 1. Cold Path: Derive & Persist Content-Addressed PlanTemplate ===\n  [COMPILED] Steps: 2 -> stored under Hash sha256:ae49e64a93252af49459d718aebe5df2b59a82acfc9e578b59aea290630f2310\n\n=== 2. Hot Path: Load by Content Hash & Execute Twice Without LLM ===\n  [HOT RUN]  o-100 -> result=[\"enterprise\"], receipts=2, journal_entries=6\n  [HOT RUN]  o-200 -> result=[\"pro\"], receipts=2, journal_entries=6","cargo run -p seed-drivers --example 04_scoped_evidence_gate|||=== 1. Honest Version Strength & Consistency ===\n  [PASS]    Strong/Strong -> Holds; Weak/Weak -> Recheck; Eventual -> Recheck\n  [PASS]    Mixed manifest downgraded to weak version -> Weak(Digest16(861e701231c164afded458ad05f2d040))\n\n=== 2. Scoped Evidence Invalidation on Drift ===\n  [BLOCKED] Mutation Receipt invalidated prior read-set -> still_valid = false\n  [BLOCKED] Expired deadline invalidated CommitIntent      -> still_valid = false\n\n=== 3. Explicit-Only Gate Relaxation & Anti-Forged Observation ===\n  [PASS]    Implicit Accepted/Ignored may_relax_gates=false; Explicit Verified/AuditPassed=true\n  [BLOCKED] Model claiming Observed evidence over executor stream -> EvidenceNotOwned"]
const details = {}
details.zh = {
scenarios:[
 [[['原件解析','课件、扫描件、字幕'],['教师校对','核对公式与原页'],['索引校验','向量与全文索引'],['版本发布','切换当前修订']], '新版课件还在校对时，问答继续使用已发布的版本。教师发布后，检索会核对课程、修订号和索引版本。',2],
 [[['限定范围','当前课程与章节'],['混合检索','图文向量 + BM25'],['生成与复核','逐段匹配证据'],['定位原件','课件页码或时间点']],'模型生成讲解后，系统再次核对引用。学生点开来源时，系统还会检查原件归属和版本。',3],
 [[['本轮尝试','正在解决的问题'],['会话状态','卡在哪一步'],['跨会话画像','有消息依据的观察'],['调整讲解','例子、术语和步幅']],'当前尝试优先于历史画像。长期记录关联原始消息，只有浏览记录时，系统不会据此判断学生已经掌握。',5],
 [[['问题归类','合并相似提问'],['查看学情','按主题定位学生'],['回看原文','原会话与附件'],['教师回复','回到学生端']],'系统按学生、会话和轮次去重。教师可以从报告回到提问现场，查看当时的回答，直接在原会话里接手。',6]
]
 ,galleries:{
 portrait:[['itec.jpg','唐子轩 · ITEC 2025 AI 场景专项赛']],
 desk:[['workbench.png','网页创作工作台 · 开发截图']],
 classroom:['端到端技术架构','总体架构','知识库与证据溯源','教学策略与回答核验','多模态输入与教学工具','个性化辅导与双层记忆','教师协同与学情分析','平台工程与运行治理'].map((s,i)=>['course-'+i+'.png',s]),
 jingshi:[['jingshi-5.png','京师模力 · 教师应用广场'],['jingshi-8.png','京师模力 · 互动课件'],['jingshi-10.png','京师模力 · 多模态教学应用']],
 seed:[['seed-architecture-zh.svg','Seed · 从设定变更到正文修改'],['seed-script-architecture.png','Seed · 剧本依赖与修改审核']],
 hello:[['hello-architecture-zh.svg','创星 · 首音延迟与并发合成'],['hello-ai-latency-architecture.png','创星 · 流式语音与版本更新']],
 coach:[['creator-architecture-zh.svg','短视频创作助手 · Agent Harness 设计']],
 events:[['geektime-course.jpg','极客时间 · AI 音视频创作入门课'],['workshop.jpg','设计师 AI 实战成长训练营'],['interview.jpg','原点学堂 · 访谈'],['iflytek.jpg','科大讯飞 AI 开发者大赛']]
}
,videos:{
 student:['未来课堂 · 学生端','03-future-classroom-student.mp4','学生提问 → 检索课程资料 → 分步讲解 → 查看引用原页'],
 teacher:['未来课堂 · 教师端','04-future-classroom-teacher.mp4','查看学情 → 归纳共性问题 → 回看学生会话']
}
,notes:{
 creator:['创作智能体 · 设计取舍',[
   ['先算清楚，这句话值不值得问','教练先回查同一次测试的原话和更正。若权限仍不清楚，比较追问前后能选的最佳故事。示例里两种权限状态等可能，直接对比回复的效用为 6，问清后分别为 10 和 8。假设八成能得到回答，期望增益是 2.4。扣除打扰成本 1 或 4，净收益为 +1.4 或 −1.6。数字是演示假设。'],
   ['把几天的对话连起来','周二是一次客服实测，周四是店主问如何选型。两件事通过同一个问题连起来，回复听着像真人，能不能代表任务做完了？事件发生时间和系统获知时间分开保存，回放周二时不能偷看周四的答案。'],
   ['借一个开场，保留另一条的落点','让候选沿实测、验收和风险三个角度分别展开。没有证据的实际损失直接剔除。融合后要再核对有没有新增因果关系。个性化奖励模型根据作者改稿和目标受众生成评审标准，交换顺序比较开场。两次意见不一致就让作者选。'],
   ['只把经得住反例的经验带到下一次','纠正权限只更新事件。把原话挪到开头才可能是风格偏好。演示把策略限制在产品实测，在预先固定的八个独立后续选题上做配对盲选，单侧符号检验阈值为 0.05。出现事实退化就否决。样例用模拟输入验证分支，真实上线还需更多创作者、跨期验证和回滚监控。']
  ]],
 artz:['致美 AI · 从作品到下一次创作',[
 ['创作台与模型接入','我用 React 和 TypeScript 开发创作台，用 Rust 和 Axum 接入多个图像与视频模型。用户可以在提示词里用 @ 指定图片、视频或音频。切换模型时，界面会根据模型支持的参考方式、画幅和时长调整选项。'],
 ['作者决定分享范围','作者可以只展示成片，也可以公开模型参数或全部创作信息。只有作者公开了完整设置并允许复用，分享页才会出现「做同款」。服务端会在导入前再次核对权限。'],
 ['保留素材顺序','如果提示词里写着“用第二张图作参考”，漏掉第一张就会指错素材。我让系统按原顺序给新作者建立素材引用。整组校验通过后才写入数据库，一份失败就整组退回。'],
 ['作品与后续创作','提交任务后，创作者在「我的作品」里查看进度。完成后可以把结果直接用作下一次生成的参考素材。运营人员在后台管理精选作品、课程和共创活动。']
 ]]
}
}

details.en = {
 scenarios:[
  [[['Parse sources','Slides, scans, subtitles'],['Teacher review','Check formulas and pages'],['Verify indexes','Full text and vectors'],['Publish','Switch revisions']], 'While an update is under review, students still get answers from the published revision. Retrieval checks the course, revision and index before using new material.',2],
  [[['Set the scope','Course and chapter'],['Retrieve','Embeddings + BM25'],['Check the answer','Evidence for each passage'],['Open the source','Slide or timestamp']], 'After the model explains a concept, the system checks its citations. Opening a source triggers another check of ownership and version.',3],
  [[['Current attempt','Problem at hand'],['Session state','Where the student got stuck'],['Longer history','Notes linked to messages'],['Adapt tutoring','Examples, terms and pace']], 'The current attempt takes priority over older observations. Long-term notes link back to messages. Viewing a page alone never counts as mastering a topic.',5],
  [[['Group questions','Cluster similar requests'],['Class report','Find students by topic'],['Check context','Chat and attachments'],['Teacher reply','Return to the student']], 'The report removes duplicates by student, session and turn. Teachers can open the original question, review the answer and take over in the same thread.',6]
 ],
 galleries:{
  portrait:[['itec.jpg','Zixuan Tang · ITEC 2025, Beijing']],
  desk:[['workbench.png','Web editor · Work in progress']],
  classroom:['End-to-end architecture','System overview','Knowledge base and source tracing','Teaching strategies and answer checks','Multimodal input and teaching tools','Personal tutoring and memory','Teacher handoff and class reports','Deployment and operations'].map((s,i)=>['course-'+i+'.png',s]),
  jingshi:[['jingshi-5.png','Jingshi Moli · Teacher app library'],['jingshi-8.png','Jingshi Moli · Interactive lessons'],['jingshi-10.png','Jingshi Moli · Multimodal activities']],
  seed:[['seed-architecture-en.svg','Seed · From a story change to a reviewed edit'],['seed-script-architecture.png','Seed · Full architecture (Chinese)']],
  hello:[['hello-architecture-en.svg','Hello AI · Latency and speech synthesis'],['hello-ai-latency-architecture.png','Hello AI · Full architecture (Chinese)']],
  coach:[['creator-architecture-en.svg','Video creator coach · Agent harness design']],
  events:[['geektime-course.jpg','GeekTime · AI for audio and video'],['workshop.jpg','AI workshop for designers'],['interview.jpg','Yuandian Academy · Artist interview'],['iflytek.jpg','iFLYTEK AI Developer Competition']]
 },
 videos:{
  student:['Future Classroom · Student view','03-future-classroom-student.mp4','Follow a question from course search to a step-by-step explanation, then open the cited slide. Recorded in Chinese.'],
  teacher:['Future Classroom · Teacher view','04-future-classroom-teacher.mp4','Read a class report, find recurring questions and return to the original conversations. Recorded in Chinese.']
 },
 notes:{
  creator:['Creative agent · Design decisions',[
   ['Spend a question only when it can change the story','Check prior answers first. This simulation assumes two equally likely states. Comparing replies gives 6 utility units. Knowing the access state allows a story worth 10 or 8. At an 80% response rate the expected gain is 2.4. Subtracting an interruption cost of 1 or 4 gives +1.4 or −1.6. These are illustrative inputs.'],
   ['Reconstruct what the coach knew at the time','Tuesday’s chat records a bot test. Thursday’s question from a shop owner gives it an audience. Both relate to whether a convincing reply proves the job was done. Separate event time from recording time so that replaying Tuesday cannot use Thursday’s answer.'],
   ['Keep the strongest opening and the most useful ending','Explore a replay, a buyer checklist and a possible risk. Reject unsupported loss claims. Combine compatible beats and recheck every new implication. A personalized reward model builds a rubric from author edits and the intended audience. Compare the options in both orders. If judgments disagree, preserve the choice for the author.'],
   ['Decide what carries over','An access correction updates the event. Moving a quote to the opening suggests a style rule. The demo tests the rule only on product reviews. It uses a fixed set of eight hypothetical later topics and a one-sided sign test at 0.05. A new factual error vetoes adoption. Live use would require broader validation, monitoring and rollback.']
  ]],
  artz:['Artz AI · How remixing works',[
   ['A studio for several models','I built the studio in React and TypeScript, with Rust and Axum connecting to image and video models. Creators use @ to reference images, clips or audio. The controls adjust to the references, aspect ratios and durations each model supports.'],
   ['Sharing permissions','Creators can publish a video alone, include the model parameters or share the entire setup. Remix appears only if the creator shares the full setup and allows reuse. The server checks again on import.'],
   ['Keeping references in order','If a prompt says “use the second image,” dropping the first one changes the meaning. My importer preserves the reference order and checks the whole group before writing anything. If one item fails, the entire import stops.'],
   ['Reusing the result','The library shows progress on each job. Once a video is ready, its creator can use it as a reference for the next generation. The admin team manages featured work, courses and collaborative projects.']
  ]]
 }
}

// The original logs remain unchanged in both languages. Each example selects two related lines.
const experiments = [
 {record:1, lines:/HTTP write timeout|Crash-recovery/,
  en:['A write timed out. Is it safe to retry?', ['Timeout','Replay after commit'],[
    'The request may have succeeded. The runtime records an unknown outcome until it can confirm what happened.',
    'When the original write is already on record, replaying its activity key is blocked. The write happens only once.'
  ]],
  zh:['写入超时，能直接再试一次吗？',['写入超时','重放已执行操作'],[
    '超时只代表没有收到回执。写入可能已经成功，执行器会先把结果记为待确认。',
    '原操作已写入。恢复时，执行器识别出相同的操作编号，拦住这次重复写入。'
  ]]},
 {record:0, lines:/Staging run|Swapping staging/,
  en:['Can an agent switch the target to production?', ['Staging','Production'],[
    'The action and the staging resource both match the approval. The executor allows the write.',
    'The action is the same, but the resource has changed. Approval for staging cannot authorize a production write.'
  ]],
  zh:['只授权测试环境，能改写生产环境吗？',['测试环境','生产环境'],[
    '操作与资源都在授权范围内，执行器允许写入测试环境。',
    '操作相同，目标资源却变了。执行器拒绝把测试环境的授权用于生产环境。'
  ]]},
 {record:2, lines:/HOT RUN/,
  en:['Do we need a model call for every order?', ['Order o-100','Order o-200'],[
    'The runtime stores a two-step query plan by content hash. Running it for order o-100 returns the enterprise tier.',
    'Only the order ID changes. The executor loads the same plan and returns the pro tier without calling the model again.'
  ]],
  zh:['换一个订单，还要再调用模型吗？',['订单 o-100','订单 o-200'],[
    '把两步查询计划按内容哈希保存。执行器直接运行这份计划，查到订单 o-100 属于企业版。',
    '只替换订单参数。执行器复用同一份计划，查到订单 o-200 属于专业版，全程无需再次调用模型。'
  ]]},
 {record:3, lines:/Mutation Receipt|Expired deadline/,
  en:['When does an approval stop being valid?', ['Data changed','Time expired'],[
    'An update invalidates the data used to approve the plan. The executor has to check the evidence again.',
    'The plan is unchanged, but the approval window has closed. The executor requires a new approval.'
  ]],
  zh:['审批通过了，什么时候还需要重新确认？',['数据改写','授权到期'],[
    '审批依据中的数据被修改，即使计划没变，执行器也需要重新核对证据。',
    '计划没有变化，但授权已过期。执行器要求重新确认后才能继续。'
  ]]}
]
details.en.ui={
 modes:['Script','Prompts','Shots'],platforms:['Douyin','Xiaohongshu','WeChat Channels'],platform:'Publishing platform',mode:'Script format',
 brief:['Audience','Main point','Next step','Objection'],hooks:['Title','First line','Approach','Transition'],shot:'Shot · ',
 review:' · Script / Section ',request:'Edit request',before:'Original',after:'Revised',proposal:'Suggestion',undo:'Undo change',apply:n=>'Replace section '+n,
 saved:'Only this section has changed.',unsaved:'Edit the suggestion here. Refresh to reset.',next:'Next · ',read:'Read full script →'
}
details.zh.ui={
 modes:['逐字稿','引导式口播','Vlog 分镜'],platforms:['抖音','小红书','视频号'],platform:'发布平台',mode:'创作形式',
 brief:['受众','想说的话','希望观众做什么','可能的质疑'],hooks:['视频标题','开场第一句','切入方式','接下来怎么讲'],shot:'镜头 · ',
 review:' · 逐字稿 / 第 ',request:'改稿要求',before:'原稿',after:'改后口播',proposal:'修改建议',undo:'撤销本次修改',apply:n=>'确认替换第 '+n+' 段',
 saved:'已更新这段口播，其他段落不变。',unsaved:'可直接编辑建议。刷新页面后还原。',next:'下一步 · ',read:'查看完整逐字稿 →'
}

// Short English reading notes for original Chinese diagrams and product screens.
details.en.guides = {
 classroom:[
  'Read the three rows from top to bottom. Teachers publish a course revision, students receive answers grounded in that revision, and teachers can inspect the original exchanges behind a class report.',
  'The Rust service connects the student and teacher views. SQLite stores course and conversation records. Qdrant and full-text search retrieve the source material.',
  'The system keeps page and timestamp references when parsing slides, scans and video. Only reviewed, indexed revisions are available for answers.',
  'A student question determines the search scope. The assistant retrieves evidence, drafts an explanation and checks the citations before delivery.',
  'Students can submit text, formulas and images. Course scope and the teacher’s source settings limit what the assistant can use.',
  'The current session tracks what the student is trying to do. A separate profile holds observations tied to past messages. The current task takes priority.',
  'A teacher can follow a topic from the class report to a student, a conversation and the exact message that prompted the observation.',
  'Access checks apply at the course and resource level. The service records retrieval, generation and review steps so a response can be traced later.'
 ],
 jingshi:[
  'Teachers choose an app by subject or task. Examples include drafting presentations, analyzing lesson plans and preparing classroom activities.',
  'The teacher describes a lesson. Students manipulate a three-dimensional cube, unfolding it into a flat net and folding it back again.',
  'These examples bring together different forms of teaching material in a classroom activity.'
 ],
 seed:[null,'The React editor calls a Rust engine through Tauri. Markdown holds the manuscript. The dependency graph and vector index can be rebuilt from those files. Proposals and review state live in a separate runtime database.'],
 hello:[null,'The voice client synthesizes several sentences at once and plays them in order. The bottom row shows the signed update process and how the exhibit can reopen its local build while offline.'],
 desk:['Four slides about a travel mug, shown side by side in the editor. The author can change the copy or imagery on a single slide.']
}
