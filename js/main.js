'use strict';

// スマホの固定LINEボタン：ファーストビューとお申し込み欄が見えている間は隠す（同じボタンが重ならないように）
const initFixedCta = () => {
  const cta = document.querySelector('.fixed-cta');
  const targets = [document.querySelector('.hero'), document.getElementById('contact')].filter(Boolean);
  if (!cta || targets.length === 0) return;

  const visible = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        visible.add(entry.target);
      } else {
        visible.delete(entry.target);
      }
    });
    cta.classList.toggle('is-hidden', visible.size > 0);
  });

  targets.forEach((target) => observer.observe(target));
};

// 制作の流れ：一覧が画面に入ったら、1から順に表示する（間隔は STEP_DELAY ミリ秒）
const initFlow = () => {
  const list = document.querySelector('.flow__list');
  if (!list) return;

  const STEP_DELAY = 200;
  const items = list.querySelectorAll('.flow__item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      items.forEach((item, index) => {
        setTimeout(() => item.classList.add('is-shown'), index * STEP_DELAY);
      });
      observer.disconnect();
    });
  }, { threshold: 0.3 });

  observer.observe(list);
};

initFixedCta();
initFlow();
