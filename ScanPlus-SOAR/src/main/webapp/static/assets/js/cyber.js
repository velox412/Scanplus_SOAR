window.onload = function() {
	login_failure();

}

function logononclick() {
	login_failure();
}
function Badpaswrdonclik() {
	bad_passwrd();
}
function BadUserpaswrdonclik() {
	bad_username_failure();
}
function lokoutonlick() {
	lockout();
}
function login_failure() {
	var data = [ {
		"count" : 20,
		"username" : "Administrator"
	}, {
		"count" : 6,
		"username" : "Angel"
	}, {
		"count" : 43,
		"username" : "Guest"
	}, {
		"count" : 8,
		"username" : "mayur.pardeshi"
	}, {
		"count" : 1,
		"username" : "pratiksha.pawar"
	}, {
		"count" : 2,
		"username" : "RachanaNew1"
	}, {
		"count" : 2,
		"username" : "rachna"
	}, {
		"count" : 2,
		"username" : "veloxsolutions"
	}, {
		"count" : 2,
		"username" : "vivek.warule"
	} ];
	//var colWidth = ($('#container1').width() / data.length) +10;
	var all1 = new Array();
	var name1 = new Array();

	for (i = 0; i < data.length; i++) {

		all1[i] = data[i]['count'];
		name1[i] = data[i]['username'] + '(' + data[i]['count'] + ')'

	}
	//console.log(name1)

	Highcharts.chart('container1', {
		colors: ['#70ccdc','#dc267f','#95d13c','#3c6df0','#12a3b4','#2f4b7c'],
		

		
		chart : {
			type : 'column'
		},
		xAxis : {
			categories : name1
		},

		plotOptions : {
			column:{
				borderWidth:0,
				
			},
			series : {
				pointWidth : 30,
				
				
			}
		},

		series : [ {
			data : all1
		} ],
		  responsive: {
		        rules: [{
		            condition: {
		                maxWidth: 500
		            },
		            // Make the labels less space demanding on mobile
		            chartOptions: {
		                xAxis: {
		                    labels: {
		                        formatter: function () {
		                            return this.value.charAt(0);
		                        }
		                    }
		                },
		                yAxis: {
		                    labels: {
		                        align: 'left',
		                        x: 0,
		                        y: -2
		                    },
		                    title: {
		                        text: ''
		                    }
		                }
		            }
		        }]
		    }
	});

	/*----------------*/
	var data = [

			[ "Guest", "", "NA", "B_16", "2022-12-07 17:38:46.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_16", "2022-12-07 17:41:55.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_16", "2022-12-07 17:44:59.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "vivek.warule", "192.168.0.20", "NA", "DESKTOP-GU7B8CN",
					"2022-12-07 17:54:37.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_105", "2022-12-07 17:57:34.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "RachanaNew1", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:21:09.0", "Failure", "Security",
					"Bad Username" ],
			[ "RachanaNew1", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:21:42.0", "Failure", "Security",
					"Bad Username" ],
			[ "Guest", "", "NA", "B_110", "2022-12-07 18:30:13.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_110", "2022-12-07 18:33:20.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_120", "2022-12-07 18:36:25.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_120", "2022-12-07 18:38:46.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Angel", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:39:02.0", "Failure", "Security",
					"Bad Username" ],
			[ "Guest", "", "NA", "B_110", "2022-12-07 18:39:42.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Angel", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:39:55.0", "Failure", "Security",
					"Bad Username" ],
			[ "Guest", "", "NA", "B_110", "2022-12-07 18:42:51.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Angel", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:45:07.0", "Failure", "Security",
					"Bad Password" ],
			[ "Angel", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:45:04.0", "Failure", "Security",
					"Bad Password" ],
			[ "Angel", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:45:16.0", "Failure", "Security",
					"Bad Password" ],
			[ "Angel", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 18:45:29.0", "Failure", "Security",
					"Bad Password" ],
			[ "Guest", "", "NA", "B_110", "2022-12-07 18:45:58.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_110", "2022-12-07 18:46:37.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "rachna", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 19:49:28.0", "Failure", "Security",
					"Bad Username" ],
			[ "rachna", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-07 19:50:13.0", "Failure", "Security",
					"Bad Username" ],
			[ "Guest", "", "NA", "B_06", "2022-12-07 20:18:43.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_06", "2022-12-07 20:21:51.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_06", "2022-12-07 20:24:59.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "veloxsolutions", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-08 10:58:48.0", "Failure", "Security",
					"Bad Username" ],
			[ "veloxsolutions", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-08 10:58:48.0", "Failure", "Security",
					"Bad Username" ],
			[ "Guest", "", "NA", "B_118", "2022-12-08 10:59:37.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "vivek.warule", "192.168.0.20", "NA",
					" DESKTOP-GU7B8CN.veloxsolutions.local ",
					"2022-12-08 11:10:26.0", "Failure", "Security",
					"Bad Password" ],
			[ "mayur.pardeshi", "1", "NA", "", "2022-12-08 11:13:16.0",
					"Failure", "Security", "Bad Password" ],
			[ "mayur.pardeshi", "1", "NA", "", "2022-12-08 11:13:24.0",
					"Failure", "Security", "Bad Password" ],
			[ "mayur.pardeshi", "1", "NA", "", "2022-12-08 11:14:00.0",
					"Failure", "Security", "Bad Password" ],
			[ "mayur.pardeshi", "1", "NA", "", "2022-12-08 11:14:07.0",
					"Failure", "Security", "Bad Password" ],
			[ "mayur.pardeshi", "1", "NA", "", "2022-12-08 11:14:12.0",
					"Failure", "Security", "Bad Password" ],
			[ "mayur.pardeshi", "fe80::c5cc:8540:d3fc:aa2e%7", "NA", "TSS",
					"2022-12-08 11:14:17.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "mayur.pardeshi", "1", "NA", "", "2022-12-08 11:14:17.0",
					"Failure", "Security", "Bad Password" ],
			[ "mayur.pardeshi", "1", "NA", "", "2022-12-08 11:14:21.0",
					"Failure", "Security", "Bad Password" ],
			[ "Guest", "192.168.0.139", "NA", "DESKTOP-BIA09LR",
					"2022-12-08 11:30:07.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_104", "2022-12-08 11:46:04.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_104", "2022-12-08 11:49:09.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_10", "2022-12-08 11:54:35.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_108", "2022-12-08 11:57:41.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_108", "2022-12-08 11:59:42.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "pratiksha.pawar", "192.168.0.15", "NA",
					" DESKTOP-DUK3F5O.veloxsolutions.local ",
					"2022-12-08 12:09:49.0", "Failure", "Security",
					"Bad Password" ],
			[ "Guest", "", "NA", "B_114", "2022-12-08 12:21:16.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_114", "2022-12-08 12:24:47.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_108", "2022-12-08 12:43:11.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_108", "2022-12-08 12:46:08.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "192.168.0.228", "NA", "VSPL-PATCH-TEST",
					"2022-12-08 12:56:13.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_106", "2022-12-08 12:59:20.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_106", "2022-12-08 13:01:45.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_107", "2022-12-08 13:07:02.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_107", "2022-12-08 13:10:21.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "WIN-QBHKIQRHP99", "2022-12-08 13:13:53.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "WIN-QBHKIQRHP99",
					"2022-12-08 13:16:42.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_120", "2022-12-08 13:18:33.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_105", "2022-12-08 14:27:27.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_105", "2022-12-08 14:30:30.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 14:41:52.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 14:45:00.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 14:48:07.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 14:51:16.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 14:54:24.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 14:57:36.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 15:00:43.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_112", "2022-12-08 15:03:54.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_112", "2022-12-08 15:05:08.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_118", "2022-12-08 15:35:45.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_118", "2022-12-08 15:38:42.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_119", "2022-12-08 16:06:24.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_119", "2022-12-08 16:09:15.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_104", "2022-12-08 16:33:53.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_104", "2022-12-08 16:36:45.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_05", "2022-12-08 16:45:22.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_05", "2022-12-08 16:48:06.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_09", "2022-12-08 16:48:30.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_15", "2022-12-08 17:14:50.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_15", "2022-12-08 17:15:14.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_14", "2022-12-08 17:17:52.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Guest", "", "NA", "B_107", "2022-12-08 18:24:07.0", "Failure",
					"Security", "Account disabled, expired, or locked out" ],
			[ "Administrator", "", "NA", "B_107", "2022-12-08 18:26:48.0",
					"Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", " TSS.veloxsolutions.local ", "B_13",
					"2022-12-20 11:40:13.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Administrator", "", " TSS.veloxsolutions.local ", "B_13",
					"2022-12-20 11:42:28.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Guest", "", " TSS.veloxsolutions.local ", "B_118",
					"2022-12-20 11:46:40.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ],
			[ "Administrator", "", " TSS.veloxsolutions.local ", "B_118",
					"2022-12-20 11:49:07.0", "Failure", "Security",
					"Account disabled, expired, or locked out" ]

	];
	// $('#tablelisting').show();
	$('#cybedetails_table').DataTable().destroy();
	var a = $("#cybedetails_table").DataTable({
		'rowCallback' : function(row, data, index) {
			$(row).css('color', 'white')
		},
		columnDefs : [ {
			"targets" : [ 0, 1, 2, 3, 4, 5, 6, 7 ],
			"visible" : true,
			"searchable" : true,
		}, ],

		lengthChange : !1,
		pageLength : 5,
		lengthChange : false,
		lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
		retrieve : true,
		// dom: 'Blfrtip',
		scrollX : true,
		data : data,
		buttons : [ {
			extend : 'copy',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'print',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'pdf',
			title : 'Cyber Details',
			// title: 'Customized PDF Title',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'excel',
			// title: 'Customized EXCEL Title',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'csv',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		} ],
		"oLanguage" : {// the caption next to the search
			// box
			"sSearch" : "Search:"
		}
	}).buttons().container().appendTo(
			'#cybedetails_table_wrapper .col-md-6:eq(0)');

}

function bad_passwrd() {
	var data2 = [ {
		"count" : 4,
		"username" : "Angel"
	}, {
		"count" : 7,
		"username" : "mayur.pardeshi"
	}, {
		"count" : 1,
		"username" : "pratiksha.pawar"
	}, {
		"count" : 1,
		"username" : "vivek.warule"
	} ];
	var all1 = new Array();
	var name1 = new Array();

	for (i = 0; i < data2.length; i++) {

		all1[i] = data2[i]['count'];
		name1[i] = data2[i]['username'] + '(' + data2[i]['count'] + ')'

	}
	//console.log(name1)

	Highcharts.chart('container2', {
		colors: ['#70ccdc','#dc267f','#95d13c','#3c6df0','#12a3b4','#2f4b7c'],
		chart : {
			type : 'column'
		},
		xAxis : {
			categories : name1
		},

		plotOptions : {
			column:{
				borderWidth:0
			},
			series : {
				pointWidth : 30,
				
				
			}
		},

		series : [ {
			data : all1
		} ]
	});

	/* --------- */

	var data = [
			[ 1, "Angel", "192.168.0.20",
					" DESKTOP-GU7B8CN.veloxsolutions.local ", 4 ],
			[ 2, "mayur.pardeshi", "1", "", 7 ],
			[ 3, "pratiksha.pawar", "192.168.0.15",
					" DESKTOP-DUK3F5O.veloxsolutions.local ", 1 ],
			[ 4, "vivek.warule", "192.168.0.20",
					" DESKTOP-GU7B8CN.veloxsolutions.local ", 1 ] ];
	// $('#tablelisting').show();
	$('#cybedetails_table2').DataTable().destroy();
	var a = $("#cybedetails_table2").DataTable({
		'rowCallback' : function(row, data, index) {
			$(row).css('color', 'white')
		},
		columnDefs : [ {
			"targets" : [ 0, 1, 2, 3, 4 ],
			"visible" : true,
			"searchable" : true,
		}, ],

		lengthChange : !1,
		pageLength : 5,
		lengthChange : false,
		lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
		retrieve : true,
		// dom: 'Blfrtip',
		scrollX : true,
		data : data,
		buttons : [ {
			extend : 'copy',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'print',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'pdf',
			title : 'Cyber Details',
			// title: 'Customized PDF Title',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'excel',
			// title: 'Customized EXCEL Title',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'csv',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		} ],
		"oLanguage" : {// the caption next to the search
			// box
			"sSearch" : "Search:"
		}
	}).buttons().container().appendTo(
			'#cybedetails_table2_wrapper .col-md-6:eq(0)');
}

function bad_username_failure() {
	var data3 = [ {
		"count" : 2,
		"username" : "Angel"
	}, {
		"count" : 2,
		"username" : "RachanaNew1"
	}, {
		"count" : 2,
		"username" : "rachna"
	}, {
		"count" : 2,
		"username" : "veloxsolutions"
	} ];
	var all1 = new Array();
	var name1 = new Array();

	for (i = 0; i < data3.length; i++) {

		all1[i] = data3[i]['count'];
		name1[i] = data3[i]['username'] + '(' + data3[i]['count'] + ')'

	}
//	console.log(name1)

	Highcharts.chart('container3', {
		colors: ['#70ccdc','#dc267f','#95d13c','#3c6df0','#12a3b4','#2f4b7c'],
		chart : {
			type : 'column'
		},
		xAxis : {
			categories : name1
		},

		plotOptions : {
			column:{
				borderWidth:0
			},
			series : {
				pointWidth : 30,
				
				
			}
		},

		series : [ {
			data : all1
		} ]
	});

	/* ------------ */

	var data = [
	    [
	        1,
	        "Angel",
	        "192.168.0.20",
	        " DESKTOP-GU7B8CN.veloxsolutions.local ",
	        2
	    ],
	    [
	        2,
	        "RachanaNew1",
	        "192.168.0.20",
	        " DESKTOP-GU7B8CN.veloxsolutions.local ",
	        2
	    ],
	    [
	        3,
	        "rachna",
	        "192.168.0.20",
	        " DESKTOP-GU7B8CN.veloxsolutions.local ",
	        2
	    ],
	    [
	        4,
	        "veloxsolutions",
	        "192.168.0.20",
	        " DESKTOP-GU7B8CN.veloxsolutions.local ",
	        2
	    ]
	];
	// $('#tablelisting3').show();
	$('#cybedetails_table3').DataTable().destroy();
	var a = $("#cybedetails_table3").DataTable({
		'rowCallback' : function(row, data, index) {
			$(row).css('color', 'white')
		},
		columnDefs : [ {
			"targets" : [ 0, 1, 2, 3, 4 ],
			"visible" : true,
			"searchable" : true,
		}, ],

		lengthChange : !1,
		pageLength : 5,
		lengthChange : false,
		lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
		retrieve : true,
		// dom: 'Blfrtip',
		scrollX : true,
		data : data,
		buttons : [ {
			extend : 'copy',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'print',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'pdf',
			title : 'Cyber Details',
			// title: 'Customized PDF Title',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'excel',
			// title: 'Customized EXCEL Title',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'csv',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		} ],
		"oLanguage" : {// the caption next to the search
			// box
			"sSearch" : "Search:"
		}
	}).buttons().container().appendTo(
			'#cybedetails_table3_wrapper .col-md-6:eq(0)');

}

function lockout() {

	var data4 = [ {
		"count" : 20,
		"username" : "Administrator"
	}, {
		"count" : 43,
		"username" : "Guest"
	}, {
		"count" : 1,
		"username" : "mayur.pardeshi"
	}, {
		"count" : 1,
		"username" : "vivek.warule"
	} ];

	var all1 = new Array();
	var name1 = new Array();

	for (i = 0; i < data4.length; i++) {

		all1[i] = data4[i]['count'];
		name1[i] = data4[i]['username'] + '(' + data4[i]['count'] + ')'

	}

	Highcharts.chart('container4', {
		colors: ['#70ccdc','#dc267f','#95d13c','#3c6df0','#12a3b4','#2f4b7c'],
		chart : {
			type : 'column'
		},
		xAxis : {
			categories : name1
		},

		plotOptions : {
			column:{
				borderWidth:0
			},
			series : {
				pointWidth : 30,
				
				
			}
		},

		series : [ {
			data : all1
		} ]
	});

	/*----*/

	var data = [
			[ 1, "Guest", "", "B_16", "NA", "2022-12-07 17:38:46.0" ],
			[ 2, "Guest", "", "B_16", "NA", "2022-12-07 17:41:55.0" ],
			[ 3, "Administrator", "", "B_16", "NA", "2022-12-07 17:44:59.0" ],
			[ 4, "vivek.warule", "192.168.0.20", "DESKTOP-GU7B8CN", "NA",
					"2022-12-07 17:54:37.0" ],
			[ 5, "Guest", "", "B_105", "NA", "2022-12-07 17:57:34.0" ],
			[ 6, "Guest", "", "B_110", "NA", "2022-12-07 18:30:13.0" ],
			[ 7, "Guest", "", "B_110", "NA", "2022-12-07 18:33:20.0" ],
			[ 8, "Guest", "", "B_120", "NA", "2022-12-07 18:36:25.0" ],
			[ 9, "Administrator", "", "B_120", "NA", "2022-12-07 18:38:46.0" ],
			[ 10, "Guest", "", "B_110", "NA", "2022-12-07 18:39:42.0" ],
			[ 11, "Guest", "", "B_110", "NA", "2022-12-07 18:42:51.0" ],
			[ 12, "Guest", "", "B_110", "NA", "2022-12-07 18:45:58.0" ],
			[ 13, "Administrator", "", "B_110", "NA", "2022-12-07 18:46:37.0" ],
			[ 14, "Guest", "", "B_06", "NA", "2022-12-07 20:18:43.0" ],
			[ 15, "Guest", "", "B_06", "NA", "2022-12-07 20:21:51.0" ],
			[ 16, "Guest", "", "B_06", "NA", "2022-12-07 20:24:59.0" ],
			[ 17, "Guest", "", "B_118", "NA", "2022-12-08 10:59:37.0" ],
			[ 18, "mayur.pardeshi", "fe80::c5cc:8540:d3fc:aa2e%7", "TSS", "NA",
					"2022-12-08 11:14:17.0" ],
			[ 19, "Guest", "192.168.0.139", "DESKTOP-BIA09LR", "NA",
					"2022-12-08 11:30:07.0" ],
			[ 20, "Guest", "", "B_104", "NA", "2022-12-08 11:46:04.0" ],
			[ 21, "Administrator", "", "B_104", "NA", "2022-12-08 11:49:09.0" ],
			[ 22, "Guest", "", "B_10", "NA", "2022-12-08 11:54:35.0" ],
			[ 23, "Guest", "", "B_108", "NA", "2022-12-08 11:57:41.0" ],
			[ 24, "Administrator", "", "B_108", "NA", "2022-12-08 11:59:42.0" ],
			[ 25, "Guest", "", "B_114", "NA", "2022-12-08 12:21:16.0" ],
			[ 26, "Administrator", "", "B_114", "NA", "2022-12-08 12:24:47.0" ],
			[ 27, "Guest", "", "B_108", "NA", "2022-12-08 12:43:11.0" ],
			[ 28, "Administrator", "", "B_108", "NA", "2022-12-08 12:46:08.0" ],
			[ 29, "Guest", "192.168.0.228", "VSPL-PATCH-TEST", "NA",
					"2022-12-08 12:56:13.0" ],
			[ 30, "Guest", "", "B_106", "NA", "2022-12-08 12:59:20.0" ],
			[ 31, "Administrator", "", "B_106", "NA", "2022-12-08 13:01:45.0" ],
			[ 32, "Guest", "", "B_107", "NA", "2022-12-08 13:07:02.0" ],
			[ 33, "Administrator", "", "B_107", "NA", "2022-12-08 13:10:21.0" ],
			[ 34, "Guest", "", "WIN-QBHKIQRHP99", "NA", "2022-12-08 13:13:53.0" ],
			[ 35, "Administrator", "", "WIN-QBHKIQRHP99", "NA",
					"2022-12-08 13:16:42.0" ],
			[ 36, "Guest", "", "B_120", "NA", "2022-12-08 13:18:33.0" ],
			[ 37, "Guest", "", "B_105", "NA", "2022-12-08 14:27:27.0" ],
			[ 38, "Administrator", "", "B_105", "NA", "2022-12-08 14:30:30.0" ],
			[ 39, "Guest", "", "B_112", "NA", "2022-12-08 14:41:52.0" ],
			[ 40, "Guest", "", "B_112", "NA", "2022-12-08 14:45:00.0" ],
			[ 41, "Guest", "", "B_112", "NA", "2022-12-08 14:48:07.0" ],
			[ 42, "Guest", "", "B_112", "NA", "2022-12-08 14:51:16.0" ],
			[ 43, "Guest", "", "B_112", "NA", "2022-12-08 14:54:24.0" ],
			[ 44, "Guest", "", "B_112", "NA", "2022-12-08 14:57:36.0" ],
			[ 45, "Guest", "", "B_112", "NA", "2022-12-08 15:00:43.0" ],
			[ 46, "Guest", "", "B_112", "NA", "2022-12-08 15:03:54.0" ],
			[ 47, "Administrator", "", "B_112", "NA", "2022-12-08 15:05:08.0" ],
			[ 48, "Guest", "", "B_118", "NA", "2022-12-08 15:35:45.0" ],
			[ 49, "Administrator", "", "B_118", "NA", "2022-12-08 15:38:42.0" ],
			[ 50, "Guest", "", "B_119", "NA", "2022-12-08 16:06:24.0" ],
			[ 51, "Administrator", "", "B_119", "NA", "2022-12-08 16:09:15.0" ],
			[ 52, "Guest", "", "B_104", "NA", "2022-12-08 16:33:53.0" ],
			[ 53, "Administrator", "", "B_104", "NA", "2022-12-08 16:36:45.0" ],
			[ 54, "Guest", "", "B_05", "NA", "2022-12-08 16:45:22.0" ],
			[ 55, "Administrator", "", "B_05", "NA", "2022-12-08 16:48:06.0" ],
			[ 56, "Guest", "", "B_09", "NA", "2022-12-08 16:48:30.0" ],
			[ 57, "Guest", "", "B_15", "NA", "2022-12-08 17:14:50.0" ],
			[ 58, "Administrator", "", "B_15", "NA", "2022-12-08 17:15:14.0" ],
			[ 59, "Guest", "", "B_14", "NA", "2022-12-08 17:17:52.0" ],
			[ 60, "Guest", "", "B_107", "NA", "2022-12-08 18:24:07.0" ],
			[ 61, "Administrator", "", "B_107", "NA", "2022-12-08 18:26:48.0" ],
			[ 62, "Guest", "", "B_13", " TSS.veloxsolutions.local ",
					"2022-12-20 11:40:13.0" ],
			[ 63, "Administrator", "", "B_13", " TSS.veloxsolutions.local ",
					"2022-12-20 11:42:28.0" ],
			[ 64, "Guest", "", "B_118", " TSS.veloxsolutions.local ",
					"2022-12-20 11:46:40.0" ],
			[ 65, "Administrator", "", "B_118", " TSS.veloxsolutions.local ",
					"2022-12-20 11:49:07.0" ],
			[ 66, "Guest", "", "B_15", "NA", "2022-12-20 12:52:01.0" ],
			[ 67, "Administrator", "", "B_15", "NA", "2022-12-20 12:54:15.0" ],
			[ 68, "Guest", "", "B_03", "NA", "2022-12-20 13:05:44.0" ],
			[ 69, "Guest", "", "B_103", "NA", "2022-12-20 13:12:50.0" ],
			[ 70, "Administrator", "", "B_103", "NA", "2022-12-20 13:14:55.0" ],
			[ 71, "Guest", "", "B_111", "NA", "2022-12-20 13:21:26.0" ],
			[ 72, "Administrator", "", "B_111", "NA", "2022-12-20 13:23:31.0" ] ];
	// $('#tablelisting').show();
	$('#cybedetails_table4').DataTable().destroy();
	var a = $("#cybedetails_table4").DataTable({
		'rowCallback' : function(row, data, index) {
			$(row).css('color', 'white')
		},
		columnDefs : [ {
			"targets" : [ 0, 1, 2, 3, 4, 5 ],
			"visible" : true,
			"searchable" : true,
		}, ],

		lengthChange : !1,
		pageLength : 5,
		lengthChange : false,
		lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
		retrieve : true,
		// dom: 'Blfrtip',
		scrollX : true,
		data : data,
		buttons : [ {
			extend : 'copy',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'print',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'pdf',
			title : 'Cyber Details',
			// title: 'Customized PDF Title',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'excel',
			// title: 'Customized EXCEL Title',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		}, {
			extend : 'csv',
			title : 'Cyber Details',
			filename : 'Cyber Details',
			exportOptions : {
				columns : [ 1, 2, 3, 4 ],
				search : 'applied',
				order : 'applied'
			}
		} ],
		"oLanguage" : {// the caption next to the search
			// box
			"sSearch" : "Search:"
		}
	}).buttons().container().appendTo(
			'#cybedetails_table4_wrapper .col-md-6:eq(0)');
}

$('.tabs-nav a').on('click', function(event) {

	event.preventDefault();

	$('.tab-active').removeClass('tab-active');
	$(this).parent().addClass('tab-active');
	$('.tabs-stage div').hide();
	$($(this).attr('href')).show();
});

$('.tabs-nav a:first').trigger('click'); // Default
