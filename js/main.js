// navbar function 
$(document).ready(function(){

    $('.fa-bars').click(function(){
        $(this).toggleClass('fa-items');
        $('.navbar').toggleClass('nav-toggle');

    });

    $(window).on('scroll load', function(){
        $('.fa-bars').removeClass('fa-items');
        $('.navbar').removeClass('nav-toggle');

        if($(window).scrollTop() > 0){
            $('header').addClass('header-active');
        }
        else{
            $('header').removeClass('header-active');
        }
    });
});