$(window).on('load', function () {
  $('.loading').fadeOut('fast');
  $('.container').fadeIn('fast');
});

$(document).ready(function () {
  var vw;

  // === POSISI BALON SAAT DI-RESIZE ===
  $(window).resize(function () {
    vw = $(window).width() / 2;
    $('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
    $('#b11').animate({ top: 240, left: vw - 210 }, 500);
    $('#b22').animate({ top: 240, left: vw - 140 }, 500);
    $('#b33').animate({ top: 240, left: vw - 70 }, 500);
    $('#b44').animate({ top: 240, left: vw }, 500);
    $('#b55').animate({ top: 240, left: vw + 70 }, 500);
    $('#b66').animate({ top: 240, left: vw + 140 }, 500);
    $('#b77').animate({ top: 240, left: vw + 210 }, 500);
  });

  $('#turn_on').click(function () {
    $('#bulb_yellow').addClass('bulb-glow-yellow');
    $('#bulb_red').addClass('bulb-glow-red');
    $('#bulb_blue').addClass('bulb-glow-blue');
    $('#bulb_green').addClass('bulb-glow-green');
    $('#bulb_pink').addClass('bulb-glow-pink');
    $('#bulb_orange').addClass('bulb-glow-orange');
    $('body').addClass('peach');
    $(this).fadeOut('slow').delay(1000).promise().done(function () {
      $('#play').fadeIn('slow');
    });
  });

  $('#play').click(function () {
    var audio = $('.song')[0];
    audio.play();
    $('#bulb_yellow').addClass('bulb-glow-yellow-after');
    $('#bulb_red').addClass('bulb-glow-red-after');
    $('#bulb_blue').addClass('bulb-glow-blue-after');
    $('#bulb_green').addClass('bulb-glow-green-after');
    $('#bulb_pink').addClass('bulb-glow-pink-after');
    $('#bulb_orange').addClass('bulb-glow-orange-after');
    $('body').addClass('peach-after');
    $(this).fadeOut('slow').delay(1000).promise().done(function () {
      $('#bannar_coming').fadeIn('slow');
    });
  });

  $('#bannar_coming').click(function () {
    $('.bannar').addClass('bannar-come');
    $(this).fadeOut('slow').delay(1000).promise().done(function () {
      $('#balloons_flying').fadeIn('slow');
    });
  });

  function randomFly(balloon) {
    var randleft = 1000 * Math.random();
    var randtop = 500 * Math.random();
    $(balloon).animate({ left: randleft, bottom: randtop }, 10000, function () {
      randomFly(balloon);
    });
  }

  $('#balloons_flying').click(function () {
    $('.balloon-border').animate({ top: -500 }, 8000);
    $('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
    $('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');

    randomFly('#b1');
    randomFly('#b2');
    randomFly('#b3');
    randomFly('#b4');
    randomFly('#b5');
    randomFly('#b6');
    randomFly('#b7');

    $(this).fadeOut('slow').delay(2000).promise().done(function () {
      $('#cake_fadein').fadeIn('slow');
    });
  });

  $('#cake_fadein').click(function () {
    $('.cake').fadeIn('slow');
    $(this).fadeOut('slow').delay(2000).promise().done(function () {
      $('#light_candle').fadeIn('slow');
    });
  });

  $('#light_candle').click(function () {
    $('.fuego').fadeIn('slow');
    $(this).fadeOut('slow').promise().done(function () {
      $('#wish_message').fadeIn('slow');
    });
  });

  // === BALON NAIK MEMBENTUK HURUF ===
  $('#wish_message').click(function () {
    vw = $(window).width() / 2;

    $('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
    $('#b1').attr('id', 'b11');
    $('#b2').attr('id', 'b22');
    $('#b3').attr('id', 'b33');
    $('#b4').attr('id', 'b44');
    $('#b5').attr('id', 'b55');
    $('#b6').attr('id', 'b66');
    $('#b7').attr('id', 'b77');

    // 🔹 Posisi balon lebih rapat di sini
    $('#b11').animate({ top: 240, left: vw - 210 }, 500);
    $('#b22').animate({ top: 240, left: vw - 140 }, 500);
    $('#b33').animate({ top: 240, left: vw - 70 }, 500);
    $('#b44').animate({ top: 240, left: vw }, 500);
    $('#b55').animate({ top: 240, left: vw + 70 }, 500);
    $('#b66').animate({ top: 240, left: vw + 140 }, 500);
    $('#b77').animate({ top: 240, left: vw + 210 }, 500);

    $('.balloons').css('opacity', '0.9');
    $('.balloons h2').fadeIn(3000);
    $(this).fadeOut('slow').delay(3000).promise().done(function () {
      $('#story').fadeIn('slow');
    });
  });

  // === CERITA DAN PESAN ===
  $('#story').click(function () {
    $(this).fadeOut('slow');
    $('.cake').fadeOut('fast').promise().done(function () {
      $('.message').fadeIn('slow');
    });

    var total = $('.message p').length;
    var i = 1;

    function msgLoop(i) {
      $("p:nth-child(" + i + ")")
        .fadeIn('slow')
        .delay(2000)
        .fadeOut('slow', function () {
          i++;
          if (i <= total) {
            msgLoop(i);
          } else {
            $(".final-message").fadeIn(10000).css('display', 'block');
            $('.cake').fadeIn('slow');
          }
        });
    }

    msgLoop(i);
  });
});
