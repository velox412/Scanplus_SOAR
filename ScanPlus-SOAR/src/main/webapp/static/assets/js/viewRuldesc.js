//$(function () {
// // alert('ok')
//        $('#example').DataTable().destroy();
//        var a = $("#example").DataTable(
//                {
//                	sDom: 'lrtip',
//                	"paging":false,
////                    lengthChange: !1,
////                    pageLength: 5,
////                    lengthChange: false,
////                    lengthMenu: [[5, 10, 100, -1], [5, 10, 100, "All"]],
//                    "ordering": false,
//                    "info":     false,
//                        "emptyTable": false
//                 
//                 
//                });
//
//   
//
//});
$(function() {

	// alert('ok')
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/eventdatailslist1";
	// serviceUrl = "getEventData11";
	// alert(serviceUrl)
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
	// data : "ip=" + "all"
	}).done(function(data) {
		// alert(data)
		var a = $("#EventAllDetails1").DataTable({

			"paging" : false,
			"ordering" : false,
			"info" : false,
			"searching" : false,
			data : data,

		});
		// a.buttons().container().appendTo("#dataTable1_wrapper
		// .col-md-6:eq(0)")
	});

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/RuleTree";
	$.ajax({
		url : serviceUrl,
		type : 'post',
		dataType : 'json',
		// data : "_csrf=" + $("input[name=_csrf]").val(),
		success : function(dataput) {
			//console.log(JSON.stringify(dataput))

			Highcharts.chart('container', {

				chart : {
					height : '100%'
				},

				// Let the center circle be transparent
				colors : [ 'transparent' ]
						.concat(Highcharts.getOptions().colors),

				title : {
					text : 'Events Rule',
					style : {
						color : '#fff',
						font : 'bold 16px "Trebuchet MS", Verdana, sans-serif'
					}
				},

				// subtitle: {
				// text: 'Source <a
				// href="https://en.wikipedia.org/wiki/List_of_countries_by_population_(United_Nations)">Wikipedia</a>'
				// },

				series : [ {
					type : 'sunburst',

					data : dataput,
					allowDrillToNode : true,
					cursor : 'pointer',
					point : {
						events : {
							click : function(event) {
								// alert(this.name);
								onclickInfo(this.name);
							}
						}
					},
					dataLabels : {

						format : '{point.name}',
						filter : {
							property : 'innerArcLength',
							operator : '>',
							value : 16
						},
						rotationMode : 'circular'
					},
					levels : [ {
						level : 1,
						levelIsConstant : false,
						dataLabels : {
							filter : {
								property : 'outerArcLength',
								operator : '>',
								value : 64
							}
						}
					}, {
						level : 2,
						colorByPoint : true
					}, {
						level : 3,
						colorVariation : {
							key : 'brightness',
							to : -0.5
						}
					}, {
						level : 4,
						colorVariation : {
							key : 'brightness',
							to : 0.5
						}
					} ]

				} ],

			// tooltip: {
			// headerFormat: '',
			// pointFormat: 'The population of <b>{point.name}</b> is
			// <b>{point.value}</b>'
			// }
			});

			// var mouse_x = 0;
			// var mouse_y = 0;
			// $(document).mousemove(function(event) {
			// mouse_x = event.pageX;
			// mouse_y = event.pageY;
			// });
			// $('#custom_image_content_up').hide();
			//
			// var l = window.location;
			// var base_url = l.protocol + "//" + l.host + "/" +
			// l.pathname.split('/')[1];
			// var serviceUrl = base_url + "/admin/RuleTree";
			// $
			// .ajax({
			// url : serviceUrl,
			// type : 'post',
			// dataType : 'json',
			// //data : "_csrf=" + $("input[name=_csrf]").val(),
			// success : function(dataput) {
			//			
			// console.log(dataput)
			//		
			//
			// var tr;
			//					
			// for (var i = 0; i < dataput.length; i++) {
			// var obj = dataput[i];
			// Object.keys(obj)
			// .forEach(function eachKey(key) {
			// // alert(key); // alerts key
			// // alert(obj[key]); // alerts value
			// var str = obj[key];
			// $("#fulltr")
			// .append(
			// "<div class='row'><div class='col-12 col-sm-6 col-md-4'>" +
			// "<div><i class='fas fa-user-lock' ></i> <span
			// style='font-size:16px;'>&nbsp;&nbsp;"+key+
			// "</span>");
			// if( str.includes("~") )
			// {
			// var array = obj[key].split("~");
			// for (var i = 0; i < array.length; i++) {
			// //alert(array[i])
			// $("#fulltr")
			// .append(
			// "<div> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i
			// class='fas fa-location-arrow' style='font-size:10px;'></i><span
			// style='font-size:14px;'>&nbsp;&nbsp;"+array[i]+"</span>"+
			//									
			//							
			// "</div>");
			// }
			//				        	     
			//				        	   
			// }
			// else{
			// $("#fulltr")
			// .append(
			// "<div> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<i
			// class='fas fa-location-arrow' style='font-size:10px;'></i><span
			// style='font-size:14px;'>&nbsp;&nbsp;"+obj[key]+"</span>"+
			//											
			//									
			// "</div>");
			// }
			// $("#fulltr")
			// .append(
			// "</div><br>");
			//			        		
			// });
			// // alert(JSON.stringify(obj))
			// // alert(Object.keys(obj)[0]); // returns first
			// // alert(Object.keys(obj)[1]);
			// //alert(JSON.stringify(dataput[i]))
			//
			//			        					
			// // $("#fulltr")
			// // .append(
			// // "<div id='collapse1' class='panel-collapse collapse'><ul
			// class='list-group'>"+dataput[i]['text']+
			// // "<li>"+dataput[i]['mainName']+"</li>"+
			// //
			// //+"</ul></div>");
			// }
			//					
			// // var jsonData = JSON.parse(treeData);
			// // console.log(jsonData);
			// // //var headerJson = JSON.parse(headerData);
			// // for (var j = 0; j <= jsonData.length; j++) {
			// // alert(jsonData.length)
			// // var data = jsonData[j];
			// // alert(data[j].text)
			// // $("#fulltr")
			// // .append(
			// // "<div class='col-12 col-sm-6 col-md-4'>" +
			// // "<p><i class='fas fa-user-lock'></i> <span
			// style='font-size:14px;'>&nbsp;&nbsp;"+data[j].text+
			// // "</span><i class='fas
			// fa-arrow-alt-right'></i>"+data[j].mainName+"</p>"+
			// // "<div class='content'><i class='fas
			// fa-location-arrow'></i>&nbsp;<span>"+
			// // "<span>"+
			// //
			// // "</div>");
			// //
			// //
			// // }
			//
			//	
			// }
			//		
			// });
			// });
			// var coll = document.getElementsByClassName("collapsible");
			// var animationDelay = 200; /* Gotta delay max-height value */
			// function calcMaxHeight(elem) {
			// var content = elem.nextElementSibling;
			// if (elem.classList.contains("active")) {
			//    	
			// content.style.maxHeight = content.scrollHeight + "px";
			// } else {
			//    	
			// content.style.maxHeight = "0";
			// };
			// var nextParentContent = elem.closest(".content");
			// if (nextParentContent !== null) {
			// var nextParentCollapsible =
			// nextParentContent.previousElementSibling;
			// setTimeout(function() {
			// calcMaxHeight(nextParentCollapsible);
			// }, animationDelay);
			// };
			// };
			// for (let i = 0; i < coll.length; i++) {
			// //alert(this)
			// //this.classList.toggle("active");
			// // calcMaxHeight(this);
			// coll[i].addEventListener("click", function() {
			// this.classList.toggle("active");
			//        
			// calcMaxHeight(this);
			// });
			// }
			// $(".header").click(function () {
			// alert('ok')
			// $header = $(this);
			// //getting the next element
			// $content = $header.next();
			// //open up the content needed - toggle the slide- if visible,
			// slide up, if not slidedown.
			// $content.slideToggle(500, function () {
			// //execute this after slideToggle is done
			// //change text of header based on visibility of content div
			// $header.text(function () {
			// //change text based on condition
			// return $content.is(":visible") ? "Collapse" : "Expand";
			// });
			// });
		}
	});
});

function onclickInfo(name) {
	// alert(name)
	// alert(data1)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/onclickInfo";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "rule=" + name
	}).done(function(data) {
		// alert(JSON.stringify(data))

		var html = 'Events Summary - ' + name;
		document.getElementById("detailsHead").innerHTML = html;

		$('#onClickDataTableDiv').show();

		$('#onClickDataTable').DataTable().destroy();
		var a = $("#onClickDataTable").DataTable({
			columns : [

			{
				data : 'rule',
				title : 'Rule'
			}, {
				data : 'param',
				title : 'Param'
			}, {
				data : 'severity',
				title : 'Severity'
			}, {
				data : 'message',
				title : 'Message'
			}, ],
			lengthChange : !1,
			pageLength : 10,
			lengthChange : false,
			lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
			retrieve : true,
			scrollX : true,
			data : data,

			// dom : 'Blfrtip',
			// buttons: [
			// {
			// extend: 'excelHtml5',
			// title: 'Summary Report',
			// className: 'btn btn-primary m-t-10',
			// },
			// {
			// extend: 'pdfHtml5',
			// title: 'Summary Report',
			// className: 'btn btn-primary m-t-10',
			// pageSize : 'A0',
			//
			// }, {
			// extend: 'copyHtml5',
			// title: 'Summary Report',
			// className: 'btn btn-primary m-t-10',
			// }, {
			// extend: 'csvHtml5',
			// title: 'Summary Report',
			// className: 'btn btn-primary m-t-10',
			// },
			//							          
			// ],
			language : {

				search : 'Search:',

			},

		});
	});
}
function downloadImage(value) {
	// alert('ok='+value)
	onclickInfo('all');

}