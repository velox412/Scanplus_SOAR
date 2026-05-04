var dlistpollingHost = "";

 $(document).ready(function() {
            $("#blockButton").click(function() {
                blockIpAddress();
            });
        });
        
           function blockIpAddress() {
            $.ajax({
                type: "POST",
                url: "http://localhost:8080/SecureIT-SIEM/Soar/block-ip",
                success: function(data) {
                    alert(data);
                },
                error: function() {
                    alert("An error occurred while blocking the IP.");
                }
            });
        }
        
        
window.onload = function() {
	$("#modal-loginfomodal").modal("hide");
	getloginuser();
	var rule = $('#rule').val();
	var ip = $('#ip_add').val();
	// alert($('#rule').val())
	var rule = $('#rule').val();
	var ip = $('#ip_add').val();

	if (ip === "all") {
		// alert('if')
		var html2 = '<Center>All Events </Center>';
	}
	// } else {
	// // alert('els')
	//
	// var l = window.location;
	// var base_url = l.protocol + "//" + l.host + "/"
	// + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/ipchartdashboardhrs";
	// // var serviceUrl = "BarChartsWindowEventLog";
	// $.ajax({
	// type : 'POST',
	// url : serviceUrl,
	// dataType : 'json',
	// data : "ip=" + ip + "&rule=" + rule,
	// }).done(
	// function(data) {
	//
	// var date_1 = data[0].Date1;
	// var date_2 = data[1].Date1;
	// var date_3 = data[2].Date1;
	// var date_4 = data[3].Date1;
	// var date_5 = data[4].Date1;
	// var date_6 = data[5].Date1;
	// var date_7 = data[6].Date1;
	// var date_8 = data[7].Date1;
	// var date_9 = data[8].Date1;
	// var date_10 = data[9].Date1;
	// var date_11 = data[10].Date1;
	// var date_12 = data[11].Date1;
	// var date_13 = data[12].Date1;
	// var date_14 = data[13].Date1;
	// var date_15 = data[14].Date1;
	// var date_16 = data[15].Date1;
	// var date_17 = data[16].Date1;
	// var date_18 = data[17].Date1;
	// var date_19 = data[18].Date1;
	// var date_20 = data[19].Date1;
	// var date_21 = data[20].Date1;
	// var date_22 = data[21].Date1;
	// var date_23 = data[22].Date1;
	// var date_24 = data[23].Date1;
	//
	// var eventcount1 = data[0].Count;
	// var eventcount2 = data[1].Count;
	// var eventcount3 = data[2].Count;
	// var eventcount4 = data[3].Count;
	// var eventcount5 = data[4].Count;
	// var eventcount6 = data[5].Count;
	// var eventcount7 = data[6].Count;
	// var eventcount8 = data[7].Count;
	// var eventcount9 = data[8].Count;
	// var eventcount10 = data[9].Count;
	// var eventcount11 = data[10].Count;
	// var eventcount12 = data[11].Count;
	// var eventcount13 = data[12].Count;
	// var eventcount14 = data[13].Count;
	// var eventcount15 = data[14].Count;
	// var eventcount16 = data[15].Count;
	// var eventcount17 = data[16].Count;
	// var eventcount18 = data[17].Count;
	// var eventcount19 = data[18].Count;
	// var eventcount20 = data[19].Count;
	// var eventcount21 = data[20].Count;
	// var eventcount22 = data[21].Count;
	// var eventcount23 = data[22].Count;
	// var eventcount24 = data[23].Count;
	//
	// // alert(eventcount1);
	// var multiAreaData = {
	// labels : [ date_1, date_2, date_3, date_4, date_5,
	// date_6, date_7, date_8, date_9, date_10,
	// date_11, date_12, date_13, date_14, date_15,
	// date_16, date_17, date_18, date_19, date_20,
	// date_21, date_22, date_23, date_24 ],
	// datasets : [ {
	// label : 'Total Events',
	// data : [ eventcount1, eventcount2, eventcount3,
	// eventcount4, eventcount5, eventcount6,
	// eventcount7, eventcount8, eventcount9,
	// eventcount10, eventcount11, eventcount12,
	// eventcount13, eventcount14, eventcount15,
	// eventcount16, eventcount17, eventcount18,
	// eventcount19, eventcount20, eventcount21,
	// eventcount22, eventcount23, eventcount24 ],
	// backgroundColor : [ 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)'
	// // 'rgba(255, 99, 132, 0.2)'
	//
	// ],
	// borderColor : [ 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)',
	// 'rgba(20,163,127,0.4)' ],
	// borderWidth : 1,
	// fill : false
	//
	// } ]
	// };
	//
	// var multiAreaOptions = {
	// legend : {
	// // legendTemplate: "<ul
	// // class=\"<%=name.toLowerCase()%>-legend\"><% for
	// // (var
	// // i=0; i<segments.length; i++){%><li><span
	// //
	// style=\"background-color:<%=segments[i].fillColor%>\"></span><%if(segments[i].label){%><%=segments[i].label%><%}%></li><%}%></ul>",
	//
	// display : true,
	// position : "right",
	// labels : {
	// fontColor : "white",
	// fontSize : 12,
	// usePointStyle : true,
	// boxWidth : 6,
	//
	// },
	// },
	// plugins : {
	// filler : {
	// propagate : true
	// }
	// },
	// scales : {
	// yAxes : [ {
	// gridLines : {
	// color : "rgba(204, 204, 204,0.1)"
	// }
	// } ],
	// xAxes : [ {
	// gridLines : {
	// color : "rgba(204, 204, 204,0.1)"
	// }
	// } ]
	// }
	// // legend: {
	// // // legendTemplate: "<ul
	// // class=\"<%=name.toLowerCase()%>-legend\"><% for (var i=0;
	// // i<segments.length; i++){%><li><span
	// //
	// style=\"background-color:<%=segments[i].fillColor%>\"></span><%if(segments[i].label){%><%=segments[i].label%><%}%></li><%}%></ul>",
	// //
	// // display: true,
	// // position: "right",
	// // labels: {
	// // fontColor: "white",
	// // fontSize: 8,
	// // usePointStyle:true,
	// // boxWidth: 7,
	// //
	// // },
	// // },
	// // plugins: {
	// // filler: {
	// // propagate: true
	// // }
	// // },
	// // elements: {
	// // point: {
	// // radius: 0
	// // }
	// // },
	// // scales: {
	// // xAxes: [{
	// // gridLines: {
	// //
	// // color : "rgba(204, 204, 204,0.1)"
	// // }
	// // }],
	// // yAxes: [{
	// // gridLines: {
	// // color : "rgba(204, 204, 204,0.1)"
	// // }
	// // }]
	// // }
	//
	// }
	// if ($("#lineChartsourceiphrs").length) {
	// var multiAreaCanvas = $("#lineChartsourceiphrs").get(0)
	// .getContext("2d");
	// var multiAreaChart = new Chart(multiAreaCanvas, {
	// type : 'bar',
	// data : multiAreaData,
	// options : multiAreaOptions
	// });
	// }
	// });
	//
	// var l = window.location;
	//
	// var base_url = l.protocol + "//" + l.host + "/"
	// + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/dashboardipdetails";
	// // var getSource = 'getUsernameForReport';
	//
	// $.ajax({
	// url : serviceUrl,
	// type : 'POST',
	// dataType : 'json',
	// data : "ip=" + ip
	//
	// }).done(function(data) {
	// // alert("User NAme: " + JSON.stringify(data))
	// // alert(data[0].domain_ip)
	// // document.getElementById("domain_ip").innerHTML =
	// // data[0].domain_ip;
	// document.getElementById("ipaddress").innerHTML = data[0].ip;
	// document.getElementById("device_type").innerHTML = data[0].device;
	// document.getElementById("branch_name").innerHTML = data[0].branch;
	// document.getElementById("city").innerHTML = data[0].city;
	// document.getElementById("region").innerHTML = data[0].region;
	// document.getElementById("cust").innerHTML = data[0].cust;
	// document.getElementById("subcust").innerHTML = data[0].subcust;
	//
	// });
	//
	// // alert(ip==="")
	// // alert(rule)
	// if (ip === "") {
	// var html2 = '<Center>Events Of ' + rule + '</Center>';
	// $('#ipwisedata').hide();
	//
	// } else {
	//
	// var html = '<Center>Details of Hosts </Center>';
	// var html2 = '<Center>Event of Hosts- ' + ip + '</Center>';
	// var html1 = '<Center>24 Hrs Event Summary- ' + ip + '</Center>';
	// // document.getElementById("details").innerHTML = html;
	// document.getElementById("detailschartHead2").innerHTML = html;
	// document.getElementById("detailschartHead1").innerHTML = html1;
	// document.getElementById("detailsHead").innerHTML = html2;
	// $('#ipwisedata').show();
	//
	// }
	// }
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/getDeviceIP";
	// var getSource = 'getUsernameForReport';

	$.ajax({
		url: serviceUrl,
		type: 'POST',
		dataType: 'json'

	}).done(function(data) {
		// alert("User NAme: " + data)
		var d = data;
		$("#ip_addresshidden1").val(d);

	});

	// var html = '<font style="font-size: 13px"> All Device Event
	// Dashboard</font>';
	// document.getElementById("b1").innerHTML = html;
	// var rule = $('#rule').val();
	// var ip = $('#ip_add').val();
	// alert(rule)
	// alert(ip)

	document.getElementById("detailsHead").innerHTML = html2;

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardlisting2";

	// serviceUrl = "getEventData11";
	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		async: true,
		dataType: 'json',
		data: "ip=" + "all",
	}).done(function(data) {
		// alert(JSON.stringify(data))
		// console.log(JSON.stringify(data));

		// document.getElementById("ipaddress").innerHTML =
		// data[0]['ip'];
		// document.getElementById("device_type").innerHTML
		// =
		// data[0]['device'];
		// document.getElementById("branch_name").innerHTML
		// =
		// data[0]['branch'];

		// alert(JSON.stringify(data[0]['ip']));
		alert_data(data);
		// function format(data) {
		//
		// if (data.ioc !== 'NA') {
		// return '<div class="details-container" >'
		// + '<table cellpadding="5" cellspacing="0" border="0"
		// class="details-table">'
		//
		// + '<tr>'
		// + '<td class="title" style="border-right:none">Log Source:</td>'
		// + '<td style="border-right:none">'
		// + data.ip
		// + '</td>'
		// + '</tr>'
		// + '<tr>'
		// + '<tr>'
		// + '<td class="title" style="border-right:none">Device Type:</td>'
		// + '<td style="border-right:none">'
		// + data.device
		// + '</td>'
		// + '</tr>'
		// + '<tr>'
		// + '<td class="title"style="border-right:none">Branch Name:</td>'
		// + '<td style="border-right:none">'
		// + data.branch
		// + '</td>'
		// + '</tr>'
		// + '<tr>'
		// + '<td class="title" style="border-right:none">Message:</td>'
		// + '<td class="text-wrap width-100" style="border-right:none">'
		// + data.msg
		// + '</td>'
		// + '</tr>'
		//
		// + '<tr>'
		// + '<td class="title" style="border-right:none">IOC:</td>'
		// + '<td class="text-wrap width-100" style="border-right:none">'
		// + data.ioc + '</td>' + '</tr>'
		//
		// + '</table>' + '</div>';
		// }
		// // // alert(data)
		// //
		// else {
		// return '<div class="details-container" >'
		// + '<table cellpadding="5" cellspacing="0" border="0"
		// class="details-table">'
		//
		// + '<tr>'
		// + '<td class="title" style="border-right:none">Log Source:</td>'
		// + '<td style="border-right:none">'
		// + data.ip
		// + '</td>'
		// + '</tr>'
		// + '<tr>'
		// + '<tr>'
		// + '<td class="title" style="border-right:none">Device Type:</td>'
		// + '<td style="border-right:none">'
		// + data.device
		// + '</td>'
		// + '</tr>'
		// + '<tr>'
		// + '<td class="title"style="border-right:none">Branch Name:</td>'
		// + '<td style="border-right:none">'
		// + data.branch
		// + '</td>'
		// + '</tr>'
		// + '<tr>'
		// + '<td class="title" style="border-right:none">Message:</td>'
		// + '<td class="text-wrap width-100" style="border-right:none">'
		// + data.msg + '</td>' + '</tr>'
		//
		// + '</table>' + '</div>';
		// }
		// }
		// ;
		// var a = $("#windowsAllDetails1")
		// .DataTable(
		// {
		//
		// columns : [
		// {
		// className : 'details-control',
		// defaultContent : '',
		// data : null,
		// orderable : false
		// },
		// {
		// data : 'action',
		// title : 'Action'
		// },
		// {
		// data : 'date',
		// title : 'Date & Time'
		// },
		// {
		// data : 'rule',
		// title : 'Rule'
		// },
		// {
		// data : 'sourceip',
		// title : 'Source IP'
		// },
		// {
		// data : 'destionip',
		// title : 'Destination'
		// },
		// {
		// data : 'level',
		// render : function(data,
		// type, row, meta) {
		//
		// // var num =
		// // "100%";
		// // var
		// // result="style='width:
		// // 100%' ";
		// //
		// //
		// // var
		// // color="class='progress-bar
		// // progress-bar-danger'";
		// // alert(data)
		//
		// var per = data
		// + "%";
		// if (data > 71) {
		//
		// return type === 'display' ?
		// // '<progress
		// // class="progress-bar-danger"
		// // style="width:
		// // 100%;height:
		// // 20px;color:red"
		// // value="'
		// // +90+'"
		// // max="100"></progress>'
		// // "<div
		// // class='progress
		// // progress-small'>"
		//
		// '<div class="progress">'
		// + '<div class="progress-bar bg-danger" role="progressbar"
		// style="width: '
		// + per
		// + '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
		// + '</div>'
		//
		// : data;
		//
		// } else if (data > 56
		// && data < 71) {
		//
		// return type === 'display' ? '<div class="progress">'
		// + '<div class="progress-bar bg-info" role="progressbar"
		// style="width:'
		// + per
		// + '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
		// + '</div>'
		//
		// : data;
		// } else {
		// // alert(false)
		// return type === 'display' ? '<div class="progress">'
		// + '<div class="progress-bar bg-warning" role="progressbar"
		// style="width:'
		// + per
		// + '" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>'
		// + '</div>'
		//
		// : data;
		// }
		// },
		// title : 'Magnitude'
		// },
		//
		// {
		// data : 'param',
		// title : 'Param'
		// }, {
		// data : 'value',
		// title : 'Value'
		// }, {
		// data : 'count',
		// title : 'Count'
		// },
		//
		// {
		// data : 'ip',
		// title : 'Log Source'
		// }, {
		// data : 'device',
		// title : 'Device Type'
		// }, {
		// data : 'branch',
		// title : 'Branch Name'
		// }, {
		// data : 'msg',
		// title : 'Message'
		// }, ],
		// "order" : [ [ 1, "desc" ] ],
		// lengthChange : !1,
		// pageLength : 10,
		// lengthChange : false,
		// lengthMenu : [ [ 10, 50, 100, -1 ],
		// [ 10, 50, 100, "All" ] ],
		// retrieve : true,
		// dom : 'Blfrtip',
		// scrollX : true,
		// data : data,
		// fixedColumns : true,
		// columnDefs : [
		// {
		// "width" : 30,
		// "targets" : 0
		// },
		// {
		// "targets" : [ 10, 11,
		// 12, 13 ],
		// "visible" : false,
		// "searchable" : false,
		// },
		// {
		// "targets" : [ 0, 1, 2,
		// 3, 4, 5, 6 ],
		// "visible" : true,
		// render : function(data,
		// type, row) {
		//
		// return (data == 'NA' || data == 'na') ? '-'
		// : data
		// },
		//
		// },
		//
		// {
		//
		// "targets" : [ 7, 8 ],
		//
		// "render" : function(
		// data, type,
		// full, meta) {
		// // alert(data)
		// if (data == 'NA'
		// || data == 'na') {
		// return '-';
		// } else {
		// return "<div class='text-wrap width-100'>"
		// + data
		// + "</div>";
		// }
		// },
		//
		// }, ],
		// buttons : [
		// {
		// extend : 'excelHtml5',
		// title : 'Event Summary Report',
		// className : 'btn btn-primary m-t-10',
		// exportOptions : {
		// columns : [ 10, 11,
		// 12, 2, 3,
		// 4, 5, 7, 8,
		// 9, 13 ],
		// }
		//
		// },
		// {
		// extend : 'pdfHtml5',
		// title : 'Event Summary Report',
		// pageSize : 'A0',
		// className : 'btn btn-primary m-t-10',
		// // orientation :
		// // 'landscape',
		// exportOptions : {
		// columns : [ 10, 11,
		// 12, 2, 3,
		// 4, 5, 7, 8,
		// 9, 13 ],
		// }
		//
		// },
		// {
		// extend : 'copyHtml5',
		// title : 'Event Summary Report',
		// className : 'btn btn-primary m-t-10',
		// exportOptions : {
		// columns : [ 10, 11,
		// 12, 2, 3,
		// 4, 5, 7, 8,
		// 9, 13 ],
		// }
		//
		// },
		// {
		// extend : 'csvHtml5',
		// title : 'Event Summary Report',
		// className : 'btn btn-primary m-t-10',
		// exportOptions : {
		// columns : [ 10, 11,
		// 12, 2, 3,
		// 4, 5, 7, 8,
		// 9, 13 ],
		// }
		//
		// },
		//
		// ],
		// language : {
		//
		// search : 'Search:',
		//
		// },
		//
		// });

		// $('#windowsAllDetails1 tbody').on(
		// 'click',
		// 'td.details-control',
		// function() {
		// // alert('ok')
		//
		// var tr = $(this).closest('tr');
		//
		// // alert(JSON.stringify(tr))
		// var row = a.row(tr);
		// // alert(row)
		// if (row.child.isShown()) {
		// tr.next('tr')
		// .removeClass('details-row');
		// row.child.hide();
		// tr.removeClass('shown');
		// } else {
		// // alert('data')
		// row.child(format(row.data())).show();
		// tr.next('tr').addClass('details-row');
		// tr.addClass('shown');
		// }
		//
		// });

	})

	$('.timepicker12').timepicker({
		use24hours: true,
		showMeridian: false,
		timeFormat: "HH:mm",
		language: 'en',
		weekStart: 1,
		todayBtn: 0,
		autoclose: 1,
		todayHighlight: 1,
		startView: 1,
		minView: 0,
		maxView: 1,
		forceParse: 0
	});

}

function suggestiopnDetails(ip11, srip11, threat11, protocol11, srport11,
	destip11, destport11, param11, sr11) {

	// alert('C:\\program files\\run')
	// alert(ip11)
	// alert(srip11)
	// alert(threat11)
	// alert(protocol11)
	// alert(srport11)
	// alert(destip11)
	// alert(destport11)
	// alert(escape(param11))
	// alert(sr11)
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
	// alert($('#event_threathidden').val())
	var l = window.location;

	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardgetactionname";
	// var getSource = 'getUsernameForReport';

	$
		.ajax(
			{
				url: serviceUrl,
				type: 'POST',
				dataType: 'json',
				data: "event_threat=" + $('#event_threathidden').val()
					+ "&param=" + $('#paramhidden').val()

			})
		.done(
			function(data) {
				// alert("User NAme: " + data)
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
							buttonWidth: '97%',
							includeSelectAllOption: true,
							enableFiltering: true,
							enableHTML: true,
							templates: {
								// filter: '<li
								// class="multiselect-item
								// multiselect-filter"><div
								// class="input-group
								// mb-3"><div
								// class="input-group-prepend"><span
								// class="input-group-text"><i
								// class="fa
								// fa-search"></i></span></div><input
								// class="form-control
								// multiselect-search"
								// type="text" /></div></li>',
								filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

								filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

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
				buttonWidth: '97%',
				includeSelectAllOption: true,
				enableFiltering: true,
				enableHTML: true,
				templates: {
					// filter: '<li class="multiselect-item
					// multiselect-filter"><div class="input-group
					// mb-3"><div class="input-group-prepend"><span
					// class="input-group-text"><i class="fa
					// fa-search"></i></span></div><input
					// class="form-control multiselect-search"
					// type="text" /></div></li>',
					filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

					filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

				}
			});

	$("#eventName")
		.multiselect(
			{
				buttonWidth: '97%',
				includeSelectAllOption: true,
				enableFiltering: true,
				enableHTML: true,
				templates: {
					// filter: '<li class="multiselect-item
					// multiselect-filter"><div class="input-group
					// mb-3"><div class="input-group-prepend"><span
					// class="input-group-text"><i class="fa
					// fa-search"></i></span></div><input
					// class="form-control multiselect-search"
					// type="text" /></div></li>',
					filter: '<li class="multiselect-item multiselect-filter"><div class="input-group mb-3"><input class="form-control multiselect-search" type="text" /></div></li>',

					filterClearBtn: '<span class="input-group-btn"><button class="btn btn-default multiselect-clear-filter" type="button"><i class="fa fa-eraser"></i></button></span>'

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
				type: 'POST',
				url: serviceUrl,
				data: "event_threat=" + $('#event_threathidden').val()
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
						background: '#191c24',
						// title: "Success!",
						text: "Successfully Send!",
						type: "success",
						width: 300,
						// height: 200,
						// showCancelButton: !0,
						confirmButtonClass: "btn btn-danger",
						cancelButtonClass: "btn btn-danger m-l-10",
						confirmButtonText: "OK",
						preConfirm: function() {
							location.reload();
						}
					})

				}

				else {
					// alert("inside error")

					swal({
						// title: "Unsuccessfull Send!",

						background: '#191c24',
						text: "Unsuccessfull Send!",
						type: "error",
						width: 300,

						// showCancelButton: !0,
						confirmButtonClass: "btn btn-danger",
						cancelButtonClass: "btn btn-danger m-l-10",
						confirmButtonText: "OK",
						preConfirm: function() {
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
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: "values=" + rule_name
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
		show: true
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

// function getsourceport(value) {
// // alert(value)
// if (value === "custom") {
// $('#custom_source_portval').val('');
// document.getElementById('custom_source_portval').removeAttribute(
// 'disabled');
// } else if (value === "any") {
// $('#custom_source_portval').val('');
// // $('#custom_source_portval').val($('#porthidden').val())
// document.getElementById("custom_source_portval").setAttribute(
// "disabled", false);
// } else {
// $('#custom_source_portval').val('');
// $('#custom_source_portval').val($('#porthidden').val())
// document.getElementById("custom_source_portval").setAttribute(
// "disabled", false);
// }
// }

// function getsourceipp(value) {
// // alert(value)
// if (value === "custom") {
// $('#custom_source_ipval').val('');
// document.getElementById('custom_source_ipval').removeAttribute(
// 'disabled');
// } else if (value === "any") {
// $('#custom_source_ipval').val('');
// document.getElementById("custom_source_ipval").setAttribute("disabled",
// false);
// } else {
// // $('#custom_source_ipval').val('');
// $('#custom_source_ipval').val($('#sriphidden').val())
// document.getElementById("custom_source_ipval").setAttribute("disabled",
// false);
// }
// }
let perticular_count = 20;
let start_count = 0;
let length = 0;

function alert_data(data) {

	//console.log("Dataaa listtt :::::>>>>" + JSON.stringify(data));

	length = data.length;
	// console.log("Dataaa length :::::>>>>" + JSON.stringify(length));//184
	let math;
	let math1;
	let j;
	let L;
	let nummm = 0;
	let magnitude;
	var html;
	var finalhtml = "";
	let count_mag = 0;

	// for (let k = 0; k < length; k++) {
	//
	// math1 = data[k].level;
	// L = math1 / 100 * 8;
	// magnitude = Math.round(L);
	//
	// if (magnitude == "0" || magnitude == "1" || magnitude == "2") {
	//
	// nummm = nummm + 1;
	//
	// }
	//
	// }

	if (perticular_count > length) {

		perticular_count = length;

	}
	// console.log("starttt ::: " + start_count + " end point ::: "+
	// perticular_count);
	// alert("start_count "+start_count); //0
	// alert("perticular_count "+perticular_count);

	for (let i = start_count; i < perticular_count; i++) {

		//	console.log("i  :::::>>>>" +i);
		var param = data[i].param;
		var ip = data[i].ip;
		var count = data[i].count;
		var date = data[i].date;
		var rule = data[i].rule;
		var sourceip = data[i].sourceip;
		var destionip = data[i].destionip;
		var action = data[i].action;
		var sr_no = data[i].Sr_no;
		var device = data[i].device;
		var branch = data[i].branch;
		var msg = data[i].msg;

		var level = data[i].level;
		var value = data[i].value;
		var count = data[i].count;
		var Sr_no = data[i].Sr_no;
		// console.log("srrr noo :::::>>>>" + sr_no);

		math = data[i].level;
		// console.log("math:: "+math); //37
		j = math / 100 * 8;
		// console.log("j:: "+j); //2.96
		magnitude = Math.round(j);// 3
		//console.log("magnitude:: "+magnitude); //3

		// if (magnitude == "0") {
		//
		// perticular_count = perticular_count + 1;
		// count_mag = count_mag + 1;
		//
		// }
		// if (magnitude == "1" || magnitude == "2") {
		//
		// perticular_count = perticular_count + 1;
		// count_mag = count_mag + 1;
		//
		// }
		// if (perticular_count > length) {
		//
		// perticular_count = length;
		//
		// }
		//if (magnitude == "1" || magnitude == "2") {
		if (magnitude == "0" || magnitude == "1" || magnitude == "2") {

			html = '<div class="col-md-3" id="' + sr_no + '">';
			html += '<div class="card" style="width: 106%;height: 324px;">';
			html += '<div class="card-header" style="height: 41px; background: linear-gradient(90deg,#f5700c,#fb9600);">';

			html += '<span class="pull-left clickable"><a data-target="#modal-loginfomodal" data-toggle="modal" onclick="loginfomodal('
				+ sr_no
				+ ')"><i class="fa fa-info-circle" aria-hidden="true"></i></a></span>';
			html += '<span class="pull-right clickable" data-effect="fadeOut"><a onclick="closethiscard('
				+ sr_no + ')"><i class="fa fa-times"></i></a></span>';

			html += '<center>';
			html += '</center>';
			html += '</div>';
			html += '<div class="card-body" style="padding: 8%; color: white;">';
			html += '<div class="row">';
			html += '<div class="col-md-3">';
			html += '<h1>' + magnitude
				+ '</h1 style="font-size: 14px;">Level</div>';
			html += '<div class="col-8">';
			html += '<span style="font-size: 20px;color: #ff9617;">Rule :  </span><span style="font-size: 18px;color: darkorange;">'
				+ rule + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Log Source  = </span><span style="font-size: 12px;">'
				+ ip + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Source ip = </span><span style="font-size: 12px;">'
				+ sourceip + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Destination Ip = </span><span style="font-size: 12px;">'
				+ destionip
				+ '</span><br><span style="font-size: 12px;font-weight: bold;">Parameter = </span><span style="font-size: 12px;">'
				+ param + '</span>';
			html += '</div>';
			html += '</div>';
			html += '</div>';
			html += '<div class="card-footer" style="height: 47px;padding: 10px;">';
			/*
			 * html += '<a href="#" class="btn btn-primary"
			 * style="background-color: #54c062b5; border: none;"
			 * onclick="addtocase(\'' + rule + '\')">Add to instance</a>&nbsp;<a
			 * href="#" style="font-size: 13px;" onclick="SmartAction(\'' + rule +
			 * '\',\'' + sr_no + '\')">Smart Action</a>';
			 */
			html += '<a href="#" class="btn btn-primary" style="background-color: #54c062b5; border: none;" onclick="addtocase(\''
				+ rule + '\',\'' + param + '\')">Add to instance</a>&nbsp;<a href="#" style="font-size: 13px;" onclick="SmartAction(\''
				+ rule + '\',\'' + sr_no + '\')"></a>';
			html += '<a class="btn btn-primary" style="background-color: #54c062b5; border: none;margin-left: 38px;" onclick="viewplaybooks(\''
				+ rule + '\',\'' + param + '\')">View Playbook</a>';
			html += '</div>';

			html += '</div>';
			html += '</div>';

			finalhtml += html;
		}

		if (magnitude == "5" || magnitude == "6" || magnitude == "4"
			|| magnitude == "3") {

			html = '<div class="col-md-3" id="' + sr_no + '">';
			html += '<div class="card" style="width: 106%;height: 324px;">';
			html += '<div class="card-header" style="height: 41px; background: linear-gradient(90deg,#f5700c,#fb9600);">';
			html += '<span class="pull-left clickable"><a  data-target="#modal-loginfomodal" data-toggle="modal" onclick="loginfomodal('
				+ sr_no
				+ ')"><i class="fa fa-info-circle" aria-hidden="true"></i></a></span>';
			html += '<span class="pull-right clickable" data-effect="fadeOut"><a onclick="closethiscard('
				+ sr_no + ')"><i class="fa fa-times"></i></a></span>';

			html += '<center>';
			html += '</center>';
			html += '</div>';
			html += '<div class="card-body" style="padding: 8%; color: white;">';
			html += '<div class="row">';
			html += '<div class="col-md-3">';
			html += '<h1>' + magnitude
				+ '</h1 style="font-size: 14px;">Level</div>';
			html += '<div class="col-8">';
			html += '<span style="font-size: 20px;color: #ff9617;">Rule :  </span><span style="font-size: 18px;color: darkorange;">'
				+ rule + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Log Source  = </span><span style="font-size: 12px;">'
				+ ip + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Source ip = </span><span style="font-size: 12px;">'
				+ sourceip + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Destination Ip = </span><span style="font-size: 12px;">'
				+ destionip
				+ '</span><br><span style="font-size: 12px;font-weight: bold;">Parameter = </span><span style="font-size: 12px;">'
				+ param + '</span>';
			html += '</div>';
			html += '</div>';
			html += '</div>';
			html += '<div class="card-footer" style="height: 47px;padding: 10px;">';
			/*
			 * html += '<a href="#" class="btn btn-primary"
			 * style="background-color: #54c062b5; border: none;"
			 * onclick="addtocase(\'' + rule + '\')">Add to instance</a>&nbsp;<a
			 * href="#" style="font-size: 13px;" onclick="SmartAction(\'' + rule +
			 * '\',\'' + sr_no + '\')">Smart Action</a>';
			 */
			html += '<a href="#" class="btn btn-primary" style="background-color: #54c062b5; border: none;" onclick="addtocase(\''
				+ rule + '\',\'' + param + '\')">Add to instance</a>&nbsp;<a href="#" style="font-size: 13px;" onclick="SmartAction(\''
				+ rule + '\',\'' + sr_no + '\')"></a>';
			html += '<a class="btn btn-primary" style="background-color: #54c062b5; border: none;margin-left: 38px;" onclick="viewplaybooks(\''
				+ rule + '\',\'' + param + '\')">View Playbook</a>';
			html += '</div>';

			html += '</div>';
			html += '</div>';

			finalhtml += html;
		}

		if (magnitude == "7" || magnitude == "8") {

			html = '<div class="col-md-3" id="' + sr_no + '">';
			html += '<div class="card" style="width: 106%;height: 324px;">';
			html += '<div class="card-header" style="height: 41px; background: linear-gradient(90deg,#d22824,#da3a36);">';
			html += '<span class="pull-left clickable"><a  data-target="#modal-loginfomodal" data-toggle="modal" onclick="loginfomodal('
				+ sr_no
				+ ')"><i class="fa fa-info-circle" aria-hidden="true"></i></a></span>';
			html += '<span class="pull-right clickable" data-effect="fadeOut"><a onclick="closethiscard('
				+ sr_no + ')"><i class="fa fa-times"></i></a></span>';

			html += '<center>';
			html += '</center>';
			html += '</div>';
			html += '<div class="card-body" style="padding: 8%; color: white;">';
			html += '<div class="row">';
			html += '<div class="col-md-3">';
			html += '<h1>' + magnitude
				+ '</h1 style="font-size: 14px;">Level</div>';
			html += '<div class="col-8">';
			html += '<span style="font-size: 20px;color: #f75037de;">Rule :  </span><span style="font-size: 18px;color: #ff4529;">'
				+ rule + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Log Source  = </span><span style="font-size: 12px;">'
				+ ip + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Source ip = </span><span style="font-size: 12px;">'
				+ sourceip + '</span><br>';
			html += '<span style="font-size: 12px;font-weight: bold;">Destination Ip = </span><span style="font-size: 12px;">'
				+ destionip
				+ '</span><br><span style="font-size: 12px;font-weight: bold;">Parameter = </span><span style="font-size: 12px;">'
				+ param + '</span>';
			html += '</div>';
			html += '</div>';
			html += '</div>';
			html += '<div class="card-footer" style="height: 47px;padding: 10px;">';
			/*
			 * html += '<a href="#" class="btn btn-primary"
			 * style="background-color: #54c062b5; border: none;"
			 * onclick="addtocase(\'' + rule + '\')">Add to instance</a>&nbsp;<a
			 * href="#" style="font-size: 13px;" onclick="SmartAction(\'' + rule +
			 * '\',\'' + sr_no + '\')">Smart Action</a>';
			 */
			html += '<a href="#" class="btn btn-primary" style="background-color: #54c062b5; border: none;" onclick="addtocase(\''
				+ rule + '\',\'' + param + '\')">Add to instance</a>&nbsp;<a href="#" style="font-size: 13px;" onclick="SmartAction(\''
				+ rule + '\',\'' + sr_no + '\')"></a>';
			html += '<a class="btn btn-primary" style="background-color: #54c062b5; border: none;margin-left: 38px;" onclick="viewplaybooks(\''
				+ rule + '\',\'' + param + '\')">View Playbook</a>';
			html += '</div>';
			html += '</div>';

			html += '</div>';

			finalhtml += html;
		}

	}
	// perticular_count = perticular_count - count_mag;

	document.getElementById("alert_data_div").innerHTML = finalhtml;
	$('#headerspinnerrrrrrrP').hide();
	// length = length - nummm;
	// alert("length "+length);
	$("#alert_count_data").html(length);
	$('#headerspinner10').hide();
}

function load_more_click() {

	/* start_count=perticular_count; */
	perticular_count = perticular_count + 20;
	//alert("perticular_count "+perticular_count); 


	if (perticular_count > length) { //21 >1 ,20>19

		var remainingCards = perticular_count - length; //60-45 =15
		// alert("remainingCards :::"+remainingCards);

		if (remainingCards > 19) {  //111  i.e 20 > 19   ,15>19 //false
			swal({
				background: '#191c24',
				title: "No Data Available",
				type: "warning",
				width: 286,
				height: 190,
				confirmButtonClass: "btn btn-success",
				confirmButtonText: "OK",
				inputAttributes: {
					autocapitalize: 'off'
				},
				preConfirm: function() {
					location.reload();
				}
			})
		}
		else {


			perticular_count = (perticular_count) - (remainingCards); //60-15=45   
			// alert("perticular_count "+perticular_count); 


			var ip = $('#ip_add').val();
			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/dashboard/dashboardlisting2";

			$.ajax({
				type: 'POST',
				url: serviceUrl,
				// processData: false,
				async: true,
				dataType: 'json',
				data: "ip=" + "all",
			}).done(function(data) {

				alert_data(data);
			});

		}
	} else {

		if (perticular_count == length) {
			perticular_count = length;
			//	alert("perticular_count "+perticular_count);
		}

		var ip = $('#ip_add').val();
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/"
			+ l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/dashboardlisting2";

		$.ajax({
			type: 'POST',
			url: serviceUrl,
			// processData: false,
			async: true,
			dataType: 'json',
			data: "ip=" + "all",
		}).done(function(data) {

			alert_data(data);
		});
	}

}

var data_playbook_json_final = [];

function viewplaybook(rule) {

	var rule = rule;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/GetPlaybook";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'JSON',
			data: "rule=" + rule,
		})
		.done(
			function(data) {

				if (data[0] === "error") {

					$("#addplaybookvalue").modal("show");

					var html1 = '<input type="submit" class="btn btn-primary" onclick="Add_playbook(\''
						+ rule
						+ '\')" name="Add_playbook" value="Add this playbook">';

					document.getElementById("addplaybookvalue_div").innerHTML = html1;

				} else {

					data_playbook_json_final = [];

					var length3 = dlistpollingHost.length;
					// console.log("dlistpollingHost ::"+
					// dlistpollingHost);

					$("#showplaybook").modal("show");
					var finalhtml1 = "";

					let length = data[1].length;
					let length1 = data[0].length;
					let lenghthofdrop = dlistpollingHost.length;
					for (let j = 0; j < length1; j++) {

						var Playbook_name = data[0][j].Playbook_name;
						var Playbook_Description = data[0][j].Playbook_Description;
						var Update_time = data[0][j].Update_time;

						$('#Playbook_name').html(Playbook_name);
						$('#Playbook_Description').html(
							Playbook_Description);

					}

					// console.log("array lenghth :: " + length);
					for (let i = 0; i < length; i++) {

						var Procedure_name = data[1][i].Procedure_name;
						var Procedure_Number = data[1][i].Procedure_Number;
						var Procedure_detail = data[1][i].Procedure_detail;
						var Procedure_Time = data[1][i].Procedure_Time;

						var data_playbook_json = [];

						data_playbook_json.push(data[0][0]);
						data_playbook_json.push(data[1][i]);

						data_playbook_json_final
							.push(data_playbook_json);

						// console.log("data playbook json :::: " +
						// JSON.stringify(data_playbook_json));

						// console.log("name : " + Procedure_name + "
						// number :" + Procedure_Number + " detail : " +
						// Procedure_detail + " time : " +
						// Procedure_Time);

						var html = '<div class="row">';
						html += '<span style="font-size: 15px;">Step'
							+ Procedure_Number
							+ ':</span><span style="font-size: 13px;">'
							+ Procedure_name
							+ '</span>&nbsp;&nbsp;';
						html += '<input type="submit" value="Assign this task" class="btn btn-primary m-t-10"data-toggle="collapse" data-target="#playbook_all_data_div'
							+ i
							+ '" aria-expanded="false" aria-controls="playbook_all_data_div'
							+ i + '">';
						html += '</div>';
						html += '<div class="row">';
						html += '<span style="font-size: 13px;margin-left: 7%;">'
							+ Procedure_detail + '</span>';

						html += '</div>';
						html += '<div class="row">';
						html += '<span style="font-size: 15px;margin-left: 7%;">Time Required :</span><span style="font-size: 13px;">'
							+ Procedure_Time + '</span>';
						html += '</div>';
						html += '<div class="row">';
						html += '<div class="collapse" id="playbook_all_data_div'
							+ i + '">';
						html += '<label class="p1" for="Publisher">assign Step '
							+ Procedure_Number + ' to</label>';
						html += " <select class='form-control'  id='assign_task_to"
							+ i
							+ "' name='assign_task_to"
							+ i
							+ "'>";
						html += '<option selected value="-1">Select</option>';
						for (let x = 0; x < lenghthofdrop; x++) {
							html += '<option value="'
								+ dlistpollingHost[x] + '">'
								+ dlistpollingHost[x] + '</option>';
						}

						html += '</select>';

						html += '<input type="submit" class="btn btn-primary m-t-10" id="assign_task" onclick="assign_task('
							+ i
							+ ');" name="submitupdate-btn" value="Assign Task">';
						html += '</div>';
						html += '</div>';
						html += '<br>';
						html += '<br>';

						finalhtml1 += html;

					}

					document.getElementById("playbook_steps").innerHTML = finalhtml1;

				}

			});

}

function Add_playbook(rule) {

	window.location.href = "/SecureIT-SIEM/Playbook/create?name=" + rule + "";

}

function Show_all_playbook() {

	var finalhtml4 = "";
	var finalhtml7 = "";

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/ShowallPlaybooks";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'JSON',
		})
		.done(
			function(data) {

				let length = data.length;

				for (let i = 0; i < length; i++) {

					let length1 = data[i].length;

					var Playbook_name = data[i][0].Playbook_name;
					var Playbook_Description = data[i][0].Playbook_Description;
					var Update_time = data[i][0].Update_time;

					var html = '<div class="nirvana-card-color card" style="width: 100%;overflow-x: auto; overflow-y: auto;" >';
					html += '<div class="nirvana-card-color card-header">';
					html += '<div class="row">';
					html += '<div class="col-md-5">';

					html += '<h4 class="nirvana-summary-title" style="color: #e97531;">'
						+ Playbook_name + '</h4>';
					html += '</div>';
					html += '<div class="col-md-2">';
					html += '<a style="margin-left: 403%;" data-toggle="collapse" data-target="#playbook_all_data_table_div'
						+ i
						+ '" aria-expanded="false" aria-controls="playbook_all_data_table_div'
						+ i
						+ '"><i class="fa fa-plus-square" aria-hidden="true"></i></a>';
					html += '</div>';
					html += '</div></div>';

					html += '<div class="collapse" id="playbook_all_data_table_div'
						+ i + '">';
					html += '<div class="card-body">';
					html += '<div>';
					html += '<table class="table table-bordered table-striped" id="Listing" style="width: 97%;">';
					html += '<thead><tr>';
					html += '<th>Step Number</th>';
					html += '<th>Procedure name</th>';
					html += '<th>Detail</th>';
					html += '<th>Time Needed</th></tr>';

					for (let j = 1; j < length1; j++) {

						var Procedure_name = data[i][j].Procedure_name;
						var Procedure_Number = data[i][j].Procedure_Number;
						var Procedure_detail = data[i][j].Procedure_detail;
						var Procedure_Time = data[i][j].Procedure_Time;

						html += '<tr>'
						html += '<td >' + Procedure_Number + '</td>';
						html += '<td >' + Procedure_name + '</td>';
						html += '<td >' + Procedure_detail + '</td>';
						html += '<td >' + Procedure_Time + '</td></tr>';

					}

					html += '</thead></table></div></div>';
					html += '</div>';
					html += '</div>';

					finalhtml4 += html;

				}

				document.getElementById("playbook_all_show_div").innerHTML = finalhtml4;

			});

	$("#All_playbooks").modal("show");
}

function myFunction() {
	var input, filter, cards, cardContainer, h4, title, i;
	input = document.getElementById("myFilter");
	filter = input.value.toUpperCase();
	cardContainer = document.getElementById("playbook_all_show_div");
	cards = cardContainer.getElementsByClassName("card");
	for (i = 0; i < cards.length; i++) {
		title = cards[i].querySelector(".card-header h4.nirvana-summary-title");
		if (title.innerText.toUpperCase().indexOf(filter) > -1) {
			cards[i].style.display = "";
		} else {
			cards[i].style.display = "none";
		}
	}
}

function assign_task(i) {

	var assigntaskto = $('#assign_task_to' + i + '').val();

	var final_playbook_task = JSON.stringify(data_playbook_json_final[i]);

	// console.log("arayyyyyyy olaybook task :: " + final_playbook_task + " task
	// to :: " + assigntaskto);

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/playbook_task_assign";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: "final_playbook_task=" + final_playbook_task + "&assigntaskto="
			+ assigntaskto,

	})

}

function getloginuser() {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getloginuser";
	$.ajax({
		type: 'GET',
		url: serviceUrl,
		dataType: 'JSON',

	}).done(function(data) {

		var pollingHost = data;
		// console.log("pollingHost data:: " + pollingHost);
		dlistpollingHost = pollingHost.toString().split(",");

		// console.log("Split Data data:: " + dlistpollingHost);

	});
}
//function viewplaybooks(rule, param) {
//	//	alert("doneplaybookdetails");
//	var l = window.location;
//	// alert("hi")
//	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//	var serviceUrl = base_url + "/Playbook/viewPlaybook";
//	$
//		.ajax({
//			url: serviceUrl,
//			type: 'GET',
//			data: "param=" + param,
//		})
//		.done(
//			function(data) {
//				if(data===""){
//					swal({
//				background: '#191c24',
//				title: "No Data Available",
//				type: "warning",
//				width: 286,
//				height: 190,
//				confirmButtonClass: "btn btn-success",
//				confirmButtonText: "OK",
//				inputAttributes: {
//					autocapitalize: 'off'
//				},
//				preConfirm: function() {
//					location.reload();
//				}
//			})
//				}
//				else{
//					
//				
//				$("#PlaybookName1").text("");
//				$("#Description1").text("");
//				$("#Action1").text("");
//				$("#Procedure1").text("");
//				$("#Others1").text("");
//
//				var b = JSON.parse(data);
//				$("#PlaybookName1").text(b[0]['Playbook_name']);
//				$("#Description1").text(b[0]['Playbook_Description']);
//				$("#Action1").text(b[0]['Category']);
//				$("#Procedure1").text(b[0]['File_name']);
//				$("#Others1").text(b[0]['File_path']);
//				$("#playbookdetails").modal("show");
//}
//			})
//	
//}
function viewplaybooks(rule, param) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/viewPlaybook";

	$.ajax({
		url: serviceUrl,
		type: 'GET',
		data: "param=" + param,
	})
		.done(function(data) {
			var b = JSON.parse(data);

			if (b.length > 0) {
				$("#PlaybookName1").text(b[0]['Playbook_name']);
				// ... (populate other elements or perform table population)
				$("#Description1").text(b[0]['Playbook_Description']);
				$("#Action1").text(b[0]['Category']);
				$("#Procedure1").text(b[0]['File_name']);
				$("#Others1").text(b[0]['File_path']);

				$("#playbookdetails").modal("show");
			} else {
				// Data is not available, show SweetAlert
				swal({
					background: '#191c24',
					title: "No Data Available",
					text: "There is no data available for this playbook.",
					type: "warning",
					width: 286,
					height: 190,
					confirmButtonClass: "btn btn-success",
					confirmButtonText: "OK",
					inputAttributes: {
						autocapitalize: 'off'
					},
					preConfirm: function() {
						location.reload(); // Reload the page or perform other actions
					}
				});
			}
		})
		.fail(function(jqXHR, textStatus, errorThrown) {
			console.error("AJAX request failed:", textStatus, errorThrown);
		});
}


function addtocase(rule, param) {
	$('#case_Name').val(rule);
	$('#sub_case_name').val(param);

	$("#Addcase").modal("show");

}

$('#Submit_case').click(function() {

	if (!checkuserform()) {
		event.preventDefault();
	} else if (checkuserform()) {
		Submitcase777();
	}
}).show();

function Submitcase777() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/SaveCases";

	$.ajax(
		{
			type: 'POST',
			url: serviceUrl,
			data: "case_Name=" + $('#case_Name').val() + "&case_priority="
				+ $('#case_priority').val() + "&case_Name_duetime="
				+ $('#case_Name_duetime').val() + "&case_summery="
				+ $('#case_summery').val() + "&Sub_Case_Name=" + $('#sub_case_name').val(),
		}).done(
			function(data) {

				swal({
					background: '#191c24',
					title: "Successfull!",
					text: "Success!",
					type: "success",
					width: 300,
					showCancelButton: false,
					confirmButtonClass: "btn btn-success",
					cancelButtonClass: "btn btn-danger m-l-10",

					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url
							+ "/dashboard/eventlisting_ip/all"
					}

				})

				// procedure();

			});

}

function Show_all_cases() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/ShowAllCases";
	window.location.href = serviceUrl;
}

var SmartActiondata = "";

function SmartAction(rule, sr_no) {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/SmartAction";

	$
		.ajax({
			type: 'GET',
			url: serviceUrl,
			dataType: 'JSON',
			data: "rule1=" + rule + "&sr_no=" + sr_no,
		})
		.done(
			function(data) {

				/*
				 * Threat4 = data[0][0].Threat; SmartAction4 =
				 * data[0][0].SmartAction;
				 */

				/*
				 * alert(Threat4); alert(SmartAction4);
				 */
				SmartActiondata = data;

				if (data[0] == "error") {

					var finalhtml5 = "";
					document.getElementById("card121").innerHTML = finalhtml5;
					// alert(data[0]);
					// alert(finalhtml5);
					$("#SmartAction").modal("show");

				} else {
					var finalhtml5 = "";

					let length = data.length;

					for (let i = 0; i < length; i++) {
						// alert(length);

						var Threat1 = data[i][0].Threat;
						var SmartAction2 = data[i][0].SmartAction;
						var Approved = data[i][0].Approved;
						// alert(Approved);

						var html = '<div class="card">';
						html += '<div class="card-body">';
						html += '<h4 class="card-title" style="margin-left: -28%;">'
							+ SmartAction2 + '</h4>';
						html += '<div class="box-body">';

						html += '<hr>';

						/* html += '<h3>Add Item To List</h3>'; */
						html += '<br><span style="font-size: 12px;font-weight: bold;">Threat = </span><span style="font-size: 12px;">'
							+ Threat1
							+ '</span><br><span style="font-size: 12px;font-weight: bold;">SmartAction = </span><span style="font-size: 12px;">'
							+ SmartAction2 + '</span>';

						html += '<hr>';
						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Execution Target :  </span><span>EM</span><br>';
						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Execution Time(ms) :  </span><span>574</span><br>';
						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Standard Out :  </span><br>';

						html += '<span style="font-size: 15px;font-weight: bold;color: #f75037de;">Standard Error:  </span><br><br>';

						// If Approved true
						// Approved Button
						if (Approved == true) {
							html += '<button class="btn btn-success m-t-10" id="submitdevice"  name="submitdevice">Approved</button>&nbsp;&nbsp;';
							// alert("in true");
						}
						// Else
						// Approve Task
						else {
							html += '<button class="btn btn-primary m-t-10 pushme-with-color" id="submitdevice"  name="submitdevice" onclick="insertapprove('
								+ i
								+ ','
								+ sr_no
								+ ')">Approve Task</button>&nbsp;&nbsp;';
						}

						html += '<input type="button" class="btn btn-primary m-t-10" id="resetid"  name="resetid" value="Deny">';
						html += '</div>';
						html += '</div>';
						html += '</div>';
						html += '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp'
						finalhtml5 += html;

					}

					document.getElementById("card121").innerHTML = finalhtml5;

					$(".pushme-with-color").click(function() {
						$(this).text("Approved");
						$(this).addClass("btn-success");
						$(this).removeClass("btn-primary");

						$('#submitdevice').attr('disabled', true);
					});
				}
			});

	$("#SmartAction").modal("show");
}
function insertapprove(i, sr_no) {

	var Threat4 = SmartActiondata[i][0].Threat;
	var SmartAction4 = SmartActiondata[i][0].SmartAction;

	// console.log("threat ::: " + Threat4 + "smart action :::: " +
	// SmartAction4);
	// console.log("sr_no ::: " + sr_no);

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/InsertApprove";

	$.ajax(
		{
			type: 'POST',
			url: serviceUrl,
			data: "threatt=" + Threat4 + "&smartactionn=" + SmartAction4
				+ "&sr_no=" + sr_no,
		}).done(function(data) {

			if (data === "success") {

				/*
				 * swal({ background : '#191c24', title: "Success!", text :
				 * "Successfully Inserted!", type : "success", width : 300, //
				 * height: 200, // showCancelButton: !0, confirmButtonClass : "btn
				 * btn-danger", cancelButtonClass : "btn btn-danger m-l-10",
				 * confirmButtonText : "OK", preConfirm : function() {
				 * location.reload(); } })
				 */

			}

			else {
				// alert("inside error")

				swal({
					// title: "Unsuccessfull Send!",

					background: '#191c24',
					text: "Not inserted!",
					type: "error",
					width: 300,

					// showCancelButton: !0,
					confirmButtonClass: "btn btn-danger",
					cancelButtonClass: "btn btn-danger m-l-10",
					confirmButtonText: "OK",
					preConfirm: function() {
						location.reload();

					}
				})

			}

		});
}
var a;
function closethiscard(srno) {

	swal({
		background: '#191c24',
		title: "Are you sure?",
		text: "Do you want to Start Process ?",
		type: "warning",
		width: 350,
		height: 200,
		showCancelButton: !0,
		confirmButtonClass: "btn btn-success",
		cancelButtonClass: "btn btn-danger m-l-10",
		confirmButtonText: "Yes",
		input: 'text',
		inputAttributes: {
			autocapitalize: 'off'
		},
	}).then(
		function() {
			var msg = $('.swal2-input').val();

			var a = srno;

			$('#' + srno + '').toggleClass('visuallyhidden');

			setTimeout(function() {

				$('#' + srno + '').removeClass('visuallyhidden').addClass(
					'hidden')
				length = length - 1;
				$("#alert_count_data").html(length);

			}, 1000);

			var l = window.location;
			var base_url = l.protocol + "//" + l.host + "/"
				+ l.pathname.split('/')[1];
			var serviceUrl = base_url + "/dashboard/SAVE";
			$.ajax({
				type: 'POST',
				url: serviceUrl,
				data: "srno=" + a + "&msg=" + msg,

			}).done(function(data) {
				$('#spinnertest').hide();
				// alert(data === "success")
				if (data === "success") {
					// alert("inside success")
				}

			});

		});

}
function Show_all_playbook1() {
	window.location.href = "/SecureIT-SIEM/Playbook/Playbook";
}
var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "case_Name_duetime") {
		var errorMessage = "<span>Please Enter Due Date<span>";
	} else if (fieldName == "case_summery") {
		var errorMessage = "<span>Please Enter Summary<span>";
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
var checkuserform = function() {

	indexError = 0;

	if ($('#case_Name_duetime').val().trim() === '') {
		callToolTipCreateUser('case_Name_duetime', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}
	if ($('#case_summery').val().trim() === '') {
		callToolTipCreateUser('case_summery', 'show');

		if (indexError == 0) {

		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {

		return false;

	} else {
		return true;

	}

};

// focus out
$('#case_Name_duetime').on('focusout', function() {
	var usertype = $('#case_Name_duetime').val();

	if (usertype == "") {
		callToolTipCreateUser('case_Name_duetime', 'show');
	} else {
		callToolTipCreateUser('case_Name_duetime', 'hide');
	}
});
$('#case_summery').on('focusout', function() {
	var usertype = $('#case_summery').val();

	if (usertype == "") {
		callToolTipCreateUser('case_summery', 'show');
	} else {
		callToolTipCreateUser('case_summery', 'hide');
	}
});
var a;
function loginfomodal(sr_no) {

	a = sr_no;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geographicaldashboard/loginfomodal";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		// processData: false,
		async: true,
		dataType: 'json',
		data: "ip=" + "all" + "&sr_no=" + a,

	}).done(function(data) {

		// console.log("Dataaa listtt2222 :::::>>>>" + JSON.stringify(data));

		var param = data[0].param;

		var ip = data[0].ip;
		var count = data[0].count;
		var date = data[0].date;
		var rule = data[0].rule;
		var action = data[0].action;
		var sourceip = data[0].sourceip;
		var destionip = data[0].destionip;
		var device = data[0].device;
		var branch = data[0].branch;
		var msg = data[0].msg;
		var level = data[0].level;
		var value = data[0].value;
		var date = data[0].date;

		$('#device').text(device);
		$('#branch').text(branch);
		$('#msg').text(msg);
		$('#rule').text(rule);
		$('#Level').text(level);
		$('#value').text(value);
		$('#count').text(count);
		// $('#Sr_no').text(a);
		$('#param').text(param);
		$('#ip').text(ip);
		$('#sourceip').text(sourceip);
		$('#destionip').text(destionip);
		$('#date').text(date);
	});

	$("#modal-loginfomodal").modal("show");
	// var device = data.device;
	// var branch = data.branch;
	// var msg = data.msg;
	// var insertionTime = data.insertionTime;
	// var ruleDetectionTime = data.ruleDetectionTime;
	// var rule = data.rule;
	// var severityLevel = data.severityLevel;
	// var threatLevel = data.threatLevel;
	// var protocolType = data.protocolType;
	// var actionTaken = data.actionTaken;
	// var sourceport = data.sourceport;
	// var destionport = data.destionport;
	// var value = data.value;
	// var count = data.count;

	// $('#modal-loginfomodal').modal({
	// show : true
	// });

}
