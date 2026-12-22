"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const wireData=window.PRODUCT_DATA, brText=$("brText"), brEnd=$("brEnd");
const wirePicks=Array.from(document.querySelectorAll("[data-outcome]"));
let wireCurrent=wirePicks.some(b=>b.dataset.outcome===loc.searchParams.get("result"))?loc.searchParams.get("result"):"timeout";
let wireChoice=null;
function wireUpdate(){
 const text=brText.value;
 const panel=$("wireOut"), save=$("saveWire");
 panel.replaceChildren();
 if(text.length>16384||/\x00|[\uD800-\uDFFF]/u.test(text)){
   save.disabled=true;save.onclick=null;msg("brLines","—");msg("wireBytes","—");
   msg("wireHint",t("输入超长，或含空字符及无效的 Unicode。请修正后再试。","The input is too long or contains a NUL or invalid Unicode. Edit the text to continue."));
   return;
 }
 const bom=text.startsWith("\ufeff");
 const raw=(bom?text.slice(1):text).replaceAll("\n",({cr:"\r",crlf:"\r\n",lf:"\n"})[brEnd.value]);
 const enc=new TextEncoder();
 const str=raw.replace(/\r\n?/g,"\n");
 const appended=!str.endsWith("\n");
 const wire=str+(appended?"\n":"");
 const count=wire.split("\n").length-1, bytes=enc.encode(wire);
 // Use a single preformatted text node for large pastes.
 if(count>256)panel.textContent=wire.replaceAll("\n","↵\n");
 else for(const line of wire.slice(0,-1).split("\n")){
   panel.append(document.createTextNode(line));
   add(panel,"span","↵\n");
 }
 msg("wireBytes",enc.encode(raw).length+" B → "+bytes.length+" B");msg("brLines",count+" LF");
 const changes=[];
 if(bom)changes.push(t("去掉开头的 BOM 再计数","Counts exclude the leading BOM"));
 const edits=count-Number(appended);
 if(edits&&brEnd.value!=="lf")changes.push(edits+" × "+brEnd.value.toUpperCase()+" → LF");
 if(appended)changes.push(t("在末尾补 1 个 LF","Added one final LF"));
 msg("wireHint",changes.length?changes.join(" · "):t("换行已符合要求，保留原文。","All line endings already match. Text preserved."));
 save.disabled=false;
 save.onclick=()=>{
   const a=document.createElement("a");
   a.href=URL.createObjectURL(new Blob([bytes],{type:"text/plain;charset=utf-8"}));
   a.download="bridge-input.txt";document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(a.href),15000);
 };
}
function wireReset(){brText.value=wireData.sample.scriptText.slice(0,-1);brEnd.value="crlf";wireUpdate()}
function brRead(){
 const examples={
  timeout:[
   t("等待超时，远端可能仍在运行","Your wait ended. The job may continue."),
   t("本机进程超过等待时间，没拿到任务完成的证据。这里的 −1 是本地记录值。若远程任务会写入文件，直接重发可能导致重复写入。","The local wait expired without proof of completion. The −1 is a local marker. A second attempt could repeat a write."),
   t("立刻再发一次","Repeat the request"),t("先查实际产物","Check the output first"),
   t("把结果标为未知。用只读方式核对任务记录和目标产物，再决定是否需要人工重试。","Keep the outcome unknown. Read the job log and check the expected artifact before deciding whether to retry.")],
  unknown:[
   t("255 没说清任务跑到了哪一步","Exit 255 leaves a question open"),
   t("连接出错和远端程序主动返回 255 都可能产生这个值。这里没有超时，也没有来自任务的完成凭据。","A connection error or a program returning 255 can produce this code. This record shows no timeout and no independent completion signal."),
   t("认定任务没开始","Assume it never started"),t("查操作记录","Inspect the job record"),
   t("保留两路输出。确认连接状态，再查原任务有没有已经完成的步骤。","Keep both streams. Verify connection status and look for completed work in the original job.")],
  failure:[
   t("退出 7，先看错误输出","Exit 7 has a clue in stderr"),
   t("这个样例主动以 7 退出，在 stderr 写下 missing example input。其他工具可以为同一个退出值定义不同的含义。","This example wrote “missing example input” to stderr and exited with code 7. Other programs may assign it a different meaning."),
   t("只换等待时间","Increase the timeout"),t("核对输入项","Review the expected input"),
   t("样例缺少输入。先查看约定的路径和参数，并确认失败前的步骤有没有修改文件。","Check the specified path and arguments for the missing input. Check any changes made before the failure.")],
  long:[
   t("命令完成，记录只保留了一部分","Completed with a partial transcript"),
   t("进程写出了 1,026 个 UTF-16 代码单元。保留上限是 1,024，跨边界的表情符号被整体舍去，实际保留 1,023。","The process wrote 1,026 UTF-16 units. A two-unit emoji crossed the 1,024-unit limit. Dropping it intact left 1,023 units."),
   t("把截断内容当作全文","Treat the excerpt as complete"),t("查完整产物","Check the full artifact"),
   t("stdoutChars 统计原始长度。涉及完整性时，用完整的产物或单独记录的校验值核对。","stdoutChars counts the original stream. For completeness checks use the artifact itself or its independently recorded checksum.")],
  ok:[
   t("定位到这一次成功返回","The process returned successfully"),
   t("退出值为 0，标准输出写入 report 01，错误输出为空。这里可以确认样例进程完成。","The process returned 0 and wrote “report 01” to stdout. The error stream is empty. This confirms that the sample process completed."),
   t("宣布部署已通过","Declare the deployment verified"),t("核对交付要求","Verify the required result"),
   t("任务如果只要求输出文字，就核对文本。任务如果要求交付文件，还要单独检查文件的内容。","For a text task, compare stdout with the expected text. For a file task, also inspect the saved contents.")]
 };
 const [heading,detail,bad,good,reason]=examples[wireCurrent];
 const r=wireData.runs.find(v=>v.id===wireCurrent).result;
 msg("statusName",r.outcome);msg("elapsed",r.elapsedMs+" ms");
 msg("recordText",JSON.stringify(r,null,2));
 const fields=$("fields");fields.replaceChildren();
 for(const key of ["transportExitCode","timedOut","stdoutChars","stderrChars","outputTruncated","automaticRetry"]){
   const label=add(fields,"dt",key),value=add(fields,"dd",String(r[key]));
   const active=key===({timeout:"timedOut",unknown:"transportExitCode",failure:"stderrChars",long:"outputTruncated",ok:"transportExitCode"})[wireCurrent];
   value.dataset.key=label.dataset.key=String(active);
 }
 const i=wirePicks.findIndex(b=>b.dataset.outcome===wireCurrent);
 wirePicks.forEach((b,index)=>toggle(b,index===i));
 msg("scenarioNo","0"+(i+1)+" / 05");msg("scenarioName",heading);msg("scenarioExplain",detail);
 const box=$("decision");box.replaceChildren();
 const reply=()=>{
   for(const b of box.children)toggle(b,b.dataset.correct===wireChoice);
   $("brFeedback").dataset.choice=wireChoice||"";
   msg("brFeedback",wireChoice?(wireChoice==="yes"?t("判断正确。","Correct. "):t("还缺少证据。","More evidence is needed. "))+reason:t("你会怎么做？选一项查看依据。","What would you do next? Choose an action to check your reasoning."));
 };
 for(const correct of i%2?[true,false]:[false,true]){
   const b=add(box,"button",correct?good:bad);b.dataset.correct=correct?"yes":"no";
   b.onclick=()=>{wireChoice=b.dataset.correct;reply()};
 }
 reply();
}
wirePicks.forEach(b=>b.onclick=()=>{wireCurrent=b.dataset.outcome;wireChoice=null;loc.searchParams.set("result",wireCurrent);brRead();sync()});
brText.oninput=brEnd.onchange=wireUpdate;
$("resetWire").onclick=wireReset;
$("copyLocal").onclick=()=>take($("localSteps").textContent);
wireReset();
function product(){
 wireUpdate();brRead();
 const doc=c.repo+"/blob/main/references/",suffix=t(".zh-CN","")+".md";
 link($("opsGuide"),doc+"operations"+suffix,t("查运行说明 ↗","Read the operations guide ↗"));
 link($("setupGuide"),doc+"setup"+suffix,t("阅读接入准备 ↗","Plan the setup ↗"));
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
