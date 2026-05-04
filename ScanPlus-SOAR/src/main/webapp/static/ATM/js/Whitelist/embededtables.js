function multiPC() {


    $("#ip").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '500px',
        maxHeight: 150,
        enableFiltering: true

    });

}
function multitable() {


    $("#tbname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '500px',
        maxHeight: 150,
        enableFiltering: true

    });

}

function multi() {

//alert(("i m multi")
    $("#bname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '500px',
        maxHeight: 150,
        enableFiltering: true

    });

}

window.onload = function() {
    multitable();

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

};



function showDeviceName(branchname)
{


    var branchvalues = $('#bname').val();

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



//-------------------------submit click------------
$('#Reportbtn').click(function() {
//    if (!validate())
//    {
//        event.preventDefault();
//    }
//    else {
    gotoReport();
//    }
})



function gotoReport()
{



    $.ajax({
        url: "embedtablesdetails", //action name of struts
        type: "POST",
        dataType: 'json',
        data: "bname=" + $('#bname').val()
                + "&tbname=" + $('#tbname').val()
                + "&ip=" + $('#ip').val(),
        success: function(data22) {

        }
    });
}
