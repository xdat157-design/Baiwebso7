$(document).ready(function(){
    // Ẩn / Hiện nội dung
    $('#toggleBtn').click(function(){
        $('#box').slideToggle(400);
    });
    // Menu trượt dọc
    $('.menu-title').click(function(){
        $(this).next('.submenu').slideToggle();
    });
    // Chuyển Tab nội dung
    $('.tab-buttons button').click(function(){
        const tabId = $(this).data('tab');
        $('.tab-content').removeClass('active').hide();
        $('#' + tabId).fadeIn().addClass('active');
    });

});