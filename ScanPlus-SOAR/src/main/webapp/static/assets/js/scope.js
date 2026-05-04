/**
 * 
 */

/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates and open the template
 * in the editor.
 */

/* $(function(){ */
$(function() {
	// alert("calling ajax")

	// if (document.referrer !== document.location.href) {
	// setTimeout(function() {
	// document.location.reload()
	// }, 30000);
	// }
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/dashboardNotification";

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

		// document.getElementById("ipaddress").innerHTML =
		// data[0]['ip'];
		// document.getElementById("device_type").innerHTML
		// =
		// data[0]['device'];
		// document.getElementById("branch_name").innerHTML
		// =
		// data[0]['branch'];

		// console.log(">>>>>>>>>>>>>> "+JSON.stringify(data));
		alert_data(data);
	});
	// var l = window.location;
	// var base_url = l.protocol + "//" + l.host + "/" +
	// l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/home/SideUserScope";
	//
	// $.ajax({
	// url : serviceUrl,
	// type : 'POST',
	//
	// }).done(function(data1) {
	//
	// // alert("data1 !@@#@headerreew "+data1)
	// document.getElementById("header1").innerHTML = data1;
	//
	// });

	// $(function() {
	// var l = window.location;
	// var base_url = l.protocol + "//" + l.host + "/"
	// + l.pathname.split('/')[1];
	// var serviceUrl = base_url + "/dashboard/dashboardunreadevent";
	// $.ajax({
	// url : serviceUrl,
	// type : 'post',
	// dataType : 'json',
	// data : "ip=" + "all",
	// }).done(
	// function(data) {
	// // alert(data[0][0]); //24571
	// // alert(data[1]); //25/11/2022
	// // alert(data[2]); //26/10/2022
	// // alert(data); //24571,25/11/2022,26/10/2022
	// // console.log("dashboardunreadevent
	// // ::"+data);//dashboardunreadevent
	// // ::24571,25/11/2022,26/10/2022
	// document.getElementById("b11").innerHTML = data[1];// 25/11/2022
	// document.getElementById("b12").innerHTML = data[2];// 26/10/2022
	// var x = 1234567890223;
	// data = data[0].toString();// 24571
	// console.log("data ::" + data);// 24571
	// // alert(data.length)//5
	// var lastThree = data.substring(data.length - 3);
	// // alert(lastThree) //571
	// var otherNumbers = data.substring(0, data.length - 3);
	// // alert(otherNumbers) //24
	// if (otherNumbers != '')// 24
	// lastThree = ',' + lastThree;// ,571
	// // alert(lastThree)
	// var res = otherNumbers
	// .replace(/\B(?=(\d{2})+(?!\d))/g, ",")
	// + lastThree;
	// // alert(res)//24,571
	// // if (res === "") {
	// // $('#notification').text("0");
	// // } else {
	// // //alert(data >= 100)// true
	// // //alert(data)//24571
	// // if (data >= 100) {
	// //
	// // $('#notification').text('100+');
	// // } else {
	// // // return '100+';
	// // $('#notification').text(res);
	// // }
	// //
	// // }
	//
	// });
	//
	// });

	function alert_data(data) {

		// console.log("Dataaa listtt :::::>>>>" + JSON.stringify(data));
		length = data.length;
		// let math;
		// let math1;
		// let j;
		// let L;
		// let nummm = 0;
		// let magnitude;
		// var html;
		// var finalhtml = "";
		// let count_mag = 0;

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

		// length = length - nummm;
		if (length > 100) {
			$("#notification").html();
		} else {
			$("#notification").html();
		}

	}
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/home/HeaderUserScope";

	$.ajax({
		url: serviceUrl,
		type: 'POST',

	}).done(function(data2) {
		// alert("data2 sidebarrer !@@#@ "+data2)

		document.getElementById("sidebar12").innerHTML = data2;

	});

});

function setSidebar(sidebar) {
	// alert("Sidebar Valuessssssss: "+sidebar)

	// if(sidebar==='Admin')
	// {
	// alert('admin')
	//		 
	// }
	// else if(sidebar==='Health'){
	// alert('Health')
	// var html = '<font style="font-size: 14px"> Health Dasboard</font>';
	// document.getElementById("b1").innerHTML = html;
	// }
	// else if(sidebar==='Geograph'){
	// alert('Geograph')
	// var html = '<font style="font-size: 14px"> All Event Dasboard</font>';
	// document.getElementById("b1").innerHTML = html;
	// }
	// else if(sidebar==='device'){
	// alert('device')
	// var html = '<font style="font-size: 14px">Device Type Dasboard</font>';
	// document.getElementById("b1").innerHTML = html;
	// }
	// else{
	// alert('report')
	// }

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/home/SidebarSession";

	$.ajax({
		url: serviceUrl,
		type: 'POST',
		data: "value=" + sidebar,

	}).done(function(data1) {

		// alert(data1)

	});

}

/* }); */

var state = "expanded";
// Check if navbar is expanded or minimized and handle
$('#navbar-toggle').click(function() {
	if (state == "expanded") {
		$('.sidebar').css('margin-left', '-180px');
		state = "minimized";
	} else {
		if (state == "minimized") {
			$('.sidebar').css('margin-left', '0px');
			state = "expanded";
		}
	}
})