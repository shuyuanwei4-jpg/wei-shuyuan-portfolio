/* Shared by both editions. Each record pairs a public experience with local portfolio media. */
(() => {
  const assets = 'assets/recent/';
  const pages = 'https://shuyuanwei4-jpg.github.io/';
  const url = path => path.startsWith('https:') ? path : pages + path;
  const external = (path, label, style = 'play-project') =>
    `<a class="${style}" href="${url(path)}" target="_blank" rel="noopener noreferrer">${label} <i data-lucide="arrow-up-right" aria-hidden="true"></i></a>`;

  const works = [
    {
      id: 'symbiosis', group: 'practice', title: '共生深海', name: 'SYMBIOSIS',
      date: '2026.12', color: '#0a2032', ink: '#e8f8ff', cover: 'sea',
      theme: '异地陪伴 · 生成艺术', summary: '两个人隔着屏幕，养同一片海。',
      intro: '视频通话里，两个人各自看书，偶尔抬头看一眼对方。我把这种安静的陪伴放进海底。每个人都有一只水母，目光停留时它会发光，两个人同时注视时，它们慢慢游向彼此。',
      links: [['symbiosis-live/', '进入单人海域'], ['symbiosis-live/lovers.html', '看双人预览']],
      film: ['symbiosis', '共生深海 · 异地陪伴概念片', 'sea-end'],
      chapters: [
        ['从一眼到一座花园', '水母的游速和伞体开合随专注、放松程度变化。两个人选择共同养育花园后，持续共同专注 30 秒，海床上就会多出一株植物。下次回来，花园留着上一次相处的痕迹。'],
        ['体验说明', '网页版可独自探索海域。双人预览使用模拟信号，能切换呼应、并游、跟随、贴贴和共舞等动作。实际异地连接需要独立的房间服务。']
      ],
      boards: true,
      credits: `<div class="source-note"><p>配乐${external('https://www.incompetech.com/music/royalty-free/index.html?isrc=USUAN1100207','《Heartwarming》','credit')}由 Kevin MacLeod 创作，按 ${external('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0','credit')} 授权。片中做了剪辑、变速、循环编排和混音。</p>
        <p>音效选自 artisticdude 的 ${external('https://lpc.opengameart.org/node/4693','Swishes Sound Pack','credit')}（CC0），经变速、滤波和分层混音。</p>
        <p>脑电可视化参考 Schalk, G. (2009). ${external('https://physionet.org/content/eegmmidb/1.0.0/','EEG Motor Movement/Imagery Dataset v1.0.0','credit')}，PhysioNet，DOI 10.13026/C28G6P，ODC-By 1.0。片中波形由 F3、F4 频谱和本地基线合成，仅用于演示。</p></div>`
    },
    {
      id: 'dumpling-lab', group: 'practice', title: '包个饺子', name: 'JIAOZI LAB',
      date: '2026.11 – 12', color: '#fff420', cover: 'dumpling',
      theme: '团队项目 · 声音与饮食文化', summary: '从厨房的声音，到一张食谱漂洋过海后的变化。',
      intro: '擀面杖撞上案板，水在锅里沸腾。一听到这些声音，我们就知道家里的饺子包到了哪一步。小组把厨房里的时间、各地的包法和读者改写食谱的故事，编成了一个可以听、可以拆、也能留言的网站。',
      links: [['https://wmimi113.github.io/dumpling-lab/', '进入完整作品']],
      film: ['dumpling', '包个饺子 · 从一口饺子开始的文化漫游', 'dumpling'],
      chapters: [
        ['把做饭的时间画出来', '在「饺响乐章」里，擀面、拌馅、下锅都有自己的声音。钟面让人比较每一步用了多久，换成螺旋形的声音链，就能顺着制作次序重新听一遍。'],
        ['当食谱走进另一间厨房', '有人把馅里的虾换成蘑菇，有人和母亲一起爱上了莳萝的味道。「饺友闲谈」保留了原文、译文和出处。用擀面杖滚过评论，句子就会散成单词，再拆成字母。']
      ],
      studies: [
        ['clock', '饺子时钟', '在 TIME 和 SOUND 之间切换，听完 18 道工序。', 'jiaozi-clock/'],
        ['atlas', '饺子解剖', '从面皮、馅料、包法和烹饪方式，比较 16 款饺子。', 'jiaozi-anatomy/'],
        ['pan', '饺子众声', '轻点空白处听古筝，颠一颠锅，把评论抛起来。', 'bauhaus93/'],
        ['pin', '饺友闲谈', '滚轮转向，拖动平移，轻点擀面杖让它滚过文字。', 'jiaozi-rolling-pin/']
      ],
      extra: ['jiaozi-rolling-pin-classic/', '试试拖动手柄转向的初版']
    },
    {
      id: 'meme-stage', group: 'practice', title: '热梗闲谈', name: 'Meme Stage',
      date: '2026.12', color: '#f2b5d5', cover: 'y2k',
      theme: '动态字体 · 创作工具', summary: '把一句口头禅扔进画布，看它落在哪里。',
      intro: '轻点空白处，一句中英文热梗伴着鼓点掉下来。再点几次，字会碰撞、堆叠，卡在银色翻盖手机的边缘。也可以输入自己的话，给这张会动的海报添一行。',
      links: [['meme-stage/', '打开画布']],
      gallery: [['y2k', '翻盖手机里的像素宠物'], ['cyber', '摇晃游戏机，把字符甩出来'], ['mesh', '让文字落在流动的渐变上']],
      chapters: [
        ['让排版有一点意外', '切换场景会改变手里的工具。游戏机可以摇晃，铁锅可以颠，擀面杖可以把句子碾散。同一句话在不同的碰撞和节奏里，会排成完全不同的形状。'],
        ['把这一刻带走', '从六种背景和五款字体里选一组，调整画布比例。满意时可以保存 PNG 或 JPG，也可以导出 GIF 或 MP4，留下字从空中掉下来的一整段过程。']
      ]
    },
    {
      id: 'jiaozi-book', group: 'practice', title: '饺子立体书', name: 'Pop-up Book',
      date: '2026.11 – 12', color: '#d7edce', cover: 'book-3',
      theme: '文学叙事 · 交互式 3D', summary: '翻开四篇散文，走进四个纸做的房间。',
      intro: '同样一只饺子，放在不同人的故事里，会去往不同的地方。翻开书，房间从纸面立起。按一下角落里的打字机，文字逐行出现，读到一半也可以停下来，转到屋后看看。',
      links: [['jiaozi-pop-up-book/', '翻开立体书']],
      gallery: [['book-1','汪曾祺《仁慧》'],['book-2','余华《包子和饺子》'],['book-3','肖复兴《花边饺》'],['book-4','三毛《饺子大王》']],
      chapters: [['让读者接住一只饺子', '用两侧箭头翻页，拖动空白处转动视角。试着把饺子放到供桌上、下进锅里、摆进盘中，或抛向飞过的海鸥。每一页都留了一个动作给读者。']]
    },
    {
      id: 'light-lab', group: 'learn', title: '追光实验室', name: 'The Journey of Light',
      date: '2026.12', color: '#b4dbc9', cover: ['mirror','light','moon'],
      theme: '小学科学 · 3D 光学实验', summary: '移动一块挡板，看看光能不能穿过去。',
      intro: '从桌上的手电筒出发，一路走到地球和月球之间。孩子在四个 3D 实验里先做猜想，再动手挪一挪器材，看看光最后落在了哪里。',
      links: [['journey-of-light-play/', '开始实验'], ['journey-of-light-play/downloads/', '手机版与下载']],
      film: ['light', '追光实验室 · 四个光学实验', 'light', true],
      gallery: [['light','寻光 · 光的直线传播'],['mirror','驭光 · 做一支潜望镜'],['moon','逐光 · 日食与月食']],
      chapters: [
        ['从一条直线到一场日食', '先让几块挡板上的小孔排成一线，再看看烛焰穿过小孔，为什么会在屏上倒过来。到了潜望镜这一关，要转动两面镜子，让光绕过挡板。最后将视角拉到太空，观察月影如何扫过地球。'],
        ['同一间实验室，两种用法', '学生可以按任务逐章探索，在观察档案里回看记录，再用知识图谱把现象串起来。课堂上可以切换到教师模式，集中演示器材移动前后的变化。']
      ]
    },
    {
      id: 'first-share', group: 'learn', title: '第一股', name: 'First Share',
      date: '2026.11', color: '#d2ff56', cover: ['lessons','campus','market'],
      theme: '校园故事 · 模拟交易', summary: '从饭卡里的一百块钱开始，学着做选择。',
      intro: '小满的饭卡里还有一百块。中午点了十五块的套餐，要不要再加一杯十块的咖啡？第一课从食堂开始。每做一次选择，屏幕上的余额都会跟着变，明天能花多少钱也有了不同的答案。',
      links: [['first-share-campus/', '开始校园故事'], ['first-share-campus/#practice', '打开模拟盘']],
      gallery: [['campus','在食堂做第一次预算选择'],['lessons','从五天的故事进入八节课程'],['market','用虚拟资金练习挂单与撤单']],
      chapters: [
        ['先做决定，再认识概念', '五天校园故事把预算、报价和取舍放进熟悉的日常。接下来的八节课转向投资品种、读图和买卖计划。模拟盘使用虚构个股和历史指数样本，所有操作都在练习环境中完成。'],
        ['留住上次学到的地方', '学习进度存在当前浏览器。首次联网加载后，故事和模拟盘可以离线使用，通勤时也能接着上一次的选择往下走。']
      ]
    },
    {
      id: 'mewmino', group: 'games', title: 'Mewmino', name: 'Cat Logic Puzzle', full: 'Mewmino 喵喵藏藏',
      date: '2026.12', color: '#bbe7ff', cover: 'mewmino-menu.png', playable: true,
      theme: '逻辑推理 · 猫咪舞厅', summary: '推理找猫，带自家猫上台跳舞。',
      intro: '每行、每列、每种颜色里各藏着一只猫。两只猫不能挨在一起，斜角也不行。从露面的第一只猫开始，试着推断下一只藏在哪一格。',
      links: [['snow-kitty/?v=23&lang=zh', '在线试玩'], ['snowcat-play/', '早期触屏版']],
      gallery: [['mewmino-board.png','单击排除，双击找猫'],['ice','冰块与倒计时'],['mewmino-dance.png','猫咪舞厅']],
      chapters: [
        ['把推理过程留在棋盘上', '轻点做标记，拖过一排格子可以连续排除，双击才会确认找猫。标记和答案分开，玩家可以放心试着推一遍，发现矛盾再撤销。'],
        ['当棋盘结冰', '每找到一只猫，冰块就薄一层。限时关和破冰关叠在一起时，先找哪一只猫，会影响接下来能看见多少线索。'],
        ['让自家猫也来跳舞', '找齐猫咪，它们就会登台跳舞。打开舞厅，选一张自家猫的照片，框出猫脸，再给它挑顶帽子、换一段舞步，就能让它加入这支舞队。']
      ]
    },
    {
      id: 'satin-bloom', group: 'games', title: '花灵衣橱', name: 'Satin Bloom', full: '绮花仙境 · 花灵衣橱',
      date: '2026.12', color: '#f1d5e6', cover: 'bloom',
      theme: '配对消除 · 角色收集', summary: '清空牌面，让花灵从剪影里现身。',
      intro: '关卡开始时，只能看见花灵的轮廓。拿走一对相同的牌，底下的图案就露出一点。清空牌面时，完整的角色卡也刚好显现。',
      links: [['satin-bloom-play/', '在线试玩']],
      film: ['bloom', '早期版本 v0.21 · 六秒配对实录', 'match', true],
      gallery: [['match','双牌配对与四格暂存槽'],['bloom','花灵登场'],['skill','同行技能 · Rose Shower']],
      chapters: [
        ['四个空位，先翻哪一张', '暂存槽只有四格。拿走上层的牌能解开遮挡，也可能占掉最后一个空位。玩家在立即配对和先解开下层之间做选择，还能请同行的花灵帮忙。'],
        ['下一座花园', '240 关分布在十座花园里。第一座花园逐一介绍 24 名花灵，后续重逢可以积累碎片、解锁外观。想收集的角色和带进关卡的伙伴可以不同。']
      ],
      album: ['fairies', '花灵图鉴 · 24 名角色']
    },
    {
      id: 'sunset-rush', group: 'games', title: '落日车神', name: 'Sunset Rush',
      date: '2026.12', color: '#ffad7f', cover: 'rush',
      theme: '合成经营 · 剧情推进', summary: '交出第一把电钻，给车行重新通电。',
      intro: '车被开走了，车行也断了电。第一位顾客米娅愿意花四十块买一把电钻，正好够接通电源。把相同的零件拖到一起，第一张订单就成了故事的起点。',
      links: [['sunset-rush-play/', '在线试玩']],
      gallery: [['rush','拖动合成，完成顾客订单'],['drama','过场对话 · 英文界面'],['chapter-7','第七章 · 订单与车行任务']],
      chapters: [['在棋盘上重建车行', '顾客只收指定物品，而工具、饮品和赛车用品要共用一块棋盘。先交一份小订单腾出空间，还是留着材料继续合成？每轮赚到的钱都能推进一项具体的修复任务，解锁新的对话。']],
      album: ['garage', '车行与合成棋盘 · 横屏实机画面']
    },
    {
      id: 'santa-pairs', group: 'games', title: '雪夜配对邮局', name: 'Santa Pairs!',
      date: '2026.12', color: '#c6c1ff', cover: 'santa',
      theme: '顺序配对 · 100 关', summary: '配好的一对礼物，为什么还送不出去？',
      intro: '三户人家各有一张心愿单，礼物要按顺序送达。先配好的包裹如果还没轮到，就得占着一个挂钩。玩家既要看棋盘底部能拿到什么，也要看窗户里的人正在等什么。',
      links: [['santa-pairs-play/', '在线试玩']],
      gallery: [['santa','雪夜邮局开门'],['hooks','第 31 关 · 冰封与住户封签'],['waiting','查看等待投递的礼物']],
      chapters: [
        ['先配鼓，还是先找星星', '第三关，眼前两面鼓已经能凑成一对，中间的住户却在等星星。先打包鼓，会少一个空钩。等星星送到，鼓也会跟着发出。这个小小的延迟，让玩家开始读下一项心愿。'],
        ['让旧规则有新的用法', '第 6 关出现冰封，第 14 关加入住户封签和第二批礼物，第 24 关引入联单。后半程把这些条件叠在一起，取件、暂存和投递的先后顺序也随之变化。']
      ]
    }
  ];

  const groups = {practice: '互动艺术', learn: '学习体验', games: '手机游戏'};
  const recent = document.querySelector('#recent');
  const arrow = '<i data-lucide="arrow-up-right" aria-hidden="true"></i>';

  function photo([file, label]) {
    const src = assets + (file.includes('.') ? file : file + '.webp');
    return `<figure><a href="${src}" data-lightbox-image aria-label="放大查看${label}">
      <img src="${src}" alt="${label}" decoding="async" loading="lazy">
      <i data-lucide="maximize-2" aria-hidden="true"></i></a><figcaption>${label}</figcaption></figure>`;
  }

  function film([file, label, poster, portrait]) {
    return `<figure class="project-media recent-film${portrait ? ' vertical-film' : ''}">
      <video controls playsinline preload="none" poster="${assets}${poster}.webp" aria-label="${label}" src="${assets}${file}.mp4">
        <a href="${assets}${file}.mp4">打开视频</a></video>
      <figcaption>${label}</figcaption></figure>`;
  }

  function gallery(p) {
    if (!p.gallery) return film(p.film);
    const items = p.gallery.map(photo);
    if (p.film) items[0] = film(p.film);
    const layout = ['learn','games'].includes(p.group) ? 'phones' : 'screens';
    return `<div class="recent-gallery ${layout}" data-lightbox-gallery>${items.join('')}</div>`;
  }

  function studies(p) {
    return `<section class="recent-addon"><h3>四个互动原型</h3>
      <div class="study-grid">${p.studies.map(([file,title,tip,path]) => `
        <a href="${url(path)}" target="_blank" rel="noopener noreferrer">
          <img src="${assets}${file}.webp" loading="lazy" decoding="async" alt="">
          <strong>${title} ${arrow}</strong><span>${tip}</span>
        </a>`).join('')}</div>${external(...p.extra)}</section>`;
  }

  function boards() {
    return `<section class="recent-addon"><h3>作品展板</h3>
      <div class="recent-gallery boards" data-lightbox-gallery>
        ${photo(['board-h','A3 横版 · 共生深海'])}${photo(['board-v','A3 竖版 · 共生深海'])}
      </div>
      <div class="detail-actions">${['Landscape','Portrait'].map((format,i) =>
        `<a class="play-project" download href="${assets}SYMBIOSIS-A3-${format}.pdf">下载${i ? '竖' : '横'}版 PDF <i data-lucide="download" aria-hidden="true"></i></a>`).join('')}
      </div></section>`;
  }

  function renderCase(p) {
    return `<section class="detail-intro detail-inner recent-intro">
      <div><span class="eyebrow">${p.name} / ${p.date}</span>
        <h2 id="detail-title">${p.full || p.title}</h2><p>${p.intro}</p>
        <div class="detail-actions">${p.links.map(([path,label]) => external(path,label)).join('')}</div>
      </div>
      <dl class="detail-meta"><dt>作品类别</dt><dd>${groups[p.group]}</dd>
        <dt>设计方向</dt><dd>${p.theme}</dd></dl>
    </section>
    <div class="detail-canvas recent-case"><div class="detail-inner">
      ${gallery(p)}
      ${p.chapters.map(([heading,text]) => `<section class="case-section"><h3>${heading}</h3><div class="case-copy"><p>${text}</p></div></section>`).join('')}
      ${p.boards ? boards() : ''}
      ${p.studies ? studies(p) : ''}
      ${p.album ? `<div class="recent-gallery album" data-lightbox-gallery>${photo(p.album)}</div>` : ''}
      ${p.credits || ''}
    </div></div>`;
  }

  // Use native buttons so the existing dialog can return focus to the exact card.
  function card(p) {
    if (p.playable) {
      return `<div id="${p.id}" class="recent-card playable-card" style="--tint:${p.color}">
        <a class="recent-art" href="${url(p.links[0][0])}" target="_blank" rel="noopener noreferrer"
          aria-label="在线试玩 ${p.full}（新窗口打开）">
          <img src="${assets}${p.cover}" alt="" loading="lazy" decoding="async">
          <span class="play-now"><i data-lucide="play" aria-hidden="true"></i>在线试玩</span>
        </a>
        <button type="button" class="recent-caption project-detail-trigger" aria-haspopup="dialog"
          aria-label="查看${p.full}项目详情"><strong>${p.title}</strong>${arrow}<span>${p.summary}</span></button>
      </div>`;
    }
    const covers = [p.cover].flat();
    return `<button type="button" id="${p.id}" class="recent-card" aria-haspopup="dialog"
      aria-label="查看${p.full || p.title}项目详情" style="--tint:${p.color}">
      <span class="recent-art${covers.length > 1 ? ' spread' : ''}">${covers.map(file =>
        `<img src="${assets}${file}.webp" alt="" loading="lazy" decoding="async">`).join('')}</span>
      <span class="recent-caption"><strong>${p.title}</strong>${arrow}
        <span>${p.summary}</span></span>
    </button>`;
  }

  const featured = new Map([...document.querySelectorAll('[data-spotlight]')].map(el => [el.id, el]));
  recent.querySelector('.recent-groups').innerHTML = Object.entries(groups).map(([key,title]) =>
    `<section class="recent-group" data-collection="${key}" aria-labelledby="heading-${key}">
       <h3 id="heading-${key}">${title}</h3>
       <div class="recent-grid">${works.filter(p => p.group === key && !featured.has(p.id)).map(card).join('')}</div>
     </section>`).join('');
  lucide.createIcons({root:recent});

  const cards = new Map();
  let returnHash = '#recent';
  for (const p of works) {
    const spotlight = featured.get(p.id);
    const cardElement = spotlight || document.getElementById(p.id);
    const trigger = cardElement.querySelector('.project-detail-trigger') || cardElement;
    cards.set('#'+p.id, trigger);
    trigger.addEventListener('click', () => {
      const hash = '#' + p.id;
      returnHash = hash === location.hash ? (spotlight ? '#work' : '#recent') : location.hash;
      history.replaceState(history.state, '', hash);
      openProject(cardElement, {color:p.color, ink:p.ink || '#111', render:() => renderCase(p)});
    });
  }

  for (const id of Object.keys(portfolioStudies)) {
    const article = document.querySelector('article[data-project="' + id + '"]');
    cards.set('#' + id,article);
    article.addEventListener('click', () => {
      returnHash = location.hash === '#' + id ? '#signals' : location.hash;
      history.replaceState(history.state, '', '#' + id);
    });
  }

  const collections = [...recent.querySelectorAll('[data-collection]')];
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.filter;
    for (const spotlight of featured.values()) {
      spotlight.hidden = !['all', 'recent', 'practice'].includes(key);
    }
    for (const group of collections) {
      group.hidden = !['all', 'recent', group.dataset.collection].includes(key);
    }
    recent.hidden = collections.every(group => group.hidden);
    recent.classList.toggle('is-filtered', key !== 'all');
  }));

  // Public links like #symbiosis open an individual work in either edition.
  function openFromLink() {
    if (location.hash === '#snow-kitty') history.replaceState(history.state, '', '#mewmino');
    const trigger = cards.get(location.hash);
    if (!trigger || detail.open) return;
    if (!trigger.getClientRects().length) document.querySelector('[data-filter="all"]').click();
    (trigger.closest('[data-spotlight],.recent-card') || trigger).scrollIntoView({block:'center', behavior:'instant'});
    trigger.focus({preventScroll:true});
    trigger.click();
  }
  detail.addEventListener('close', () => {
    if (!detail.open && cards.has(location.hash) && sourceCard?.contains(cards.get(location.hash))) {
      history.replaceState(history.state, '', returnHash || (location.pathname + location.search));
    }
  });
  window.addEventListener('hashchange', openFromLink);
  openFromLink();
})();
