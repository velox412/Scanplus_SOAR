window.onload = function() {
	var ctx = document.getElementById("myChart").getContext('2d');

	var myChart = new Chart(ctx, {
		type : 'line',

		data : {
			labels : [ "14:30", "14:40", "14:50", "15:00", "15:10", "15:20",
					"15:30", "15:40", "15:50", "16:00" ],
			datasets : [ {
				label : 'CPU', // Name the series
				data : [ 28, 22, 43, 32, 12, 10, 15, 41, 12, 1 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#F7B42C', // Add custom color border (Line)
				backgroundColor : '#F7B42C', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'RAM', // Name the series
				data : [ 15, 41, 10, 1, 32, 28, 42, 47, 22, 10 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#9FA4c4', // Add custom color border (Line)
				backgroundColor : '#9FA4c4', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'DRIVE', // Name the series
				data : [ 28, 22, 47, 22, 10, 42, 25, 11, 22, 1 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#0CBABA', // Add custom color border (Line)
				backgroundColor : '#0CBABA', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			} ]
		},
		options : {
			responsive : true, // Instruct chart js to respond nicely.
			maintainAspectRatio : false, // Add to prevent default behaviour
		// of full-width/height
		}
	});

	chart1();
	chart2();
	chart3();

}

function chart1() {
	var ctx = document.getElementById("myChart1").getContext('2d');

	var myChart1 = new Chart(ctx, {
		type : 'line',

		data : {
			labels : [ "14:30", "14:40", "14:50", "15:00", "15:10", "15:20",
					"15:30", "15:40", "15:50", "16:00" ],
			datasets : [ {
				label : 'CPU', // Name the series
				data : [ 28, 22, , 32, 12, 36, 9, 47, 41, 12, 1 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#F7B42C', // Add custom color border (Line)
				backgroundColor : '#F7B42C', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'RAM', // Name the series
				data : [ 28, 22, 47, 22, 10, 15, 41, 12, 1, 42 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#9FA4c4', // Add custom color border (Line)
				backgroundColor : '#9FA4c4', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'DRIVE', // Name the series
				data : [ 28, 22, 41, 12, 1, 47, 22, 10, 42, 15 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#0CBABA', // Add custom color border (Line)
				backgroundColor : '#0CBABA', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			} ]
		},
		options : {
			responsive : true, // Instruct chart js to respond nicely.
			maintainAspectRatio : false, // Add to prevent default behaviour
		// of full-width/height
		}
	});

}

function chart2() {
	var ctx = document.getElementById("myChart2").getContext('2d');

	var myChart2 = new Chart(ctx, {
		type : 'line',

		data : {
			labels : [ "14:30", "14:40", "14:50", "15:00", "15:10", "15:20",
					"15:30", "15:40", "15:50", "16:00" ],
			datasets : [ {
				label : 'CPU', // Name the series
				data : [ 15, 28, 22, 42, 22, 10, 47, 41, 12, 1 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#F7B42C', // Add custom color border (Line)
				backgroundColor : '#F7B42C', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'RAM', // Name the series
				data : [ 22, 10, 28, 12, 1, 22, 47, 15, 41, 42 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#9FA4c4', // Add custom color border (Line)
				backgroundColor : '#9FA4c4', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'DRIVE', // Name the series
				data : [ 10, 28, 22, 42, 15, 41, 12, 1, 47, 22 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#0CBABA', // Add custom color border (Line)
				backgroundColor : '#0CBABA', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			} ]
		},
		options : {
			responsive : true, // Instruct chart js to respond nicely.
			maintainAspectRatio : false, // Add to prevent default behaviour
		// of full-width/height
		}
	});

}

function chart3() {
	var ctx = document.getElementById("myChart3").getContext('2d');

	var myChart3 = new Chart(ctx, {
		type : 'line',

		data : {
			labels : [ "14:30", "14:40", "14:50", "15:00", "15:10", "15:20",
					"15:30", "15:40", "15:50", "16:00" ],
			datasets : [ {
				label : 'CPU', // Name the series
				data : [ 1, 42, 22, 10, 15, 28, 22, 47, 41, 12 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#F7B42C', // Add custom color border (Line)
				backgroundColor : '#F7B42C', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'RAM', // Name the series
				data : [ 28, 22, 47, 22, 10, 15, 41, 12, 1, 42 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#9FA4c4', // Add custom color border (Line)
				backgroundColor : '#9FA4c4', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			}, {
				label : 'DRIVE', // Name the series
				data : [ 10, 42, 15, 41, 12, 1, 28, 22, 47, 22 ], // Specify
				// the
				// data
				// values
				// array
				fill : false,
				borderColor : '#0CBABA', // Add custom color border (Line)
				backgroundColor : '#0CBABA', // Add custom color background
				// (Points and Fill)
				borderWidth : 1
			// Specify bar border width
			} ]
		},
		options : {
			responsive : true, // Instruct chart js to respond nicely.
			maintainAspectRatio : false, // Add to prevent default behaviour
		// of full-width/height
		}
	});

}