const stages=[
 {n:'01',name:'启程',desc:'认识 Codex，学会清晰委托',range:[1,3]},
 {n:'02',name:'协作',desc:'用文件、上下文与反馈推进',range:[4,6]},
 {n:'03',name:'交付',desc:'调试、测试、审查与验证',range:[7,9]},
 {n:'04',name:'进阶',desc:'技能、自动化与复杂工作流',range:[10,12]}
];
const lessons=[
 {id:1,stage:1,title:'认识 Codex：你的执行型搭档',time:'8 分钟',intro:'理解 Codex 擅长什么，以及你与它各自负责什么。',points:['Codex 能阅读工作区、修改文件、运行命令并验证结果。','你负责目标、业务判断和最终授权；Codex 负责调查、实施与证据。','把它当作能执行的协作者，而不是只会回答问题的搜索框。'],mission:'选择一个低风险小任务：让 Codex 解释一个文件或整理一份清单。'},
 {id:2,stage:1,title:'第一次高质量委托',time:'12 分钟',intro:'掌握「目标—上下文—约束—验收」四件套。',points:['目标描述最终成果，而非零散动作。','上下文包括受众、现状、相关文件和历史决策。','验收标准必须可观察，例如测试通过、手机端无横向滚动。'],mission:'在实战页生成一个四要素完整的委托，并交给 Codex。'},
 {id:3,stage:1,title:'会话与任务：保持上下文干净',time:'10 分钟',intro:'知道何时追问、何时开新任务，避免上下文串味。',points:['同一成果的迭代留在同一任务里。','目标发生明显变化时新建任务。','纠偏时指出具体证据与期望，不要只说“不对”。'],mission:'把一个宽泛需求拆成 3 个可独立验收的子任务。'},
 {id:4,stage:2,title:'文件、图片与工作区',time:'14 分钟',intro:'给足材料，让 Codex 在正确范围内工作。',points:['明确指出关键文件和可修改范围。','可附上截图、文档或数据，并说明希望从中提取什么。','不要发送密码、密钥或无关的个人信息。'],mission:'提供一张界面截图，让 Codex列出 5 个可验证的界面特征。'},
 {id:5,stage:2,title:'先调查，再动手',time:'13 分钟',intro:'让 Codex先理解现状、定位根因，再选择改法。',points:['对陌生项目先要求简述结构和关键路径。','诊断请求与修复请求可以分开，便于控制改动。','要求说明假设、风险和受影响范围。'],mission:'使用工具箱里的“代码库侦察”模板分析一个项目。'},
 {id:6,stage:2,title:'迭代反馈：让结果越来越准',time:'12 分钟',intro:'用具象、可执行的反馈完成第二轮和第三轮。',points:['指出位置：“首页顶部导航”。','指出差距：“小屏下文字换行导致高度跳动”。','指出目标：“在 360px 宽度保持单行并截断”。'],mission:'把“这个页面不好看”改写成包含证据的反馈。'},
 {id:7,stage:3,title:'调试：从现象到根因',time:'16 分钟',intro:'提交复现步骤、实际结果和期望结果。',points:['稳定复现是高效调试的起点。','让 Codex检查日志、调用链和最近变更。','先证明根因，再实施最小修复。'],mission:'用“Bug 修复”模板描述一个你遇到过的问题。'},
 {id:8,stage:3,title:'测试与视觉验证',time:'15 分钟',intro:'不要把“代码写完”等同于“工作完成”。',points:['让 Codex运行与风险相称的测试。','界面任务应验证多种屏幕宽度和关键交互。','要求报告测试结果、未覆盖范围和残余风险。'],mission:'为一个登录表单写 5 条可观察的验收标准。'},
 {id:9,stage:3,title:'审查差异与安全交付',time:'14 分钟',intro:'在发布前看懂改了什么，以及是否可恢复。',points:['查看变更摘要和关键差异。','删除、发布、付款、外发消息属于高影响动作，需明确授权。','保留回滚方式，不把敏感数据写入代码或日志。'],mission:'让 Codex对一次改动做只读审查，不实施修复。'},
 {id:10,stage:4,title:'AGENTS.md：给项目一套长期规则',time:'18 分钟',intro:'把稳定的项目规范放入仓库，让每次协作更一致。',points:['写入构建、测试、格式与目录约定。','规则应具体、简洁、可执行。','临时任务要求仍放在当次委托中。'],mission:'起草一份包含测试命令和禁改目录的 AGENTS.md。'},
 {id:11,stage:4,title:'技能、插件与连接器',time:'18 分钟',intro:'用专业工作流和外部数据扩展 Codex。',points:['技能封装重复方法、参考资料和验证流程。','插件可以提供技能、工具与应用连接能力。','连接外部服务时坚持最小权限与范围确认。'],mission:'列出你每周重复 3 次以上的工作，判断哪个适合做成技能。'},
 {id:12,stage:4,title:'自动化与复杂任务编排',time:'20 分钟',intro:'把稳定、可验证的流程交给 Codex持续执行。',points:['先手动跑通，再自动化。','自动化必须有明确输入、输出、失败处理与检查点。','复杂任务可拆为独立工作流，最后统一验证。'],mission:'设计一个每周检查文档陈旧内容的自动化说明，不实际创建。'}
];
const templates=[
 {title:'万能任务委托',text:'目标：\n请完成【最终成果】。\n\n上下文：\n受众是【】；当前情况是【】；相关文件是【】。\n\n约束：\n必须【】；不要【】；修改范围仅限【】。\n\n验收：\n1. 【可观察标准】\n2. 【测试或检查】\n3. 汇报改动、验证结果和残余风险。'},
 {title:'代码库侦察（只读）',text:'请先不要修改任何文件。阅读当前项目，说明：\n1. 目录结构和技术栈\n2. 程序入口及关键数据流\n3. 构建、测试和运行方式\n4. 与【目标功能】最相关的文件\n5. 你仍不确定的事项\n请引用具体文件作为依据。'},
 {title:'Bug 修复',text:'请定位并修复以下问题。\n\n复现步骤：【】\n实际结果：【】\n期望结果：【】\n环境/相关文件：【】\n\n先复现并说明根因，再做最小范围修复；补充回归测试并运行相关检查。最后汇报根因、修改、测试证据和未覆盖风险。'},
 {title:'变更审查（不修改）',text:'请只审查当前变更，不要修改文件。重点寻找会影响正确性、安全、性能或用户体验的问题。按严重程度排列，每项写明：文件位置、触发条件、影响和建议。若未发现问题，也请说明测试缺口与残余风险。'},
 {title:'界面精修',text:'请精修【页面/组件】，保持现有功能不变。目标气质：【】。重点检查视觉层级、间距、排版、色彩、空状态、加载状态与触屏可用性。验证 360px、768px、1440px 宽度，无横向滚动；完成后提供视觉检查结果。'}
];
let completed=new Set(JSON.parse(localStorage.getItem('codexProgress')||'[]'));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function route(id){$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('.bottom-nav button').forEach(b=>b.classList.toggle('active',b.dataset.route===id));scrollTo({top:0,behavior:'smooth'});location.hash=id;}
$$('[data-route]').forEach(b=>b.addEventListener('click',()=>route(b.dataset.route)));
function updateProgress(){const pct=Math.round(completed.size/lessons.length*100);$('#progressText').textContent=`${completed.size} / ${lessons.length} 课`;$('#progressRing').style.background=`conic-gradient(var(--lime) ${pct}%,#25413d ${pct}%)`;$('#progressRing b').textContent=pct+'%';$('#progressBar').style.width=pct+'%';const next=lessons.find(l=>!completed.has(l.id));$('#nextHint').textContent=next?`下一课：${String(next.id).padStart(2,'0')} · ${next.title}`:'恭喜完成全部课程，去实战页设计你的毕业项目吧。';renderStages();renderLessons(currentFilter);}
function renderStages(){const el=$('#stagePreview');el.innerHTML=stages.map(s=>{let count=lessons.filter(l=>l.stage===+s.n).filter(l=>completed.has(l.id)).length;return `<article class="stage"><div class="num">${s.n}</div><h3>${s.name}</h3><p>${s.desc}</p><div class="dots">${[0,1,2].map(i=>`<i class="${i<count?'done':''}"></i>`).join('')}</div></article>`}).join('')}
let currentFilter=0;
function renderFilters(){const names=['全部','01 启程','02 协作','03 交付','04 进阶'];$('#filters').innerHTML=names.map((n,i)=>`<button class="${i===0?'active':''}" data-filter="${i}">${n}</button>`).join('');$$('[data-filter]').forEach(b=>b.onclick=()=>{$$('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');currentFilter=+b.dataset.filter;renderLessons(currentFilter)})}
function renderLessons(filter=0){const el=$('#lessonList');el.innerHTML=lessons.filter(l=>!filter||l.stage===filter).map(l=>`<article class="lesson-card ${completed.has(l.id)?'done':''}" data-lesson="${l.id}"><div class="lesson-num">${String(l.id).padStart(2,'0')}</div><div><small>${l.time}</small><h3>${l.title}</h3><p>${l.intro}</p></div><div class="lesson-state">✓</div></article>`).join('');$$('[data-lesson]').forEach(c=>c.onclick=()=>openLesson(+c.dataset.lesson))}
function openLesson(id){const l=lessons.find(x=>x.id===id);$('#lessonContent').innerHTML=`<div class="lesson-label">STAGE ${String(l.stage).padStart(2,'0')} · ${l.time}</div><h2>${l.title}</h2><p>${l.intro}</p><h3>本课要点</h3><ul>${l.points.map(p=>`<li>${p}</li>`).join('')}</ul><div class="mission"><b>动手任务</b><p>${l.mission}</p></div><button class="primary complete-btn" data-complete="${l.id}">${completed.has(l.id)?'已完成 · 再复习一次':'标记本课完成 ✓'}</button>`;$('#lessonDialog').showModal();$('[data-complete]').onclick=()=>{completed.add(id);localStorage.setItem('codexProgress',JSON.stringify([...completed]));updateProgress();$('#lessonDialog').close();toast('学习进度已保存')}}
$('.dialog-close').onclick=()=>$('#lessonDialog').close();
function renderTemplates(){$('#templateList').innerHTML=templates.map((t,i)=>`<details class="template"><summary>${t.title}<span>＋</span></summary><div class="body"><pre>${t.text}</pre><button class="copy-template" data-copy="${i}">复制模板</button></div></details>`).join('');$$('[data-copy]').forEach(b=>b.onclick=()=>copy(templates[+b.dataset.copy].text))}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('已复制到剪贴板')}catch{toast('长按文本即可复制')}}
$('#buildPrompt').onclick=()=>{const v=id=>$(id).value.trim()||'（请补充）';const out=`请完成以下任务。\n\n【目标】\n${v('#goalInput')}\n\n【上下文】\n${v('#contextInput')}\n\n【约束】\n${v('#constraintInput')}\n\n【验收标准】\n${v('#acceptInput')}\n\n开始前先检查相关文件并简述你的理解；完成后汇报具体改动、验证结果和仍存在的风险。`;$('#promptOutput').textContent=out;$('#promptResult').hidden=false;$('#promptResult').scrollIntoView({behavior:'smooth',block:'center'})};$('#copyPrompt').onclick=()=>copy($('#promptOutput').textContent);
let deferredPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').hidden=false});$('#installBtn').onclick=async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('#installBtn').hidden=true};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
renderFilters();renderTemplates();updateProgress();const start=location.hash.slice(1);if(['learn','practice','kit'].includes(start))route(start);
