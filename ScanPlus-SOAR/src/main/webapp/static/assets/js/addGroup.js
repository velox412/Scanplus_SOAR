var rules_basic = {

	condition : 'OR',
	rules : [ {
		id : 'ip_address',
		operator : 'equal',
		value : '192.168.0.204',

	} ],
	condition : 'AND',
	rules : [ {
		id : 'ip_address',
		operator : 'equal',
		value : '192.168.0.204',

	} ],
};

/*
 * Smart('#builder', class {
 * 
 * get properties() { return { allowDrag: true, fields: [ { label: 'Id',
 * dataField: 'id', dataType: 'number' }, { label: 'Product', dataField:
 * 'productName', dataType: 'string' }, { label: 'Unit Price', dataField:
 * 'price', dataType: 'number' }, { label: 'Purchased', dataField: 'purchased',
 * dataType: 'datetime' }, { label: 'Available', dataField: 'available',
 * dataType: 'boolean' } ] } } });
 */

$('#builder').queryBuilder({
	/*
	 * plugins: { 'bt-tooltip-errors': { delay: 100 }, 'sortable': null },
	 */
	icons : {

		add_rule : 'fa fa-plus',

		remove_rule : 'fa fa-trash',
		sort : 'fa fa-sort',
		error : 'icon-warning-sign'
	},
	allow_groups : false,
	sort_filters : true,
	display_errors : true,
	inputs_separator : ',',
	filters : [ {
		id : 'ip_address',
		label : 'IP Address',
		type : 'string',

		validation : {
			format : /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/,
			// format : 'object',

			messages : {
				format : 'The provided IP is not valid'
			},
			allow_empty_value : false
		}

	}, {
		id : 'l_datasource',
		label : 'Data Source',
		type : 'string',

	}, {
		id : 'l_destination_ip',
		label : 'Destination IP',
		type : 'string',
	}, {
		id : 'l_destination_port',
		label : 'Destination Port',
		type : 'string',
	}, {
		id : 'l_level',
		label : 'Level',
		type : 'string',
	}, {
		id : 'l_msg',
		label : 'Message',
		type : 'string',
	}, {
		id : 'l_param',
		label : 'Parameter',
		type : 'string',
	}, {
		id : 'l_protocol',
		label : 'Protocol',
		type : 'string',
	}, {
		id : 'l_rawmsg',
		label : 'Raw Message',
		type : 'string',
	}, {
		id : 'l_severity',
		label : 'Severity',
		type : 'string',
	}, {
		id : 'l_source_ip',
		label : 'Source IP',
		type : 'string',
	}, {
		id : 'l_source_port',
		label : 'Source Port',
		type : 'string',
	}, {
		id : 'l_subtype',
		label : 'Sub Type',
		type : 'string',
	}, {
		id : 'l_threat',
		label : 'Threat',
		type : 'string',
	}, {
		id : 'l_value',
		label : 'Value',
		type : 'string',
	// placeholder:'Enter valid value',
	}

	],

// rules : rules_basic
});

// document.getElementByClass('btn btn-xs btn-success').style.display = 'none';
$('#btn-reset').on('click', function() {
	$('#builder').queryBuilder('reset');
	reload = location.reload();
});

$('#btn-set').on('click', function() {
	$('#builder').queryBuilder('setRules', rules_basic);
});

$('#btn-get').on('click', function() {

	var result = $('#builder').queryBuilder('getRules');

	if (!$.isEmptyObject(result)) {
		// alert(JSON.stringify(result));

		// alert("please enter value")
		resultList(JSON.stringify(result));
	}

});

function resultList(Jsondata) {
	// alert("inside result"+Jsondata)
	$('#headerspinner').show();
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/admin/resultListofJquery";
	$.ajax({
		type : 'POST',
		url : serviceUrl,
		dataType : 'json',
		data : "Jsondata=" + Jsondata

	}).done(function(data) {
		// alert(data)
		$('#headerspinner').hide();
		$('#policyloading').show();
		$('#Listingthreate').DataTable().destroy();
		var a = $("#Listingthreate").DataTable({
			'rowCallback' : function(row, data, index) {
				$(row).css('color', 'white')
			},

			lengthChange : !1,
			pageLength : 10,
			lengthChange : false,
			lengthMenu : [ [ 10, 50, 100, -1 ], [ 10, 50, 100, "All" ] ],
			retrieve : true,
			scrollX : true,
			data : data,

			"oLanguage" : {

				"sSearch" : "Search:"
			}
		})
		/*
		 * .buttons().container().appendTo( '#Listingthreate_wrapper
		 * .col-md-6:eq(0)');
		 */

	});

}
