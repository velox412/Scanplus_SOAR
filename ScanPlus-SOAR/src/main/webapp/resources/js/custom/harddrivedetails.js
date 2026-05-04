//show admin home page


    $(function(){
//           console.log("hello")
           task();
        });
             function task () {
//   console.log("iniside ipp");
   var ipp= $('#ip').val();
    var serviceUrl = "drive_details";
    $.ajax({
        type : 'POST',
        url : serviceUrl,
        dataType : 'json',
        
       data:'ip='+ipp,
      
        }).done(function(data) {
//            alert(data);
              var table=$("#hard_drive").DataTable({
                                           'data':data,
                                           'paging':true,
                                           'destroy':true,
                                           'lenghchange':false,
                                           "pageLength":8,
                                           "order": [[ 1, "desc" ]],
                                           
                                       });
                                   });
       
    

}

function GOTODETAILOFHDD(ipadd){
    //alert("harddrive"+ipadd)
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/admin/Parameters/Crystal.jsp?ipaddress="+ipadd;
    
    
 
}
