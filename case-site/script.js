(function () {
    'use strict';
  
    /* ---------- 1. 滚动进入视口时淡入 ---------- */
    var revealEls = document.querySelectorAll('.reveal');
  
    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            revealObserver.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.15,
        rootMargin: '0px 0px -8% 0px'
      });
  
      Array.prototype.forEach.call(revealEls, function (el) {
        revealObserver.observe(el);
      });
    } else {
      Array.prototype.forEach.call(revealEls, function (el) {
        el.classList.add('show');
      });
    }
  
    /* ---------- 2. 数据统计数字递增 ---------- */
    function runCount(el) {
      var target = parseFloat(el.getAttribute('data-target')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var duration = 1300;
      var startTime = null;
  
      function step(now) {
        if (startTime === null) { startTime = now; }
        var progress = Math.min((now - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      }
  
      window.requestAnimationFrame(step);
    }
  
    var nums = document.querySelectorAll('.stat__num');
  
    if (nums.length && 'IntersectionObserver' in window) {
      var numObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCount(entry.target);
            numObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
  
      Array.prototype.forEach.call(nums, function (el) {
        numObserver.observe(el);
      });
    }
  
    /* ---------- 3. 复制邮箱 ---------- */
    var copyBtn = document.querySelector('[data-copy]');
  
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = copyBtn.getAttribute('data-copy');
        var original = copyBtn.textContent;
  
        function done() {
          copyBtn.textContent = '已复制到剪贴板';
          window.setTimeout(function () {
            copyBtn.textContent = original;
          }, 1600);
        }
  
        function fallback() {
          var area = document.createElement('textarea');
          area.value = text;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          try {
            document.execCommand('copy');
            done();
          } catch (err) {
            copyBtn.textContent = '请手动复制：' + text;
          }
          document.body.removeChild(area);
        }
  
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(fallback);
        } else {
          fallback();
        }
      });
    }
  
    /* ---------- 4. 页脚年份 ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  })();
  