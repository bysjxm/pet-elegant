$(document).ready(function() {
  // 定义CSS变量对应的数值（与style.css中的变量值保持一致）
  const cssVars = {
    hover: '#708060',
    primary: '#8A9A5B'
  };

  // 1. 头部导航滚动效果
  $(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
      $('#header').css({
        'padding': '0.5rem 0',
        'background-color': 'white',
        'box-shadow': '0 4px 15px rgba(0,0,0,0.1)'
      });
    } else {
      $('#header').css({
        'padding': '1rem 0',
        'background-color': 'white',
        'box-shadow': '0 2px 10px rgba(0,0,0,0.05)'
      });
    }

    // 回到顶部按钮显示/隐藏
    if ($(this).scrollTop() > 300) {
      $('#backToTop').addClass('show');
    } else {
      $('#backToTop').removeClass('show');
    }
  });

  // 2. 回到顶部功能
  $('#backToTop').click(function() {
    $('html, body').animate({
      scrollTop: 0
    }, 800);
  });

  // 3. 轮播图特效（优化版：多图+自动切换+手动控制）
  let currentSlide = 0;
  const slides = $('.banner-slide');
  const indicators = $('.indicator');
  const slideCount = slides.length;
  let slideInterval; // 自动轮播定时器
  const intervalTime = 2800; // 自动切换间隔（2.8秒）

  // 显示指定索引的轮播图
  function showSlide(index) {
    // 处理边界（循环轮播）
    if (index < 0) index = slideCount - 1;
    if (index >= slideCount) index = 0;

    // 切换轮播图
    slides.removeClass('active');
    slides.eq(index).addClass('active');

    // 切换指示器状态
    indicators.removeClass('active');
    indicators.eq(index).addClass('active');

    // 更新当前索引
    currentSlide = index;
  }

  // 下一张
  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  // 上一张
  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // 启动自动轮播
  function startSlideInterval() {
    slideInterval = setInterval(nextSlide, intervalTime);
  }

  // 停止自动轮播
  function stopSlideInterval() {
    clearInterval(slideInterval);
  }

  // 初始化轮播
  startSlideInterval();

  // 手动切换：下一张按钮
  $('#nextSlide').click(function() {
    stopSlideInterval(); // 停止自动轮播
    nextSlide();         // 切换下一张
    startSlideInterval();// 重新启动自动轮播
  });

  // 手动切换：上一张按钮
  $('#prevSlide').click(function() {
    stopSlideInterval();
    prevSlide();
    startSlideInterval();
  });

  // 手动切换：点击指示器
  indicators.click(function() {
    stopSlideInterval();
    const index = $(this).data('index');
    showSlide(index);
    startSlideInterval();
  });

  // 鼠标悬停轮播区时暂停自动切换，离开后恢复
  $('.banner').hover(
    function() {
      stopSlideInterval();
    },
    function() {
      startSlideInterval();
    }
  );

  // 4. 页面加载动画
  $('main').hide().fadeIn(1000);

  // 5. 卡片hover增强效果
  $('.card').hover(
    function() {
      $(this).find('.card-title').css('color', cssVars.hover);
    },
    function() {
      $(this).find('.card-title').css('color', cssVars.primary);
    }
  );
});