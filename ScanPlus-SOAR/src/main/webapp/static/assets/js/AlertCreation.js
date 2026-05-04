
$(document).ready(function() {
  $('#myTabs').tab();
});

//document.getElementById("descriptn").innerHTML = "http://localhost:8080/SecureIT-SIEM/login#no-back-button! \n http://localhost:8080/SecureIT-SIEM/login#no-back-button";

var  PlaybookAndSrc_ip = [
 {Host: "Manish@123", Src_ip: "192.168.0.96", Dest_ip:"192.168.0.69", Date_time:"2023-06-24 6:55:9" },
 {Host: "AffanMalik23", Src_ip: "192.168.0.210", Dest_ip:"192.168.0.249", Date_time:"2023-09-12 4:50:8" },
 {Host: "Velox65", Src_ip: "192.168.0.214", Dest_ip:"192.168.0.224", Date_time:"2023-04-2 12:55:9" },
 {Host: "Shahid31", Src_ip: "192.168.0.34", Dest_ip:"192.168.0.44", Date_time:"2023-01-8 6:55:9" },
 {Host: "Rohit69", Src_ip: "192.168.0.50", Dest_ip:"192.168.0.54", Date_time:"2023-10-3 7:55:9" },
];   
window.onload = function() { 
	$('#mytable').DataTable({
        data: PlaybookAndSrc_ip,
       // scrollY : false,
        searching: false ,
        lengthChange: false,
        paging: false, 
        columns: [
            { title: 'Host', data: 'Host' },
            { title: 'Src_ip', data: 'Src_ip' },
            { title: 'Dest_ip', data: 'Dest_ip' },
            { title: 'Date_time', data: 'Date_time' },
   
        ],
        
    }); };
    
//    setTimeout(function () {
    	$('#btn1').click(function(){
    	$('#sp1').show(); 
    	 setTimeout(function () {
    	//	 alert("sdfssssss")
    			$('#sp1').hide(); 
    	 }, 2000)
    	 
    	 
    });
  

    $('#btn2').click(function(){
 
    	$('#sp2').show();
    	 setTimeout(function () {
    	    	//	 alert("sdfssssss")
    	    			$('#sp2').hide(); 
    	    	 }, 2000)
 
    }); 

    $('#btn3').click(function(){
    	$('#sp3').show();
    	 setTimeout(function () {
    	    	//	 alert("sdfssssss")
    	    			$('#sp3').hide(); 
    	    	 }, 2000)
    	 
    });
    
    
    //For Inserting Record in DB.
  $("#btns").click(function() {
 // 	alert("record is submitting!!");

  	var l = window.location;
  	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
  	var serviceurl = base_url + '/dashboard/insertAlertDetails';
  	$.ajax({
  		type: 'POST',
  		url: serviceurl,
  		data: {
  			'status': $('#status').val(),
  			'incidentType': $('#incidentType').val(),
  			'severityOrpriority1': $('#severityOrpriority1').val(),
  			'detectionMethod': $('#detectionMethod').val(),
  			'incidentOccured': $('#incidentOccured').val(),  			
  			'severityOrpriority2': $('#severityOrpriority2').val(),
  			'assignedUser': $('#assignedUser').val(),
  			'assignedGroup': $('#assignedGroup').val(),
  			'summary': $('#summary').val(),
  		},
  		success: function(response) {
  		//	alert(response)
  			location.reload();
  		}

  	});
  })



