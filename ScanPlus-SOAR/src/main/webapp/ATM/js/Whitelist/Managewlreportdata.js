/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */


//$(document).ready(function(){
//    alert("hiiii")
//$('input[type=checkbox]').change(function(){
//    name = $(this).attr('name');
//    id = $(this).attr('value');
//    checked = $(this).attr('checked');
//   alert("hii2");
//    $('input[type=checkbox][name='+name+']:not(#'+id+')')
//        .attr('disabled',checked)
//        .each(function(){
//            lid = $(this).attr('value');
//            if (checked) {
//                $('label[for='+lid+']').addClass('disabled');
//            } else {
//                $('label[for='+lid+']').removeClass('disabled');
//            }
//        });
//        
//});
//
//
//$('.chec_emp').each(function(){
//    if ($(this).is(':enabled')) {
//        $('[value="'+$(this).val()+'"]').not(this).prop('disabled', 'disabled');
//    }
//});
//});
function managewhitelistreport() {

   // var nameContent = document.getElementById('branchname').value;

//alert("manage..")





    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
//alert("inside delete "+values)

    });
    // alert(values)
    var temp = new Array();

    var apphash = "";
    var ipadd = "";
    var apppath = "";
    var appname = "";
    var username = "";

//    var bname = "";
//    var pass = "";
//
    temp = values.toString().split(",");
//        temp = temp.filter( function( item, index, inputArray ) {
//           return inputArray.indexOf(item) === index;
//    });
  // alert(temp)
    if (temp === 0)
    {
        swal({
            width: '250',
            text: "Select Atleast One IP Address",
        });
    }
    else {


        for (var i = 0; i < temp.length; i++)
        {
//             var hash=new Array();
//            hash=temp[i].split("&");
            
         //   alert("1"+hash)
          //  alert("2"+hash[1]);

            var apppath1 = document.getElementById("apppath" + temp[i]).value;
            apppath += apppath1 + ","
            var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
            ipadd += ipadd1 + ","
            var appname1 = document.getElementById("appname" + temp[i]).value;
            appname += appname1 + ","
            var apphash1 = document.getElementById("apphash" + temp[i]).value;
            apphash += apphash1 + ","
//            var username1 = document.getElementById("username" + temp[i]).value;
//            username += username1 + ","



        }
        
        //  alert(apppath)
        //  alert(ipadd)
        //  alert(appname)
        // alert(apphash)


        var serviceUrl = "insertmanagewlreport";
//        alert("total ip"+ipadd)
//        alert("app name"+appname)
//         alert("app hash"+apphash)
//          alert("user name"+username)
     
        $.ajax({
            type: 'POST',
            url: serviceUrl,
            data: "&ipadd=" + ipadd
                    + "&apppath=" + apppath
                    + "&appname=" + appname
                    + "&apphash=" + apphash
                    + "&username=" + username
        }).done(function (data) {
//              alert(data)
            if (data.includes("success")) {
                var newdata = data.split(",");
                //  alert(newdata[0]+","+newdata[1]+","+newdata[2]);
                swal({
                    title: "Success!",
                    text: "Inserted Succesfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/dashboard/WhitelistReport.jsp";
                    }
                })

            } else if (data.includes("failuree")) {
                swal({
                    title: "Fail!",
                    text: "Client Not Communicating",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

                        window.location.href = base_url + "/dashboard/WhitelistReport.jsp";
                    }

                })
            } 
//            else if (data === "duplicate") {
//                swal({
//                    title: "Duplicate!",
//                    text: "Record Already Exist!",
//                    type: "success",
//                    width: 300,
//                    showCancelButton: !0,
//                    confirmButtonClass: "btn btn-danger",
//                    preConfirm: function () {
//                        var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//
//                        window.location.href = base_url + "/ATM/parameter/ManageApplication.jsp";
//                    }
//
//                })
//            }






        });
    }// else closed


}

$("#resetvalue").click(function(){
    $('input[type=checkbox]').prop('checked',false);
    
});