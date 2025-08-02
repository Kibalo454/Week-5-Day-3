$(document).ready(function () {
  // Open lightbox on thumbnail click
  $('.photo img').on('click', function () {
    const src = $(this).attr('src');
    const alt = $(this).attr('alt');
    $('.box img').attr('src', src).attr('alt', alt);
    $('.backdrop, .box').fadeIn();
    $('body').addClass('lightbox-open');
  });

  // Close lightbox on close button or background click
  $('.close, .backdrop').on('click', function () {
    $('.backdrop, .box').fadeOut();
    $('body').removeClass('lightbox-open');
  });

  // Close lightbox with ESC key
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      $('.backdrop, .box').fadeOut();
      $('body').removeClass('lightbox-open');
    }
  });
});
