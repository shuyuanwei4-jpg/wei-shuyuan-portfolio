/* Original media and project notes shared by the two editions. */
const portfolioStudies = (() => {
  const base = 'assets/studies/';
  const image = id => base + id + '.webp';
  const movie = (id, label, layout = 'landscape') =>
    ['video', label, base + id + '.mp4', null, image(id + '-cover'), layout];

  function chapter(title, text) {
    return `<section class="case-section"><h3>${title}</h3>
      <div class="case-copy"><p>${text}</p></div></section>`;
  }

  function gallery(layout, entries) {
    return `<div class="recent-gallery studies-grid ${layout}" data-lightbox-gallery>
      ${entries.map(([file, label]) => `<figure>
        <a data-lightbox-image href="${image(file)}" aria-label="放大查看${label}">
          <img loading="lazy" decoding="async" src="${image(file)}" alt="${label}">
          <i data-lucide="maximize-2" aria-hidden="true"></i>
        </a><figcaption>${label}</figcaption>
      </figure>`).join('')}</div>`;
  }

  function motionPoster(id, label) {
    return `<figure class="project-media"><video controls playsinline preload="none"
      poster="${image(id)}" src="${base}${id}.mp4" aria-label="${label}"></video>
      <figcaption>${label}</figcaption></figure>`;
  }

  const frames = Array.from({length: 8}, (_, i) => image('cave-sequence-' + (i + 1)));
  function sequence() {
    return `<figure class="drawing-sequence">
      <div class="drawing-stage">${frames.map((src, i) =>
        `<img loading="lazy" decoding="async" src="${src}" alt="洞穴里的人影，第 ${i + 1} 幅手绘原画" ${i ? 'hidden' : ''}>`
      ).join('')}</div>
      <figcaption>
        <button type="button" aria-label="上一幅原画" data-step="-1"><i data-lucide="chevron-left" aria-hidden="true"></i></button>
        <input type="range" aria-label="逐幅查看洞穴原画" min="1" max="${frames.length}" step="1" value="1">
        <output>01 / 08</output>
        <button type="button" aria-label="下一幅原画" data-step="1"><i data-lucide="chevron-right" aria-hidden="true"></i></button>
      </figcaption></figure>`;
  }

  function updateFrame(figure, delta = 0) {
    const slider = figure.querySelector('input');
    const count = frames.length;
    const index = (slider.valueAsNumber - 1 + delta + count) % count;
    slider.value = index + 1;
    figure.querySelector('output').value = String(index + 1).padStart(2, '0') + ' / 08';
    figure.querySelectorAll('img').forEach((img,i) => { img.hidden = i !== index; });
  }
  const reader = document.querySelector('#detail-body');
  reader.addEventListener('input', event => {
    if (event.target.matches('.drawing-sequence input')) updateFrame(event.target.closest('figure'));
  });
  reader.addEventListener('click', event => {
    const button = event.target.closest('.drawing-sequence button');
    if (button) updateFrame(button.closest('figure'), Number(button.dataset.step));
  });
  reader.addEventListener('play', event => {
    if (event.target.tagName === 'VIDEO') {
      reader.querySelectorAll('video').forEach(v => { if (v !== event.target) v.pause(); });
    }
  }, true);

  return {
    'digital-equity': {
      id: 'digital-equity', category: 'practice',
      title: '裂隙之外：一场关于数字公平的滑动叙事', cardTitle: '裂隙之外',
      description: '当买药、乘车和上课都要先连上网，一个人会在哪一步被挡住？我们把这道看不见的门槛画成一道裂隙。手指向上滑，藏在黑色缝隙里的人一个个露出头来。',
      cardDescription: '在手机上滑过一道裂隙，看看谁被留在数字生活之外。手绘动画与数据图形串起接入、使用和信息无障碍的故事。',
      role: 'HTML5 滑动叙事 · 手绘动画', cardRole: 'HTML5 · 交互叙事',
      authors: '韦舒媛、罗艺钒', date: '2026.08 · 中国好创意省级一等奖',
      award: '第 20 届中国好创意 · 重庆赛区数字化素养类一等奖',
      ink: '#111', color: '#b9f227', hoverCover: image('divide-title'),
      hoverCoverAlt: '裂隙之外 · 数字鸿沟黑白竖版海报',
      mediaSummary: '手机录屏 / 交互页面 / 叙事流程',
      media: [movie('divide','裂隙之外 · 手机滑动演示','portrait')],
      story: chapter('一道裂隙', '开篇，黑色斜带把画面一分为二。随着手指移动，黑暗里伸出一只手，越来越多的人出现在洞口。买药时无法使用手机支付、为了上网课四处寻找信号，这些经历让“数字鸿沟”有了具体的样子。') +
        gallery('portrait-grid', [['divide-title','开篇 · 数字鸿沟'],['divide-cover','生活里的门槛'],['divide-cause','成因 · 人群与边界']]) +
        chapter('从现象走向行动', '页面把关于公共行动的文字排成一条不断收窄的通道。接着，画面回到一台旧电脑。设备进入家庭之后，信息能否被读懂、操作能否被完成，是下一道问题。') +
        gallery('portrait-grid', [['divide-era','滑动时间线 · 世界在行动'],['divide-tv','回到一台电脑前'],['divide-action','跨越数字鸿沟']]) +
        chapter('谁站在圈外', '结尾让读者再看一遍人群。原本孤立的轮廓逐渐转身、靠近，最后手牵着手。画面用这个动作引出适老化改造和信息无障碍，让读者想象自己可以在哪个环节伸出手。') +
        gallery('closing-pair', [['divide-crowd','人群围出的空白'],['divide-access','适老化改造 · 伸出手']])
    },
    'ancient-type': {
      id: 'ancient-type', category: 'practice', title: '古世界语的呢喃',
      description: '假如相隔很远的人用不同的文字写下同一个词，他们会留下相似的笔画吗？我把甲骨文、楔形文字、古埃及象形文字和印度河流域的印章符号摆在一起，从刻痕、尖角和图形里寻找可以共用的造字方法。',
      cardDescription: '从四组古代文字与符号里提取点、线和楔形笔画，重新设计汉字与拉丁字母，再让它们在水面和枝叶间流动。',
      role: '实验字体设计 · 动态视觉', date: '2026.08 · 未来设计师全国二等奖',
      award: '第 14 届未来设计师大赛全国总决赛二等奖 · 第 20 届中国好创意重庆赛区三等奖',
      ink: '#111', color: '#ff7849', hoverCover: image('type-water'),
      hoverCoverAlt: '白色实验字形沿蓝绿色水面展开',
      mediaSummary: '字体短片 / 字形规范 / 海报与动态应用',
      media: [movie('type','古世界语的呢喃 · 字体动态实验')],
      story: chapter('从刻痕到笔画', '我先按轮廓整理符号，比较它们的朝向、重复和对称关系。比如设计字母 Y 时，把两种文字里向上分叉的结构放在一起，保留楔形的收笔，让新字母还看得出原来的刻写痕迹。') +
        gallery('process-grid', [['type-process-4','从刻写材料观察字形'],['type-process-5','哈拉帕符号与楔形文字'],['type-process-6','埃及象形文字与甲骨文'],['type-process-7','两组笔画组合成 Y']]) +
        chapter('一套笔画，两种读法', '拉丁字母先保留熟悉的外轮廓，再调整端点和转折。汉字则从部件入手，让同一个三角、圆点或短线出现在不同的方块里。把两套字并排放，能看到相同笔画怎样适应不同的结构。') +
        gallery('type-grid', [['type-strokes','中文 · 笔画与形式规范'],['type-cn','中文 · 字形组合'],['type-en','西文 · 字母、数字与标点']]) +
        gallery('process-grid', [['type-process-8','字母表与标题字试验'],['type-tree','摄影海报 · 林间的字']]) +
        chapter('让字走进风景', '把字放到水面和林间，字距可以随着树干的位置改变，笔画也能跟水波一起移动。两张动态海报分别把字排在景物两侧和四周，留出可以看见风景的空白。') +
        gallery('wide-poster', [['type-water','摄影海报 · 水面上的句子']]) +
        `<div class="motion-pair">${motionPoster('motion-1','动态海报 · 水岸')}${motionPoster('motion-2','动态海报 · 枝影')}</div>`
    },
    cave: {
      id: 'cave', category: 'practice', title: 'CAVE · 眼见为实',
      description: '听不见超声波，看不见红外线，我们还能怎样认识它们？我把人的感官想象成一座洞穴。手绘的眼睛、触碰物体的手和墙上的影子，轮流占据画面，追问我们有多相信自己看到的东西。',
      cardDescription: '一只眼睛、一只手、洞壁上一群晃动的影子。用手绘逐帧动画追问，感官能让我们看见多少真实？',
      role: '手绘实验动画', date: '2026.08 · 未来设计师省级一等奖',
      award: '第 14 届未来设计师大赛重庆赛区一等奖 · 第 20 届中国好创意重庆赛区三等奖',
      ink: '#fff', color: '#111', hoverCover: image('cave-cover'),
      hoverCoverAlt: '黄绿色洞壁上的炭黑人影',
      mediaSummary: '动画正片 / 手绘原画 / 作品海报',
      media: [movie('cave','CAVE · 眼见为实｜动画正片')],
      story: chapter('从眼睛里长出的线', '视线跟着一团红蓝色的线收紧，再看着它从眼球里散开。把几张原画并排放，可以看见一个完整的形体怎样一点点变成游离的线条。') +
        gallery('drawing-grid', [['cave-9012','眼球与红线'],['cave-9014','收紧的线团'],['cave-9016','向外分叉'],['cave-9017','线条铺满画面']]) +
        chapter('洞壁上的人影', '画面的白底让位给黄绿色的颗粒，轮廓也开始晃动。拖动下方滑杆，逐幅查看八张手绘原画，留意相同的人影在不同笔触下怎样出现、变形，再融入背景。') +
        sequence() +
        gallery('drawing-grid', [['cave-8996','蓝色的手与红色线条'],['cave-9031','黑影包围人物'],['cave-9027','场景分层 · 人与蛇'],['cave-room','穴居人 · 完整场景']]) +
        chapter('海报设计', '我把洞穴里的人影和红色线条留在海报上。一张把片名压进画面，另一张按胶片的方式将几个瞬间叠在一起。') +
        gallery('cave-posters', [['cave-poster','CAVE · 眼见为实'],['cave-sheet','动画画面选编']])
    }
  };
})();
