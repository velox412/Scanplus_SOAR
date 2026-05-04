$(function() {
	
	
	var html = '<font style="font-size: 16px"> Threat Summary</font>';
	 document.getElementById("b1").innerHTML = html;
	var a = $("#dataTable12").DataTable(
			{
				
				"paging" : false,
				"ordering" : true,
				"info" : false,
				"searching" : false,
				'rowCallback' : function(row, data, index) {
					var str=data[9];
					var datastr = str.substring(str.indexOf('>') + 1);
					if (datastr != 'NA') {
						$(row).css('color', 'red')
					} else {
						$(row).css('color', 'white')
					}
				},
				'columnDefs' : [ {
					targets : '_all',
					render : function(data, type, row) {
						return (data == 'NA' || data == 'na') ? '-' : data
					}
				} ]
				
			});
	
});
$(function() {
	//alert('ok')
	var html = '<font style="font-size: 16px"> Threat Summary</font>';
	 document.getElementById("b1").innerHTML = html;
	var a = $("#dataTable13").DataTable(
			{
				
				"paging" : false,
				"ordering" : true,
				"info" : false,
				"searching" : false,
				'rowCallback' : function(row, data, index) {
					var str=data[9];
					var datastr = str.substring(str.indexOf('>') + 1);
					if (datastr != 'NA') {
						$(row).css('color', 'red')
					} else {
						$(row).css('color', 'white')
					}
				},
				'columnDefs' : [ {
					targets : '_all',
					render : function(data, type, row) {
						return (data == 'NA' || data == 'na') ? '-' : data
					}
				} ]
				
			});
	
});
$(function() {
	//alert('ok')
	var html = '<font style="font-size: 16px"> Threat Summary</font>';
	 document.getElementById("b1").innerHTML = html;
	var a = $("#dataTable14").DataTable(
			{
				
				"paging" : false,
				"ordering" : true,
				"info" : false,
				"searching" : false,
				'rowCallback' : function(row, data, index) {
					var str=data[9];
					var datastr = str.substring(str.indexOf('>') + 1);
					if (datastr != 'NA') {
						$(row).css('color', 'red')
					} else {
						$(row).css('color', 'white')
					}
				},
				'columnDefs' : [ {
					targets : '_all',
					render : function(data, type, row) {
						return (data == 'NA' || data == 'na') ? '-' : data
					}
				} ]
				
			});
	
});