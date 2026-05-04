/**
 * 
 */

 var  PlaybookAndAction = [
  {TrackingID: "AS-15", SeverityPriority: "Low", IncidentType:"Phishing Alert", DetectionMethod:"Submitted By User", InternalHost:"Tally Server", EmailRecipient:"	malik.affan@velox.co.in", Username:"Malik" },
  {TrackingID: "AS-68", SeverityPriority: "High", IncidentType:"Network Alert", DetectionMethod:"Proxy Alert", InternalHost:"VSPL-DEV-015", EmailRecipient:"Manish.khedekar@velox.co.in", Username:"manishk" },
  {TrackingID: "AS-69", SeverityPriority: "High", IncidentType:"Network Alert", DetectionMethod:"Proxy Alert", InternalHost:"SELLS-SERVER-02", EmailRecipient:"rohit.wagh@velox.co.in", Username:"rohit" },
  {TrackingID: "AS-178", SeverityPriority: "Informational", IncidentType:"UEBA Alert", DetectionMethod:"UEBA Rule", InternalHost:"HR-DEV-124", EmailRecipient:"shantanu.ghadge@velox.co.in", Username:"shantanu" },
  {TrackingID: "AS-185", SeverityPriority: "medium", IncidentType:"Phishing Alert", DetectionMethod:"Submitted By User", InternalHost:"SUPPORT-DEV-01", EmailRecipient:"swapnil.more@velox.co.in", Username:"swapnil" },
]; 
 
window.onload= function()
{
	Urlvisited();
	PhishingAlert();
	openNWAlert ();
	
	 $('#Table1	').DataTable({
        data: PlaybookAndAction,
        scrollX : true ,
        paging: false,
    	lengthChange: false,
//    	sorting:'false',
        columns: [
            { title: 'Tracking ID', data: 'TrackingID' },
            { title: 'Severity/Priority', data: 'SeverityPriority' },
            { title: 'Incident Type', data: 'IncidentType' }, 
            { title: 'Detection Method', data: 'DetectionMethod' },  
            { title: 'Internal Host', data: 'InternalHost' },  
            { title: 'Recipient Email', data: 'EmailRecipient' },  
            { title: 'Username (UEBA)', data: 'Username' },    
        ],
    });
	
    
  $($.fn.dataTable.tables(true)).DataTable().columns.adjust();   
}


 
 


//Firts graph
function Urlvisited(){
	Highcharts.chart('container', {
  chart: {
    type: 'column'
  },
   credits: {
    enabled: false
  },
  title: {
    text: '',
    style: {
      color: 'white'
    }
  },
  xAxis: {
    categories: ['dropbox.com', 'gmail.com', 'google.com', 'outlook.office.com','ithelpdesk.com','itassetmgmt.com'],
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  yAxis: {
    title: {
      text: 'Visit Count',
      style: {
        color: 'white'
      }
    },
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  plotOptions: {
    column: {
      dataLabels: {
        enabled: true,
        color: 'white',
        style: {
          textOutline: 'none'
        },
        formatter: function() {
          return this.y; // Display the value of each data point on top of the column
        }
      }
    }
  },
  series: [{
    name: 'Visit Count',
    data: [10, 20, 15, 5,27,23]
  }]
});


}
 
 //Second graph 
 function PhishingAlert(){
	Highcharts.chart('container1', {
    colors: ['#01BAF2', '#71BF45', '#FAA74B', '#B37CD2'],
    chart: {
        type: 'pie'
    },
     credits: {
    enabled: false
  },
    accessibility: {
        point: {
            valueSuffix: '%'
        }
    },
    title: {
        text: '',
        style: {
      color: 'white'  
    },
    },
     exporting :{enabled :false},
    subtitle: {
        text: ''
    },
    tooltip: {
        pointFormat: '{series.name}: <b>{point.percentage:.0f}%</b>'
    },
    plotOptions: {
        pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: {
                enabled: true,
                format: '{point.name}: {y} %'
            },
            showInLegend: true
        }
    },
    series: [{
        name: 'Registrations',
        colorByPoint: true,
        innerSize: '75%',
        data: [{
            name: '',
            y: 68.1
        }, {
            name: '',
            y: 11.0
        }, {
            name: '',
            y: 11.2
        }, {
            name: '',
            y: 9.7
        }]
    }]
});
}
  
 //Third graph 
 function openNWAlert (){
	Highcharts.chart('pieChartdevicetypeevent', {
  chart: {
    type: 'column'
  },
   credits: {
    enabled: false
  },
  title: {
    text: '',
    style: {
      color: 'white'
    }
  },
  xAxis: {
    categories: ['Tally Server', 'VSPL-DEV-015', 'SELLS-SERVER-02', 'HR-DEV-124','SUPPORT-DEV-01'],
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  yAxis: {
    title: {
      text: 'Count',
      style: {
        color: 'white'
      }
    },
    labels: {
      style: {
        color: 'white'
      }
    }
  },
  plotOptions: {
    column: {
      dataLabels: {
        enabled: true,
        color: 'white',
        style: {
          textOutline: 'none'
        },
        formatter: function() {
          return this.y; // Display the value of each data point on top of the column
        }
      }
    }
  },
  series: [{
    name: 'Count',
    data: [10, 20, 15, 5,27]
  }]
});


}