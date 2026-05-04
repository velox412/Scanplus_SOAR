window.onload = function() {
$('#FromDate').datetimepicker({
		autoclose : true,
		format : 'yyyy-mm-dd hh:ii:ss',
		todayHighlight : !0
	}).on('change', function() {
		callToolTipCreateUser('FromDate', 'hide');
	});
}