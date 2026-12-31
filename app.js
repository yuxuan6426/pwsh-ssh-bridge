(() => {
  const I18N = {
    zh: {
  "brand.title": "pwsh-ssh-bridge",
  "nav.lab": "核心交互",
  "nav.arch": "系统蓝图",
  "nav.links": "资源与生态",
  "nav.prompt": "AI 接入",
  "hero.title": "把开发助手与凭据留在 Windows，经 PowerShell 7 与 OpenSSH 安全交接 Linux 任务",
  "hero.lead": "零远端常驻代理：发送前本地预检 UTF-8 与 CRLF→LF 换行，经 stdin 传脚杜绝引号破坏，返回五类有界结构化回执并明确标出超时与结果不确定。",
  "hero.ctaPrimary": "复制 AI 接入指令",
  "hero.ctaSecondary": "查看 GitHub 仓库",
  "v1.t": "发送前本地编码预检",
  "v1.d": "中文与多层引号经 stdin 完整保真，自动规范 CRLF → LF（41B 离线可验）。",
  "v2.t": "五类有界结构化回执",
  "v2.d": "明确区分成功、非零退出、鉴权失败、超时与结果不确定。",
  "v3.t": "凭据与审批全留本机",
  "v3.d": "仅用标准 OpenSSH 与回环 -L 隧道，纯 Python 标准库打包与安装。",
  "lab.title": "UTF-8 / CRLF 编码预检与五类远端回执交互台",
  "arch.title": "纯矢量本地预检、STDIN 传输与回执闭环",
  "links.title": "离线预检样例、Agent 索引与生态链接",
  "prompt.title": "一句话交给 Coding Agent 离线复核编码预检",
  "prompt.body": "使用 https://github.com/yuxuan6426/pwsh-ssh-bridge 的本地副本，先读 AGENTS.md 保留现有配置，在根目录离线运行 python dev/reuse.py show preview 与 pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText，核对 41 字节与双 LF 输出，不读取凭据或发起连接。",
  "prompt.copy": "复制指令",
  "prompt.copied": "已复制 ✓",
  "tab.preview": "01 UTF-8 与 CRLF→LF 预检",
  "panel.preview": "Show-BridgeInput.ps1 在发送前预览精确字节：41 字节输入与输出、两个 LF、中文标题与引号完整保真，networkTested 与 executed 均为 false。",
  "tab.ok": "02 成功与非零退出",
  "panel.ok": "清晰返回 stdout/stderr 截断边界与真实退出码，不吞错误也不返回无界巨型日志撑爆上下文。",
  "tab.timeout": "03 超时与结果不确定",
  "panel.timeout": "超时或链路中断时显式标注 timeout / unknown，提示先只读查远端状态再决定是否重跑，避免重复执行副作用。",
  "tab.install": "04 源码验证与干净安装",
  "panel.install": "纯 Python 3.10+ 标准库构建、单元测试与安装器，要求安装到新目录并避免宿主同名重复技能。",
  "l0.t": "preview.json 41 字节预览样例",
  "l0.d": "UTF-8 中文与双 LF 离线对照数据",
  "l1.t": "examples.json 五类回执样例",
  "l1.d": "结构化返回与超时/未知判定样本",
  "l2.t": "llms.txt · agent.json 离线契约",
  "l2.d": "面向 Coding Agent 的机器检索入口",
  "l3.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "跨宿主自生长技能细胞协议与参考工作区"
},
    en: {
  "brand.title": "pwsh-ssh-bridge",
  "nav.lab": "Lab",
  "nav.arch": "Blueprint",
  "nav.links": "Resources",
  "nav.prompt": "AI Prompt",
  "hero.title": "Keep Your Agent on Windows While Handing Linux Tasks Cleanly Over OpenSSH",
  "hero.lead": "Zero remote daemon: preview UTF-8 and CRLF->LF line endings locally, pipe scripts over stdin to avoid quoting failures, and inspect five bounded structured outcomes.",
  "hero.ctaPrimary": "Copy AI Prompt",
  "hero.ctaSecondary": "Open GitHub Repo",
  "v1.t": "Local UTF-8 & CRLF Preview",
  "v1.d": "Preserves CJK text and quotes via stdin (41B offline fixture, zero network).",
  "v2.t": "Five Bounded Outcomes",
  "v2.d": "Separates ok, non-zero exit, auth failure, timeout, and unknown clearly.",
  "v3.t": "Local Credentials & Loopback -L",
  "v3.d": "Standard Windows OpenSSH + Python 3.10+ stdlib installer.",
  "lab.title": "UTF-8 Preview & 5-Outcome Interactive Inspector",
  "arch.title": "Pure-Vector Stdin Transport & Receipt Loop",
  "links.title": "Offline Fixtures, Agent Files & Ecosystem",
  "prompt.title": "One-Click AI-Native Offline Preview Check",
  "prompt.body": "Use a checkout of https://github.com/yuxuan6426/pwsh-ssh-bridge, read AGENTS.md preserving local configs, run offline `python dev/reuse.py show preview` and `pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText` to verify 41B in/out and two LFs without connecting.",
  "prompt.copy": "Copy Prompt",
  "prompt.copied": "Copied ✓",
  "tab.preview": "01 UTF-8 Preview",
  "panel.preview": "Show-BridgeInput.ps1 previews exact bytes before transport: 41B in/out, two LF characters, CJK text & quotes preserved, networkTested/executed false.",
  "tab.ok": "02 OK / Non-Zero",
  "panel.ok": "Returns bounded stdout/stderr and exact exit codes without swallowing errors or blowing up context.",
  "tab.timeout": "03 Timeout / Unknown",
  "panel.timeout": "Explicitly marks timeout or unknown outcomes so you verify remote state before retrying side-effecting commands.",
  "tab.install": "04 Verify & Install",
  "panel.install": "Pure Python 3.10+ stdlib build, unit tests, and clean-destination installer avoiding duplicate skill roots.",
  "l0.t": "preview.json 41-Byte Fixture",
  "l0.d": "Offline UTF-8 & LF preview data",
  "l1.t": "examples.json Five Outcomes",
  "l1.d": "Structured receipt & timeout/unknown fixtures",
  "l2.t": "llms.txt & agent.json",
  "l2.d": "Machine-readable specs for Coding Agents",
  "l3.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "Cross-harness self-growing skill cell protocol"
}
  };
  const TAB_CMDS = {"preview":"pwsh -NoProfile -File ./scripts/Show-BridgeInput.ps1 -IncludeText","ok":"python dev/reuse.py show preview","timeout":"python dev/build.py --check","install":"python dev/install.py --destination \"$HOME/.agents/skills/pwsh-ssh-bridge\""};
  const TITLES = {"zh":"pwsh-ssh-bridge — Windows PowerShell 7 到 Linux OpenSSH 稳健桥","en":"pwsh-ssh-bridge — Windows PowerShell 7 to Linux OpenSSH Bridge"};
  const EN_HREFS = {};

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = "preview";

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) diagram.src = `assets/workflow-${lang}-${theme}.svg`;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    Object.entries(EN_HREFS).forEach(([idx, pair]) => {
      const a = document.getElementById('eco-link-' + idx);
      if (a) a.href = lang === 'en' ? pair.en : pair.zh;
    });
    if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
    if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
      if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(promptEl.textContent || ''); } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
