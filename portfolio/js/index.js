// ハンバーガーボタンとドロワー
$("#js-button-drawer").on("click", function()
 {
  $(this).toggleClass("is-checked");
  $("#js-drawer").slideToggle(300);
  $("body").toggleClass("is-fixed");
 });
 メニュー内のリンクをクリックしたときの処理を追加
$("#js-drawer a").on("click", function() {
  $("#js-button-drawer").removeClass("is-checked");
  $("#js-drawer").slideUp(300);
  $("body").removeClass("is-fixed");

  if (window.innerWidth < 768) {
    $("#js-drawer a").on("click", function() {
      $("#js-button-drawer").removeClass("is-checked");
      $("#js-drawer").slideUp(300);
      $("body").removeClass("is-fixed");
    });
  }
});


 お問い合わせ完了メッセージ
$(document).ready(function () {

  $('#form').submit(function (event) {
    var formData = $('#form').serialize();
    $.ajax({
      url: "https://docs.google.com/forms/u/0/d/e/1FAIpQLSdGyk-qwmxQ27iEYEmLdev9kMFTtr3yoHQsyuoYU0u2WswriQ/formResponse",
      data: formData,
      type: "POST",
      dataType: "xml",
      statusCode: {
        0: function () {
          $(".end-message").slideDown();
          $(".submit-btn").fadeOut();
          window.location.href = "thanks.html";
        },
        200: function () {
          $(".false-message").slideDown();
        }
      }
    });
    event.preventDefault();
  });

});

// jQuery別コード(このコードでも動く)
// $(document).ready(function () {

//   $('#form').submit(function (event) {
//       var formData = $('#form').serialize();

//       $.ajax({
//           url: "https://docs.google.com/forms/u/0/d/e/1FAIpQLSdGyk-qwmxQ27iEYEmLdev9kMFTtr3yoHQsyuoYU0u2WswriQ/formResponse",
//           data: formData,
//           type: "POST",
//           dataType: "xml"
//       })
//       .always(function() {
//           // CORS制約によるエラーに関係なく、この処理が実行されます。
//           $(".end-message").slideDown();
//           $(".submit-btn").fadeOut();
//           //window.location.href = "thanks.html";
//       });

//       event.preventDefault();
//   });
// });
