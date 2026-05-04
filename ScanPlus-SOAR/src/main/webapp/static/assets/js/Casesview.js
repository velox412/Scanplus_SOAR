
window.onload = function() {
	getCasePlaybookStatus();
	caseInfo();
	Rulelisting();

};


function getCasePlaybookStatus() {
	//alert("jjjjj"+cases)
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/Playbook/CasePlaybookStatus";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data : "cases=" + $('#casename').val(),
        success: function(data) {
        	//alert(JSON.stringify(data))
            console.log("Data received from server:", data);

            Highcharts.setOptions({
                colors: ['#04bc53', '#e97531', '#ffb216', '#ff1616', '#A8B2BD', '#C2D4E5']
            });

            Highcharts.chart('container2', {
                chart: {
                    plotBackgroundColor: null,
                    plotBorderWidth: 0,
                    plotShadow: false,
                    type: 'pie',
                    height: 230,
                    width: 550,
                  
                    backgroundColor: {
                        linearGradient: [0, 0, 0, 300],
                        stops: [
                            [0, '#457fca'],
                            [1, '#68b0ab']
                        ]
                    },
                    events: {
                        render: function() {
                            var chart = this;
                            if (!chart.centerText) {
                                chart.centerText = chart.renderer.text('Playbook', chart.plotLeft + chart.plotWidth / 2, chart.plotTop + chart.plotHeight / 2 + 8)
                                    .css({
                                        color: '#FFFFFF',
                                        fontSize: '16px',
                                        textAlign: 'center'
                                    })
                                    .attr({
                                        align: 'center'
                                    })
                                    .add();
                            } else {
                                chart.centerText.attr({
                                    x: chart.plotLeft + chart.plotWidth / 2,
                                    y: chart.plotTop + chart.plotHeight / 2 + 8
                                });
                            }
                        }
                    }
                },
                tooltip: {
                    backgroundColor: '#12152c', // Black background
															// with some
															// transparency
                    borderColor: '#666666', // Border color if needed
                    style: {
                        color: '#FFFFFF' // Text color
                    },
                    useHTML: true, // Enable HTML to customize further
                    formatter: function() {
                        return '<span style="color:' + this.point.color + '">\u25CF</span> ' + this.point.name + ': <b>' + this.point.y + '</b>';
                    }
                },
                accessibility: {
                    point: {
                        valueSuffix: '%'
                    }
                },
                credits: {
                    enabled: false
                },
                plotOptions: {
                    pie: {
                        borderWidth: 0,
                        borderRadius: 0,
                        allowPointSelect: true,
                        cursor: 'pointer',
                        dataLabels: {
                            enabled: false
                        },
                        showInLegend: true,
                        innerSize: '79%',
                        states: {
                            hover: {
                                halo: {
                                    size: 0 // Disable halo effect
                                },
                                brightness: 0.1 // Maintain brightness on hover
                            }
                        },
                        point: {events: {
                            click: function() {
                                var sliceName = this.name.toLowerCase();
                                var url;
                                switch(sliceName) {
                                    case 'enbale':
                                        getlow();
                                        break;
                                    case 'disable':
                                        getmedium();
                                        break;
                                    
                                    default:
                                      
                                        break;
                                }
                            }
                         }
                       }
                    }
                },
                series: [{
                    name: 'Playbook',
                    data: data
                }]
            });
        }
    });
}




function caseInfo() {
	//alert("hiiii")
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/showSelectedCasesInfo";

	$
			.ajax({
				type : 'GET',
				url : serviceUrl,
				dataType : 'JSON',
				data : "casename=" + $('#casename').val()
			})
			.done(
					function(data) {
						
						if (data && data.length > 0 && data[0].length > 0) {
					        var SR_NO = data[0][0].SR_NO;
					        var RuleName = data[0][0].RuleName;
					        var Description = data[0][0].Description;
					        var Severity = data[0][0].Severity;
					        
					      
					        console.log('SR_NO:', SR_NO);
					        console.log('RuleName:', RuleName);
					        console.log('Description:', Description);
					        console.log('Severity:', Severity);
					        
					      
					        var descriptionSpan = document.getElementById('discriptionSpan');
					        var severitySpan = document.getElementById('severitySpan');
					        
					        if (descriptionSpan) {
					            descriptionSpan.textContent = Description;
					        } 
					        
					        if(severitySpan){
					        	severitySpan.textContent = Severity;
					        	if (Severity.toLowerCase() === 'low') {
					                severitySpan.style.color = '#43a047';
					            } else if (Severity.toLowerCase() === 'medium') {.0
					            	
					                severitySpan.style.color = '#fbc02d';
					            } else if (Severity.toLowerCase() === 'high'){
					            	 severitySpan.style.color = 'orange';  
					            }else if (Severity.toLowerCase() === 'high'){
					            	severitySpan.style.color = '#f5700c';  
					            }else if (Severity.toLowerCase() === 'critical'){
					            	severitySpan.style.color = '#da3a36';  
					            }else{
					            	severitySpan.style.color = 'black';
					            }
					        }
					    } else {
					        console.error('Data structure is not as expected.');
					    }
						
					});

}








function Rulelisting() {
//alert("hiii")
 var l = window.location;
 var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
 var serviceUrl = base_url + "/dashboard/RuleInfo";
 var d = [];
 $
		.ajax({
			type : 'POST',
			url : serviceUrl,
			dataType : 'json',
            data: '&id=' + $('#id').val()
		})
		.done(


				function(data) {
                 
					//alert("data of rulename ajaxaada::"+ JSON.stringify(data));
							
					displayHostips(data);
					displaySourceips(data);
					displayUserName(data);
					displayStatus(data);
					displayCreateDate(data);
					displaySeverity(data);
					displayRulename(data);
					displayDesc(data);

				});
		
	}


function displayHostips(data) {
    var hostipDiv = document.getElementById("hostipSpan");
    var uniqueHostips = new Set();

   
    data.forEach(function(item) {
      
        uniqueHostips.add(item.Hostip);
    });

   
    var hostips = Array.from(uniqueHostips).join(", ");


    hostipDiv.textContent = hostips;
}


function displayUserName(data) {
    var UserNameDiv = document.getElementById("UsernameSpan");
    var uniqueUserNames = new Set();

  
    data.forEach(function(item) {
     
    	uniqueUserNames.add(item.UserName);
    });

   
    var UserNames = Array.from(uniqueUserNames).join(", ");

  
    UserNameDiv.textContent = UserNames;
}


function displaySourceips(data) {
    var SourceIPDiv = document.getElementById("sourceipSpan");
    var uniqueSourceips = new Set();

  
    data.forEach(function(item) {
     
    	uniqueSourceips.add(item.Sourceip);
    });

   
    var Sourceips = Array.from(uniqueSourceips).join(", ");

  
    SourceIPDiv.textContent = Sourceips;
}



function displayStatus(data) {
    var StatusDiv = document.getElementById("statusCountSpan");
    var uniqueStatus = new Set();

  
    data.forEach(function(item) {
     
    	uniqueStatus.add(item.status);
    });

   
    var Status = Array.from(uniqueStatus).join(", ");

  
    StatusDiv.textContent = Status;
}


function displayCreateDate(data) {
    var CreateDateDiv = document.getElementById("createDateSpan");
    var uniqueCreateDate = new Set();

  
    data.forEach(function(item) {
     
    	uniqueCreateDate.add(item.DateTime);
    });

   
    var CreateDate = Array.from(uniqueCreateDate).join(", ");

  
    CreateDateDiv.textContent = CreateDate;
}



function displaySeverity(data) {
    var SeverityDiv = document.getElementById("severitySpan");
    var uniqueSeverity = new Set();

  
    data.forEach(function(item) {
     
    	uniqueSeverity.add(item.severity);
    });

   
    var Severity = Array.from(uniqueSeverity).join(", ");

  
    SeverityDiv.textContent = Severity;
}

function displayRulename(data) {
	//alert(JSON.stringify(data))
    var RulenameDiv = document.getElementById("casename");
    var uniqueRulename = new Set();

    data.forEach(function(item) {
        uniqueRulename.add(item.rulename);
    });

    var Rulename = Array.from(uniqueRulename).join(", ");

    // Set the value of the input field
    RulenameDiv.value = Rulename;
    
    getCasePlaybookStatus(RulenameDiv.value);
}


function displayDesc(data) {
	//alert(JSON.stringify(data))
    var DecDiv = document.getElementById("discriptionSpan");
    var uniqueDesc = new Set();

    data.forEach(function(item) {
    	uniqueDesc.add(item.reason);
    });

    var Desc = Array.from(uniqueDesc).join(", ");

    // Set the value of the input field
    DecDiv.textContent = Desc;
    
   
}




































