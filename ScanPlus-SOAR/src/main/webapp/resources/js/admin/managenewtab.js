/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */


$(function () {
 
    $.ajax({
        url:'NewCustomHeader',
        type:'post',
//        data : "admin=" + $('#admin').val()
//
//        + "&superadmin=" + $('#superadmin').val()
//
//        + "&reports=" + $('#reports').val()
//        + "&dashboard=" + $('#dashboard').val()
//
//        + "&it_h=" + $('#it_h').val()
//        + "&it_v=" + $('#it_v').val()
//
//        + "&policy_dash=" + $('#policy_dash').val()
//        + "&zone_wise=" + $('#zone_wise').val()
//
//        + "&asset_manage=" + $('#asset_manage').val()
//        + "&quick=" + $('#quick').val()
//
//        + "&patch=" + $('#patch').val()
//        + "&os=" + $('#os').val()
//
//        + "&dhcp=" + $('#dhcp').val()
//        + "&db_dashboard=" + $('#db_dashboard').val(),
        success: function(myBooks) {
    
//            document.getElementById('tab').innerHTML=myBooks;

        }
    });
});


$(function () {

    $.ajax({
        url:'manageTabListAction1',
        type:'post',
        success: function(myBooks) {


            document.getElementById('tab1').innerHTML=myBooks;

        }
    });
});


function getCustomerName(value)
{
  

   //  alert(value)
    $.ajax({
        url:'manageTabListAction',
        type:'post',
        data: 'user='+value,
        success: function(myBooks) {


        }
    });
var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/ManageTab.jsp?user="+value;

}


 $(function () {
 var custName=$('#custName').val()
 //alert(custName)
   if (custName =="null") {
    //   alert("inside")
        var errorMessage = "<span>Please Enter Username<span>";
    }
  
    $("#custName").tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

   

        $("#custName").tooltip('show');

   



  });

 $("#resetbtn1").click(function() {

    callToolTip44('custName', 'destroy');
      callToolTip44('admin','destroy');

}).show();


