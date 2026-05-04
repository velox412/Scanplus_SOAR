


function sync1()
{
//alert("hello")
  var branch_name = $('#branch_name').val()
  var computer = $('#computer1').val()
  var remotestatus = $('#remotestatus').val()
  var xmlupstatus = $('#xmlupstatus').val()
  var stxmlstatus = $('#stxmlstatus').val()
   var cnxmlstatus =  $('#cnxmlstatus').val()
    var serverip = $('#serverip').val()


  var value =branch_name + " " + computer  + " " + remotestatus + " " + xmlupstatus+ " " + stxmlstatus + " " + cnxmlstatus + " " + serverip;


$.ajax({
        url :  'getxmlname',
        type : 'POST',
        dataType:'json',
        data :"branch_name="+branch_name+"&computer1="+computer+"&remotestatus="+remotestatus+"&xmlupstatus="+xmlupstatus+"&stxmlstatus="+stxmlstatus+"&cnxmlstatus="+cnxmlstatus+"&serverip="+serverip


}).done(function(data) {

 $('#modal-whitelistmodel').modal('hide');
     
    });

 var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/superadmin/CreateXML.jsp";

}

