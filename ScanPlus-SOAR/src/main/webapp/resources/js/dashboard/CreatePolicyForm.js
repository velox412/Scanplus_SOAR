

var dataPolicy;
var getBaseURL = function() {
	var url = location.href; // entire url including querystring - also:
								// window.location.href;
	var baseURL = url.substring(0, url.indexOf('/', 14));

	if (baseURL.indexOf('http://localhost') != -1) {
		// Base Url for localhost
		var url = location.href; // window.location.href;
		var pathname = location.pathname; // window.location.pathname;
		var index1 = url.indexOf(pathname);
		var index2 = url.indexOf("/", index1 + 1);
		var baseLocalUrl = url.substr(0, index2);

		return baseLocalUrl + "/";
	} else {
		// Root Url for domain name
		return baseURL + "/";
	}
}




$(function () {
    var mouse_x = 0;
    var mouse_y = 0;
    $(document).mousemove(function(event) {
        mouse_x = event.pageX;
        mouse_y = event.pageY;
    });

    $('#custom_image_content_up').hide();
    $.ajax({
        url:'WLBLInfraDashboardScope',
        type:'post',
        dataType: 'json',
        success: function(data) {
            console.log("Data@@@"+data)
            $('#itinfraloading').hide();
            $('#itinfra').jstree({
                  contextmenu: {
                    items: customMenu
                },
                       "plugins": ["contextmenu", "dnd", "search"],
                "core" : {
                    'data' : data
                },
                "default" : {
                    "valid_children" : ["default","file"]
                }
              
            })

  
            getPolicyName();
           
           

        }

    });
    
    function customMenu(node ) {
//console.log(node);
    var items = {
       SetPolicyItem: {// The "rename" menu item
            label: "Set Policy",
            action: function() {
               //  var serviceUrl = getBaseURL() + "/CreatePolicy/OSPolicy.jsp";
                //  window.location.href = serviceUrl;
                console.log("@@@3434"+node)
                
            },
           
           submenu: dataPolicy

        },
      
       CreatePolicyItem: {// The "rename" menu item
            label: "Create Policy",
            action: function() {
               // console.log("create policy click"+node);
                // var serviceUrl = getBaseURL() + "CreatePolicy/CreatePolicyCyber.jsp";
                 var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            var serviceUrl = base_url+"/CreatePolicy/CreatePolicyCyber.jsp";
              //    var serviceUrl = getBaseURL() + "CreatePolicy/createFile";
                  window.location.href = serviceUrl;
             },
           
        },
       ViewPolicyItem: {// The "rename" menu item
            label: "View Policy",
            action: function() {
               // console.log("View policy click"+node);
                // var serviceUrl = getBaseURL() + "CreatePolicy/ViewPolicyForm.jsp";
                  var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            var serviceUrl = base_url+"/CreatePolicy/ViewPolicyForm.jsp";
                  window.location.href = serviceUrl;
            },
            
        },
    };


//    if ($(node).hasClass("folder")) {
//        // Delete the "delete" menu item
//        delete items.deleteItem;
//    }

    return items;
}
});



function  getPolicyName() {
   
    $.ajax({
        url: 'policyContextCyber',
        type: 'post',
        dataType: 'json',
        success: function(data) {
           alert("POlicy name"+data);
            dataPolicy = data;
            for (var i = 0; i < dataPolicy.length; i++) {

                dataPolicy[i].action = setPolicyTo;

            }
        }


    });
}



function setPolicyTo(data) {
 alert(data);
   console.log("clicked " + data.item.id);
    console.log("clicked " + data.reference[0].innerText);

    $.ajax({
        url: 'policyContextInsertTssCyber',
        type: 'post',
        //dataType: 'json',
        data: {
            policy: data.item.id,
            element: data.reference[0].innerText
        },
        success: function(data) {
            // showTree();
            console.log(data);
            if (data == "errorpolicyFileError") {
                swal({
                    title: "Policy Pushing Failed",
                    text: "Policy File Not Exists",
                    type: "warning",
                    width: 300,
                    //  showCancelButton:!0,
                    confirmButtonClass: "btn btn-success"
                            // cancelButtonClass:"btn btn-danger m-l-10"
                })



            }
            if (data == "error") {
                swal({
                    title: "Policy Pushing Failed",
                    text: "Client Is Not Communicating",
                    type: "warning",
                    width: 300,
                    //  showCancelButton:!0,
                    confirmButtonClass: "btn btn-success"
                            // cancelButtonClass:"btn btn-danger m-l-10"
                })



            } else if (data == "success") {

                swal({
                    title: "Success",
                    text: "Policy Pushed Successfully ",
                    type: "success",
                    width: 300,
                    //showCancelButton:!0,
                    confirmButtonClass: "btn btn-success"
                            // cancelButtonClass:"btn btn-danger m-l-10"
                })
            }

        }
    });
}




//
//rights Assignment details
//$(function(){
//
//   
//    $.ajax({
//        url:'rightsfulldetails',
//        type:'post',
//        dataType:'json',
//        
//         
//        success: function(data) { 
//     
//      
//          // var json=JSON.parse(data)
//          
//          
//            var html = "";
//            html += "<tbody>";
//            for (var i = 0; i < data.length; i++) {
//                       
//                html += "<tr>"
////                html += "<td >" + data[i].pc_ip + "</td>"
//                html += "<td >" + data[i].pc_group + "</td>"
//                html += "<td >" + data[i].pc_branch + "</td>"
//                html += "<td >" + data[i].pc_drive + "</td>"
//                html += "<td >" + data[i].pc_percent+ "</td>"
//                  
//             //   console.log(data[i].pc_ip+"ip"+data[i].pc_percent );
////                if(data[i].pc_percent > 50 && data[i].pc_percent <= 100){
////                //    console.log(data[i].pc_ip+"ip"+data[i].pc_percent );
////                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"
////                    
////                }else if(data[i].pc_percent >= 25 && data[i].pc_percent <= 50){
////                    
////                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-warning progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"
////                }else if(data[i].pc_percent < 25){
////                    //                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"
////                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"    
////                }
////              else if(data[i].pc_percent = 100)
////                    {
////                        html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"    
////                    
////                    }
//                
//                html += "</tr>";
//                tr = $("<tr></tr>");
////                tr.append("<td>" + data[i].pc_ip + "</td>");
//                tr.append("<td>" + data[i].pc_group + "</td>");
//                tr.append("<td>" + data[i].pc_branch + "</td>");
//                tr.append("<td>" + data[i].pc_drive + "</td>");
//                tr.append("<td>" + data[i].pc_percent + "</td>");
//                
////                if(data[i].pc_percent > 50 && data[i].pc_percent <= 100){
////                    tr.append("<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>");
////                   
////                }else if(data[i].pc_percent >= 25 && data[i].pc_percent <= 50){
////                    tr.append("<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-warning progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>");
////                }else if(data[i].pc_percent < 25){
////                    tr.append("<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>");
////                }
//                
//                       
//                    
//            }
//            html = html + "</tbody>"
//            $('.topcputable2').append(html);
//          
//        }
//    
//    });
//});

//services details
//$(function(){
//
//   
//    $.ajax({
//        url:'servicesfulldetails',
//        type:'post',
//        dataType:'json',
//        
//         
//        success: function(data) { 
//     
//       
//          // var json=JSON.parse(data)
//          
//          
//            var html = "";
//            html += "<tbody>";
//            for (var i = 0; i < data.length; i++) {
//                        
//                html += "<tr>"
////                html += "<td >" + data[i].pc_ip + "</td>"
//                html += "<td >" + data[i].pc_group + "</td>"
//                html += "<td >" + data[i].pc_branch + "</td>"
//                html += "<td >" + data[i].pc_drive + "</td>"
//                html += "<td >" + data[i].pc_percent+ "</td>"
//                  
//             //   console.log(data[i].pc_ip+"ip"+data[i].pc_percent );
////                if(data[i].pc_percent > 50 && data[i].pc_percent <= 100){
////                //    console.log(data[i].pc_ip+"ip"+data[i].pc_percent );
////                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"
////                    
////                }else if(data[i].pc_percent >= 25 && data[i].pc_percent <= 50){
////                    
////                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-warning progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"
////                }else if(data[i].pc_percent < 25){
////                    //                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"
////                    html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"    
////                }
////              else if(data[i].pc_percent = 100)
////                    {
////                        html += "<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>"    
////                    
////                    }
//                
//                html += "</tr>";
//                tr = $("<tr></tr>");
////                tr.append("<td>" + data[i].pc_ip + "</td>");
//                tr.append("<td>" + data[i].pc_group + "</td>");
//                tr.append("<td>" + data[i].pc_branch + "</td>");
//                tr.append("<td>" + data[i].pc_drive + "</td>");
//                tr.append("<td>" + data[i].pc_percent + "</td>");
//                
////                if(data[i].pc_percent > 50 && data[i].pc_percent <= 100){
////                    tr.append("<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-success progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>");
////                   
////                }else if(data[i].pc_percent >= 25 && data[i].pc_percent <= 50){
////                    tr.append("<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-warning progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>");
////                }else if(data[i].pc_percent < 25){
////                    tr.append("<td> <b><div class=\"progress\"> <div class=\"progress-bar progress-bar-red progress-bar-striped active\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" style=\"width: "+data[i].pc_percent+"%\">"+ data[i].pc_percent+"%</div></div></b></td>");
////                }
//                
//                       
//                    
//            }
//            html = html + "</tbody>"
//            $('.topcputable1').append(html);
//          
//        }
//    
//    });
//});
//
//
////rights Assignment chart
//$(function () {
//
//
//
//    var upcount;
//    var downcount;
//
//
//    $.ajax({
//        url:'ATMCountsRights',
//        type:'post',
//        dataType:'json',
//        success: function(data) {
//
//          
//        
//            
//            var chart = {      
//                type: 'pie',     
//                options3d: {
//                    enabled: true,
//                    alpha: 45,
//                    beta: 0
//                }
//            };
//            var title = {
//                text: '' 
//            };   
//            var tooltip = {
//                pointFormat: '<b>{point.percentage:.1f}%</b>'
//            };
//            var plotOptions = {
//                pie: {
//                    allowPointSelect: true,
//                    cursor: 'pointer',
//                    depth: 15,
//                  
//                  
//                    dataLabels: {
//                        enabled: true,
//                        format: '{point.name}'
//                    }
//                }
//            };   
//            var series = [{
//                type: 'pie',
//              shadow: true,
//                data: [
//                {
//                    name: '',
//                    stroke:false,
//                    y: JSON.parse(data.auth),
//                    sliced: true,
//                    selected: true,
//                    color: '#008000'
//                },
//                {
//                    name: '',
//                    y: JSON.parse(data.unauth),
//                    sliced: true,
//                    selected: true,
//                    color: '#FF0000',
//                    
//                }
////                {
////                    name: 'Administrator',
////                    y: JSON.parse(data.Administrator),
////                    sliced: true,
////                    selected: true,
////                    color: '#FFFF00'
////                }
//                  
//                ]
//            }];     
//            var json = {};   
//            json.chart = chart; 
//            json.title = title;       
//            json.tooltip = tooltip; 
//            json.plotOptions = plotOptions; 
//            json.series = series;   
//            $('#summaryGraph').highcharts(json);
//          //  console.log(data.Up)
//            var html1="";
//            html1= '<div style="width:450px;" class="box-title" id="totalcount"><center><b>Total ATM: '+data.total+'</b>&nbsp;&nbsp;<b>Configured: </b><b style=\'color:green;\'>'+data.auth+'</b> &nbsp;&nbsp;<b>Unconfigured: </b><b style=\'color:red;\'> '+data.unauth+'</b></center></div>';     
//           
//            document.getElementById("totalcount").innerHTML=html1;
//
//
//        }
//
//    });
//
//
//});
////Services chart
//$(function () {
//
////console.log("Inside function")
//
//    var upcount;
//    var downcount;
//
//
//    $.ajax({
//        url:'ATMCountsServices',
//        type:'post',
//        dataType:'json',
//        success: function(data) {
//           // console.log(data.total);
//          
//           
//                   //  console.log(data.Up)
//          //  console.log(data.Down)
//            
//            var chart = {      
//                type: 'pie',              
//                options3d: {
//                    enabled: true,
//                    alpha: 45,
//                    beta: 0
//                }
//            };
//            var title = {
//                text: '' 
//            };   
//            var tooltip = {
//                pointFormat: '<b>{point.percentage:.1f}%</b>'
//            };
//            var plotOptions = {
//                                                                    
//                pie: {
//                    allowPointSelect: true,
//                     
//                    cursor: 'pointer',
//                    depth: 15,
//                  
//                  
//                    dataLabels: {
//                        enabled: true,
//                        format: '{point.name}'
//                    }
//                }
//            };   
//            var series = [{
//                type: 'pie',
//             
//                data: [
//                {
//                    name: '',
//                    y: JSON.parse(data.auth),
//                    sliced: true,
//                    selected: true,
//                    color: '#008000'
//                },
//                {
//                    name: '',
//                    y: JSON.parse(data.unauth),
//                    sliced: true,
//                    selected: true,
//                   
//                    color: '#FF0000'
//                }
//                
//                  
//                ]
//            }];     
//            var json = {};   
//            json.chart = chart; 
//            json.title = title;       
//            json.tooltip = tooltip; 
//            json.plotOptions = plotOptions; 
//            json.series = series;   
//            $('#ATMGraph').highcharts(json);
//      //  console.log(data.auth)
//       // console.log(data.unauth)
//         //  console.log(data.total)
//           
//            var html1="";
//            html1= '<div style="width:450px;" class="box-title" id="totalcount1"><center><b>Total ATM: '+data.total+'</b>&nbsp;&nbsp;<b>Configured: </b><b style=\'color:green;\'>'+data.auth+'</b> &nbsp;&nbsp;<b>Unconfigured: </b><b style=\'color:red;\'> '+data.unauth+'</b></center></div>';     
//           
//            document.getElementById("totalcount1").innerHTML=html1;
//
//
//        }
//
//    });
//
//
//});
//
//
//

var dataPolicy;
var dataPolicy1;
$(function ()
{



    $('#modal-whitelistmodel1').on('hidden.bs.modal', function (e)
    {
        location.reload();
    });

    $('#modal-services').on('hidden.bs.modal', function (e)
    {
        location.reload();
    });







    $("#fixuser").multiselect({
        buttonWidth: '160px',
        includeSelectAllOption: true


    });
    $('#search-input').on('keyup', function () {

        var searchString = $(this).val();
        //console.log(searchString)
        $('#itinfra').jstree('search', searchString);
        // $('#itinfra').jstreenode('search',searchString);
    })

    $('#search-input1').on('keyup', function ()
    {
        console.log('vjhjhcv')
        var val = $(this).val().toLowerCase();
        $('#listing1 tbody tr').filter(function ()
        {
            $(this).toggle($(this).text().toLowerCase().indexOf(val) >= 0)
        })
    })

    $('#search-input2').on('keyup', function ()
    {
        console.log('vjhjhcv')
        var val = $(this).val().toLowerCase();
        $('#listingdel tbody tr').filter(function ()
        {
            $(this).toggle($(this).text().toLowerCase().indexOf(val) >= 0)
        })
    })


})






var callToolTip231 = function (fieldName, status) {

    if (fieldName == "users") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Local Groups & Users<span>";
    }
    if (fieldName == "username") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Local Groups & Users<span>";
    }
    if (fieldName == "policyname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Name<span>";
    }
    if (fieldName == "policyversion") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Version<span>";
    }
    if (fieldName.includes("changestate")) {

        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Change State<span>";
    }
    if (fieldName.includes("startval")) {
        console.log('inside statrt val')
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Start Type<span>";
    }
//      if (fieldName =="servicenames1") {
//        console.log('inside servicename')
//        //$("#email").tooltip('destroy');
//        var errorMessage = "<span>Please Select at least one Service<span>";
//    }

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
//$('#users').on('focusout', function () {
//    var usertype = $('#username').find(":checked").text();
//    console.log('selected on focusout:' + $('#username').find(":checked").text())
//    if (usertype.trim() == "") {
//        callToolTip231('users', 'hide');
//    }
//    else {
//        callToolTip231('users', 'show');
//    }
//});
$('#username').on('focusout', function() {
    var usertype = $('#username').val();

    if ($('#username').val() == "") {
      //  console.log(usertype.trim())
        
         callToolTip231('username', 'show');
    }
    else{
       
        callToolTip231('username', 'hide');
    }
});

$('#users').on('focusout', function() {
    //console.log($('#drive').find(":selected").text())
    var usertype = $('#users').val();
//$('#username').find(":selected").text()
    if (usertype.trim() == "") {
      //  console.log(usertype.trim())
      callToolTip231('users', 'hide');       
    }
    else{
         callToolTip231('users', 'show');
    }
});

$('#policyname').on('focusout', function () {
    var usertype = $('#policyname').val();

    if (usertype.trim() == "") {
        callToolTip231('policyname', 'show');
    }
    else {
        callToolTip231('policyname', 'hide');
    }
});
$('#policyversion').on('focusout', function () {
    var usertype = $('#policyversion').val();

    if (usertype.trim() == "") {
        callToolTip231('policyversion', 'show');
    }
    else {
        callToolTip231('policyversion', 'hide');
    }
});
$('.startval').on('focusout', function () {
    var id = $(this).attr('id');
    var usertype = $(id).val();

    if (usertype.trim() == "") {
        callToolTip231(id, 'show');
    }
    else {
        callToolTip231(id, 'hide');
    }
});
$('.changestate').on('focusout', function () {
    var id = $(this).attr('id');
    var usertype = $(id).val();

    if (usertype.trim() == "") {
        callToolTip231(id, 'show');
    }
    else {
        callToolTip231(id, 'hide');
    }
});


//$('#users').on('focus', function () {
//    console.log('selected on focus' + $('#username').find(":selected").text())
//    callToolTip231('users', 'destroy');
//});
$('#policyname').on('focus', function () {
    callToolTip231('policyname', 'destroy');
});
$('#policyversion').on('focus', function () {
    callToolTip231('policyversion', 'destroy');
});
$('#users').on('focus', function () {
    
    callToolTip231('users', 'destroy');
});
$('#username').on('focus', function () {
    
    callToolTip231('username', 'destroy');
});

$('.changestate').on('focus', function () {
    console.log("focus changestate")
    var id = $(this).attr('id');
    console.log("focus changestate" + id)
    callToolTip231(id, 'destroy');
});
$('.startval').on('focus', function () {
    console.log("focus startval")
    var id = $(this).attr('id');
    console.log("focus startval" + id)
    callToolTip231(id, 'destroy');
});

$('.startval').click(function ()
{
    console.log("focus startval")
    var id = $(this).attr('id');
    console.log("focus startval" + this.id)
    callToolTip231(id, 'destroy');
})
//function tooltipshow()
//{
//    var numberPattern = /\d+/g;
//    $.each($("input[name='policy']:checked"), function () {
//        console.log($(this).val());
//
//        serviceName = $(this).val();
//
//        checkboxid = $(this).attr('id');
//        console.log(checkboxid)
//        id = checkboxid.match(numberPattern)
//        console.log(id + " id")
//
//
//
//        var dp = 'startval' + id
//        console.log(dp);
//
//
//        console.log('tooltip for' + dp)
//
//
//        if ($('#' + dp).val() === "-1")
//        {
//            callToolTip231(dp, 'show');
//        }
//        else
//        {
//            callToolTip231(dp, 'hide');
//        }
//
//    });
//}
//function tooltipshow1()
//{
//    console.log("focus startval")
//
//
//    var numberPattern = /\d+/g;
//    $.each($("input[name='policy']:checked"), function () {
//        console.log($(this).val());
//
//        serviceName = $(this).val();
//
//        checkboxid = $(this).attr('id');
//        console.log(checkboxid)
//        id = checkboxid.match(numberPattern)
//        console.log(id + " id")
//
//
//
//        var dp1 = 'changestate' + id
//        console.log(dp1);
//
//
//        console.log('tooltip for' + dp1)
//
//        if ($('#' + dp1).val() === "-1")
//        {
//            callToolTip231(dp1, 'show');
//        }
//        else
//        {
//            callToolTip231(dp1, 'hide');
//        }
//
//
//    });
//
//}









$('#discoverservices').click(function ()
{
    $("#listing").dataTable().fnDestroy();
    $('#data3').hide();
    $('#data2').hide();
    $('#data1').hide();
    $('#data5').hide();
    $.ajax({
        url: 'getserviceslist',
        type: 'post',
        dataType: 'json',
        data: "policyv=" + $('#ipadd').val(),
        success: function (data) {
            //console.log(data)
            console.log(data);
            var temp = new Array();

            temp = data.toString().split(",");
            console.log(temp[3]);
            if (data.toString() == "userfail")
            {

                var table = $("#listing").DataTable({
                    lengthChange: !1,
                    // "dom": 'rt',

                    data: "",
                    "oLanguage": {// the caption next to the search box
                        "sSearch": "Search:"
                    }

                });
                table.buttons().container()
                        .appendTo('#listing_wrapper .col-sm-6:eq(0)');
                $('#disbutton').show();
                $('#data').show();
            }
            else if (data === "clientfail") {
                swal({
                    title: "Fail!",
                    text: "Client is not communicating",
                    type: "warning",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }

            else
            {
                //var newData=data.split('~');
                $('#discovertime').html(temp[4]);
                var table = $("#listing").DataTable({
                    lengthChange: !1,
                    // "dom": 'rt',

                    data: data,
                    "oLanguage": {// the caption next to the search box
                        "sSearch": "Search:"
                    }

                });
                table.buttons().container()
                        .appendTo('#listing_wrapper .col-sm-6:eq(0)');
                $('#disbutton').show();
                $('#data').show();
            }






        }
    });

})


$('#discoverService').click(function ()
{

    $('#data3').hide();
    $('#spinner').show();
    $('#data1').hide();
    $('#data5').hide();

    $.ajax({
        url: 'dicoverservices',
        type: 'post',
        data: "policyv=" + $('#ipadd').val(),
        success: function (data) {
            $('#spinner').hide();
            console.log(data);

            if (data === "clientfail") {
                swal({
                    title: "Fail!",
                    text: "Client is not communicating",
                    type: "warning",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
            }
            else
            {
                swal({
                    title: "Success",
                    text: "Services Discovered Successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })

                $('#data').hide();
                $("#listing").dataTable().fnDestroy();
                var temp = data.split('~')
                $('#discovertime').html(temp[1]);
                temp[0] = JSON.parse(temp[0]);
                var table = $("#listing").DataTable({
                    lengthChange: !1,
                    // "dom": 'rt',

                    data: temp[0],
                    "oLanguage": {// the caption next to the search box
                        "sSearch": "Search:"
                    }

                });
                table.buttons().container()
                        .appendTo('#listing_wrapper .col-sm-6:eq(0)');
                $('#disbutton').show();
                $('#data').show();
            }






        }
    });

})

$('#checkservices').click(function ()
{
    $('#disbutton').hide();
    $('#data').hide();
    $('#data5').hide();
$('#data4').hide();

    $("#listing1").dataTable().fnDestroy();

    $.ajax({
        url: 'getservice',
        type: 'post',
        dataType: 'json',
        data: "policyv=" + $('#ipadd').val(),
        success: function (dataservices) {
            console.log(dataservices);
            console.log(dataservices.length)
            $("#listing1").DataTable({
                lengthChange: !1,
                // "dom": 'rt',

                data: dataservices,
                "oLanguage": {// the caption next to the search box
                    "sSearch": "Search:"
                }

            });

            $("#listing1").dataTable().fnDestroy();
            $('#data1').show();
            $('#data2').show();
            $('#data3').show();
 $('#data4').show();




        }
    });




})


function checkTooltip()
{
    indexError = 0;
    if ($('#' + dp1).val() === "-1")
    {
        console.log('tooltip for' + dp1)
        callToolTip231(dp1, 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;


    }
    if ($('#' + dp).val() === "-1")
    {
        console.log('tooltip for' + dp)
        callToolTip231(dp, 'show');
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

$('.servicees').click(function ()
{
    console.log('checkbox ')

})



$('#data2').click(function ()

{

    var checkboxid;
    var temp = new Array();
    var temp1 = new Array();
    var id;
    var serviceName;
    var flag = false;
    var numberPattern = /\d+/g;
    $.each($("input[name='policy']:checked"), function () {
        console.log($(this).val());
        temp1.push($(this).val())
        serviceName = $(this).val();

        checkboxid = $(this).attr('id');
        console.log(checkboxid)
        id = checkboxid.match(numberPattern)
        console.log(id + " id")


        var dp = 'startval' + id
        var dp1 = 'changestate' + id
        console.log(dp1);

        if ($('#' + dp1).val() === "-1" || $('#' + dp).val() === "-1")
        {
            console.log('tooltip for' + dp1)

            if ($('#' + dp1).val() === "-1")
            {
                callToolTip231(dp1, 'show');
            }
            if ($('#' + dp).val() === "-1")
            {
                callToolTip231(dp, 'show');
            }


            //$(dp1).css('background-color' , '#FF0000');



        }
        if ($('#' + dp1).val() === "-1" && $('#' + dp).val() === "-1")
        {
            flag = true;
        }

        else
        {
            temp.push($('#' + dp1).val() + "~" + $('#' + dp).val() + ":" + serviceName);
            console.log(temp[0]);
        }



    });


    if (flag === true)
    {

    }
    else if (temp1.length === 0)
    {
        swal({
            title: "Fail!",
            text: "Please select atleast one service",
            type: "error",
            width: 300,
            height: 200,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10",
            confirmButtonText: "OK",
        })
    }


    else
    {   
        callToolTip231('changestate', 'hide'); 
        callToolTip231('startval', 'hide');  
        $('#spinner3').show()
        $.ajax({
            url: 'changeServiceMode',
            type: 'post',
            data: "policyv=" + $('#ipadd').val()
                    + "&startval=" + temp,
            success: function (data) {
                $('#spinner3').hide()
                console.log(data)

                if (data === "clientfail") {
                    swal({
                        title: "Fail!",
                        text: "Client is not communicating",
                        type: "warning",
                        width: 300,
                        showCancelButton: !0,
                        confirmButtonClass: "btn btn-success",
                        cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/CreatePolicy/CreatePolicyCyber.jsp";
                        }
                    })
                }
                else if (data === "fail")
                {
                    swal({
                        title: "Fail!",
                        text: "Service Mode not Changed",
                        type: "error",
                        width: 300,
                        showCancelButton: !0,
                        confirmButtonClass: "btn btn-success",
                        cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/CreatePolicy/CreatePolicyCyber.jsp";
                        }
                    })
                }
                else
                {
                    swal({
                        title: "Success!",
                        text: "Service Mode Changed",
                        type: "success",
                        width: 300,
                        showCancelButton: !0,
                        confirmButtonClass: "btn btn-success",
                        cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/CreatePolicy/CreatePolicyCyber.jsp";
                        }
                    })
                }



            }
        });
    }

});
















//
//
function submitmethod()
{
    var checkboxes = document.querySelectorAll('input[name="policy"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);


    });

    var temp = new Array();
    var srno = "";
    var servicename = "";
    var servicmode = "";
//    var bname = "";
//    var pass = "";
//
    temp = values.toString().split(",");
    //console.log(temp)
//
    for (var i = 0; i < temp.length; i++)
    {

        var servicename1 = document.getElementById("servicename" + temp[i]).value;
        servicename += servicename1 + ","
        var servicmode1 = document.getElementById("servicmode" + temp[i]).value;
        servicmode += servicmode1 + ","



    }


    var serviceUrl = "servicePush";
    $('#spinner2').show();
//console.log(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "policyid=" + values.toString()
                + "&servicename=" + servicename
                + "&ipadd=" + ipadd
                + "&servicmode=" + servicmode


    }).done(function (data) {
        //console.log(data)
        $('#spinner2').hide();

        if (data === "cleintfail")
        {
            swal({
                title: "Fail!",
                text: "Client is not communicating",
                type: "warning",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                }
            })
        }
        else
        {
            var newdata = data.split(",");
            console.log(newdata[0] + "," + newdata[1] + "," + newdata[2]);
            swal({
                title: "Policy Details",
                text: "Total=" + newdata[0] + "Success=" + newdata[1] + "Fail=" + newdata[2],
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                }
            })
        }



    });
}





$('#discoveros').click(function ()
{
    $('#disdiv1').hide();
    $('#disdiv').show();
    $('#deldiv').hide();
    $('#checkosdiv').hide();
    $("#listingos").dataTable().fnDestroy();




    $.ajax({
        url: 'getassignmentlist',
        type: 'post',
        dataType: 'json',
        data: "ip=" + $('#ipadd2').val(),
        success: function (data) {
            //console.log(data)
            console.log(data);
temp = data.toString().split(",");
            console.log(temp[4]);
            $('#discovertime2').html(temp[4]);
            var table = $("#listingos").DataTable({
                lengthChange: !1,
                data: data,
                "oLanguage": {
                    "sSearch": "Search:"
                }

            });
            table.buttons().container()
                    .appendTo('#listingos_wrapper .col-sm-6:eq(0)');
            $('#disbutton').show();
            $('#data').show();







        }
    });

})

$('#discoverosdata').click(function ()
{
    $('#deldiv').hide();

    $('#disdiv1').hide();
    $('#spinner7').show();

    $("#listingos").dataTable().fnDestroy();




    $.ajax({
        url: 'discoverosdataagent',
        type: 'post',
        data: "ip=" + $('#ipadd2').val(),
        success: function (data) {
            //console.log(data)
            $('#spinner7').hide();
            console.log(data);

            if (data === "clientfail") {
                swal({
                    title: "Fail!",
                    text: "Client is not communicating",
                    type: "warning",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                    }
                })
            }
            else if (data === "userfail")
            {
                var table = $("#listingos").DataTable({
                    lengthChange: !1,
                    data: "",
                    "oLanguage": {
                        "sSearch": "Search:"
                    }

                });
                table.buttons().container()
                        .appendTo('#listingos_wrapper .col-sm-6:eq(0)');
                $('#disbutton').show();

            }
            else
            {

                swal({
                    title: "Success!",
                    text: "Discover Successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10"
                })
                var temp = new Array();

                temp = data.toString().split("~");
                $("#listingos").dataTable().fnDestroy();
                //data = JSON.parse(data);
                temp[0] = JSON.parse(temp[0]);
                
                $('#discovertime2').html(temp[1]);
                var table = $("#listingos").DataTable({
                    lengthChange: !1,
                    data: temp[0],
                    "oLanguage": {
                        "sSearch": "Search:"
                    }

                });
                table.buttons().container()
                        .appendTo('#listingos_wrapper .col-sm-6:eq(0)');
                $('#disbutton').show();

            }








        }
    });

})

$('#checkos').click(function ()
{
    $('#disdiv1').hide();
    $('#disdiv').hide();
    $('#checkosdiv').show();
    $('#deldiv').hide();
     $('#username').focus();
    var getuser = 'getuserlist'
    $.ajax({
        url: getuser,
        data: 'ip=' + $('#ipadd2').val(),
        type: 'post'


    }).done(function (data) {

        var pollingHost = data;
        var d = pollingHost.split(",");

        var length = d.length - 1;
        //  console.log(length)
        var html = "<select   class='form-control'  id='username' name='username' multiple='multiple'>";


        for (var i = 0; i < length; i++) {

            // console.log(d1);

            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        html += "</select>";
        document.getElementById("users").innerHTML = html;
        multi();

    });

//    console.log("last")


    function multi() {

        $("#username").multiselect({
            includeSelectAllOption: true,
            buttonWidth: '400px'

        });
    }

})


$('#os-submit').click(function ()
{

    indexError = 0;
    var checkboxes = document.querySelectorAll('input[class="policy"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);
    });


    var user = $("#username").val();

    if (!checksubmit(values))
    {
        event.preventDefault();
    }
    else
    {

        $.ajax({
            url: 'pushospolicy',
            type: 'post',
            data: "key=" + values
                    + "&val=" + user
                    + "&ip=" + $('#ipadd2').val(),
            success: function (data) {
                console.log("return:" + data)
                //console.log(data)

                console.log(data);

                if (data === "clientfail") {
                    swal({
                        title: "Fail!",
                        text: "Client is not communicating",
                        type: "warning",
                        width: 300,
                        showCancelButton: !0,
                        confirmButtonClass: "btn btn-success",
                        cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                        }
                    })
                }
                else if (data === "success")
                {
                    swal({
                        title: "Success!",
                        text: "Policy Push Successfully",
                        type: "success",
                        width: 300,
                        showCancelButton: !0,
                        confirmButtonClass: "btn btn-success",
                        cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                        }
                    })

                }
                else
                {
                    swal({
                        title: "Fail!",
                        text: "Policy Push Fail",
                        type: "error",
                        width: 300,
                        showCancelButton: !0,
                        confirmButtonClass: "btn btn-success",
                        cancelButtonClass: "btn btn-danger m-l-10",
                        preConfirm: function () {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                        }
                    })

                }









            }
        });
    }

})



function checksubmit(values)
{
    if ($('#username').find(":selected").text() === "") {

        callToolTip231('users', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;

    }
    if (!values.length > 0)
    {

        swal({
            title: "Fail!",
            text: "Please select atleast one Policy",
            type: "warning",
            width: 300,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10"
        })
        indexError = indexError + 1;

    }

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



$('#os-reset').click(function ()

{
    callToolTip231('users', 'destroy');
    $("#username option:selected").prop("selected", false);
    $("#username").multiselect('refresh');
    $('.policy').each(function () {
        this.checked = false;
    });
    $('.checAll5').each(function () {
        this.checked = false;
    });
    $('#spinner4').hide();
})


$('#deleteos').click(function ()
{
    $('#deldiv').show();
    $('#checkosdiv').hide();
    $('#disdiv').hide();
    $('#disdiv1').hide();





    $.ajax({
        url: 'getdeletelist',
        type: 'post',
        dataType: 'json',
        data: "ip=" + $('#ipadd2').val(),
        success: function (data) {
            //console.log(data)
            console.log(data);

            var table = $("#listingdel").DataTable({
                lengthChange: !1,
                data: data,
                "oLanguage": {
                    "sSearch": "Search:"
                }

            });
            $("#listingdel").dataTable().fnDestroy();
            $('#disbutton').show();
            $('#data').show();




            $('.mulidrop').multiselect({
                includeSelectAllOption: true
            });


        }

    });

})

$('#del-submit').click(function ()
{
    if (!checkdel())
    {
        event.preventDefault();
    } else if (checkdel()) {
        submitdeltmethod();
    }

})


function checkdel()
{
    indexError = 0;
    var checkboxes = document.querySelectorAll('input[name="checkbox"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function(el) {
        values.push(el.value);
    });
    //console.log(values)

    if (values.length === 0)
    {

        swal({
            title: "Fail!",
            text: "Please select atleast one Policy",
            type: "warning",
            width: 300,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-success",
            cancelButtonClass: "btn btn-danger m-l-10"
        })
        indexError=indexError+1;
    }
    if (indexError > 0) {
        return false;

    } else {
    return true;
    }
}

function submitdeltmethod()
{
    var checkboxid;
    var temp = new Array();
    var temp1 = new Array();
    var id;
    var flag = false;
    var numberPattern = /\d+/g;
    $.each($("input[name='checkbox']:checked"), function () {
        console.log($(this).val());
        temp1.push($(this).val() + '=')
        checkboxid = $(this).attr('id');
        console.log(checkboxid)
        id = checkboxid.match(numberPattern)
        console.log(id + " id")


        var dp = 'setting' + id
        temp1.push($('#' + dp).val() + '~');
        //console.log('drope down id is setting'+id+ ' and data is '+temp)


    });



    var serviceUrl = "deleteserviceData";
    $('#spinner6').show();
//console.log(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "policyid=" + temp1
                //+ "&settings=" + temp
                + "&ipadd=" + $('#ipadd2').val()



    }).done(function (data) {
        //console.log(data)
        console.log('data retunr:' + data)
        $('#spinner6').hide();

        if (data === "cleintfail")
        {
            swal({
                title: "Fail!",
                text: "Client is not communicating",
                type: "warning",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                }
            })
        }
        else if (data === "fail")
        {

            swal({
                title: "Fail",
                text: "Policy not deleted",
                type: "error",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                }
            })
        }

        else
        {

            swal({
                title: "Success",
                text: "Policy delete successfully",
                type: "success",
                width: 300,
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                }
            })
        }



    });
}


$('#createos').click(function ()
{


    $('#disdiv1').show();
    $('#disdiv').hide();
    $('#deldiv').hide();
    $('#checkosdiv').hide();
    $('#fname').focus();





    $.ajax({
        url: 'createassignmentlist',
        type: 'post',
        data: "ip=" + $('#ipadd2').val(),
        success: function (data) {
            //console.log(data)
            console.log(data);
            data = data.split('~');
            var count = data[1];
            $('#count').val(count);
            data[0] = JSON.parse(data[0])
            var table = $("#listingos1").DataTable({
                lengthChange: !1,
                data: data[0],
                "oLanguage": {
                    "sSearch": "Search:"
                }

            });
            table.buttons().container()
                    .appendTo('#listingos1_wrapper .col-sm-6:eq(0)');
            $('#disbutton').show();
            $('#data').show();



            $("#listingos1").dataTable().fnDestroy();

            $('.settingsdrop').multiselect({
                includeSelectAllOption: true
            });

        }


    });

})


var callToolTip889 = function (fieldName, status) {
//console.log("inside calltooltip")
    if (fieldName == "fname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Name<span>";

    }


    else if (fieldName == "lname") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Enter Policy Version<span>";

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

$('#fname').on('focusout', function () {
    var usertype = $('#fname').val();

    if (usertype.trim() == "") {
        callToolTip889('fname', 'show');
    }
    else {
        callToolTip889('fname', 'hide');
    }
});

$('#lname').on('focusout', function () {
    var usertype = $('#lname').val();

    if (usertype.trim() == "") {
        callToolTip889('lname', 'show');
    }
    else {
        callToolTip889('lname', 'hide');
    }
});




$('#fname').on('focus', function () {
    callToolTip889('fname', 'destroy');
});

$('#lname').on('focus', function () {
    callToolTip889('lname', 'destroy');
});





var RightAssignmentCheck = function () {

    //  console.log("insdie password check")
    indexError = 0;

    // console.log(indexError)
    if ($('#fname').val().trim() === '') {
        callToolTip889('fname', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#lname').val().trim() === '') {
        callToolTip889('lname', 'show');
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



$("#submit-btn").click(function () {
    //console.log("inside submit")


    if (!RightAssignmentCheck())
    {
        event.preventDefault();
    } else if (RightAssignmentCheck()) {

        RightAssignmentSave();
    }

}).show();



function RightAssignmentSave() {
    var fname = $('#fname').val();
    var lname = $('#lname').val();
    var counter = $('#count').val();
    var temp = new Array();
    var temp1= new Array();
    
    var numberPattern = /\d+/g;
    $.each($("input[name='policyrights']:checked"), function () {
        console.log($(this).val());
        temp1.push($(this).val()+"=")
        checkboxid = $(this).attr('id');
        console.log(checkboxid)
        id = checkboxid.match(numberPattern)
        console.log(id + " id")


        var dp = 'settings' + id
        temp1.push($('#' + dp).val() + '~');
        
console.log("temp array:"+temp1)

    });




   

    console.log(temp);
    console.log(temp1);
   
    $.ajax({
        url: 'createdata',
        type: 'post',
        data: "ip=" + $('#ipadd2').val()
                + "&policyname=" + fname
                + "&version=" + lname
                + "&keydata=" + temp1,
       
        
        success: function (data) {
            //console.log(data)

            swal({
                title: "Success!",
                text: "Policy Created",
                type: "success",
                width: '300px',
                height: '90px!important',
                showCancelButton: !0,
                confirmButtonClass: "btn btn-danger",
                cancelButtonClass: "btn btn-danger m-l-10",
                confirmButtonText: "OK",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                }

            })




        }

    });

}





//Mandar
$('#createpolicies').click(function ()
{
    $('#disbutton').hide();
    $('#data2').hide();
    $('#data1').hide();
    $('#data3').hide();
    $('#data').hide();
 $('#data4').hide();

    $.ajax({
        url: 'getservicecreatepolicy',
        type: 'post',
        dataType: 'json',
        data: "policyv=" + $('#ipadd').val(),
        success: function (dataservices) {
            $("#listing2").dataTable().fnDestroy();
            console.log(dataservices);
            console.log(dataservices.length)
            if (dataservices.toString() == "userfail")
            {

                var table = $("#listing2").DataTable({
                    lengthChange: !1,
                    // "dom": 'rt',

                    data: "",
                    "oLanguage": {// the caption next to the search box
                        "sSearch": "Search:"
                    }

                });
                table.buttons().container()
                        .appendTo('#listing2_wrapper .col-sm-6:eq(0)');

            }

            else
            {

                $("#listing2").DataTable({
                    lengthChange: !1,
                    // "dom": 'rt',

                    data: dataservices,
                    "oLanguage": {// the caption next to the search box
                        "sSearch": "Search:"
                    }

                });
            }

            $("#listing2").dataTable().fnDestroy();

//            $('#data1').show();
//            $('#data2').show();

            $('#data5').show();
            $('#data6').show();
//$('#disbutton').hide();
            $('#data2').hide();




        }
    });




})

function checkValidation()
{
    indexError = 0;
    if ($('#policyname').val().trim() === '') {
        callToolTip231('policyname', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }

    if ($('#policyversion').val().trim() === '') {
        callToolTip231('policyversion', 'show');

        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
 var numberPattern = /\d+/g;

    var temp = new Array();
    $.each($("input[name='policyservices']:checked"), function () {
        console.log($(this).val());
        temp.push($(this).val())
        serviceName = $(this).val();

        checkboxid = $(this).attr('id');
        console.log(checkboxid)
        id = checkboxid.match(numberPattern)
        console.log(id + " id")


        var dp = 'servicemode' + id
        
    });
    
    if(temp.length==0)
    {
//        callToolTip231('servicenames1', 'show');
swal({
                                title: "Fail!",
                                text: "Please select atleast one Policy",
                                type: "warning",
                                width: 300,
                                showCancelButton: !0,
                                confirmButtonClass: "btn btn-success",
                                cancelButtonClass: "btn btn-danger m-l-10"
                            })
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



$('#data6').click(function ()
{
    if (!checkValidation())
    {
        event.preventDefault();
    } else if (checkValidation())
    {
        addUserSave();
    }









});
function addUserSave()
{
    var numberPattern = /\d+/g;

    var temp = new Array();
    var temp1 = new Array();
    $.each($("input[name='policyservices']:checked"), function () {
        console.log($(this).val());
        temp.push($(this).val())
        serviceName = $(this).val();

        checkboxid = $(this).attr('id');
        console.log(checkboxid)
        id = checkboxid.match(numberPattern)
        console.log(id + " id")


        var dp = 'servicemode' + id
        temp1.push($('#' + dp).val())
    });
    console.log(temp)
    console.log(temp1)

    $('#spinner4').show()
    $.ajax({
        url: 'insertservicepolicy',
        type: 'post',
        data: "ipadd=" + $('#ipadd').val()
                + "&policyname=" + $('#policyname').val()
                + "&policyversion=" + $('#policyversion').val()
                + "&servicesname=" + temp
                + "&servicesmode=" + temp1,
        success: function (data) {
            $('#spinner3').hide()


            if (data === "success") {
                swal({
                    title: "Success!",
                    text: "Service Policy Created Successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                    }
                })
            }
            else
            {
                swal({
                    title: "Fail!",
                    text: "Service Policy Not created",
                    type: "warning",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-success",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    preConfirm: function () {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                        window.location.href = base_url + "/ATM/parameter/CreatePolicyOS.jsp";
                    }
                })
            }



        }
    });
}

//function  getPolicyName(ip) {
//
//    $.ajax({
//        url: 'policyContextofservices',
//        type: 'post',
//        dataType: 'json',
//        data: "ip=" + ip,
//        async: false,
//        success: function (data) {
//
//            dataPolicy1 = data;
//
//            for (var i = 0; i < dataPolicy1.length; i++) {
//
//                dataPolicy1[i].action = setPolicyTo;
//
//            }
//        }
//
//
//    });
//}


function scdfv()
{
    $("input[name='policy']").each(function () {
        var numberPattern = /\d+/g;
        var id = 0;
        var checkboxid = 0;
        checkboxid = $(this).attr('id');

        id = checkboxid.match(numberPattern)

        if (this.checked) {


//        $('#startval'+id).prop('disabled', false);
//        $('#startvale'+id).prop('disabled', false);
            $('#startval' + id).css("display", "block");
            $('#changestate' + id).css("display", "block");

        }
        else
        {
            callToolTip231('startval' + id, 'hide');
            callToolTip231('changestate' + id, 'hide');
            $('#startval' + id).css("display", "none");
            $('#changestate' + id).css("display", "none");
        }
    });

//    $.each($("input[name='policy']:not checked"), function () {
//           var numberPattern2 = /\d+/g;
//      
//         console.log($(this).val());
//        var checkboxidd = $(this).attr('id');
//        console.log(checkboxidd);
//      var  id = checkboxidd.match(numberPattern2)
//        console.log(id + " id");
//        
//    $('#startval'+id).prop('disabled', true);
//     $('#startvale'+id).prop('disabled', true);
//    
//   
//    });
//    
}

$("#reset-submit").click(function ()

{
    console.log('reset clicked')

    $('#policyname').val("");
    $('#policyversion').val("");
    callToolTip231('policyname', 'hide');
    callToolTip231('policyversion', 'hide');

    // console.log("inside function")

    $('.policyservices').each(function () {
        this.checked = false;
    });
    $('#chekcall1').prop("checked", false);

})


$("#reset-submit1").click(function ()

{
    console.log('reset clicked')

    $('#fname').val("");
    $('#lname').val("");
    callToolTip889('fname', 'hide');
    callToolTip889('lname', 'hide');
    $('#chekcall2').prop("checked",false);
    $('.policyrights').each(function () {
            this.checked = false;
        });
    

})


$("#checkAll5").click(function() {
    // console.log("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $('.policy').each(function() {
            this.checked = true;

        });
    }
    else
    {
        $('.policy').each(function() {
            this.checked = false;
        });
    }


});


$('#data4').click(function ()
{
  
   $('.servicees').each(function () {
        this.checked = false;
    });
    
    $('.checkA').each(function () {
        this.checked = false;
        scdfv();
    });
})