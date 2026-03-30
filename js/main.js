$(function(){

  $('#to-top').hide();

  $(window).scroll(function(){
    if($(this).scrollTop() > 100){
      $('#to-top').fadeIn();
    } else {
      $('#to-top').fadeOut();
    }
  });

  $('#to-top').click(function(){
    $('html, body').animate({scrollTop: 0}, 500);
  });

  // ハンバーガー
  $('.hamburger').on('click', function() {
    $('#header').toggleClass('open');
  });

  // マスククリックで閉じる
  $('#mask').on('click', function() {
    $('#header').removeClass('open');
  });

  // ★これ追加（超重要）
  $('#navi a').on('click', function() {
    $('#header').removeClass('open');
  });

});