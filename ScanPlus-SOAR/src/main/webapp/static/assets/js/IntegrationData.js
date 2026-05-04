
window.onload = function() {
	
getIntegrationStatus2();
	getIntegrationStatus();
	getIntegrationHealth();
	getIntegrationLogs();
	getIntegrationUsage();
	
	
	
};



function getIntegrationStatus() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	serviceUrl = base_url + "/dashboard/getIntegrationStatus";
	$.ajax({

		url : serviceUrl,
		type : 'GET',
		dataType : 'json'

	}).done(function(data) {

		console.log(data);
		var table = $('#integrationTable').DataTable({

//			lengthChange : false,
			pageLength : 5,
			data : data,
			destroy : true,
			 scrollCollapse: true,
		     ordering: true,
		     scrollX: true,
		     scrollY: true,
		 
			"bPaginate": false,
		    "bLengthChange": true,
		    "bFilter": true,
		    "bInfo": false,
		    "bAutoWidth": false,
			scrollX:true,
			info:false,
			paging:false,
//			searching : false

           columns: [
						{ title: 'Integration Name', data: 'Integration Name' },
						
						{ title: 'Status', data: 'Status' },
						{ title: 'Last Check', data: 'Last Check' },
					{ title: 'ErrorsAlerts', data: 'ErrorsAlerts' },
					],
		});
		
	});

}





function getIntegrationHealth() {
//alert("hiiiiiiiiiiiiiiii");
	//	alert("sucess")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + '/dashboard/getIntegrationHealth';

	$.ajax({
		type: 'GET',
		url: serviceUrl,
		
		dataType: 'JSON',
	
		
			success: function(data) {
				// alert("response in severity::"+JSON.stringify(data));
				 // $('#Table4').DataTable().destroy();
				$('#IntegrationHealthTable').DataTable({
					data: data,
				    lengthChange: false,
					"searching": false,
	                "bPaginate": false,
	                "bLengthChange": false,
	                "bFilter": true,
	                "bInfo": false,
	                "bAutoWidth": false,
	                paging:false,
					 columns: [
						{ title: 'Integration Name', data: 'Integration Name' },
						
						{ title: 'API Response Time', data: 'API Response Time' },
						{ title: 'Resource Utilization', data: 'Resource Utilization' },
						],
				   
	            });
	            
	     }
	     } );
	         
	   }   ;    

	   
	   
	   
	   function getIntegrationLogs(){
	// alert("hiiiiiii")
		var l = window.location;
	    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	    
	    var serviceurl1 = base_url + '/dashboard/getIntegrationLogs';
	    $.ajax({
	        type: 'GET',
	        url: serviceurl1,
	        dataType: 'JSON',

	        success: function(response) {
	       // alert("response in status::"+JSON.stringify(response));
//	            $('#Table4').DataTable().destroy();
	            $('#IntegrationLogsTable').DataTable({	            	
	                data: response,
	                "searching": false,
	                "bPaginate": false,
	                "bLengthChange": false,
	                "bFilter": true,
	                "bInfo": false,
	                "bAutoWidth": false,
	                paging:false,
	                
	                columns: [
						{ title: 'Integration Name', data: 'Integration Name' },
						
						{ title: 'Log TimeStamp', data: 'Log TimeStamp' },
						{ title: 'Log Message', data: 'Log Message' },
						
					],
	                
	              
	            });
	            
	     }
	     } );
	         
	   }   ;    
	   
	   
	   
 function getIntegrationUsage(){
	// alert("hiiiiiii")
		var l = window.location;
	    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	    
	    var serviceurl1 = base_url + '/dashboard/getIntegrationUsage';
	    $.ajax({
	        type: 'GET',
	        url: serviceurl1,
	        dataType: 'JSON',

	        success: function(response) {
	       // alert("response in status::"+JSON.stringify(response));
//	            $('#Table4').DataTable().destroy();
	            $('#IntegrationUsageTable').DataTable({	            	
	                data: response,
	                "searching": false,
	                "bPaginate": false,
	                "bLengthChange": false,
	                "bFilter": true,
	                "bInfo": false,
	                "bAutoWidth": false,
	                paging:false,
	                
	                columns: [
						{ title: 'Integration Name', data: 'Integration Name' },
						
						{ title: 'Total Events Processed', data: 'Total Events Processed' },
						{ title: 'Events Processed Today', data: 'Events Processed Today' },
						{ title: 'Last Integration Activity', data: 'Last Integration Activity' },
					],
	                
	              
	            });
	            
	     }
	     } );
	         
	   };    
	   
	   	     



function getIntegrationStatus2() {
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/dashboard/getIntegrationStatusListing";
    
    $.ajax({
        url: serviceUrl,
        type: 'GET',
        dataType: 'JSON',
        success: function(response) {
           // alert("Data retrieved:"+ JSON.stringify(response));
          //  alert(JSON.stringify(response[0].Down));
//            const downCount = response[0].Down;
//    const upCount = response[1].Up;
//
//    console.log('Down: '+downCount);
//    console.log('Up: '+upCount);
            
              var xValues = ["Up", "Down"];
	    		var yValues = [response[1].Up, response[0].Down];
	    		var barColors = ["#b91d47", "#00aba9"];

	            const myChart = new Chart("pieChart", {
	            type: "pie",
	            data: {
	                labels: xValues,
	                datasets: [{
	                    backgroundColor:[

						// test 'rgba(214, 213, 168, 0.9)',

						'rgba(	112, 204, 220, 255)',
								'rgba(220, 38, 127, 255)',
								'rgba(149, 209, 60,255)',
								'rgba(60,109,240,255)',
								'rgba(18, 163, 180, 255)',
								'rgba(47, 75, 124, 255)',
								'rgba(137, 162, 246, 255)',
								'rgba(55, 157, 60, 255)',
								'rgba(0, 65, 68, 255)',
								'rgba(249, 93, 106, 255)',

						],
						borderColor : [

						'rgba(	112, 204, 220, 0.5)',
								'rgba(220, 38, 127, 0.5)',
								'rgba(149, 209, 60,0.5)',
								'rgba(60,109,240,0.5)',
								'rgba(18, 163, 180, 0.5)',
								'rgba(47, 75, 124, 0.5)',
								'rgba(137, 162, 246, 0.5)',
								'rgba(55, 157, 60, 0.5)',
								'rgba(0, 65, 68, 0.5)',
								'rgba(249, 93, 106, 0.5)',

						],
						 data: yValues
                }],
	            },
	            options: {
	                cutout: '80%',
	                radius: '90%',
	                aspectRatio: 1.5,
	                responsive: false,
	                maintainAspectRatio: false,
	                onClick: function (event, elements) {
	                    if (elements && elements.length > 0) {
	                        const clickedElement = elements[0];
	                        const label = myChart.data.labels[clickedElement.index];
	                        const data = myChart.data.datasets[0].data[clickedElement.index];
	                        // Replace this with your desired logic
	                    // alert(`Clicked: ${label} - Count: ${data}`);
	                 // alert(label+":"+label);
	                        
	                        statuswiseListingdata(label)
	                    }
	                },
 animation: {
 animateScale: true,
 animateRotate: true,
 },
	                plugins: {
	                    legend: {
	                        labels: {
	                            usePointStyle: true,
	                            generateLabels: (chart) => {
	                                const datasets = chart.data.datasets;
	                                return datasets[0].data.map((data, i) => ({
	                                    text: `${chart.data.labels[i]}:  ${data}`,
	                                    fillStyle: datasets[0].backgroundColor[i],
	                                }))
	                            }
	                        },
	                        position: 'bottom',
	                        display: true
	                    }
	                }
	            }
	        });	
	            
	}
	    });
	}








