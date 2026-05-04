
function brach_name() {
//alert("onloadfunction");
    var getBranch = 'getBranchusb';
//        var getBranch='getBranchdetails';
//alert(" sdbjcvm")

//alert(" sdbjcvm")
    $.ajax({

        url: getBranch,
        type: 'POST',
        dataType: 'json'

    }).done(function (data) {
//alert(data);
        var d = data;
        //     alert(d);
        var length = d.length;
        var d1;
//        var html =" <option value=''>--Select Branch--</option>";
        var html = "<select id='bname' class='form-control' data-toogle='tooltip' name='bname' multiple='multiple' style='width:400px;'>";
        for (var i = 0; i < length; i++) {
            d1 = d[i].toString().split(",");
            // alert(d1);
            var j = 0;
            html += '<option value="' + d[i] + '">' + d1[j]
                    + '</option>';
        }

        document.getElementById("bname").innerHTML = html;
        multi235()
    });
}

function multi235() {

    $("#bname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });
}




function getPcName() {

    var abc = $("#bname").val();

    $("#bname1").val(abc);
    $('#bname1').attr('value', abc);

    var getPcName = 'getPCNameusb';

    $.ajax({
        url: getPcName,
        type: 'POST',

        data: "bname=" + $('#bname').val()

    }).done(function (data) {

        var d = data;

        var length = d.length;
        var d1;
        d1 = d.split(",");
        var html = " <select id='pcname' class='form-control' data-toogle='tooltip'  name='pcname' multiple='multiple' style='width:400px;' onchange='javascript:getipusb();'>";

        for (var i = 0; i < d1.length - 1; i++) {
            var j = 0;
            html += '<option value="' + d1[i] + '">' + d1[i]
                    + '</option>';
        }
        document.getElementById("computer").innerHTML = html;
        multicust();
    });
}
function multicust()
{
    $("#pcname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '400px',
        enableFiltering: true
    });

}
function getipusb(){
      var abc1=$("#pcname").val();
//alert("abc1"+abc1)
$("#pcname12").val(abc1);

	
}
//
//$("#submit-btn").click(function () {
//
//    var serviceUrl = "getviewStateMode";
//    $.ajax(
//            {
//                type: 'POST',
//                url: serviceUrl,
//                dataType: 'JSON'
//
//            })
//            .done(
//                    function (data) {
////            alert(data )
//                        console.log("group" + data);
//                        //   alert(data);
//                        var a = $("#dataTable1").DataTable({
//                            lengthChange: !1,
//                            "processing": true,
//                            // "dom": 'rt',
//                            "pageLength": 10,
//                            data: data,
//                            columns: [
//
//                                {
//                                    title: "Sr No"
//                                },
//                                {
//                                    title: "Branch Name"
//                                },
//                                {
//                                    title: "IP Address"
//                                },
//                                {
//                                    title: "PC Name"
//                                },
//                                {
//                                    title: "Device Status"
//                                },
////                {
////                    title: "aaa"
////                },
//
//
//                            ],
//
//                            "oLanguage": {// the caption next to the search box
//                                "sSearch": "Search:"
//                            },
//                            buttons: ["copy", "excel", "pdf", "colvis"]
//                        });
//
//
//                    });
//    $('#dataTable1').dataTable().fnDestroy();
//
//
//
//});
//
//function clickMe(ip) {
//    var serviceUrl = "ActionEvent1";
//    $.ajax(
//            {
//                type: 'POST',
//                url: serviceUrl,
//                dataType: 'JSON',
//                data: "ip="+ip,
//                
//                success:function(data1){
//                    alert(data1)
//                }
//
//            })
//    alert("hi")
//}