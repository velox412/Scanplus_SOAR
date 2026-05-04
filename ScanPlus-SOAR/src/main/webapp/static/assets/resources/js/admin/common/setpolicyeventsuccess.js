/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */


$("#policy_event").click(function () {
//alert("inside function")
    //if (!resetpassword56())
   // {
       // event.preventDefault();
  //  } else if (resetpassword56()) {
        resetpassword55();
  //  }

}).show();


var resetpassword55 = function () {
   //  alert("inside resetpassword")
    //  var device = $("#device").val()

//    var status = $("#home").val()
//    var path = $("#path").val()
//      var oem = $("#oem").val()
//     
//    var bname = $("#bname").val()
//    var usertype = $('#usertype').val()
     
    var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
    Array.prototype.forEach.call(checkboxes, function (el) {
        values.push(el.value);

    });


    
    
    var temp = new Array();
    var srno = "";
    var ipadd = "";
    var atmid = "";
//    var bname = "";
//    var pass = "";
//
    temp = values.toString().split(",");
    //alert(temp)
//
    for (var i = 0; i < temp.length; i++)
    {


        var ipadd1 = document.getElementById("ipadd" + temp[i]).value;
        ipadd += ipadd1 + ","



    }


    // alert($('#check').values())
    // alert(values.toString())
   
   var serviceUrl = "policyeventmultiplelist";
    $('#spinner2').show();
//alert(serviceUrl)
    $.ajax({
        type: 'POST',
        url: serviceUrl,
        data: "srno=" + values.toString()
                + "&ipadd=" + ipadd
          
      
        
      

    }).done(function (data1) {
        
        $('#spinner2').hide();

        if (data1 === "cleintfail")
        {
            swal({
                title: "Fail!",
                text: "Client is not communicating",
                type: "warning",
                width: '300px',
                height: '90px !important',
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/AuditMonitoring.jsp";
                }
            })
        }
        else if(data1 === "success")
        {
            
         swal({
                title: "Success!",
                text: "Parameter Set Successfully",
                type: "success",
                width: '300px',
                height: '90px !important',
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/AuditMonitoring.jsp";
                }
            })    
            
            
            
        }
        
        
        
        else if(data1 === "pathfail")
        {
            
         swal({
                title: "Fail!",
                text: "Folder not Present",
                type: "error",
                width: '300px',
                height: '90px !important',
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/AuditMonitoring.jsp";
                }
            })    
            
            
            
        }
         else  
        {
            var newdata=data1.split(",");
             swal({
                title: "Monitoring Details",
               text: "Total="+newdata[0]+" Success="+newdata[1]+" Fail="+newdata[2],
                type: "success",
                width: '300px',
                height: '90px !important',
                showCancelButton: !0,
                confirmButtonClass: "btn btn-success",
                cancelButtonClass: "btn btn-danger m-l-10",
                preConfirm: function () {
                    var l = window.location;
                    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                    window.location.href = base_url + "/ATM/parameter/AuditMonitoring.jsp";
                }
            })
        }
    });

}
