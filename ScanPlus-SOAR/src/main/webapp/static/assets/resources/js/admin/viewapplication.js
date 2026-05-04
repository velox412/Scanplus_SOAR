window.onload = function() {

    $("#tbl").hide();
    $("#tb2").hide();
    $("#frm").show();
//    alert("branch");

    multiPC();

    $.ajax({
        url: "getUSBReportBranch1", //action name of struts
        type: "POST",
        //dataType: 'json', 

        success: function(shital) {
            ////alert(("success list:"+shital);
            var gethtml = '';

            var array = shital.split(',');
            console.log("shital:" + shital);
//                            var arr=JSON.parse(array);
//                            console.log("arr:"+arr);
            for (var i = 0; i < array.length - 1; i++)
            {

                gethtml = gethtml + '<option value="' + array[i] + '">' + array[i] + '</option>';
                ////alert((gethtml);

            }

            $('#bname').html(gethtml);
            multi();

        }


    });


    function multi() {

//alert(("i m multi")
        $("#bname").multiselect({
            includeSelectAllOption: true,
            buttonWidth: '500px',
            maxHeight: 150,
            enableFiltering: true

        });

    }
};

function showDeviceName(branchname)
{

    //alert(("show device called")
    var branchvalues = $('#bname').val();
//alert(("values click"+branchvalues);

// var nameArr = branchvalues.split(',');
//////alert(("after split:"+nameArr);

    if (branchvalues === "ALL") {

        ////alert(("in if to get aLL pc name according branch...")
        var html = "";
        html += "";
        document.getElementById("ip").innerHTML = html;
        multiPC();
    }
    else {

//alert(("in else to get pc name according branch...")


        $.ajax({
            url: 'getUSBPC1',
            type: 'POST',
            // dataType:'json',
            data: 'branchvalues=' + branchvalues,
            success: function(shital) {

//                        alert("success ip loaded===="+shital);
                var gethtml = '';

                var array = shital.split(',');
                var array2 = shital.split('~');
                var ip1 = array2[1];
                var ip = ip1.split(",");
                var branch1 = array2[0];
                var branch = branch1.split(",");

//                            alert(ip1)
//                            alert(branch1)
//                            console.log("book:"+shital);
                for (var i = 0; i < ip.length - 1; i++)
                {

                    gethtml = gethtml + '<option value="' + ip[i] + '">' + branch[i] + '</option>';
                    ////alert(("Hello"+array[i]);
                }
                $("#ip").multiselect('destroy');
                //alert(("after")
                $('#ip').html(gethtml);
                //alert(("after put")
                multiPC();
                //alert(("after mutlti fun call")
            }
        });

    }
}


function multiPC() {

//alert(("i m multiPc")
    $("#ip").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '500px',
        maxHeight: 150,
        enableFiltering: true

    });

}

var callToolTip231 = function(fieldName, status) {

    if (fieldName == "branchcc") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }
    if (fieldName == "ipadd") {
        var errorMessage = "<span>Please Select Device Name<span>";
    }
    $("#" + fieldName).tooltip({
        trigger: 'manual',
        placement: 'top',
        title: errorMessage,
        animation: true,
        delay: 1000,
        html: true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }

}



$('#Reportbtn').click(function() {
    if (!validate())
    {
        event.preventDefault();
    }
    else {
        gotoReportsss();
    }
})


function validate()
{
    indexError = 0;

    var selectedValues = [];
    $("#bname :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('branchcc', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }

    var selectedValues = [];
    $("#ip :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip231('ipadd', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}

$('#resetbtn').click(function() {
    callToolTip231('branchcc', 'hide');
    callToolTip231('ipadd', 'hide');

    $("#bname option:selected").prop("selected", false);
    $("#bname").multiselect('refresh');
    $("#ip option:selected").prop("selected", false);
    $("#ip").multiselect('refresh');
});

