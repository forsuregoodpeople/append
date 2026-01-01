$(document).ready(function() {

    $(".tambah-form").on("click", function() {
        
        const template = $("#template").clone();
        
        template.removeClass("d-none").removeAttr("id");
        
        $(this).parent().after(template);
    });
});