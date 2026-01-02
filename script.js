$(document).ready(function () {

    $(".tambah-form").on("click", function () {

        const template = $("#template").clone();

        template.removeClass("d-none").removeAttr("id");

        $(this).parent().after(template);
    });


    let data = [
        { id: 1, text: 'Option 1' },
        { id: 2, text: 'Option 2' },
        { id: 3, text: 'Option 3' }
    ]

    $(".select2").select2({
        placeholder: "Select an option",
        data: data
    });

    $(document).on('click', ".tambah-select", function () {
        const selectClone = $(".template-select").clone().removeClass("template-select");

        const clone = selectClone.removeClass("d-none");

        const select = clone.find(".select2");

        $(this).parent().after(clone);

        select.select2();

    });





});