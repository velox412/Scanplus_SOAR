/**
 * 
 */
$(function() {
	//alert('ok')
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
function threatAction() {
	
	var checkboxes = document.querySelectorAll('input[name="check"]:checked'), values = [];
	Array.prototype.forEach.call(checkboxes, function(el) {
		values.push(el.value);
		//console.log(values);

	});
	var temp = new Array();
	var l_source_ip = "";
	var l_datasource = "";
	var l_dest_ip = "";

	temp = values.toString().split(",");

	if (temp == 0) {
		swal({
			width : '250',
			text : "Select Atleast One Application",
		});
	} else {
		for (var i = 0; i < temp.length; i++) {
			var l_datasource1 = document.getElementById("l_datasource"
					+ temp[i]).value;
			l_datasource += l_datasource1 + ","
			var l_source_ip1 = document.getElementById("l_source_ip" + temp[i]).value;
			l_source_ip += l_source_ip1 + ","
			var l_dest_ip1 = document.getElementById("l_dest_ip" + temp[i]).value;
			l_dest_ip += l_dest_ip1 + ","
		}
	}
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/apply_Action";
	$.ajax(
			{
				type : 'POST',
				url : serviceUrl,
				dataType : 'json',
				data : "datasource=" + l_datasource + "&source_ip="
						+ l_source_ip + "&dest_ip=" + l_dest_ip,
			}).done(function(data) {

	});
}

function setAction() {
	var value = $('#actiontype').val();
	if (value === "block") {
		$('#action_blochdiv').show();
	} else {
		$('#action_blochdiv').hide();
	}

}
$("#checkAll").click(function() {
//alert('ok')
	if (this.checked) {

		$(".check2").prop('checked', true);
		//$(".moduleds1").prop('checked', true);
		// $("").prop('checked', true);
	} else {
		$(".check2").prop('checked', false);
	//	$(".moduleds1").prop('checked', false);
		// $(".moduleds']").prop('checked', false);
	}

});
