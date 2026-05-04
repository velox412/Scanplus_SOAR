<%@ page language="java" contentType="text/html; charset=ISO-8859-1"
	pageEncoding="ISO-8859-1"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="ISO-8859-1">
<title>JQuery Builder</title>


<!-- CSS only -->
<link
	href="https://cdn.jsdelivr.net/npm/jQuery-QueryBuilder/dist/css/query-builder.default.min.css"
	rel="stylesheet" type="text/css">
<link
	href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css"
	rel="stylesheet" />

<!-- JavaScript Bundle with Popper -->
<script src="<%=request.getContextPath()%>/resources/js/jquery-3.1.0.js"></script>
<script
	src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
<script
	src="<%=request.getContextPath()%>/resources/querybuilder/jquery-extendext.js"></script>
<script
	src="https://cdn.jsdelivr.net/npm/jQuery-QueryBuilder/dist/js/query-builder.min.js"></script>
<script
	src="https://cdn.jsdelivr.net/npm/jQuery-QueryBuilder/dist/js/query-builder.standalone.min.js"></script>


</head>
<body>


	<div id="builder"></div>
	<div class="btn-group">
		<button class="btn btn-warning" id="btn-reset">Reset</button>
		<button class="btn btn-success" id="btn-set">Set rules</button>
		<button class="btn btn-primary" id="btn-get">Get rules</button>
	</div>

	<script>
		var rules_basic = {
			condition : 'AND',
			rules : [ {
				id : 'price',
				operator : 'less',
				value : 10.25
			}, {
				condition : 'OR',
				rules : [ {
					id : 'category',
					operator : 'equal',
					value : 2
				}, {
					id : 'category',
					operator : 'equal',
					value : 1
				} ]
			} ]
		};

		$('#builder').queryBuilder(
				{
					/* plugins : [ 'bt-tooltip-errors' ], */

					filters : [
							{
								id : 'name',
								label : 'Name',
								type : 'string'
							},
							{
								id : 'category',
								label : 'Category',
								type : 'integer',
								input : 'select',
								values : {
									1 : 'Books',
									2 : 'Movies',
									3 : 'Music',
									4 : 'Tools',
									5 : 'Goodies',
									6 : 'Clothes'
								},
								operators : [ 'equal', 'not_equal', 'in',
										'not_in', 'is_null', 'is_not_null' ]
							}, {
								id : 'in_stock',
								label : 'In stock',
								type : 'integer',
								input : 'radio',
								values : {
									1 : 'Yes',
									0 : 'No'
								},
								operators : [ 'equal' ]
							}, {
								id : 'price',
								label : 'Price',
								type : 'double',
								validation : {
									min : 0,
									step : 0.01
								}
							}, {
								id : 'id',
								label : 'Identifier',
								type : 'string',
								placeholder : '____-____-____',
								operators : [ 'equal', 'not_equal' ],
								validation : {
									format : /^.{4}-.{4}-.{4}$/
								}
							} ],

					rules : rules_basic
				});

		$('#btn-reset').on('click', function() {
			$('#builder').queryBuilder('reset');
		});

		$('#btn-set').on('click', function() {
			$('#builder').queryBuilder('setRules', rules_basic);
		});

		$('#btn-get').on('click', function() {
			var result = $('#builder').queryBuilder('getRules');

			if (!$.isEmptyObject(result)) {
				alert(JSON.stringify(result, null, 2));
			}
		});
	</script>


</body>
</html>