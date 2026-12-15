/* ============================================================
   博客列表
   ------------------------------------------------------------
   数据不用手写：scripts/sync-blog.js 会从 CSDN 拉最近 6 篇，
   由 GitHub Actions 每天自动跑一次并提交。

   ⚠️ SYNC:START 到 SYNC:END 之间是自动生成区。
      手改这里的内容，下次同步会被原样覆盖。
      想永久改某篇的描述，去 scripts/sync-blog.js 的 DESC_OVERRIDES 里加。
   ============================================================ */

/* SYNC:START */
const POSTS = [
  {
    date:  '2026.12.15',
    title: 'shopflow电商后端项目学习笔记01',
    desc:  '当在终端执行 uvicorn app.main:app --reload 命令后，以Debug的视角对后端代码的启动流程进行分析记录。',
    url:   'https://blog.csdn.net/m0_59777389/article/details/172029961',
    tags:  ['学习', '笔记'],
  },
  {
    date:  '2026.12.06',
    title: '使用FastAPI在生产环境中部署AI模型_学习记录',
    desc:  '本文系统总结了使用FastAPI构建生产级AI API的关键实践：通过Pydantic实现请求/响应校验与结构化返回…',
    url:   'https://blog.csdn.net/m0_59777389/article/details/171905187',
    tags:  ['FastAPI集成', 'Pydantic'],
  },
  {
    date:  '2026.12.03',
    title: '并发编程：多线程、多进程，async / await 协程',
    desc:  '本文系统梳理了Python并发编程的核心知识点，围绕多用户文件读写冲突问题，深入解析了GIL机制对多线程、多进程及异步IO的影响。',
    url:   'https://blog.csdn.net/m0_59777389/article/details/171711538',
    tags:  ['Thread线程', 'ThreadPool'],
  },
  {
    date:  '2026.12.01',
    title: '协作式并发：async/await协程',
    desc:  'async/await是Python中用于定义和控制协程的语法，实现函数的暂停与恢复；asyncio是其运行时引擎，基于事件循环实现单线程协作式并发…',
    url:   'https://blog.csdn.net/m0_59777389/article/details/171724346',
    tags:  ['Python', '异步编程'],
  },
  {
    date:  '2026.11.30',
    title: '斯坦福 STORM 学习法：用 AI 深度研究一个主题，构建自己的知识体系',
    desc:  '本文探讨了为何使用AI学习仍难掌握知识，并提出借鉴斯坦福STORM框架的“STORM学习法”。',
    url:   'https://blog.csdn.net/m0_59777389/article/details/171663184',
    tags:  ['人工智能', 'storm'],
  },
  {
    date:  '2026.11.29',
    title: '基于 CentOS 搭建 WordPress 个人博客（操作记录）',
    desc:  '本实验基于CentOS 6.8系统，通过yum命令搭建LNMP环境，依次安装并配置Nginx、MySQL、PHP-FPM，完成PHP环境验证。',
    url:   'https://blog.csdn.net/m0_59777389/article/details/171606616',
    tags:  ['centos', 'linux'],
  },
];
/* SYNC:END */


/* ============================================================
   下面是渲染逻辑，一般不需要改
   ============================================================ */

(function renderBlog() {
  const list = document.getElementById('blog-list');
  if (!list) return;   // 页面上没有博客板块，直接跳过

  // 一篇文章都没有时，显示一句提示而不是空白。
  // 正常情况不会走到这里——同步脚本拉不到数据时会保留旧内容，
  // 只有真的没同步过、或者 CSDN 那边一篇文章都没有，才会空
  if (!POSTS.length) {
    list.innerHTML =
      '<p class="blog-empty">还没有发布文章。在 js/blog.js 的 POSTS 数组里添加即可显示。</p>';
    return;
  }

  // 把每篇文章变成一个卡片
  list.innerHTML = POSTS.map(post => {
    // 标签是可选的，没有就不渲染这一块
    const tags = (post.tags && post.tags.length)
      ? `<div class="tags">${post.tags.map(t =>
          `<span class="tag">${escapeHTML(t)}</span>`).join('')}</div>`
      : '';

    // 描述也做成可选的：CSDN 偶尔会把摘要抓成乱码，
    // 同步脚本识别出来后会留空，这时整段 <p> 都不渲染，
    // 免得卡片里多出一个空行
    const desc = post.desc
      ? `<p>${escapeHTML(post.desc)}</p>`
      : '';

    return `
      <a class="blog-card reveal" href="${escapeHTML(post.url || '#')}"
         ${post.url ? 'target="_blank" rel="noopener"' : ''}>
        <span class="blog-date">${escapeHTML(post.date || '')}</span>
        <h3>${escapeHTML(post.title || '')}</h3>
        ${desc}
        ${tags}
      </a>`;
  }).join('');
})();


/**
 * 把 < > & " 这些字符转义掉。
 * 如果不转义，标题里写个 <script> 就会被当成代码执行。
 * 现在标题是脚本从 CSDN 拉来的，属于外部输入，这层转义就更必要了。
 */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
