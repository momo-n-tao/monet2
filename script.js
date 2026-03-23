// ハンバーガーメニュー
let hamBtn = document.querySelector('.hamBtn');
console.log(hamBtn);

let hamburger = document.querySelector('.hamburger');
console.log(hamburger);


hamBtn.addEventListener('click', function () {
    hamburger.classList.toggle('open');
});

let hamContLink = document.querySelectorAll('.hamCont a');
console.log(hamContLink);



// メインビジュアル
$(document).ready(function () {
    $('.mv-slide').slick({
        autoplay: true,
        autoplaySpeed: 5000,
        fade: true,
        speed: 1500,
        arrows: false,
        infinite: true,
    });
});
