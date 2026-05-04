
$("#submit_Blacklist").click(function () {
    
    //
    //alert($('#iphide').val())

    if (viewwhitelist())
    {
        $('#spinner').show();

    $("#datatable-buttons").DataTable();
    var serviceUrl = "viewblacklistapp";
    $('#backbtn').show();
    
    $.ajax(
            {
                type: 'POST',
                url: serviceUrl,
                dataType: 'json',
                data: "&ipadd=" + $('#iphide').val()
                       
            })
            .done(
                    function(data) {
                        
                        console.log("Data : "+data)
                         $('#result').show();
                            //      l.stop();
                            $('#spinner').hide();
                            //   $('#step-2').hide();
                            $('#step1').hide();
                            $('#reporttitle').hide();
                            $('.reportHeader').hide();
                            $('.reportHeaderIP').show();
                        $("#datatable-buttons").DataTable({
                            lengthChange: !1,
                            "processing": true,
                            // "dom": 'rt',
                            "pageLength": 10,
                            data: data,
                            columns: [
                                {
                                    title: "Select"
                                },
                                {
                                    title: "Sr No"
                                },
                                {
                                    title: "IP Address"
                                },
                               
                                {
                                    title: "Application Name"
                                },
                                {
                                    title: "Application Hash"
                                }
                            ],
                            "oLanguage": {// the caption next to the search box
                                "sSearch": "Search:"
                            },
                            buttons: ["copy", "excel", "pdf", "colvis"]
                        });
                    });
    $('#datatable-buttons').dataTable().fnDestroy();
    
    
      $('.reportHeaderSelection').show();
        // $('.datatable-buttons').show();
        $('#datatable-buttons').dataTable().fnDestroy();
        $('.dateWiseHide').show();
        $('.stepwizardd').hide();
        $('.btn-danger').show();

    }
});

function manageblack() {

     var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);


    });
  var temp = new Array();
    var apphash = "";
    var ipadd = "";
     var appname = "";
     

    temp = values.toString().split(",");


    for (var i = 0; i < temp.length; i++)
    {
        var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
        ipadd += ipadd1 + ","
 var appname1 = document.getElementById("appname" + temp[i]).value;
        appname += appname1 + ","
        var apphash1 = document.getElementById("apphash" + temp[i]).value;
        apphash += apphash1 + ","
    }
    
    var serviceUrl="insertmanageblacklist";
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "&ipadd=" + ipadd
              //  + "&apppath=" + apppath
                + "&appname=" + appname
                + "&apphash=" + apphash
    }).done(function(data) {
       //  //console.log(data)
       // if(data=="success"){
           var newdata=data.split(",");
          //  //console.log(newdata[0]+","+newdata[1]+","+newdata[2]);
          if(data =="deleted"){
          swal({
                title: "Success!",
                text: "Deleted Succesfully",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/dashboard/ViewbBacklistApp.jsp";
                }
            })
                
        }
        else if(data =="failuree"){
             swal({
                title: "Fail!",
                text: "Client Not Communicating",
                type: "error",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/dashboard/ViewbBacklistApp.jsp";
                }
            })
        }
        
    
    
   
    
    });
}










/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */





/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Company Details------------------------
$('#backbtn').hide();
var callToolTip = function (fieldName, status) {
    if (fieldName == "branchname") {
//$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select OEM<span>";
    }
    if (fieldName == "ipadd") {
//$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select IP Address<span>";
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

//focus out
$('#branchname').on('focusout', function () {
    var usertype = $('#branchname').val();
    if (usertype.trim() == "") {
        callToolTip('branchname', 'show');
    }
    else {
        callToolTip('branchname', 'hide');
    }
});
$('#ipadd').on('focusout', function () {
    var usertype = $('#ipadd').val();
    if (usertype.trim() == "") {
        callToolTip('ipadd', 'show');
    }
    else {
        callToolTip('ipadd', 'hide');
    }
});
$('#ipaddress').on('focus', function () {
    callToolTip('ipaddress', 'destroy');
});
$('#ipadd').on('focus', function () {
    callToolTip('ipadd', 'destroy');
});

var viewwhitelist = function () {

    indexError = 0;
    if ($('#branchname').val().trim() === '') {

        callToolTip('branchname', 'show');
        indexError = indexError + 1;
    }


    if ($('#ipadd').val().trim() === '') {

        callToolTip('ipadd', 'show');
        indexError = indexError + 1;
    }



    if (indexError > 0) {
        return false;
    } else {
        return true;
    }

}

//$("#submit_Blacklist").click(function () {
//alert($('#ipadd').val())
//
//    if (viewwhitelist())
//    {
//        $('#spinner').show();
//
////var l = Ladda.create( document.querySelector( '.ladda-button' ) );
//        //  l.start();
//
//
//
//        var serviceUrl = "viewblacklistapp";
//        //$('#step1').hide();
//        $('#backbtn').show();
//        $.ajax(
//                {
//                    type: 'POST',
//                    url: serviceUrl,
//                    dataType: 'json',
//                    data: "ipadd=" + $('#ipadd').val()
//                })
//                .done(
//                        function (data) {
//                            $('#result').show();
//                            //      l.stop();
//                            $('#spinner').hide();
//                            //   $('#step-2').hide();
//                            $('#step1').hide();
//                            $('#reporttitle').hide();
//                            $('.reportHeader').hide();
//                            $('.reportHeaderIP').show();
//                            var a = $("#datatable-buttons").DataTable(
//                                    {
//                                        "pageLength": 10,
//                                        retrieve: true,
//                                        data: data,
//                                        "scrollY": "300px",
//                                        "scrollX": "300px",
//                                        scrollCollapse: true,
//                                        lengthChange: false,
//                                        scroller: false,
//                                        "paging": false,
//                                        buttons: [
//                                            {
//                                                extend: 'copy',
//                                                filename: "BlackListed Application",
//                                                exportOptions: {
//                                                    columns: [1, 2, 3, 4],
//                                                    search: 'applied',
//                                                    order: 'applied'
//                                                }
//                                            },
//                                            {
//                                                extend: 'excel',
//                                                filename: 'BlackListed Application',
//                                                exportOptions: {
//                                                    columns: [1, 2, 3, 4],
//                                                    search: 'applied',
//                                                    order: 'applied'
//                                                }
//                                            },
//                                            {
//                                                text: 'PDF',
//                                                action: function (e, dt, node, config) {
//                                                    //alert('Button activated' + $('#datepicker').val() + $('#datepicker1').val() + $('#datepicker').val());
//                                                    $
//                                                            .ajax(
//                                                                    {
//                                                                        type: 'POST',
//                                                                        url: serviceUrl,
//                                                                        dataType: 'json',
//                                                                        data: "&ipadd=" + $('#ipadd').val()
//                                                                                + "&download=pdf"
//
//                                                                    })
//                                                            .done(
//                                                                    function (data) {
//                                                                        // alert(data[0].fpath + data[0].fname);
//                                                                        if (data[0].error === null) {
//
//                                                                            swal({
//                                                                                title: '<i>Error Generating PDF</i>',
//                                                                                type: 'error',
//                                                                                showCancelButton: false,
//                                                                                confirmButtonText:
//                                                                                        'OK'
//                                                                            })
//
//                                                                        } else {
//                                                                            //alert("hi..")
//
//                                                                            swal({
//                                                                                width: '250',
//                                                                                title: "PDF  Generated!",
//                                                                                text: "Please download here",
//                                                                                showCancelButton: !0,
//                                                                                confirmButtonClass: "btn btn-success",
//                                                                                cancelButtonClass: "btn btn-danger m-l-10",
//                                                                                confirmButtonText: 'Download',
//                                                                                preConfirm: function () {
//                                                                                    var l = window.location;
//                                                                                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                                                                                    window.location.href = base_url + "/ATM/parameter/download.jsp?fName=" + data[0].fname + "&fPath=" + data[0].fpath;
//
//                                                                                    swal({
//                                                                                        width: '250',
//                                                                                        title: "PDF  Downloaded!",
//                                                                                        confirmButtonClass: "btn btn-success",
//                                                                                    });
//
//                                                                                }
//
//                                                                            });
//
//                                                                        }
//                                                                    }
//                                                            );
//
//                                                },
//                                                exportOptions: {
//                                                    columns: [1, 2, 3, 4],
////                                                      columns: "thead th:not(.noExport)",
////                                                    columns: ':visible',
//                                                    search: 'applied',
//                                                    order: 'applied',
//                                                }
//                                            },
//                                            {
//                                                extend: 'print',
//                                                text: 'Print',
//                                                title: 'BlackListed Application',
//                                                exportOptions: {
//                                                    columns: [1, 2, 3, 4],
//                                                    modifier: {
//                                                        page: 'current'
//                                                    }
//
//                                                }
//
//                                            },
//                                        ],
//                                        "oLanguage": {// the caption next to the search box
//                                            "sSearch": "Search:"
//                                        }
//                                    });
//                            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")
//
//
//
//                        });
//
//        $('.reportHeaderSelection').show();
//        // $('.datatable-buttons').show();
//        $('#datatable-buttons').dataTable().fnDestroy();
//        $('.dateWiseHide').show();
//        $('.stepwizardd').hide();
//        $('.btn-danger').show();
//
//    }
//
//
//
//});
//        function deleteblack(id) {
//
//        console.log("id:" + id);
//        
//         swal({
//        title:"Are you sure?",
//        text:"You want to delete?",
//        type:"warning",
//        width:350,
//        height:200,
//        showCancelButton:!0,
//        confirmButtonClass:"btn btn-success",
//        cancelButtonClass:"btn btn-danger m-l-10",
//        confirmButtonText:"Yes, delete it!",
//         preConfirm: function() {
//                var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";
//                }
//    }).then(function(){
//           var l = window.location;
//                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                        window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";    
//    })
//                }

//function manageblack() {
//
//    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
//    Array.prototype.forEach.call(checkboxes, function (el) {
//        values.push(el.value);
//
//
//    });
//    // alert(values)
//    var temp = new Array();
//    var apphash = "";
//    var ipadd = "";
//    // var apppath = "";
//    var appname = "";
//
////    var bname = "";
////    var pass = "";
////
//    temp = values.toString().split(",");
//    //alert(temp)
////
//    for (var i = 0; i < temp.length; i++)
//    {
//
////        var apppath1 = document.getElementById("apppath" + temp[i]).value;
////        apppath += apppath1 + ","
//        var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
//        ipadd += ipadd1 + ",";
//        var appname1 = document.getElementById("appname" + temp[i]).value;
//        appname += appname1 + ",";
//        var apphash1 = document.getElementById("apphash" + temp[i]).value;
//        apphash += apphash1 + ",";
//
//
//
//    }
//    //  alert(apppath)
//    // alert(ipadd)
//    // alert(appname)
//    // alert(apphash)
//      $('#spinner1').show();
//    var serviceUrl = "insertmanageblacklist";
//    $.ajax({
//        type: 'POST',
//        url: serviceUrl,
//        data: "&ipadd=" + ipadd
//                //  + "&apppath=" + apppath
//                + "&appname=" + appname
//                + "&apphash=" + apphash
//    }).done(function (data) {
//       console.log(data)
//       $('#spinner1').hide();
//        // if(data=="success"){
//        var newdata = data.split(",");
//        //  alert(newdata[0]+","+newdata[1]+","+newdata[2]);
//        if (data == "deleted") {
//            swal({
//                title: "Success!",
//                text: "Deleted Succesfully",
//                type: "success",
//                width: 300,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-success",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                preConfirm: function () {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";
//                }
//            })
//
//        }
//        else if (data == "failuree") {
//            swal({
//                title: "Fail!",
//                text: "Client Not Communicating",
//                type: "error",
//                width: 300,
//                showCancelButton: !0,
//                confirmButtonClass: "btn btn-success",
//                cancelButtonClass: "btn btn-danger m-l-10",
//                preConfirm: function () {
//                    var l = window.location;
//                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//                    window.location.href = base_url + "/ATM/parameter/ViewbBacklistApp.jsp";
//                }
//            })
//        }
//
//
//
//
//
//    });
//}



$("#resetbtn").click(function () {

 callToolTip('branchname', 'destroy');
    callToolTip('ipadd', 'destroy');
    $('#branchname').val("");
    $('#ipadd').val("")

  

//callToolTip('branchname', 'destroy');
//       // callToolTip('ipadd1', 'destroy');
//        callToolTip('ipadd', 'destroy');
//        $('#branchname').val("");
//        $('#ipadd').val("");
        //$('#ipadd1').val("");
//         $('#result').hide();
}).show();



window.onload = function() {  
    var getBranch = 'getBranchnames';
    $.ajax({
        url:  getBranch,
          type: 'POST'
         
    }).done(function(data) {
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch Name--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
        document.getElementById("branchname").innerHTML = html;
    });
};


//function getIpadd() {
//    
//    var getuser='getipadd';
//    $.ajax({
//        url :getuser,
//        type : 'POST',
//        data : "branchname=" + $('#branchname').val()
//    }).done(function(data) {
//       // alert(data)
//         var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//            var html = "<select list='pasta4' autocomplete='off' class='form-control'  name='ipadd' id='ipadd' placeholder='Please Select'  style='height: 34px; width: 100%' onchange='getIpadd23(this.value)'/><option value=''>Please Select IP Address</option> ";
//           var ind, ip, atmid, len;
//        for (var i = 0; i < length; i++) {
//
//            console.log(d[i]);
//            ind = d[i].indexOf("~");
//            len = d[i].length;
//            ip = d[i].substring(0, ind);
//            atmid = d[i].substring(ind + 1, len);
//            console.log("index" + ind);
////alert(ip+" "+atmid)
//            html += '<option value="' + ip + '">' + ip
//                    + '</option>';
//        }
//           html +="</select>";
//        document.getElementById("ipadd1").innerHTML = html;
//       multi();   
//    });
//}
//
//function multi() {
//    
//    width: "250px";
//}

function getIpadd1() {
    
    var getuser='getHostname';
    $.ajax({
        url :getuser,
        type : 'POST',
        data : "branchname=" + $('#branchname').val()
    //        +  "branchname=" + $('#branchname').val()
    }).done(function(data) {
        //    alert(data)
         var pollingHost = data;
        var d = pollingHost.split(",");

        var length = d.length - 1;
            //var html = "<select   class='form-control' tabindex='1' id='ipadd' name='ipadd' multiple='multiple'>";
            var html = "<select list='pasta4' autocomplete='off' class='form-control'  name='ipadd' id='ipadd' placeholder='Please Select'  style='height: 34px; width: 100%'  onchange='getIpadd231(this.value)'>";
          
          html+="<option value=''>Please Select Host Name</option>";
  // html += "<datalist id='pasta4' >";
   
           var ind, ip, atmid, len;

        for (var i = 0; i < length; i++) {

             html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//            + '</option>';
//        }
           
           html +="</select>";
        document.getElementById("ipadd1").innerHTML = html;
        
       //multi();
           
    });


}

function multi() {
    $("#ipadd").multiselect({
        enableFiltering: true,
        includeSelectAllOption: true,
        buttonWidth:'400px',
         maxHeight: 200,
       
    });
}


function getIpadd231(ip)
{
 //  alert(ip)
    var ip=ip;
    $('#iphide').val(ip);
}




