//(function($) {
//	
//
//  $(function() {
//
//    if($('#audience-map').length) {
//    	//alert('ok')
//		var l = window.location;
//		var base_url = l.protocol + "//" + l.host + "/"
//				+ l.pathname.split('/')[1];
//		var serviceUrl = base_url + "/dashboard/dashboardmapping";
//		$.ajax({
//			type : 'POST',
//			url : serviceUrl,
//			dataType : 'json',
//			data : "ip=" + "all"
//
//		}).done(
//				function(data) {
//					//alert(JSON.stringify(data))
//      $('#audience-map').vectorMap({
//    	 
//        map: 'world_mill_en',
//        
//        backgroundColor: 'transparent',
//       
//        panOnDrag: true,
//        focusOn: {
//          x: 0.5,
//          y: 0.5,
//          scale: 1,
//          animate: true
//        }, 
//        regionsSelectable: true,
//        markersSelectable: true,
//        markers:data.map(function(h){ return {name: h.name, latLng: h.latLng} }),
//     
//        labels: {
//            markers: {
//              render: function(index){
//                return data[index].name;
//              },
//
//            }
//        },
//    
////    	  markers:[ {latLng: [19.0336, 73.0118], name: 'Mumbai'},
////          {latLng: [53.56, 10.00], name: 'Hamburg'},
////          {latLng: [48.13, 11.56], name: 'Munich'},
////          {latLng: [50.95, 6.96], name: 'Cologne'},
////          {latLng: [50.11, 8.68], name: 'Frankfurt am Main'},
////          {latLng: [48.77, 9.17], name: 'Stuttgart'},
////          {latLng: [51.23, 6.78], name: 'Düsseldorf'},
////          {latLng: [51.51, 7.46], name: 'Dortmund'},
////          {latLng: [51.45, 7.01], name: 'Essen'},
////          {latLng: [53.07, 8.80], name: 'Bremen'},
////          ],
//  	    markerStyle: {
//  	      initial: {
//  	        fill: '#FF0000'
//  	      },
//  	      selected: {
//  	        fill: '#CA0020'
//  	      }
//  	    },
//  	  markerLabelStyle: {
//  	    initial: {
//  	        // Add CSS properties here
//  	        fill: '#e45826',
//  	         'font-family': 'Verdana',
//  	          'font-size': '10',
//  	          'font-weight': 'bold',
//  	          cursor: 'default',
//  	    }
//  	},
////  	    regionStyle: {
////  	        initial: {
////  	          fill: '#B8E186'
////  	        },
////  	        selected: {
////  	          fill: '#F4A582'
////  	        }
////  	      },
//        series: {
//
//        }
//      });
//    });
//    }
//
//    });
//})(jQuery);
$(document).ready(function() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardmapping";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "ip=" + "all"

	}).done(
			function(data) {
				//alert(JSON.stringify(data))
  var animatedIcon = '<svg width="40" height="40" viewbox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" fill="none" r="4" stroke="currentColor" stroke-width="3"><animate attributeName="stroke-width" from="3" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/> <animate attributeName="r" from="8" to="20" dur="1.5s" begin="0s" repeatCount="indefinite"/><animate attributeName="opacity" from="1" to="0" dur="1.5s" begin="0s" repeatCount="indefinite"/></circle></svg>',
      values = ["0"],
     // locations = [{latLng: [35.45582, 139.68187], name: 'Diamond Princess'}];
  locations =data;

  function addAniMarkers(map, locations, values) {
    var svg = $(animatedIcon)[0],
        circle = svg.firstChild,
        mapObj = $(map).vectorMap('get', 'mapObject'),
        svgRoot = mapObj.canvas.node,
        g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    mapObj.aniMarkers = [];
    for(var i=0, l=locations.length; i<l; i++) {
      var marker = locations[i],
          clone = circle.cloneNode(true);
      mapObj.addMarker(i, marker, []);
      mapObj.aniMarkers.push(clone);
      g.appendChild(clone);
    }
    svgRoot.appendChild(g);
    mapObj.series.markers[0].setValues(values); 
    
    $(mapObj.container).trigger("viewportChange");
  }

  function repositionAniMarkers(map) {
    var mapObj = $(map).vectorMap('get', 'mapObject'),
        markers = mapObj.markers,
        aniMarkers = mapObj.aniMarkers;
    for (var i in markers) {
      var point = mapObj.getMarkerPosition(markers[i].config),
          el = markers[i].element,
          cx = el.shape.node.getAttribute("cx"),
          cy = el.shape.node.getAttribute("cy"),
          clone = aniMarkers[i];
      clone.setAttribute("cx", cx);
      clone.setAttribute("cy", cy);
    }
  }

  $("#audience-map").vectorMap({
    map: "world_mill_en",
    backgroundColor: "transparent",
    zoomOnScroll: true,
    regionStyle: {initial: {fill: "lightgrey"}},
  //  markerStyle: {initial: {fill: '#F8E23B', stroke: '#383f47'}},
  markerStyle: {
  initial: {
    fill: '#FF0000'
  },
  selected: {
    fill: '#CA0020'
  }
},
    markers: [],
    labels: {
    	  markers: {
    	    render: function(index){
    	      return data[index].name;
    	    },

    	  }
    	},
    series: {
        markers: [{
            attribute: 'fill',
            scale: {
                '0': '#ff0000'
            },
            values: [],
            }]
    },

markerLabelStyle: {
  initial: {
      // Add CSS properties here
      fill: '#e45826',
       'font-family': 'Verdana',
        'font-size': '10',
        'font-weight': 'bold',
        cursor: 'default',
  }
},
    onViewportChange: function(event, scaleFactor) {
      repositionAniMarkers("#audience-map");
    }
  });

  addAniMarkers("#audience-map", locations, values);
			})
			
});
window.onload = function() {
	//alert('ok')
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getDeviceIP";
	// var getSource = 'getUsernameForReport';

	$.ajax({
		url : serviceUrl,
		type : 'POST',
		dataType : 'json'

	}).done(function(data) {
		// alert("User NAme: " + data)
		var d = data;
		$("#ip_addresshidden1").val(d);

	});
//	var l = window.location;
//
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/dashboard/dashboardgetactionname";
//	// var getSource = 'getUsernameForReport';
//
//	$
//			.ajax({
//				url : serviceUrl,
//				type : 'POST',
//				dataType : 'json'
//
//			})
//			.done(
//					function(data) {
//						// alert("User NAme: " + data)
//						var d = data;
//						// $("#ip_addresshidden1").val(d);
//
//						var d = data;
//						// alert(d);
//						var length = d.length;
//
//						var html = '<select id="eventName" tabindex="2"  class="form-control" class="form-group" onchange="JavaScript:sethidden()" style="width:80%;height: 35px;color: white;background-color: #2A3038;border: solid transparent;" data-toogle="tooltip" multiple="multiple"  name="eventName"  >';
//
//						for (var i = 0; i < length; i++) {
//							html += '<option value="' + d[i] + '">' + d[i]
//									+ '</option>';
//						}
//						document.getElementById("eventNameDiv").innerHTML = html;
//						// multi2();
//
//					});
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geoipmappingdashboard/geoipmappingdashboardlisting";
	// serviceUrl = "getEventData11";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				// processData: false,
				async : true,
				dataType : 'json',
				//data : "ip=" + "all" + "&rule=" + "all"
			})
			.done(
					function(data) {
						
				
						
					//alert(JSON.stringify(data));
					
						function format(data) {
						
							// alert(data)
//							 if(data.value==='mitre'){
//									// alert(data.ID)
//									return '<div class="details-container" style="width:40%" >'
//									+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table ">'
//									+ '<tr>'
//									+ '<td class="title"> ID:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.ID
//									+ '</td >'
////									+ '<p>This IP Address is Private </p>'
//									+'</td>'
//									+ '</tr>' 
//									+ '<tr>'
//									+ '<td class="title">Name:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Name
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Data_Source:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Data_Source
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Platforms</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Platforms
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Detection:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Detection
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<tr>'
//									+ '<td class="title">Description:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Description
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Tactic:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Tactic
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title">Defense_Bypassed:</td>'
//									+ '<td class="text-wrap width-100">'
//									+ data.Defense_Bypassed
//									+ '</td>'
//									+ '</tr>'
//									+ '</table>'
//									+ '</div>';
//								}
//							 if(data.domain_ip===undefined){
//								return '<div class="details-container" style="width:40%" >'
//								+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table ">'
//								+ '<tr>'
//								+ '<td class="title" style="border-right:none"> Message:</td>'
//								+ '<td class="text-wrap width-100" style="border-right:none">'
//								+ data.msg
//								+ '</td >'
////								+ '<p>This IP Address is Private </p>'
//								+'</td>'
//								+ '</tr>' + '</table>'
//								+ '</div>';
//							}
//							else{
//							return '<div class="details-container" style="width: 40%">'
//									+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table">'
//									+ '<tr>'
//									+ '<td class="title" style="border-right:none">Domain IP:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_ip
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title" style="border-right:none">Domain Name:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_isp
//									+ '</td>'
//									+
//
//									'</tr>'
//									+ '<tr>'
//									+ '<td class="title" style="border-right:none">Domain Org:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_org
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title"style="border-right:none"> Domain Country:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_country
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title" style="border-right:none">Domain City:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_city
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td style="border-right:none"class="title">Domain As:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_as
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<tr>'
//									+ '<td class="title" style="border-right:none">Domain Longitute:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_lon
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title" style="border-right:none">Domain Latitute:</td>'
//									+ '<td style="border-right:none">'
//									+ data.domain_lat
//									+ '</td>'
//									+ '</tr>'
//									+ '<tr>'
//									+ '<td class="title" style="border-right:none">Message:</td>'
//									+ '<td  class="text-wrap width-100" style="border-right:none">'
//									+ data.msg
//									+ '</td>'
//									+ '</tr>'
//									+ '</table>' + '</div>';
//							}
							return '<div class="details-container" >'
							+ '<table cellpadding="5" cellspacing="0" border="0" class="details-table">'
//							+ '<tr>'
//							+ '<td class="title"  style="border-right:none">Domain IP:</td>'
//							+ '<td  style="border-right:none">'
//							+ data.domain_ip
//							+ '</td>'
//							+ '</tr>'
//							+ '<tr>'
//							+ '<td class="title"  style="border-right:none">Domain Name:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_isp
//							+ '</td>'
//							+
//
//							'</tr>'
//							+ '<tr>'
//							+ '<td class="title" style="border-right:none">Domain Org:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_org
//							+ '</td>'
//							+ '</tr>'
//							+ '<tr>'
//							+ '<td class="title" style="border-right:none"> Domain Country:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_country
//							+ '</td>'
//							+ '</tr>'
//							+ '<tr>'
//							+ '<td class="title" style="border-right:none">Domain City:</td>'
//							+ '<td style="border-right:none">'
//							+ data.domain_city
//							+ '</td>'
//							+ '</tr>'
							+ '<tr>'
							+ '<td class="title" style="border-right:none">Log Source:</td>'
							+ '<td style="border-right:none">'
							+ data.ip
							+ '</td>'
							+ '</tr>'
							+ '<tr>'
							+ '<tr>'
							+ '<td class="title" style="border-right:none">Device Type:</td>'
							+ '<td style="border-right:none">'
							+ data.device
							+ '</td>'
							+ '</tr>'
							+ '<tr>'
							+ '<td class="title"style="border-right:none">Branch Name:</td>'
							+ '<td style="border-right:none">'
							+ data.branch
							+ '</td>'
							+ '</tr>'
							+ '<tr>'
							+ '<td class="title" style="border-right:none">Message:</td>'
							+ '<td class="text-wrap width-100" style="border-right:none">'
							+ data.msg
							+ '</td>'
							+ '</tr>'
							+ '</table>' + '</div>';
						}
						;
						var a = $("#windowsAllDetails1").DataTable({
							// "processing": true,
							// "serverSide": true,
							// "ajax": "scripts/ids-objects.php",
							// "columns": [
							// {
							// "class": "details-control",
							// "orderable": false,
							// "data": null,
							// "defaultContent": ""
							// },
							// { "data": "first_name" },
							// { "data": "last_name" },
							// { "data": "email" },
							//									          
							// ],
							columns : [ {
								className : 'details-control',
								defaultContent : '',
								data : null,
								orderable : false
							}, 
							{
								data : 'action',
								title:'Action'
							},
							{
								data : 'date',
									title:'Date & Time'
							},
							{
								data : 'rule',
								title:'Rule'
							},
							{
								data : 'sourceip',
								title:'Source IP'
							}, 
							 {
								data : 'destionip',
				                title:'Destination'
							},
							 {data : 'level',
								 render: function(data, type, row, meta) {
									 
//					                    var num = "100%";
//					                    var result="style='width: 100%' ";
//					                 
//					                   
//					                     var   color="class='progress-bar progress-bar-danger'";
					                  //alert(data)
					                   
									 var per=data+"%"; 
					                	 if(data>71){
					                		
					                		 
					                	
					                    return type === 'display' ?
					                     //   '<progress class="progress-bar-danger" style="width: 100%;height: 20px;color:red"  value="' +90+'" max="100"></progress>' 
					                    //		  "<div class='progress progress-small'>" 
					                    		
					                    	
					                    		
					                 '<div class="progress">'+
					                    		   '<div class="progress-bar bg-danger" role="progressbar" style="width: '+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
					                    		   '</div>'
					                    		
					                        :
					                        	data;
					                    
					                	 }
					                	 else if(data>56 &&data<71){
					                		 
					                		 return type === 'display' ?
							                		 '<div class="progress">'+
						                    		   '<div class="progress-bar bg-info" role="progressbar" style="width:'+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
						                    		   '</div>'
						                    		
						                        :
						                        	data;
					                	 }
					                	 else{
					                		 //alert(false)
					                		 return type === 'display' ?
					                		 '<div class="progress">'+
				                    		   '<div class="progress-bar bg-warning" role="progressbar" style="width:'+per+'" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'+
				                    		   '</div>'
				                    		
				                        :
				                        	data;
					                	 }
					                } ,
					                title:'Magnitude'
							 },
						
							  {
								data : 'param',
				                title:'Param'
							}, {
								data : 'value',
				                title:'Value'
							}, {
								data : 'count',
				                title:'Count'
							}, 
							{
								data : 'ip',
								title:'Log Source'
							}, 
							{
								data : 'device',
								title:'Device Type'
							}, 
							{
								data : 'branch',
								title:'Branch Name'
							}, 
							{
								data : 'msg',
								title:'Message'
							},

							],
							"order" : [ [2, "desc" ] ],
							lengthChange : !1,
							pageLength : 10,
							lengthChange : false,
							lengthMenu : [ [ 10, 50, 100, -1 ],
									[ 10, 50, 100, "All" ] ],
							retrieve : true,
							data : data,
							  scrollX:true,
							//											    
							// pagingType : 'full_numbers',
							// lengthChange : !1,
							// pageLength : 10,
							// lengthChange : false,
							// lengthMenu : [ [ 10, 50, 100, -1 ],
							// [ 10, 50, 100, "All" ] ],
							// retrieve : true,
							// dom : 'Blfrtip',
							// Localization
//							 'rowCallback' : function(row, data,
//							 index) {
//									//alert(JSON.stringify(data.level));
//							 if (data.level == 'true') {
//							 $(row).css('color', 'red')
//							 } else {
//							 $(row)
//							 .css('color',
//							 'white')
//							 }
//							 },
							 columnDefs : [
								 { "width": 20, "targets":0,
										
								 },
								 {
									 "targets" : [10,11,12,13],
									 "visible" : false,
									 "searchable" : false,
									 },
								 {
								 "targets" : [ 0, 1, 2,
								 3, 4, 5, 6, 9
								 ],
								 "visible" : true,
								 render : function(data,
								 type, row) {
								
								 return (data == 'NA' || data == 'na') ? '-'
								 : data
								 },
								
								 },
								
								 {
								
								 "targets" : [7,8],
							
								 "render" : function(
								 data, type,
								 full, meta) {
									// alert(data)
								 if (data == 'NA'
								 || data== 'na') {
								 return '-';
								 } else {
								 return "<div class='text-wrap width-100'>"
								 + data
								 + "</div>";
								 }
								 },
								
								 }, ],
							language : {

								
								search : 'Search:',
							
							},
							 dom : 'Blfrtip',
							  buttons: [
						            {
						                extend: 'excelHtml5',
						                title: 'All Geolocation Events Report',
						                className: 'btn btn-primary m-t-10',
										exportOptions : {
									columns :[10,11,12,2,3,4,5,7,8,9,13],
						            }

						            },
						            {
						                extend: 'pdfHtml5',
						                title: 'All Geolocation Events Report',
						                pageSize : 'A0',
						                className: 'btn btn-primary m-t-10',
//										orientation : 'landscape',
						                	exportOptions : {
												columns :[10,11,12,2,3,4,5,7,8,9,13],
									            }

						            }, {
						                extend: 'copyHtml5',
						                title: 'All Geolocation Events Report',
						                className: 'btn btn-primary m-t-10',	
						                exportOptions : {
											columns :[10,11,12,2,3,4,5,7,8,9,13],
							            }

						            }, {
						                extend: 'csvHtml5',
						                title: 'All Geolocation Events Report',
						                className: 'btn btn-primary m-t-10',
						            	exportOptions : {
											columns :[10,11,12,2,3,4,5,7,8,9,13],
								            }

						            },
						         
						          
						        ],
						});

						$('#windowsAllDetails1 tbody').on(
								'click',
								'td.details-control',
								function() {
									// alert('ok')

									var tr = $(this).closest('tr');

									// alert(JSON.stringify(tr))
									var row = a.row(tr);
									// alert(row)
									if (row.child.isShown()) {
										tr.next('tr')
												.removeClass('details-row');
										row.child.hide();
										tr.removeClass('shown');
									} else {
										// alert('data')
										row.child(format(row.data())).show();
										tr.next('tr').addClass('details-row');
										tr.addClass('shown');
									}
								});

					
					});
	

}
function suggestiopnDetails(ip11, srip11, threat11, protocol11, srport11, destip11,destport11,param11,sr11) {

	// alert('C:\\program files\\run')
//	 alert(ip11)
//	 alert(srip11)
// alert(threat11)
//	  alert(protocol11)
//	   alert(srport11)
// alert(destip11)
// alert(destport11)
//  alert(escape(param11))
//    alert(sr11)
	document.getElementById('ip_address').innerHTML = $.trim(ip11);
	document.getElementById('srcip').innerHTML = $.trim(srip11);
	document.getElementById('event_threat').innerHTML = $.trim(threat11);
	$("#ip_addresshidden").val(ip11);

	$("#sriphidden").val(srip11);
	$('#protocolhidden').val(protocol11);
	
	$('#event_threathidden').val(threat11);
	$('#porthidden').val(srport11);
	$('#srhidden').val(sr11);
	$('#paramhidden').val(param11);
	$('#destiphidden').val(destip11);
	$('#destporthidden').val(destport11);
	$('#srporthidden').val(srport11);
	//alert($('#event_threathidden').val())
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardgetactionname";
	// var getSource = 'getUsernameForReport';

	$
			.ajax({
				url : serviceUrl,
				type : 'POST',
				dataType : 'json',
				data : "event_threat=" + $('#event_threathidden').val()
				+ "&param=" + $('#paramhidden').val()
				

			})
			.done(
					function(data) {
						 //alert("User NAme: " + data)
						var d = data;
						// $("#ip_addresshidden1").val(d);

						var d = data;
						// alert(d);
						var length = d.length;

						var html = '<select id="eventName" tabindex="2"  class="form-control" class="form-group" onchange="JavaScript:sethidden()" style="width:80%;height: 35px;color: white;background-color: #2A3038;border: solid transparent;" data-toogle="tooltip" multiple="multiple"  name="eventName"  >';

						for (var i = 0; i < length; i++) {
							html += '<option value="' + d[i] + '">' + d[i]
									+ '</option>';
						}
						document.getElementById("eventNameDiv").innerHTML = html;
						// multi2();
						$("#eventName")
						.multiselect(
								{
									buttonWidth : '97%',
									includeSelectAllOption : true,
									enableFiltering : true,
									enableHTML : true,
									templates : {
										// filter: '<li class="multiselect-item
										// multiselect-filter"><div class="input-group
										// mb-3"><div class="input-group-prepend"><span
										// class="input-group-text"><i class="fa
										// fa-search"></i></span></div><input
										// class="form-control multiselect-search"
										// type="text" /></div></li>',
										filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

										filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

									}
								});


					});

	var html = '<select id="eventipaddress" tabindex="2"  class="form-control" class="form-group" onchange="JavaScript:sethidden()" style="width:120%;height: 35px;color: white;background-color: #2A3038;border: solid transparent;" data-toogle="tooltip" multiple="multiple"  name="eventipaddress"  >';

	// +'</option>';
	html += '<option value="local">' + $("#ip_addresshidden").val()
			+ '</option>';
	// html += '<option value="' + $("#ip_addresshidden1").val() + '">All
	// IPAddress</option>';
	// +'</option>';
	html += '<option value="all">All IPAddress</option>';
	+'</option>';
	html += '<option value="grp_1">Group1</option>';
	+'</option>';
	html += '<option value="grp_2">Group2</option>';
	+'</option>';
	html += '<option value="grp_3">Group3</option>';
	+'</option>';

	document.getElementById("event_ipaddressDiv").innerHTML = html;
	// var s=arr[3];

	$("#eventipaddress")
			.multiselect(
					{
						buttonWidth : '97%',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {
							// filter: '<li class="multiselect-item
							// multiselect-filter"><div class="input-group
							// mb-3"><div class="input-group-prepend"><span
							// class="input-group-text"><i class="fa
							// fa-search"></i></span></div><input
							// class="form-control multiselect-search"
							// type="text" /></div></li>',
							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$("#eventName")
			.multiselect(
					{
						buttonWidth : '97%',
						includeSelectAllOption : true,
						enableFiltering : true,
						enableHTML : true,
						templates : {
							// filter: '<li class="multiselect-item
							// multiselect-filter"><div class="input-group
							// mb-3"><div class="input-group-prepend"><span
							// class="input-group-text"><i class="fa
							// fa-search"></i></span></div><input
							// class="form-control multiselect-search"
							// type="text" /></div></li>',
							filter : '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

							filterClearBtn : '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

						}
					});

	$("#modelview").modal("show");

}
$("#add-btn").click(function() {

	var s = $('#eventName').val();

	var s1 = $('#eventName').val().toString().split(",").join("<br />");

	document.getElementById("s1").innerHTML = s1;

}).show();

$("#submitupdate-btn").click(
		function() {
			$('#spinnertest').show();
			// alert($('#ip_addresshidden').val())

			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/dashboard/actionsuggestion";
			// alert(serviceUrl)
			$.ajax(
					{
						type : 'POST',
						url : serviceUrl,
						data : "event_threat=" + $('#event_threathidden').val()
								+ "&event_action=" + $('#eventName').val()
								+ "&ip=" + $('#ip_addresshidden').val()
								+ "&deviceip1=" + $('#iphidden').val()
								+ "&source_ip=" + $('#sriphidden').val()
								+ "&source_port=" + $('#porthidden').val()
								+ "&sr=" + $('#srhidden').val()
					// + "&event_param=" + $('#paramhidden').val()
					// + "&event_value=" + $('#valuehidden').val()
					// +"&msg="+$('#event_msghidden').val()

					}).done(function(data) {
				$('#spinnertest').hide();
				// alert(data === "success")
				if (data === "success") {
					// alert("inside success")
					swal({
						background : '#191c24',
						// title: "Success!",
						text : "Successfully Send!",
						type : "success",
						width : 300,
						// height: 200,
						// showCancelButton: !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
						preConfirm : function() {
							location.reload();
						}
					})

				}

				else {
					// alert("inside error")

					swal({
						// title: "Unsuccessfull Send!",

						background : '#191c24',
						text : "Unsuccessfull Send!",
						type : "error",
						width : 300,

						// showCancelButton: !0,
						confirmButtonClass : "btn btn-danger",
						cancelButtonClass : "btn btn-danger m-l-10",
						confirmButtonText : "OK",
						preConfirm : function() {
							location.reload();

						}
					})

					// swal({
					// background : '#191c24',
					// title : "Error!",
					// text : "Client Not Communicating",
					// type : "fail",
					// width : 300,
					// height : 200,
					// // showCancelButton: !0,
					// confirmButtonClass : "btn btn-danger",
					// cancelButtonClass : "btn btn-danger m-l-10",
					// confirmButtonText : "OK",
					// }).then(function(data) {
					// location.reload();
					// // var l = window.location;
					// // var base_url = l.protocol + "//" + l.host + "/" +
					// // l.pathname.split('/')[1];
					// // window.location.href = base_url +
					// // "/dashboard/eventlisting_rule";
					// });

				}

			});

		}).show();
function viewsourceip(source_ip) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/dashboard/sourcelisting_ip/"
			+ source_ip;
}

function viewRule(rule_name) {
	// alert(rule_name);

	var temp = new Array()
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/viewvalusDetails";
	// var serviceUrl = "viewRuleDetails";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "values=" + rule_name
	}).done(function(data) {
		// alert(data)
		temp = data.toString().split("#,");
		// alert(temp[0])

		document.getElementById('id').innerHTML = $.trim(temp[0]);
		document.getElementById('name').innerHTML = $.trim(temp[1]);
		document.getElementById('datasource').innerHTML = $.trim(temp[2]);
		document.getElementById('platform').innerHTML = $.trim(temp[3]);
		document.getElementById('detection').innerHTML = $.trim(temp[4]);
		document.getElementById('description').innerHTML = $.trim(temp[5]);
		document.getElementById('tatic').innerHTML = $.trim(temp[6]);
		document.getElementById('defension').innerHTML = $.trim(temp[7]);

	});

	$('#modal-viewRule').modal({
		show : true
	});

}

function showactionName5() {
	var eventName = $('#eventName').val();
	// alert(eventName)
	$("#eventNamehidden").val(eventName);
	$('#eventNamehidden').attr('value', abc);

}

function sethidden() {
	var abc = $("#eventipaddress").val();
	$("#iphidden").val(abc);
	$('#iphidden').attr('value', abc);
}


