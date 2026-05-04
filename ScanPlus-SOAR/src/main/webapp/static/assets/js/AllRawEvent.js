var time2 = "Today";
var status = "open";
var page = 1;

window.onload = function() {

	const date = new Date();
	let day = date.getDate();
	let month = date.getMonth() + 1;
	let year = date.getFullYear();
	let hour = date.getHours();
	let Minute = date.getMinutes();

	// This arrangement can be altered based on how we want the date's format to
	// appear.
	let currentDate = `${day}-${month}-${year}`;

	if (Minute < 10) {
		Minute = '0' + Minute;
	}

	if (hour >= 12) {
		$('#datetime').html(
			currentDate + ' 00:00 am to ' + hour + ':' + Minute + ' pm');

	}

	if (hour < 12) {
		$('#datetime').html(
			currentDate + ' 00:00 am to ' + hour + ':' + Minute + ' am');

	}

	// Rulelisting(status, time2)
	var rulename = $('#rule_add').val();
	// alert(rulename);
	// $('#Action').val(rulename);
	// alert("hiiiii");

	var html = '<font style="font-size: 13px"> Device Type Dashboard</font>';
	document.getElementById("b1").innerHTML = html;


	loadData();

	// Change page inline function
	window.changePage = function(direction) {
		if (direction === -1 && page > 1) page--;
		else if (direction === 1) page++;
		loadData();
	}

	// Change status inline function
	window.changeStatus = function(newStatus) {
		status = newStatus;
		page = 1; // reset to first page when status changes
		loadData();
	}


	function loadData() {
		//		alert("inside load data ")
		$('#loaderrrrlist').show();
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/Rulelistingon";
		var d = [];
		$
			.ajax({
				type: 'POST',
				url: serviceUrl,
				dataType: 'json',
				data: 'time=' + time2 + '&page=' + page
			})
			.done(
				function(data) {
					//					alert("Rulelistingon" + JSON.stringify(data));
					console.log("data of rulename ajaxaada::"
						+ JSON.stringify(data));

					$('#loaderrrrlist').hide();

					function format(data, i) {

						var resultsa = data.Message;
						//					alert(resultsa)
						// console.log("resultsa"+resultsa)
						tempputhere = resultsa.substring(0, resultsa.length - 1);

						var str1234 = tempputhere;
						// str1234 = str1234.split("/r/n").join("<br />");
						str1234 = str1234.split("\\n").join("<br />");
						str1234 = str1234.split("\\t").join("&#9");
						// alert("str1234:"+JSON.stringify(str1234));
						tempputhere = str1234;
						// alert("tempputhere:"+JSON.stringify(tempputhere));
						// alert('myjson')
						console.log("myss jsonn :: " + tempputhere)

						// const regex = /Image:\s(.+)/;
						// // Use the regex pattern to extract the Image
						// value
						// const match = tempputhere.match(regex);
						// if (match) {
						// const imageValue = match[1].trim();
						// alert("Image:", imageValue);
						// } else {
						// alert("Image not found in the input text.");
						// }

						const imageRegex = /Image:\s+(.+)/;
						const match = tempputhere.match(imageRegex);

						if (match && match.length > 1) {
							const imageValue = match[1].trim();
							//								 alert("Image:"+ imageValue);
						} else {
							//                            alert("Image not found in input text.");
						}

						console.log(i)
						return '<pre style="white-space: pre-wrap;max-height: 250px;" id="preidexpand'
							+ i + '"></pre>';

						// alert(data)
					};
					// $.fn.dataTable.ext.errMode = 'none';
					// $('#Rulelisting').DataTable().destroy();


					// + (JSON.stringify(data)));
					// $('#loaderrrrlist').hide();

					// console.log("data of d ::"
					// + (JSON.stringify(d)));

					var table = $("#Rulelisting")

						.DataTable(
							{
								"data": data,
								"columns": [

									/*{
										className: 'details-control',
										defaultContent: '',
										data: null,
										orderable: false
									},*/
									{
										"data": "ProcessTree"
									},
									{
										"data": "Type1"
									},
									{
										"data": "Action",
										"title": "Action"
									},
									{
										"data": "DateTime",
										"title": "Timestamp"
									},
									{
										"data": "rulename",
										"title": "Rule"
									}, {
										"data": "status",
										"title": "Status"
									}, {
										"data": "severity",
										"title": "Severity"
									}, {
										"data": "Risk",
										"title": "Risk Score"
									}, {
										"data": "alertreason",
										"title": "Reason"
									},

									//									{
									//										"data": "Hostip",
									//										"title": "Host Ip"
									//									}

									{
										"data": null,
										"title": "Host Ip",
										"render": function(data, type, row, meta) {
											const maskedIp = row.Hostip || "NA";     // this now contains Base64
											const fullIp = row.FullHostip || "NA";   // full original IP
											const spanId = "ip-" + meta.row;         // unique ID per row

											return `
									            <span id="${spanId}">${maskedIp}</span>
									            <i class="fa fa-eye" style="cursor:pointer;margin-left:6px;"
									               onclick="toggleIp('${spanId}','${fullIp}')"></i>
									        `;
										}
									}

									// {
									// "data" : "Sourceip",
									// "title" : "Source Ip"
									// },
									// {
									// "data" : "Path",
									// "title" : "Path"
									// }

								],
								"order": [[3, "desc"]],
								lengthChange: !1,
								pageLength: 10,
								lengthChange: false,
								lengthMenu: [[10, 50, 100, -1],
								[10, 50, 100, "All"]],
								retrieve: true,

								fixedColumns: true,
								columnDefs: [
									{
										"width": 20,
										"targets": 0
									},
									{
										// "targets": [11, 12,
										// 13,14],
										"visible": false,
										"searchable": false,
									},
									{
										"targets": [0, 1, 2,
											3, 4, 5],
										"visible": true,
										render: function(data,
											type, row) {

											return (data == 'NA' || data == 'na') ? '-'
												: data
										},

									},
									{

										// "targets": [9, 10],

										"render": function(
											data, type,
											full, meta) {

											if (data == 'NA'
												|| data == 'na') {
												return '-';
											} else {
												return "<div class='text-wrap width-100'>"
													+ data
													+ "</div>";
											}
										},

									},],
								language: {

									search: 'Search:',

								},
								scrollX: true,
								dom: 'Blfrtip',
								buttons: [
									{
										extend: 'copy',
										title: 'AlertsDetails',
										filename: 'AlertsDetails',
										exportOptions: {
											// columns :[
											// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
											columns: ':visible',
											search: 'applied',
											order: 'applied'
										}
									},
									{
										extend: 'print',
										title: 'AlertsDetails',
										filename: 'AlertsDetails',
										exportOptions: {
											// columns :[
											// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
											columns: ':visible',
											search: 'applied',
											order: 'applied'
										}
									},
									/*
									 * { extend: 'pdf', title :
									 * 'SysLog Report', filename :
									 * 'SysLog Report', pageSize :
									 * 'A0', orientation :
									 * 'landscape',
									 * exportOptions : { columns :[
									 * 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
									 * //columns : ':visible',
									 * //columns : ':visible',
									 * search : 'applied', order :
									 * 'applied' } },
									 */
									{
										extend: 'excel',
										// title:
										// 'Customized EXCEL
										// Title',
										title: 'AlertsDetails',
										filename: 'AlertsDetails',
										exportOptions: {
											// columns :[
											// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
											columns: ':visible',
											search: 'applied',
											order: 'applied'
										}
									},
									{
										extend: 'csv',
										title: 'AlertsDetails',
										filename: 'AlertsDetails',
										exportOptions: {
											// columns :[
											// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
											columns: ':visible',
											order: 'applied'
										}
									},
									{
										text: 'JSON',
										className: 'btn btn-primary m-t-10',
										action: function(e,
											dt, button,
											config) {
											var data = dt.buttons
												.exportData();
											$.fn.dataTable
												.fileSave(
													new Blob(
														[JSON
															.stringify(data)]),
													'AlertsDetails.json');
										}
									},
									{
										text: 'RAW',
										className: 'btn btn-primary m-t-10',
										action: function(e,
											dt, button,
											config) {
											var data = dt.buttons
												.exportData();

											$.fn.dataTable
												.fileSave(
													new Blob(
														[JSON
															.stringify(data)]),
													'AlertsDetails.txt');
										}
									},
									{
										text: 'PDF',
										extend: 'pdfHtml5',
										className: 'btn btn-primary m-t-10',
										filename: 'AlertsDetails',
										orientation: 'landscape', // portrait
										// ,
										// landscape
										pageSize: 'A4', // A3 ,
										// A4 ,
										// A5 ,
										// A6 ,
										// legal
										// ,
										// letter

										customize: function(
											doc) {
											doc.content.splice(
												0, 1);

											// console.log(doc.content);

											var veloxlogo = 'data:image/jpeg;base64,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MC666CISZW2m11w2LZHonmEIrusiIkQiEaZMmcI111zTbmwA119//S7ff/myd2X+/PmICNf9/Kd74hV3iG19y0wmI67rrTXHcbBtm379+lFWtuctOXurv7u7aGcPjEajgV/Ax9HHHKuuvfZaLMsim82yceNGlixZsqfHvU34km530Z2P60dY/rsXQn3dFnn11VcpKytDKcWpp55KeUUfBVDZr78677zz0HUd0zSpr6/nlb+/tFtC1Tu+1ycdAt/c3MxLL73Eyy+/zNtvv/2JPLP0HS+6+FJ1+OGHE41GOeyww/ja174WnLdhwwYee+wxnnvuOVauXBn8/XOfP0addtpphEIhRo0axUUXXbRbx7czay0UCmEYni8Y6MRY9hTTAwJ/ez6fx7KsTmP7V5HNZnnllVdYvnw577zzDrlsuselb2zrW8ZiMZVIJNTVV1/NpEmTqKys5MILL9zuvVKpT6byzX8y04MSjc+yLPL5PLqudzKLfPGLX+T3v/89GzZswLIsXn755d0+kJ0NKtgRdpYB9gS89dZbgeSnlOLQQw9td/zII4+ktbWVWCyGZVm8//77273fjqS21tZWKS8v73R8RyaW3S0NiuMQMgxc10XX9U/EZFX6jpl0UmJxT8r+cMVH/PmutkAQy7KIx+Pkcp52V4orr7ySn8z/qVqxYgVDhw7dqednMhnZXaYsEScQWLUetuQ1TcMwDASFaZq7/f75fJ54JEqyuQXlSreZfCaTklhs99GbXUXHvXTuuedu93yfRnY35akXXSPQ+OLxOCIShByXIlFWoWbMmIGmaYRCIZYsWdLtmnvZbLZb5+0uplc69r2N8S1btox4PE42myWRSNC3b992x2PlFWrfffelUCigaRorVqzY5r0ymcwOmVNHppdMJrs1YbtbGjQMA9u2A19yd5hed9dVKbYlLftMryvE43FaWlrQNK2dJQTaNKkdSeHpdGctZFtMr7vfoBSu6+K6bltgSw+C4zjB+JRSpFOt/9Km7GSNcNzSY9u9tlQb3BWm9++whOzqXtpVprcr++Y/EcEusSyLQqHQaXP7GDVqFIVCgUKhwNq1a4luY+HU1tbKokWLpKamRqB7H7aUcGzvw2QyGVmyZIl88MEH0hUxAY/xlf50RZSSyaQ0NDTI4sWLpaGhQbZHbDou9hUrVkhNTc12r2ltbZXa2lpZunSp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';
											// var sebilogo
											// ='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJcAAACTCAYAAACDDotvAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAFhMSURBVHhe7X0HvFXFtT4iVcXEgoKFeus551aaIFhjQbCiFAsgKCpSpPcmHcTyN5pm3ouJBSW+vJfyrElMYqyxC1IFKTaCKPU2WP/vW2tm733ObSAo8GT97rqzz+y9p61v1qypu4bsFlF2ZD93VcBJjwU/vP9hPjS5LOAScBH8SsElYLvWh8hKuyLuDvA2MJ6phAxcEbKw9gBcjrz/YT502cBVqgAzcJGrAhepCEyAVQWuSokBRfkw/V+jKMC8EjGiW2JuErhAwTVB5Z6phPYCXKnMwOkepkOaAJYodkJycq4IXBW/UI5qhIj1HCXvRyB5pJK9SqQbBdlh99ByQR4sHjCp4Ine98zX/XUVVA24ouTve5ARWHQ9uA7zocegKGiirOSeiVKFz1VMAJcZcEkRkvii90rlPQz8MB0CFJVllAMlEm2tohxtsSqmFHBFiBFEAVURayIO0yFNAZicUAOZenB5MPlrDj+QqwcYwFUJRvyNCO8qZacV7i4LkA2qb1YP86HHBgyyBxLdkOw5Kp9dsgvyJwxKy2hrl8ju3YaFqqgScEUj9YyIXIBluxkpXDzi3z/MhyYbUdYOXPDcTcYvSpugok6ByKW4GB5KySCsjCoAlwcVIwPvLkbAxaqtysqoqSzSUjyGn4f5EGYFERnyDBj/9D7kWwq3BMLmdRnc7VBa9lyplJQQH1VTFeBy7PThzu0i//unV2Thwr/Lot++IY8//oY8+eQ7+P0W+F/yxOP/OuweYm7AC1+VJ574B/ifdv/xt8Hvqrto0dvyyCOvy5OPfyBPLnxTVq/eCPARIwRiMnJSKWX6xwMLLv3Jzmv1it3SrnV/qX/k2XL8MVfJcQ2uleMb9AHfoHziYfeQc5WPudHcY7sbq1ztmeOPvVZOPK67nHRidzm23hVybP3z5c031gWQKS0lViqnSsAFdsAq2QmViLb2y40iF/1oksTTh0rr3BmSlz1fcrPukvys+ZKfPfcwH4pM2WXdA16A37MkP3Yn3DmQ7VyVb15sjiQyJkthzjRpk5gp6U1vltde/RRNIrFCIl4qp5RVEXyYb7qup7tXgp+rV4mcf84oyY3fIXmJSZLInCmJrNmSkzUDfOdhPiQZssukDGdJTvYkyYlNgDsVcp2lslU3c5oUxKdLouVUyW45WP750nq1y4xcK1cJVQ0u/PY9hTWrRS780WiJZw0GwCZKQQIRZyNxsemSG5sGnlIF834qV/RcKlf1zuSU3/7+98mNMv2i/v53Krv72ZCb8mxzIdPc+Hi9lxObCZABdHDzYmilwIn0GdBct0FzfYbOHTChCNsTcAXEBz3bi4o9/Fz7McB1/liAaygSMNkiVHAhIQBYDhMV9xmg4E34ednTwMzETMeWKT7PjOTFp6L2TJLCBGoSXM+FCdaqaCGA9R0XPguD6dDwLY7vn4sygQYqREWnH5u1WPoUrfhavgmUbSAXVxn5DoCTlzUH74IhE1MQXma+zENZKSOejGYD5LXXNkQgUzmwSCmrIvCwoslde3DhnwdXTuYwZASgiTvVCnDF4yHATPgh+4IIwWWJjoIxP4H3sqYq0Ari06QwFzUG7zH8pAySNY4wnmhBfx85H5Wcgs/JBKjQfOUn4A/ZxDInK0fL2djAk4dmz7QWZVe+PMuVO+ST1uKmZHAFFxXTfgAXgeLAoolM4WgCA/8pyDAyDo5nISwWiGrCqVo4dGMZk6CdGH4kXA2H4EShaK1j4UTD/f4xZZEfQ8WEm5NlTVt+zmSwN1scuIJyMq2fF6PmN7BZ+R6U4LLEeS6XKLImPswAM+jBxXcS2eiloDDiWVDtcLMdsPJzXOEE7zP8CLgUYAzfCun76FIWNCkIsHyAKJ41TsHDMmOlJbBMLtZihOCCfeWes/JlmAcTuKBhfKI0s5oQ3/R5hl+Q+AioHOflT5dshBdHc5iAnUWgkfPQ9Y1loueiv2E7KOMdf01gB36w076XLoACodM2jadPkrb5VtkoG4KsMI82FMrdA0Tl4bU97yGMQw9czAAZ1xFgJYOLTeMUycoYL9kxaCoYn60KZqrWYo2j1iIzHtpixmgCwObyObD7/f1klFnOTGmdSy0O+xQcT5smBarxxwFgo1y5p8qGcjGZ7C24Xt0ncAW0r+Cii98uEyG4TE1bL9OMyUJoLxZWy2bDAK5RktZ8iLRoOgg8RNKaDkvijKZDJa3ZYLiD1DX/Ed9bbt4YZXTacIm1GCstTx8hsbTxanu1ykVlpF3letVWyUP2lXtPwUVZHyTg8sBiokNg8bkAWNkRmwlqPjc2Rpqc2k96dn9AenS/R/r0eUBuuPY+8P1yQ68fS++eDzrGda/7wffYfdy7oedPv5/c60Hp1/sX0v2qe6R/n4f0d89u90s8+3bJTh+Gch0HgFm5e5CYTCgH3xGzzpiX48EDLqhhS4wlKEhUkFjYVKgddLPTkVH3TjzDTx/Ns+mGzEk6r/XH//lMpxa44oIz8n52Xpf2cDDXM39H2D/zvWVXVrqCAfz++8XQ6jegvMcEUzociWdlzouh45QBOzZrNu7Ps4p+8ILLQGXMRIbAIhfkTFNgtS1kZpApHRi1jHLUNzdjopxy/A2y8DerpIzAAqN8EG8pALZTXSVNiGMlps/uea/vo8uFfNtLtkqJ7NB9hywRAu6NV7dKyya90VyOkrysmVIQQ0UGs+zz43Oldf7dkplGDfZdgstSbNd7AK7yzWAILM/Z6ej2Zk2WrBbjdaCvde4shDMFGR4PjXWZ/PnpT2U3QFXiFqMVlW7Bf7+cFjeYCEtOyD6dZNL31C3bHW5i5Y5pSozaaxdQ9u7bO1GBb0XLMF4noAtic6G55kBzoYcZm4AO094PRRxAcKUCy55j74XqmeMxBYnJEs8cKbGM4XJKw2vkj79bKju3AkI7fbyse6iFu7/Gz+32m/5RYHnWxH2/mYs4eVkGta/LkiEsvYV/paisr/79K8lsfqPkZIzUCs3VD5Rbq3yOiY0KjPo9Bdd3OoiaqrX8UIMldprVEjynGYvDcM8ajtozSBo1vEyee2aN2kxhIvmjFGq9gsX/Pl2ePem1S/f3zY0wl0X56+3btyrodJ0nHn3vne2S1bK/9h5tmmgmKvcEKcw1Y/4gBpeLXBPnx7AILiRYgTdbl+ewKSzMnYDft8upjS6Vpxa9r8Z5STFjKEFBFGvtCyhIR1VkafzeMssHTslOXNDLjFUQK6arnPhNO/aff98kmS37Qi4jIY8JsLlmA3C+13iQgiuYV3SgMnaGInop+bG78PxcrTFZaXfISSd0lb+8sF6BZQv+GU+JFBUFC7RVnTNOGqbmxXTQrvAHZbh0gb/35AuitAx2KwsOLgyuUi7CQzkFzSb+vfLqesnLu1HSW9wihTmzpVXOApPTwQsuU6tJ4OJvaCyCKyeTqxrZ2xglzU/vKc/8CU0hKtVO2lgMmwa7MsBWhIhc/EUoG3cJZjoIrOgpLHbPiGndH2R5DvkQIC0EprVUdpUZoAJmDYZbBgufj3Go4rXXP5fsjBsko8UQBYwf69pTcH3HBj0ijiBfWRM0W1nXZMVGS7Mml8vzzy2zcapAfTPsMmY/iDaVU8n8o5qL6fT2WZQrI7vPeJV5HbAHrudIOD7CKB9w8nlNsU+V/D3j0lJqMSQbZf/ma19Km1wY+VkD0dmCDNGD5DowrkjhkIPKFq7+duCjrNOaDwC40LP3ea+mDL4FcOFaweV6kVmTpclpN8gzT38oxb4MEF5JEdtEH4eLR3/B/lIm6OiTTP45zz6MkJOJaQ/Z3ggpGn+UQ4AFYfLVVD7gxLQxjeSKCCVZyk2spr00zXTQULz+0icATx9Ja4ZeZGKe5MbRo3fg8q7ywQOusJfo/esc0Q3A2qpjWGz3g94h2NR4aq3zhWV+ITDI6GansEtm5YxHKuUolfNnGnyTTWZgByP5jDpKyhf9SwOAkbTVICN7L//jK2lw1HUS48Bqjq1eTWShN5kzQ2V3EIIrAjBc1z3yClmxHHlBZpgnBkgV7TNODpoozbkVwh6TT28qM5ioG/X3zN96AYo+E/gTVKwAZF570Ef5QFNKOjTtnii/YmWmPdBefByXn24QOaJGF8nOmqVLnLhwk+Ci5jL50Z4+6MDlOD4eib9IlixBXhBccaQMNOxdYdOoTHCl/KyUgnRWQu7eLpYnro2dtguIETnQ0JtMr+ARfz8VYJ55/0AT0xBJRzR78N+129JuZzzA6IfhtXMHgIbkf/qJSO0jL9Nm0VauTjV5ggmygxNcXOahPBZq93JZvBjAglyIFa09oJJidhcRhz/hwsUXxK9+JKaB91KEGXnGP1q9a3GErgcOXRAfjLKSj5vPHCLgiqS9pJSzHAYwu2a6jdasKZO6ta9QcBFABBeXm1OubBJVxvsVXAFZojWt+Fc5uKIj9FGtZeCqdcSFsmIlwIU8lajB5QGGa4QbjtDbPf7W8S02kxDmbp2Q3aauPwRW0xRhhlaVyze4BZ1HyhJYPFyW4ezS5sJrpQhY+BIvPfO3Uuhphv/BQD5NjpiopIQxr8ynVQ7aXzt2cM6W4CpRzUWbi6t+dbwLsqRc2TRWDK59GYoIyBciwsC/qsEFDrRXVIONRc24SD6A5tJlIQiLW8CDtt+zI4KKZ1Js2QLeKrIVZbAF/HWE6a/3I/w1/Cpjfd9db4OyLEbUXM7jl/SE0XshuTKI/nReRubB98J3DySlJDAlYd6O5QxIWIE4NFEqGzbskjq1LpdEfC4ANFNXAHvNRaOeTePBAa5Ae0WaSICrTq0L5cOlIbgC0oB5AU2iM/sCDfeV1KzRSo47upvUqdFVOwN1jrjSuOZlyvWOcFyzq9Q58pJquWaNC6VebYRVqwu4M64vkbM7TZHxY5+Tp5/eJBu/QDKIdSSgmPMkEEAwDcVEpcguqVz094Gmcgk0cokLmjBQsr0Jma4tU3DFY3MUXFHNRflSllWCq6J4I7R/weXZAwwGfZ0jL64cXOqwuUKzhetlK7bJUbUukVjLOyXeEj2YrHskN/M+xHkf3LuFZ1MYz7NNnW6gVtn/TnEL4nbmgV4nuNzE0n3aycOk8Uk3y6WdZ8kjD/8LgLJ8MllWy+EyUUmy44XVfj7nsnCAyScwSKSRS2AyuPjPrul+9+AKEmAJ1p9MyN6AywMMdleV4ALToT958YdfqYYhGLigLY/qOhuACDJv85W6RBpgCfzU3/1OcTn6HM+isToD7jRlblvjhlGq/ayWYwDortKrxyz58kvLK9O0iwuikgqPv71Rf7CCK5peo+i4YvSavHbt7oMdXCmgioJNwXVJleCineXBtWTp11Kv1mUKLoIhO4Nbzrije7rEE7b9LAlAyi7zlTDBRGPVDxLqXkguvWbhIY1cbs3dM82b9pWru02SHbDLdhbBRtEEsgwIqiiwDjZwkUxWxskUaCuwB5d3A3BlR5Y7o0wOHnAxQVEOAAYXdlcyuCKJcfHQ8eD6cNkWgOsKa/agtfJzoHUILIAqzkWGAFgyuBgH4/UdCXJyeng0gL/milhux4pl8MCNKbrkOidjgcTTZwOEY6RO7bNl3rz/UsDrASya3iiwvDY72MAVJUufMdLoE8myplfEDZrFAFyU3cECLg66qUBd75DXewkusr9cunSL1K95hSTS5uomDp8x1VqJiQow8/MaywPLxZ3EBig/GGjp5Zp+2HOZE3WhHA/siGcQyHfp/YL80ZKe3kM++9zSyyG4UHMlF6QNRZT3P/BkcvMcNeIjl0pr15Yc7OBirzBlf5wCrCJwhTXfx8WRYj+Ounz5Fjmm9jV6IJnZVAYgXcaTGK8chE8XILIlIt6Nsm0a4UEddOPp0HqZ3PrO33bmVFbLSVKQO1eyspAP5Ccrfbi0bN5X/vbiv01zMVGeeO1ZHY7BcXyMeTmAFEmTEdPjKwS7StaMk0KgWfmvXVe05+CCrMstuakm798OuDw7m2vZhwYua2YiTD+Ny6JcsuQrqXfE5XrSHbdAMfwEwkzEJkkiPg6ZtMPJmHl1I8z1RsYolAhHAaUDgw5oBJcVHtNJbTZZd3A3ObWvPPqbD4LeY0C89qzOtwmulHKqiiJpMkClNOGRObRkcJUG4MpJsrngZqG8UP4KNAKO5YQyLrdYsJq07QdwEUhseggscqRpckMRIbgcaaAWvk8gvZYt2y51j0RmM7kNjcDiZlkfng+bBeBqE671sA263O6PdOk+PRjwXCfOa+6bzM4Yg2YQ1znhmn5bx2ThceBQt1/h/Ran3iiLHl1syfOk6Y2wkhdi9MFvQtFy8BxqngAkqVQuPXyO84fbnIt3eA+ODtsxCPzmmi5dnQrQfbK+BOV9qQ3XqDxRxmgx/J5SXgfyRcXV87lejUz/VJSuCO1Hgz4KAMcKLqe5XNBKPg71cHGAly7bqQOnPEaRZ0ck4hNcWGzm2PThGsCKgis9nVukYJ/RnuLZXjw2KA22VjrABG1VmMee4kQNi73EWCbSjVqqZ4K5sLXprAxcSWmNUhWC32vyYViZh2FXEUc0XZo2PuensoAm+vngHPOod/rr+B1o7ZoiqX1EF93j4JUDe+oEl26iVXCxjCajNZksGc2huQ4cuExYAbNZrNlVlrlVERos/1nQQVzq4N/SZUVSt+ZVljGEb5rLwioPLmvSqLkK82ZJVto4iaVNlPyMWeDZygRMZsuxMOonSgzMZSV5CYZtZ30yDxo2wMUwufW9OcD1xGMGLqYriaLpdRxm5ptwZbQXz4YJMYq+An8drnPP+Gk3/uTO9vXrRBrU72baHCZHXgIM7e5PGtLhGoIOcoyCi9h0QVZJ+w4uCtsBoDJwfeg0l1YYH75nkBr04KVLoaYVXHPx7gy1tzyYvKHuw9ZNIG7NPg8uKcgdJVktbtUDSnhYSWazOyS9ySCAaygKarTu+M5MA1gBrMK8eWrM5+uJiEynywfS2/T0PrLw8feDZlyTqP/MZTq9v/c+KMgniIUclb52eSOyBHPh5i6Aa9iQX0rTUwZa5XIgymXPPBs2Ln7n5TibmuzBBZvrOwQXhx3CsaSQAbRy0z8WZqrKD8FVBnBdjTjQ5hNctOlc+BWCK8HCGCU/On+KPPP0x/KvNzbJu29vk7ff3CbvvLVd3nh9m7z/vkh+/hD0BEfqmBfXilNr6a5vdgbQvPJcMDVcI+DSiW2kDk6F7O/tM6UG7AP1bjnyZejL0TWDpOj7ep/+tmy8CIhimjVfuDXo1l9I08b9tdNDm0sNeZY3zRGAySpupDXyNtcBAVc5DcaaMDYFXB5Qlmljm7SuHlymvXz4Nso+Eb28EXLJRVNl40aLg+FQ5bNZYyFyl1HbtgNFdxcjPGsK8S5qooK0AnA9Vim4wtrveb9SauAVRmByCcuRxjsBBgqet3vsze6SnfjFj6Nb+XA73/A7/lMan3CDHhjHaTY7oGQO5Anbkx0kAMtrMGs5IIPMGTrOtW/gCsgyoYHg356Dy6O9InBFCyYEmRdauWaxOnAhjjgM+ksumCNffG7pJPkPX5UgKo5XtW49AD3GETpoyl4ie5A8w4o9TAOVdbtDcC2uFFy+XPYf7y3596JlSNcT7xmwbLiEq9hQyfDYV1+L9O/9MDTWMD0krnXOXQDXbJ3MV5CxnGFzEVxsErnsWRcAsOeYOQvguvW7BheRnQosD66wWYwKS0kvfEGY9lKDnr1FNeirApc1i4yH4Lqs812yYS3CD5LPdIMRKDVXpzMHwagfqc9zWIK9x8KcSaitNjbnj3nikUNNT79ev3vjbUSGwbRpclWIVi7J7P2/ieuZv8nVkX8uylFi3m3w1E69KRNuat8GBXfzzT+TRscPRK/4XvSmOVQzQysbp8O4SVbNBACLPev8XBr2KH8CiytRAK59bxYDsoRrIPhXvUEfBZZjaILaNTvrGnoPrmBwEmzdfYKLLADhNp1b5NRPAeyj0KCPgMvFp4Y4AREbLxeeN0n+/QVS68L1YZdBZoyvyWldpNYRF6tW5LiOcg2uC7tcr4+pfxnSeZHUr/UjqVu7nfzyob/oGWEaFF2yooztLQJkRJ6VNCNVujaAab9tM4r/zbxzE4XXQNxfCHDo/epJhxdAfhUHf7FimMYiwErlq60iN/Z+QBqd0B/ym6ZLj1RmkE9OHJUuMQbNIc9ZnSTxGGTMmRA0i6zgBfEFCrCcjOmBQc8Fl2FFrpz2M7hox3hwec11ia6hJ7iYfYbH3dS8YMFw4wALlnJaumy7HF23G8KdJZnp48KhCAesAFxgbc4QT3b6cLmsywzZyGaRKUayyQSW4gEF8cLzq+SFZ7+U55/bJs8/v1mefXaj/OV5XD/ztTz79Ofy3DOf4/5n4PV4ZqWsXcM0WXjhBcvDBBj4qf++kA/TAMZrAxn9yXtGO3a4QVPwjp3WDDJU8mYA67bbFsipJ/eXWMup0jpvrg7PZKWPhgYfj+YPbi4P5oOpQM0Vm6Cai1qLS5ViaTPQhE7XMcDmp18rr7++Psh2Kc9dqIL2g0Fvwk4ClQKLPbkxUq/exbqGvgRhbCvlWniG6QvPCtavRF2+oljq175KjUu2/YUFHrQGrIrAlZM1XrpcdKdsWGdh2EI/Cshsjp3FPLcKPoiuCN4EeRFrHlxt+hwThB6QPByltMyNdPMGGYaxMsOParBqSAFeKSOFeqaDhwI1HOMy7WXaqDpiOdqyZRKC1V1WDIVLu/v1eVBOa9QPWmeU9pB5pDiPCTWzAOAiU57etmIrEZulMqC9xTO9OH3GIZ4Lzhktq1dtddlmvJbmymg/gCvVmHfAgtbiMEHNmufIe4uppJFpCNw2R3CjQLgTxU8SL15cLLVqXC6JjFnaU8nOGuvCJLAQJzgZXNMklj5Gul48U77gcmWERQ1QthsFIFsQ1zYwmwbUaKCKsRnvggAsJfZOyNR69hTBRfaFZ4C1e66c9iP55q26z8ylkh7ggvRw1J1CL8Y/AuurLSK33PygnHTcjXqCY/tWCyA7VMZMgormBGSUPQEAgrwox4z5kpd5t/BrZjZKbwY+T8ThB6ViaTfJp+uRbWTdvrfoS9OXT3naZ3BxFJz2UBK4wByDyskZI0cf3UXeed8LtlSKdnG8hYvxyjSRqi0YLUpk+TKRejV7Squc+9SmskG8qsAFgx7GaNeLZstnnwEKO8MdQ763xLi2F9txjmQWPNlnk1y6C/chHV4Xl/AN6laClLYQnuE/unqNe3phv3ntmb9T/aL+qax2i8u7KrDITW4cDr/GygcrIDzHsuPSfx8e8/Y1eoV9rr9PGh3XW4321jkLtHdo2h9lCEDZOV3TpRXKsVVsphTq5/EAMMiTYFMgolXIajlA2rYaKOvWIGwEbtjfJUU8sU9LtJK0gfYdXBC0gYsgCNkPch5R42JZthyFxwJEONocgVkorG088YaFS3ctMlCrRk/Jas6hCKhmNI0etFbbCFzz0+kftRMmyQXnz1RwsXDV3mI2EMcOKEcfH4tBmwv6Q5A+fj7PZ8na2Yj8Voafhufe1efoOr9yz+8Fs2JxpJx5V1QgLDLTZTLwxBsVEJ9x7C8//bxIbuw7VRoe1xVAGaUAyWg+Ahp+FGQ2Vmcs8hOcEhulnJsJgz4Tbga0GNhOfbwD7jDYvLfB9r1a1rInjjTpsaKMRNPDRFeSLkf7AVyuNgTAgvChTnW1KLh+7evlice/ktdf3SkvvfSJvPbKl/KPFzfKK3/bLG+++rW8+cpGefWlDfLy3zfI7367QRofzzPV70EBzLOucJXgQrc5e7xccN5shFus29OXLd4hy5cUy2cokBXoSKz5SGTVyt2y5MOtugGE82krlpfIig/LZOWSMln6wXZZs3KXrMVzy5eUyvKlcJfukmVLi+SD97fLRytEVoIZxoqVRbISvGJlCfxKlfkcefmy4iT2/ozro1W7lDVeMN+ju/zDHbLuo92yeSMKGbLS0wFR7H4+UEEWkMkjlfS4StQAalza9bfeOlUK86+RTh1vlQ5nDJSzzrpDzjhjkHTqNEzOPHOonHnGUDn3rFHSod0Q6dRhqHRqfzt4kJx15nA5u+MoOavjEPBgOffsO+RH598uKz/aCs1v2CcWdEUFe7MlSKTipHKKgMslXtGkHkr6E/8MXOMV0Wz2FFwQvgItCi5ttqhazSBkz49NV058EJ6/SfLjt6NGkQfhvdtQa26Qtnn9AJy+uDdEslvcKYXx+1HTrPlTBpDKgYtai1MU7N3EWCiT5IzWKKwOI+ScDqOlY5uxcla78XL2mWNRoCzYwdK+w0Dp2H4ICnGEtG89RM7tOFLO7nCHdGw3WM5qP0zOP2ushtGx/XAtbIbV6cyJ0rHDBDkT1xROhw6DlFVQYIanQuowTN+x94Ypd2yPsHH/rDPvUOY14/LuGa1uk7MQ1vmdBsvlnUdJz24TZd6sRfLCM8vki0+hYWHyBZrRy4JCCUDGqTO2pzaUQ+3y6YZSna34N/irzXA3iWz8t8iXuKa7+Uu4sE+/hP+/6Q+mu4nX9MN7fH8znt9Gzc9wwRo3QExTQ+NnEiwxlVIEXHzJodGnHaQ/8fsTGHPnn4Mua2KEagu/ZNiDy9i369ZUkjk+Yu03bDCoaHJe5kQ9e17drNGqvvOzxwFIkwBIAtY1tdpZ8B0GD17z8+CKZ09UZpoS2VD32aMVbElMP73HZ9xz8M+JDUM+RkS4gveQ7oDxLseB4rHRAftnc/BsDjogSUw/hKlhMy5wnotLmyy9Pxr5GqNDKmymWqJXdkSNztLgqCula5fZ8h8PvSnvf7A1sKfMIrT5Qh6lTrnZORAgCEvtL+dqsw+OglNl6xkefhkOf/NZ2lT6fIQJWj5j4PIHm9i9qqhacNHQZfxsTjp3noICvkNa5XOLFoSrWiQVWOTU3+QQcMq+I+BXj2ZynyK7wdaT0XdoXJYD1+wkcKlLTQbDNFhbTz92KHRpNFze12batqXpc3yXE98+XMcWruNouHxfw7fdSObvNSjfpTmQWiGsfFTTe06qiNMlO43fkLY8xdKn6TQMObPFRABthJzaqI+kp90gt95yn7z19kYdTlGQQUYmW4CNhiGvrKtrdqdrWu0h+lO+RF7Ej0MqkDmHPIJTHZX4PIdD+IwBtYRGM/zsOKbSSGejcop8KdYCDCM3Yr+JwW6CyrzyShRG+lDUMBbYHLizIgUYZTZfqX5VMQXjBYJ3OZRBfxWWY/+sggucFK9/37He8+G4tOg9966Ph6zhu7jVPzU//J3MBqZUxj0fRpRT3g3vWVpb5dnqDK5GKMgzwNLWpNlB1uOMoNGzmg+Vo2pfLBPHLpKlsA1950U3iYOKSzi0486WJUGGCjAlXpAJRNxSUePCdWWLinn6j4m9BIYfe8rs39uYpPlzLJIrK7wHw0i2CctTFZ8hNmIETANPqenf7y7tSXDZin69PX6XFVJSAVZU8KnsBA7W5cksSB24i6wr0vsVhJsEEO8PNwk8Pk3unaT7dPmuBx38aB8m3eO70ferY/98CgdAijLj8DxdwcPdSAQse8dc1EjmSlmWi04qx2yHeWv0oE89oa8UxG+T3/9upQ3jmEIB2Dj0Eo4dhoLnb9NQOqXkwOGZstWWEc9vgj22dMlGefqZ1+VPf3hV1ny8XXYCq3zNttrZO0GvUT0qp5QPqJN8YgxgfvScWvG++/4gp5x8varxeDrUd/a9TjDRAgsLjqxTCuUYTZK71oV6yty0iuddc+WbG89JYIgCIdKs5mbMNebEN3/TX++DMwFcz+qP8NQfz0bfCe679/S5KHt/4/L5ijL8EBaZm3yNbZUntZNOsWQiTACReac/Xb/sJZaFzgrND6YHaePSbY5LFcDGrFfzEpk55XmhPa+GP+TF8b2dxZwFMbL5SRr8NsWm5OXtmBikxBc+9pa0Kbxdjq51se5Ar1XjIjm2flfpd8NPZMkHMI0ABz7HWPgqqVjPIa2cQnD5NzQRIbjYKPIWp02WLdsqx9S7QEdtOeCWSOe5DZWBy3O01oJTaneF9pK3pSoEF8P0AKP95mw6figJacnLRC0n6+9wwjuw9QKOvucZzye9Q/Y2kmfvb+Ek58un06XVazXcD/KnzKaVeZzsmj1orywrB+4HyEb5ZmWMk1YFM6RNwSxJa4qOFNLVJhdlngFQp3NN+yRp+INeMm7kf8n2r70IrSmzA1UgM537I7C2gx24SE7ebFY5LTblzofluAaX6JRQouVUHaVvg1YpP/NOaXnaILRW/eX11zYCuGE8fmagKkrRXHyYaAwRqc0i/hPhRO813WZIi6YD9COS+mGoigBUFasQouDyBe4LnwUfBZYJwQPOwgnBFQqTQkRaCHYFvL/PeLygnbD12SruRbh6cLn86/MMA2mJ2nounCCfPk++s0GthPcTAAt7o/l5k6SwwJ7h5D2PIuC6f93ACy0XB/AIggK8W5gYDU1zkYwY+rCaLVQAXpxm3FOObC75ga4IuEC0mYi93z65TE484Rr9PiMXC7ZKcEMyNCu/FRRH2qmtYyPl5BO76FAFwy4uY/PLcAneygFWrc3l1SB7jVyG8v5721AIfREpP7PiBRsVUFigWugVsb+nhe7Zg8wBjFwOYAhbw6BAvVCjwmS4/l4FQg/SGsav73IetAJAhGzASnbdPU1PRfEkx1UZuPQeAKZrypCOrMwROtyRnwvQxXlexjRpXXAXOlK0wwi0CfpcInMM3hkrheATGlwqv/jZ39Qu4rAB7SiS9SJNWQTjU062tNeKgJGul8yX5qePRA8VvWGOSabPlNZ5CzTdCnhoytboaJx47NXy4I//YeNuCMOPr0WxkkqRoQgmwj3IxLkEciKVlwSZX9n5txfXSp0j2uv6Hk4lBMJxAvJGulf5xilCdy7HyjiGRBvFPp9rQvCn0YQAMzYhQnPoMAWN4QnSqnCqZGaM1rlIgpLv6eg+bTkIxBjvKjt/rj6lmwNh5YwzV9cwmVDtvtmBPBGnVR6bK47vTbKFdEgz8xmkR/PM30yjsZYBhJadNhWawVYccFMINRDD4ecCdW8lgKq/c6foUhh9H2ngkhdLwzQbz3MfPdev79PgJ8CpWTJHSb1a58rL/9ysrQvlRJnZBDNBRgVBIJiM/RDD2tW7dQMNtbx9qpDpuw8guxtNIa5zuPyZtiviyx4nPbrdbdN1eLe6niLJgYuJcOBiqjw74pYk78WEMwNvv7lFrrx0qpzSqIc0b3YTCmKo5OWORIGOQUHw+zJjIOCxSJyBzmu5JJcFlRinz+fBZbMQy5ikAm2VPxe1FoBCwSaDywnOgbZ1/kxp2Xyk2icER0YawO4A5I1m27XtWP0IaB4wC5drl+K2dszuwejmPcfc58iFi/wWN5/RyXTEw08n0+AOgeTBZWBj2tj7ZRPTJv9uuAg302kpXQE6Q/MaS2PzA5MgcwpAN1G/ycP37agBjq2xsgFIACLjZhy+o0DBsxmj8DkYfWa74To0QTs7EGFwAet5FwddKWfIsXi3vP2vjbryl71RgpXhZrYAmAEufuxTga1aFfmCDXjpxXPk35/RkEcAGmbVBHB5YFUOLs7Q86cNi3AgDQBDJqhan/7ftTJ16h91uqNBg/PlyBodpG6dc6RBPfQ66nF154XCoyvrH9lZT/ZLcuF/RI2O8sMfdJFaNc+XBsdcJVkABws/vQXVPzWZayId+yZHay0EmJ0G7YAa5gVQmA+BcqTfgcu0kOeIVopBKFxaAr9gKITLTTjEErA9QwGzB8emSrddIdy05kgnNbOCK9TW3hbznQP28PgZOq5K4AoF64neKW3zuS4dNk72vICzW+AZPGt7KgnUKVoh9AhvgJ5p8eOLtI/8+ndeE6DNTrlJFj76jlb+YPiA4lVZ7nIj+SZnjsy//84mqXtEF7Oz0ALEMseqbccFhdSUubTtUKaZLcdIrOUw6Xb5PP10IYMr1gOTHWYqIYCLD0Qe4puaGCO1C0F+nIMfjGRvQdt2MN2daH63oMfCOSlOE61ezclfkcUf7NYNsUs/RE+TLjjJhf+q5SJLFuM3rt99R6B6/xOFh6aH3fEAVNZUJoPLtJdtRYdgYJOw2eAun7xcm+KJQZWzuaHGKe86DYDmOBhicEMVFBYBwPsKHhQyC56uLr1W4HIpNrWMgctcgMKBShnpa507Qw+Ya5WLpoVr05GmjObD0KNFEwdtwCmweEu4sK0K8E7rONdScfzL8soKQzBTg8YzoeHYUWGlIFDxHJsy2krsvWe2GC2Xd52mciC4VJQOXDYskSxrzis2aXwdtCY0MuJqBduKQx/pzUfrTvUsNLcsr7YFXJE6RIYPedi+5qvfEWA41dpclQHLEqLggp8OnCmVAkxcywM/PMLHgS/NTOCCmanABVfmcgWAftcazPGam/o9Ihkth6PJQM8pABhd602qINnMOnBxCIHNzTF1e0iNGtB+R18ideqcJ/XrXih1oBmpJevUtvNQ9TfY+/MUw/pHer5U6te8XJnr6unHZ46qh/DwvLq1LpVGDQdok9Yq9y6AhgDw4DJN6oGlYM2GNoBQOrYbL20KhqCZ7yPtCgeh6bsdPb2BSP/NENwtSP+N8oN6XXVN/+kNb1cjmpVFwQoNpudaoKm3Zpva2JoqVsLCvDnQ9tSG0H7owTeof6G8/NLGoHwVWHTdNad6/PJkKodpE38vp5zQV3dUs0JlozluWzhXwa2bN9Bs07Q5ssY58tYbOzQs2mwVf/0kmQxciDRgJb5kvQHaW8VFCCByPzQOuaaTM/I0+m2MhQ1oKVDFjCmI9PlqGP+YaGq/227+lbRocqsBCAVo4LIaSzcZXNNQGBPk3I53yb9e4TicacsPlpRBG+7SXUfUkkugFQMXvIT+zm8ZtOaKD4x5rRzRrIs/KNNw3n3PVob88ucfS8Pj+wfzgAG4nBbR8TK9pnYcIdf1+LF8/qnIti0iW8FcY/b1VyKb0a3nydVbUU/pz+VCr760UyaPf1o6tZskTU+9WbUwDXxqD13bRoAhLtWeGi93M+FeYqaCPaPFOGlxWj8ZN+Yx1TC+16jkCpvyDAhl/sUnIuefNVqymg2WwhgPcIGm5DhbGrU+7EHE2ajh9TJ9yv9oK8V3bKTfYwAelVAILj6jz/EfgcUlvuE8lR/yp51lRDDR0yKwNd+VRxSSj4jvEZg78atYgchlHrfc/BNp2exmGPRogtiLDMBlE84huFCrcZ2fPVoPzeUSFX6ritqSixKpuRkDw+X4T+DyHv3dtQ3gGRPgyvD3mpjM5zU8XCxauFp3C2nc6Ol5IVvvdzbSw2aNttMYPDNQelw9TcuM73PXDKMkMyy/AoGauwjXmjYwl8f87OcvoxmGVouNUC2uI/nUjGgOddQegtceI5tNBRu1HLfaDZW2rW7VFkHj8sMRiJ+cKiL+Xr58G4z1yVK35gWSmXY7wh4FUE2W5qcPhLa+QGbO+qMe2840MlDFAFyu66qKzKBnKlzk9o/gIrDoImkEqabUsZKNndgmAn0xIC8ccjL5SPgOOQRxKXQ0bbcBNz2g4OLOFAIpqrlUgF5TsDDpZt0hl1wwQT7/HEJC0JZEGKxAiV2HIDHmnAN3yPC+S3eF6aRtafalgpUM7//67Sp0Pn4khTkUMJs+aiky00dwsWNg4MqN3SI9u0/Wzag+foZnE8MWP9PJFLEs7Qv7bvcO4qLtdNZZI1EWI6GhoUlgC/pjOAkwdiD8kA2bSGqZPO47yBoga1cjh5ov5gWycs2IB5dfq8+46cchhv9+arlcf+186XLxJOl8wVQZO+pJeeftnUHF0PSrUOHBNpXA1TgqJoDLER8KHmQKyoMmmXivqvtVkX+XcZh6ZUFwcdqA/j+HQTlYtZMByWwZZV4nMXpRaDq6XDxFPv3MFsyRrAA8hSCjjUgQm2Aj2cWFVnC6SJa9zvCcoen8KZ+nFq3SQ4F1aISA8jMCOitA7QXtAmGzWUxkD5GePabrhxiolRisF45fJqN+ykwT4+R0DcDA5/EIN55cesk49CSHIg5+ro7zkVxbxt7jXIDODXrinmpT2E6ZzW7SYQZfDGbGoOa6I9CjxFg1Rcy3Y21SiRtcE1hMqY5x6htUOlulVO1uvqCeFVIIrgNCSJxjgmsrwdXvlwDXEBQctRObGwOVNoMcHXdAU40GAScyx+nWMq4dp1CUGCQzrRkvlR1F23V6xHup8HgHJVgU+SQtC1OvlYpQ4EiQvwdJ8T7Bpd/LQedCj9jOnpcELE0rhxEg7ETWcGiumbrFSwXnwtEE2riOXqujxARQm7vEundeefkTOe6oKzT/BJDuMWQnB01wYeJeHVXnljHeS7REuWUM1dWsGhXY4kT57GYrwThA8GKLRBAp8BkXmaBywCLzHo8CoL1lzTanktzmDAZbBf0fANcEgGtGqLn4j1WNwaoHgWQCpPdO9HKKdu1Upr8WkrJrovBgUclOXKMtixQiaz8LV8FV60ptqpPObw+aazZXuIYG4cLKnj2mheBCaEng0vghOS8ocpTwm14U7DntkdcMmgE2uu9nEzjvyKaRQwfsnepk86kD5MU/r7QmMAgT+dtF4FpemQx2LGbe+ZTcu+AluWfei3L33L/BfUnunf9P/b1g/p/lngV/kbnznpMF8/4qP3nwL6jE1Kwgpo3hV0GHNLh4P5ExUbpcOAvgslkE/eeDZQHA2fjldtkObU6jlGcmcPfPZmCH8W2H35ebSmUbAMBa/OWmXbYjXIXACytB9ooDcKnmmiY8I99mDpBWNuPalJtmiYKL3yuiMJmW0MDmL4YdAZdLc5T4k+n56X2L5dSGt8PW47gXl1vbjAEHWHX0PjEBaRonBVnTpeXpt8ibr39qUUTYeoqMj7ayyGeflEm9uudLk1MHond6qzQ/Bdx4kK6ESDv9du2xnta4L2zgW6TRib0lL/cWWbr8a62karIx3Cro/xC4XPPCf15IcNnfGDxovtx4wz3S+7ofyw3X3qfnJvTv+zNdq3RTn5/AfQB8v/Tv8/+kF5qxP7/wkTUZDMMxQzdwrZS6dboqoOLQHrqygWcrBJPf1FyuWawIXB5MDJwemliQ3SxH9KKt+IenNsqRNS6TAm7BB5DYQ1TtzXlOBdko80ezmB8bLu+985kF58NlWRAVGj+byN3y8celUr9eV9EvlqFzokM/nB1A+bInzB4pKwpH6eNZ4+SMtqNk+cqtCi7an9EGvSI66MB1U/9vAq45OpZkWaXKR/bxQ20GXBbkXy/NTu2ttTHWcoRkNR8mGU2GSVazEZLeZIieQpjZbIikNRkgDX94lTz52FK1O7RZISMspi8JXACVnosfgMu0lqbVTfPwZJ1e3WHQR8AVjA9RQvRQT+f6a1cm/FkCi5qC/NVDH0qD+t0BWNtowvlO2l2JnKmSzT0HuaY9WU7cyLp2HZt9kA8XYVgzZuAi8ZN4HBhm885pMZ1xgO2oPV5OWKOcbULbZNCxw0RZsnSzFCFBZmpQfWmgFdJBCK6HhMdQ7jm4JgNcc+XzT7xsbOyMRIFyfI7797j5k2G0yuHHpmAv6XHhNIQJBPTC1CAer83AooWrgjEoTR5cFmV5cFmTqM2iTyt6kDonyZWj0CbUhMngYo/NqUV6qGfE1QiZB3ZQzI5kZ+SWfr9W+5LahBPe9tlgAIk2WM50AxvHvqBp2hYOdZPX+s/Y5SNaPtRctWp1lUR8DrQX3s21IQ2WNzWZ7pVAnjiHyYn09m0nQHNtN80VnMnBgCumgxNcLQYjg1WAi5kPwEXNNVc/qatgYFhOKAQDQdKmze2SnTZSV3LyxBYOdBbG59mkMsClxwrxXHoYxM2b3CwLobk45qbhOQ7BRZuLn+4FuOKWDk2LAgs9RvQcDVyclhqjvcUQXAzFg8u0azJ5YBnbmJytbedUFFdOMB4dSOVQRHyW7UTisvNM661ya9qA/j/VtHIeWIlxB+Di5g7z12//1OGXYrkCBYDlkiV0FnTdGO1GV/7UYlw2dHbH6bJkyRYNxsY3yf9nwYVam8WzIubKpo0oTARFMLE5o83EJpFu+zOGo/BH6lwlBcOpG+6ntBF21Ngca1J4Ks9pp/SSJ59YHCxb8UQxK7ieXG0GPW0ut8WMgtbJbq+1ODRBcEFz9eh+p47f6VGamlcKlswICB2ml0uT2Qujtgo1FuPj8pZJE36rBjfTzP0LXBPGiWz2FKl1MjO4QuIe3ThzVN2usBk/kR3c0cOwvMqkQ9cTrjmdVefIK8S+oIG8+I4Je51xgA1lo+WeZas7OradKsuXMX32vsmucjqkm0X21HhS4JlnTJE5M5+Tn/z4r/IfP/+r/OwnL8hDP/+73H/fi/LAj9+UNq1HQxijhR+W0rA4yKkDkgjDdevVjY+Vpqf3licWfqAbUgwMxrTjDFwf21AE4i4Prplay1WDZXKaZqRcf91s2bSZWgRAAdL9RlaCi4In+CknNmFlskOXENOmYVycznr4P9+SUxr20LzncAEfKkhWGoSfA22SAUMbGqsg5y5otblo8rn48lb7QCnCZHh+sJZkwyC8MDZwXQ1w4X2dWuM4GsE1DuCaoNeMl2Wfmz5VOrWZLCsBLv++lo0LsiI6pA163xyxuWh+ykCd3T/thH7S+Id9pNnJA/D7Rj1Nr3mTwQqegjyuJkAYWjs5sUzNR+01x5oVhNeiyUB5/JFlqgWj5UbBsGkJwUXNxTS49HAqiOlxzN/x7OHSs9dMBZc2IgiQouZ4Gg11hk95c5CS0AqmfuBHjfXQz96R2jUugqAJrOm67opfAqFB364VV7Yy7pnQZtxEO1manHKLPHD/3xWU3GPotaCVMcHsgKYRO3DV7I4ysG8taTlTkwNchfFxUhCzxZ70y4X50antOIBrmysYC9PciumgA9deDaJSkLhunTdfNUUeBNAme760ji2Q3DQUFpomapIzWi1AE4ImEV3q7HRb49UmD6qeE8DQOFwPFocBzmdbNLldHv11BFxOECG41iWBy6ePQNU0u14jf3PSuVu3mTovx2kUgojNrdpDYIKAtp2CCf47wSyDV17ZpOdZcHyJ41oFsdl6hgabJl1MmZigpwMyDn59zc405dziID3rgWFT69poenlwefsrABe/xKuzDCgjlDN3FhXG2CzycDiCC3nKmCAd2wFcy7doGD5McyumQxtcqNH2CRcUMo/7ph2Vgd5g5jy4aCbi/HTxHABqumSm4dlsrmln0zUDNdN9kpjjO1w3xmYN8TU99RZ5/NEPAwH59Cm4IJunnlgPcHUrBy4DFockbE+BasXYGLniynny7gciS5eLrFgl8uGHxXpq9YoVXI2wW1bBb8VHIq+9tkl+9es3pGePe2HTXSiFeTzfwppypq1VzgJ0XngaNSvDFGcncs3bWPQaB8uRNTrqqmDtiCDFlm4IXwHl8uHBxQfKgYuakNvrUCmhzW1tP5tElDnKhR0nrkvjCgoLn8RwK6dDH1yoYX5lKXt+hdmzFGSs7Twph0uC+WFQfjWDthGbEBr0ej5oLucGEY/aXNZT4sH/v0OP0JYWMW1WOysDl9oqmsZkcHnAJeJDJTd3oGSk95HsrH6SmzMAYLgRcd0k8Vh/hNFHMjKuhVHeR5o3vVFObzRQVz5w2TGXHNEu5FgTV5tyk4ffBUR/2pGcHD/h+C7ym1+/pR0YAkcn55FY/RA8C5ZoIPNa8wTCpdlcV5nNxWaRNiPBBS3Osa6w4tC2mywdzhgvy5Zz5YYFVx0d4s0i1Lj7lg+1EDWS2gzQZmwm2ETp9Ax7QgABDWAKSPcApkPj0e6Kca2+7T7iicbNTuknLzzzhRspYJNSMbj046IElwoFzLSySVRgUWtxkBPAy5kgsdhIadca6UdzphtR0ItkGnm6DfcE5ueO0W89KtD1WO67FUz+g1kGJo47MZ1mK3L1LeOklvvpg//U3ii1LZeja5lS+uRy4GJ+bOJevxRbu7Plg+UE1rKlqYCy9GXPsuYRA+3bj9Mzzjy4yFXRHoDLA+DbIgub+bYlNw8lgytg1wRFMqw9NW5WgHDtdBh20cdKQe4EFVZhnmml6EYNdteppbjikoay9hwZFvwIyJZN+srL//jSjWaTLP/lbC4HLgWWMtNF7WU2lwoJ4OLcHw8Y4cebOBBJrWRLcihEm2LR7XXQTmz2CuP/D7YVABaDhs1kJ8HCpBFP8PsxqMYn9YcmGSev/HObGv/WjFt61bbyoCoHLubHwPXxuhJdwp08GIyyQLoUXEE5Vwyu6gjgssILEhBllxDjlGf8e/tKCIuqnEFyYvmmG38KA5VnWDGjyHRwDBKEASGaFgozbb8947fWQCsorYkUBmwq21TB469xH8+x4NhM8jPEZNvRPAzP9dXmwq+29KTNDH5znEu/w60gMtDbWn6AhtqVxq82jw5kjAvNjWkypNGnzaXB7sOfeUvKH5+dYocOU/vBaOeJOIyLn6R54MG/yyecT4UIdDOs1oZdbldORFblwGXEKwWXTv8wXqbF8qN2qK90jtksto80i0ZVyx/gigDH0hcmRn84cHm/pHvkfSQNi7RLTyC+tf8vhMcF6YFxzCSaEu660S1VXLPObWHMOEDj9ydWxbYty9biRzc4kFXgWXejIGlzcIR6iHS+cJieU8oS1EFol75gVUQKuMzoBagUXAAZAMVeltleeIZjXlHgePCr0EwLB+BievS+VQBlXHNahlqZo+Q8QoEHxr3zdqmu8OA4mU+j9QZNLkU7ADL6p4LLXdMxcIWfIfZgN3BRa4bpiNpcfNeoavmH4CK5iMO3PYAigYQh7x8KwivVdU8Db/6lLvlgj4VDAxS6bkrImoumY77aA8w8NZsxr6tm1kIdnYfra6QvRBMs4ogPk5o1z5Dnnl1m2gBNTbQcyoFLtVIILgMRBYTaT1B5zQXQ6BcoKMBAM4VgMm0Rgs00XMi2VxFNZBr3JtqQC3tu9dA0X9Z5vvzpf9bpXDiXDil20Az4pee6p4Gic/ngPb12zsflvnG938HFB6p+KIlc4iIx7BshHP2SBtQFd8EQXNRcbRIoWHaJUXOZUX82uhrtrM2cnqANovf5u2KXRjuFR42ixrAzilXD4H0a1QV5w6ThiZfKtKlPqtGuqyFcuoyi4PpYBWugYJNoHIKLAgKonGYzcLFX6jSTE5ZdOzuNaUNak8FlYItxpzZ6cIWJuyW7Jfdp2l5IbgFLbzpKTjupt5xz5gg93JeVQtMO0p6iXoCdn4JLXRNf+a/z73dwkap+qBwxdM/7Si4cOtx+1fe6+3Q4ICd9LJqB0WpfcF6QvTvlDPPjqdK0kXJgn/F+TgaeqcDlSDN7Z/E0O3O0FWw4HiHAHcRNT+svtWp0kqPqtZcHH/izfPUV0sGi8GniSKqWTeXgUob2SwaXaSNjd1/9CTo2mVGbjM+GYSnACLTEWD3Hn8cU8FgDG+RE0wszgccfcP6PGzLa5k6XzGaDpdGJl8tPH3gxGI5gFlhhg/zQcc2muQTX7sjc4rcGLlJYkNW9pMQYwli+MTHzZMpx8+ZSmXHnE9Lr6rukd88fy7Xd75Ne3edLjx7zpdc194K5mO8e9bu2+1zp1WOuXHvNAvxeAJf+5d2rL8dzcHv3ul96XnOXXHXpbLnmqrnQkP8pE8Ytkmf/92PVmNrjQmtiC+p4iD+6rpHySALXkd0MEAFoCCAHrsAvGTR2HQFXKrAUoMYKLgArJ4e7xyei5zsRmniu9uL4xTVOsHP3USxtvO7b5HKhHFS6U0/qKePGPmIbQpBqikdteCcnG1ohs9Cj41zfFriCJ/kg2+qIDVaOrKCrC3TvCILbzc+2cCmH1TQCjczRZgqUKfJ+yvDzz7ESVueyN0UzJNWfKzzpzw4Wwwt3lVMAuMGHXH4rApcWPIEQadJCkHnmMAWZ1x5ANlgZ9DBdh8A3ofqsAnEihGpruDj4S/9YxgQVPIcuuEKCNiSnsfjtRH7jmzvKR496WKebmHqWHUXM2Qbm4SAAFzn1Rf6OPuN/7xvZ1nJOsPIw/Y2aHNY2/doGru3bPQSfrW1iIRn7QqueGZ5nAsvvCNf7+Ecu5ioYUFnpTgCNP5BHBZcLA7FzDtBPXIfgor0UGuQhoOhGAIX7XkuFQxdwtUNA5rX5R5/n3CHB41eE6hEHED7Dtkl3C1OPEY3xjNoJ0vCEq+TuBU/ryg5KimXIintgwBU8zYc9eAxAoRHIguZJKX7JSCSh+0JB3BanT44xQUTgkXmPcfk0+ut9pGiESskCINGpEFyqtRy4VHsRAAANe7kQPPcX8rMoJ/zgOjnp+Ovl+B90l+OP7SmNcH3CMb3kxAbXScMG/cD95aRjb5STf9hXmp48EHblWBjwd8KutNWyZK4+bddqji4x4uR164J5OsjKnjSHKthhyE7n9BbcjFFSv25nefUV20xhH9giKHy5mcOvhnyH4CLxBQ+uMDHs1touXeBfF7YRZKzhVUdQLQXxM5yKNBJBFYLOyJ7ddwYlBwxiHgGuiD8dBRdcv1iQzVaV4EJTxk0TF/5oljz0iw/k17/+QB5/dIksfOxD+c3D76nL5dSP/eojefzXa2XRY2vkkYeXyl2z/yo39f2FdGgzRk45ubcDGnrIaDp5fgO3kJEzWk7UNe9+Oz+XPJM5GEyANG08VM7qNE52oGHYWcYzUa0cbZhCMyTrvzPN5VmJLyVrJj9ira5eWnNWXQR7RgyDAbuwUtOUyt8qMR3gSHx02KTwTnlwGVMoygQXx9KyeaDcILmu1zxdHas2EBmB+WU39AtsQLCufnXPLV26RZ544m094PjUk2+CFrOlN5z+Ydw8ddAOp3Pn1wPgXCHC4RXaZW3z7pbGDfvJs8+u0g8jWFZo31JujFDkk3XfNrg8WeyO+JKByx+ar8Mm9Ab7HlVxyTbn+U2J71JkDJwu2ZFPT2WcRD4Ne+tWRLwHjsRFh1+4Z+oWLQpH6L228kIJjHUdqB0DcN0mPXtM0X2S1jwBQDD8LFjqwiIp2cXplLDZp+72URN8/DAWJ/ObNb5NuBnFj9cVJAAINIWcwqL24llkPJeMvUkdXM6YJVktxkq3K2brnk0FMsIMlAZ+b/jWNZdGllyYRi4R7t76j3fIB+98bvJHKXmA7RvxfcZBDejjYwQu3GiaohwQnyP7d/bWJaeS84vER6ccuCDkQFt5VoPcDiPJ55GW2bdLz2um6tdHdLAcAdmqBU/M79eIcTPusQxAPl7ExvlCajieesPhFG4eUY2YNUlXRSS4xDkxR+0xHVAGsDLTRthq1XSz2Y47upssft+0oRkdOxAX0IbL9Wu+dXBRMyGTfMOzkgmbBj276mtW7pRzOvSWJe9sUdm4jtQ+EhNHkUWFTmbckYSHuUkhPrM/2FPktysLOszqnoNrju4u0sPUsgcBFNNkJ4c6XFj8p/OBeskmaqtjiB5R+3u+HAgIah2e2MhveXMgmPZXq9w5NhQB+449SS4e5I5rOzRvmtpp/OzwcfWvlwfus7Ve7IGzIntwrVv9LYNrN3oS1htzBUDmNYGljGuEseS9rdKhdV/l5UvYXUf29wfALDJjJSbYgG0FzN8hRx/fP8wwQ64onvLgciP0wZBB5eDqcTWaRVgPHHHxdqtVTMTje+DFKGefVdwvw8N29hWbSg7FmOZZ+Nhi/UwzhysyWozR5o/NMONlL5K7otvkz1PAccyLxy5lNh0pPbvdr+DSKNy8I+Ph11+/1RF6O7LHgYgZJ/NaM2a9NA4ufrRc5Kx2AyU77VpE1EvehQZTQ5SheEr6wYg9V0TO3yILWckK1hVHCoeP7Q/XuDy4SOF9psSGIhYtikz/EFwpHDaLEHzWELm+1ww9RdAFCeMeFwyQHgCXw5exRuY7SujZlbHScx085IB7lMNJP7wW9tR03emjthUn+GHj2fHhU2FnsTm0wVVOD9FOa996jK44YVQlYY8Mps53Nv0D0sw5dqQ/EcbSD4vl7DOHoFZwxcIQjYhtOcuKpikfZEGZLUZCgUROVfEURuE1E4i3yeHN74zpMMn20yfEA9vSznv6C7cWPbnOgYvNEAU8W9lrEDZZnI7hJgeWE5tFTsf4SutDs/wzrijRj50kNpM0V6z8mC6WMSvzmOG/l2an3IFmb5b2IE1rAuhuotw++0ewmD+bTH4jc/Wa3ZpPLoHWMKHBPllflrzkxlWQJHC53nAArhV7s4Y+fNKIvyN+bPoMXDvl7I7DJJ4+GACbKGnNRkpG2gBosM1acDoV5961AVeKwwEoEp57BOyFpz8ODDsnBJcnFppPv8FBjXF460pUDkWwt6i13IMLgsFvjrZzRYaB6w6Ayw5/YxlqOIjNNBFjBSVFzDgJqhBYJNq9BCNH3B/91XIdcLUjCGy1qIJLbUCCi+nh0U5IG4EBzZadMVjee3+L5saio1YskQ3rSkNw+TwE4LLR/30DVyolZdb9RBiLP9im4CpM2Ix8u1bcQj5SWuUNlFUr7BnWLKpdrWlQ7/bhxz0hJvLAcEp2XYZ5kfxMCK6PAa7LdPJZC17nFA1YFIaCSzUXm8Xh5cBlMx4I06syz2F0yb95DeLZDOw5/vW5LXJs3Wt0xQjjsnjJBJfTpl4L0R8gzM68Td741xcRcIEB1KRmkaBkPr5LcLFQWTD86De/zcyPGcXSx+losa6Jyhot6U2vg2ZDW4xn9XlEWtFZqUmUFI9/9rt2CRzjgHy6Iumjo+AC62LB2l0BrrEodAhTAea1B8HFZhE2ENe/o/LpQSTlwGW/ffgWQSWMe/aRCRuW+MN/fyr8THHrPNp8XI+WCi6zkQJ/gjwxWN5653PV0CYfCzept3ggwMVLGpLLl5XKOZ2Go1kcih7JDJ1AJbfJ44bNO1SD8ZMt/jO5fM/WdZMiieCNSMGRTMAHxjWgObDR06ctKX38icYEF3omau1LFFw2kEqAmWANXCgXNFc84a8qcIXhs/mjhvcPJLOdkL0LLUKxbqL9j1+8Jycd30dbD7WLqKFUSxm4Q7b06DlhsJPffHt9IBcCjNGtjY5zfbvgskwEGXPEhBBcNOgvvYQ7VO6AIclBPPQgMqaiy2ufTuO67qy0G+Wdd7/S5oOCsGBcuJ58+PSyBwKv756ZCAIrYhv65AbpI6zMoDZwrXSay9Zk2flc4cI/BRd7i/o1jlEhuPCuxum7h0H4NODJLv4oK5mZwbdYrv1u/KWkNR2mcfkjjgxc1FQRYKmBD5c2V9ot8vY765FLhmXmC5OxLjpC/52AK4U0n/BesngnNNdIaKmhaBrZzbWZfz9RSi3GI4Pi2QPlvXdNhUenOkyIlRXggSQCqwJwadp4YeN9wdwiNVct2FwOTKq5AnDZuiwd58pAuSi4ooe/EagcakB8QfuUEjdd9SdZudGOVXDhX80a55ld53aOB+AKAGYg81vxCXLayes2bENIHNaAbFwe90hzITxyAK69H4pwsWnxebIXGZBvFi88f7wk0oerXaHjK8gctZduy3KbUrlGPTN9gLz4ItQwXmahWGIYtitIZYQfpvIAkss300LmT3+tPwxcfpzLNmhwKAJCpCC0ZhvQqgSXBknN4VaT6AmDDN+Vg7vUa0cGRqe14P+TB1+URif2tV6iDn14jgCMzHQA7MoZ0+S8TlOdLHYAqPyoBH7g7+Ny0z9RcO23cS6fs4rBxaGRVSt3y3lnjxauWSe4mAjdLJGwwTeCTbUXVLUetNZqpLz5ryKtJXYkEAsWQipjE7BDBwg1DkZwIJnkr30xkPUeL6xZohZms/TbhevkqNq9pDBnPuxPE4huXQOzTPTIRwJMm8WROreo53MpfksBEp4pyjIw0DKOwA4D2aG4jDdMFoGxBkBo13owOlNjUNazdE6R84v+y2UElLUetuyGa8Bob3GN2F1zX9RhDNNcjBd6GB7r14vUrnk5bLL5OgGucmQ+4HKRon7YnX7gfQAXiQ9GHw4zWBm4yH5PIBPFQzJ00A4qNaP5CElr0V9efvkLLRyGQw4XG7K0EbC/cSCYlOrHbLt7pjlKpRhahiInuH73X5/JkTWuQAXisQFzHbju1Mql4GKFo+sM+t7XzZHNX5kGZwfHtBeXTMMFqMp/0kb1Cox3NKAoIpbdFxtFunQeL1npA1WbMF7Gby0HP3I1T5fZsGk2gAEYaQA3wHV0nc6ybq2LH3GzebcjJyHTVTuFY3bcD6pLeBywKEs7uyzsfe4fcPFNfdte5CXz/9EqqRBczAwzrDPzABUnU5m4Dq15LNEI3L8NNhgaFYShRj6YBaft/sFATJM5lu3gt4FAgYBrCmcrOnVPPYVmse6lUpjn7CwtB2gwB66A8ZuHv/Gb4P/eZHn3nzjxzHhYDgZi9ggRDwCo91leuPjsc5FBt/9EGp/YXVe1agsBbaWfY3FfT8tsYWdJ6PEF3D6HCt4+98eS3XwMwD3PltwQqFrmNkzEjsVnn4nUq3NlErgoQ8qPwFKAVQWu4KJiioCLpDl1LzElVosIiNUfiZx/DlRyCriYELbPBBlrE8HFk+84aUqDkgXMr7v/5c8bdPJUtz6RWXhQYNpFP8DMQlebBKy/6fI38q5na8ElF+Pe7/+wEQLhqPZI65FpOThwQQje9iK4crLGyvW97rXFggwH7/ML9woyHy9YTzHkNeLUnjZ4/TqRp//0iRxdr5M0b3Y9hDtS9yyyfGnnts6foWON/Mqr7ulM2HHh/KKIDg81nSpNTr5J/vzCCvsmEsLWIQhH/L1mTZnUqmmnOdPm8uBi+gnefQdX0gNMBRz1w3USuHYDXKg5KeDiBk3uJ+RcF78TyELmmQb6/eacicj0OCR2pLTKHyULH1mt53U+878rwKvkry98Ki88+5meKnMg+PlnPX8mzz/3CXg90uPd9XDX2vVfPpU/Ir3PPLdJZk5/S05rNBTgmmTNiDeqFVjQHG4IgOXARX2XdV0gH6PLv+ETAGaDyOdo4sgEzwbHHBLgadRsHV547nO5996X5bIu90qtGl0h5OHSqmCiaikPYtpCjEPtIth9BBePEM/PtQpNQ55HoV/aeYYBGDJka0FZ6tQiLjjGzXhrHYEmXk/UsSkj5oOKgpqLSmP/g8sBi8yfivLV1FzJ4GJGeR1PB8rR/rcrmI+MAWwu8zmxCboMhEf/cAt6i9MHS6MTuknzJj3k9Mbd9frUk3pJ45OuA99wgFzwyUjDyT2VufePvzVd6t9LGsGvUaPucvpp/SS9Gb+MPxNNELUFKxjn5AguaCwCy294dYDjNxeP+8EV+pnlY47qDPdcqVGjk350tF6di6XuEZ3lmDqXSYN6XXC/izQ84RppfvptNn4YY/PHlaWT0CpMVcOd38C247xNQxJcjIsVmeCKu1MGTz7+Knn77e32TXLIkSBTzQXWxcUA2YqlIg2Oui4Al56fgQrjTR3yfgQXSH+H4CK8CC52WwkuDqLqnJaCi0bjndIuF4Zt5hRdVusRz1rlE8gv27OppMrl1Ag3c/J7fgUcH/KbRKOC+c7cKNPPffAdFYO1n2lXAxnCZJOjlYUHoyXm60ZVPQiFIFIgUWtZGBqe8+cCPgqd9hC/gNu6AMIDEFjpNB6UJZfGcBCa3zkszEUY8I+lzULZzsP1NJSfVWSu1WLF9Ucu0bCnzcVmkmFy1w+/Fnv8sdfK3Qv+pHae/9oYxUqGWaei3fyFSK+r50mz04YFzSLBxd7+/gNXKvlUKKWCawzspxGaYa2VyDA1Fj8YwExpQSHj2stgk+ESxcRSo7Gw83ikZPZcXYZr4XCc6ACxy4dPhzGunR1FrcQPtPPMVQrVmgt+wBzaimulYtAgzjwwcDmQ8tqBi2HyzAoClGWiPWoIUIdxYhy2QFiZPGSEYOFIOCoh7vFrZHqACVsHVFYCyHri1CxW9nooC7SO7mvM5hFLE6X5aYOk+1X3mO0GubEV9OCi7Ufbbt2aUrngrGF4to/GlZMAaGHQ8/wyngqklYZlQdC7cgrAtcLOod8TqsEH2VMxTaU/QvaX+Lca9sBF50/VSWv2VkwQrN1RAVXDgdC8QCp45mBhn8bUtCb9dmAMriNc6XMRxn3b40hm5QsrIYHtt/ATPP7QOFZcVmC1hwhWjtTDNOHBLC1Ou0naFN4uHy62s8Rs6AMKgteQIzsV7Lle020m7MZ+2troyDwqDLUXP5QVTwDg/OyMmzPlhw/UvgSwz2w/QZau+DfCYk8aYTKSKigCLuJbf4QM4oguwUXjj+Ci8a41Doi2c7MqKbjDvGfsAMXpHD+lY1opHNqgnUUgUXvQxKAWzGw5xkAGYHFWJJExRIG1HHYU7SsvVw5s8Jo7kNai89Cpw1Bpdno/xI3WBk2qjcyDAbIQXGi2ATBex7ImqLbl6teO7SejWTRwBbNXVZADF8lpr8CDvznOY23sypVF8qNz0SOJ8yBYflzAvpKVVEsP894xwMVKarbcBD3GnC7LlJqJmsrMCvbgACJoLQLLbFrOiOAZmCLNGg+QNgU3yXvvfq3NHg9VocyKSwxYHKfc9G+RKy69E9ptAJrbydK2cLYeN87Wxzd9yk5jeT+CncqER5V3PONOWbbMdnEHMKmCyoMrIGqyItlR/KXe34Bu9EXnjdUjifQYaWdjsAAsAYd5rxllxzLU9e9uDTzB5ps8Aotai50hAs7bs+xBcks/B1V5PtfwoY/pV/+pnSgraw5xjX8E24qlO/FuX0lverMuYuQUFW1IApTjY8qIU20taCtlTRtsQTdvzH2Q5545UxYv3hQsSKCGrIqqABevqblsZxAPrbjwXGQyYwIighrlme8oIK/CD/M3YADIpm2sh0bA0bbh9A21BecvdSqHiwPQNPFMemowardj6l8rx/3gSvmf/16uA9NFO02OJq8d+ullAuvTtSKXnDdZmjW6WVpzNQu/Kptgh4E9TsSd7Rigs46YnRbt0xiMX6ZNkU5nTJCPVkeX3FRN1YCLhhunCuzQii4XAtnpo6VVbLYUZrOHQ4BZbTvsfjOXQia4OA6ovUiOIdIWy6L2gpbBMzqckRgrJ590vZx+6g1yzTUPyKOPrNFP5VF7cMSfMuSCwl3CcyFMIXwILVMQ6yuJ5oOlDbRQIYBagGaUH+PiSD7Hw3gQHk0dXfevbJqM6SMTgG1g1OdljpeObUeiY7dFp6l2cqqhGqpi4poEc7AM2gspXb2yVM5sN1DqHXGRnNjgBjnpBzdIw2Ovw/W1enLLYfebuNfKyT/sLcfh+oRjrpWGx/WWxsf3we8eOrDKs7bq1z5P6tY9UzqdOVDuvvdpefudzbJxs00j+aEGfrDKE5dEcyxr9crN0jr3ajm2znnSqEEvaXj0jXJsrWulaaMBespOg6OulBOP6y4nHgtG/Dxxx9jS5X9TxscfdY00qH2FFMb6y+L3P7OIiF5yFZQCrlQywBUX7ZYStOe/W/SWPP6bJfLfizbIo79aKk88tkKeeGS5PPEorg/z3jPKbuFvVsjjv0YZPrJSnnyU13bv6T9skFde+lqHgAgW3dRKhkhs1N3aFRtsKAtWV7AppNh+/7uX5Inf/FN++9gH8vivlshTj6+TJx9ZK7/5D4RPuT0O9/ElLh0rwR/Jwkc/0uuFj9pv8pOProK7XBaBn1r4rmzeZKMKGk81VH4QNYkYkC2PUaDiHyeddb7KMSM5zN8Co5yTfrPsKQNlQsqgFZKXFR82Ry/5HhnXKjMHUD5N9pP1Xq7+OY0/wvYwWIk/+JD9qoyqHaG3BLMN9/UkfMQyd5j3jT0onMA8JRd0hFLeCe57/0gYoHDpUCg7YsROaqxIphVzeOHjRjz6u3ICuJiYSIJ8IMGLPrCQfY+EblIGD/PesZY7y9eDwgmsKg7eSQFXcJ/kwlIOyR7xWs8DK/os2acnytFw/HPVE8CVEkClieUzHmAGLrp6L/Wdw7znHJQtXccVPec5eC5F6MF9Usr9lHsElt2LvB/85j2yyTlkB+Zy71VOAFf0JZBPSCpXRhU9e5j3jJWiAvXsBVidEHnfV3gvR/++owrjBEWvyxHfZzgM04PLK5PUNFZOEc0VodQEpSakovuHee85IC+oqrgy8gDwAEt5tqJ4o1wlMaxUkPnwq0tXYHPtCfmI4KYkLvrzMO8vNnuoPCc/Z5Qiw/AGyMuNAIHrX6S3PscLzyB/X+9FKVn2FT6SQgBXZRSNlMzAPbtIHFVcCIe5eg6FVDFX/04SVXiD8opqNye74DkvW7qg6L3gGVLy/aRblVAV4EolBu75MB06FJVbZbL7dmS6F+A6TIdp7+gwuA7Tt0Qi/x9yUakjL0h96QAAAABJRU5ErkJggg==';
											// var nttlogo
											// ='data:image/png;base64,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';

											doc.pageMargins = [
												5, 60, 5,
												40]; // //
											// [left,
											// top,
											// right,
											// bottom]
											doc.defaultStyle.fontSize = 7;
											doc.defaultStyle.alignment = 'center';
											doc.styles.tableHeader.alignment = 'center';
											doc.styles.tableHeader.fontSize = 8;
											doc.content[0].layout = objLayout;

											// For equal column
											// size
											doc.content[0].table.widths = [
												"7%", "7%",
												"7%", "7%",
												"7%", "7%", "7%", "7%", "7%", "7%"];

											var date1 = new Date();
											date1 = ("00" + (date1
												.getMonth() + 1))
												.slice(-2)
												+ "/"
												+ ("00" + date1
													.getDate())
													.slice(-2)
												+ "/"
												+ date1
													.getFullYear();
											var date = new Date();
											var date = ("00" + date
												.getHours())
												.slice(-2)
												+ ":"
												+ ("00" + date
													.getMinutes())
													.slice(-2)
												+ ":"
												+ ("00" + date
													.getSeconds())
													.slice(-2);

											doc['header'] = (function() {

												return {
													columns: [

														{
															alignment: 'left',
															image: veloxlogo,
															width: 55
														},

														{
															alignment: 'centre',
															bold: true,
															text: '',
															color: '#3a3c3e',
															fontSize: 12,
															width: 600,
															margin: [
																250,
																0,
																0,
																0],
														},

														{
															alignment: 'right',
															fontSize: 10,
															color: '#3a3c3e',
															text: 'Generated by VELOX '
																+ '\n'
																+ '\n'
																+ date1
																+ '  '
																+ date,
														}],
													margin: [
														20,
														8]

												}
											});

											doc['footer'] = (function(
												page, pages) {
												return {
													columns: [

														{
															alignment: 'left',
															text: 'Velox Solution Pvt. Ltd.',
															fontSize: 10,
															color: '#3a3c3e',
															margin: [
																-14,
																0]
														},

														{
															alignment: 'right',
															color: '#3a3c3e',
															text: [
																' ',
																{
																	text: page
																		.toString()
																},
																' / ',
																{
																	text: pages
																		.toString()
																}]
														}],
													margin: [
														20,
														3]
												}
											});
											var objLayout = {};
											objLayout['hLineWidth'] = function(
												i) {
												return .5;
											};
											objLayout['vLineWidth'] = function(
												i) {
												return .5;
											};
											objLayout['hLineColor'] = function(
												i) {
												return '#aaa';
											};
											objLayout['vLineColor'] = function(
												i) {
												return '#aaa';
											};
											objLayout['paddingLeft'] = function(
												i) {
												return 4;
											};
											objLayout['paddingRight'] = function(
												i) {
												return 4;
											};
											doc.content[0].layout = objLayout;
										},
										exportOptions: {
											// columns:
											// ':not(.no-print)',
											columns: [1, 2, 3, 4, 5, 6, 7, 8, 9],
											search: 'applied',
											order: 'applied'
										}
									}, {
										extend: 'colvis'
									}],
								select: true
							});

					$('#Rulelisting tbody').off('click',
						'td.details-control');
					$('#Rulelisting tbody')
						.on(
							'click',
							'td.details-control',
							function() {								//										  alert('ok')
								var tr = $(this).closest('tr');								//											 alert(JSON.stringify(tr))
								var row = table.row(tr);								//											  alert(row)
								if (row.child.isShown()) {
									tr.next('tr').removeClass(
										'details-row');
									row.child.hide();
									tr.removeClass('shown');
								} else {									//												  alert('data')
									row.child(
										format(row.data(), row
											.index()))
										.show();
									// Document.getElementById("preidexpand"+row.index()+""
									// ).innerHTML=tempputhere;
									document
										.getElementById("preidexpand"
											+ row.index()
											+ "").innerHTML = tempputhere;
									document
										.getElementById("preidexpand"
											+ row.index()
											+ "").style.color = "#fff";
									document
										.getElementById("preidexpand"
											+ row.index()
											+ "").style.background = "#00000061";

									tr.next('tr').addClass(
										'details-row');
									tr.addClass('shown');
								}

							});

					// $('#loaderrrrlist').hide();
					table.buttons().container().appendTo(
						'#Rulelisting1_wrapper .col-sm-6:eq(0)');
					table.on("click", "td.Rule", function(e) {						//							  alert("hi");
					});
				});
	}
}



function onclickrule(severity) {

	//	alert('severity' + severity)
	Rulelisting(severity, time2)
}

function Rulelisting(severity, time2) {
	//	alert("hiii" + severity)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/RulelistingAlerts";
	var d = [];
	$
		.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: 'severity=' + severity + "&time=" + time2,
		})
		.done(
			function(data) {
				//				alert("data of rulename ajax::"
				//					+ (JSON.stringify(data)));

				// $('#loaderrrrlist').hide()
				function format(data, i) {

					var resultsa = data.Message;
					//					alert("resultset " + resultsa)
					tempputhere = resultsa.substring(0,
						resultsa.length - 1);

					var str1234 = tempputhere;
					// str1234 = str1234.split("/r/n").join("<br />");
					str1234 = str1234.split("\\n").join("<br />");
					str1234 = str1234.split("\\t").join("&#9");

					tempputhere = str1234;

					console.log("myss jsonn   :: " + tempputhere)
					console.log(i)
					return '<pre style="white-space: pre-wrap;max-height: 250px;" id="preidexpand'
						+ i + '"></pre>';
					// alert(data)
				}
				;
				$.fn.dataTable.ext.errMode = 'none';
				$('#Rulelisting').DataTable().destroy();
				var table = $("#Rulelisting")

					.DataTable(
						{
							"data": data,
							"columns": [

								//								{
								//									className: 'details-control',
								//									defaultContent: '',
								//									data: null,
								//									orderable: false
								//								}, 

								{
									"data": "ProcessTree"
								},


								{
									"data": "Type1"
								}, {
									"data": "Action",
									"title": "Action"
								},
								{
									"data": "DateTime",
									"title": "Timestamp"
								}, {
									"data": "rulename",
									"title": "Rule"
								}, {
									"data": "status",
									"title": "Status"
								}, {
									"data": "severity",
									"title": "Severity"
								}, {
									"data": "Risk",
									"title": "Risk Score"
								}, {
									"data": "alertreason",
									"title": "Reason"
								},
								{
									"data": "Hostip",
									"title": "Host Ip"
								}

							],
							"order": [[1, "desc"]],
							lengthChange: !1,
							pageLength: 10,
							lengthChange: false,
							lengthMenu: [[10, 50, 100, -1],
							[10, 50, 100, "All"]],
							retrieve: true,

							fixedColumns: true,
							columnDefs: [
								{
									"width": 20,
									"targets": 0
								},
								{
									// "targets": [11, 12,
									// 13,14],
									"visible": false,
									"searchable": false,
								},
								{
									"targets": [0, 1, 2,
										3, 4, 5],
									"visible": true,
									render: function(data,
										type, row) {

										return (data == 'NA' || data == 'na') ? '-'
											: data
									},

								},
								{

									// "targets": [9, 10],

									"render": function(
										data, type,
										full, meta) {

										if (data == 'NA'
											|| data == 'na') {
											return '-';
										} else {
											return "<div class='text-wrap width-100'>"
												+ data
												+ "</div>";
										}
									},

								},],
							language: {

								search: 'Search:',

							},
							scrollX: true,
							dom: 'Blfrtip',
							buttons: [
								{
									extend: 'copy',
									title: 'AlertsDetails',
									filename: 'AlertsDetails',
									exportOptions: {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns: ':visible',
										search: 'applied',
										order: 'applied'
									}
								},
								{
									extend: 'print',
									title: 'AlertsDetails',
									filename: 'AlertsDetails',
									exportOptions: {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns: ':visible',
										search: 'applied',
										order: 'applied'
									}
								},
													/*
													 * { extend: 'pdf', title :
													 * 'SysLog Report', filename :
													 * 'SysLog Report', pageSize :
													 * 'A0', orientation :
													 * 'landscape',
													 * exportOptions : { columns :[
													 * 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
													 * //columns : ':visible',
													 * //columns : ':visible',
													 * search : 'applied', order :
													 * 'applied' } },
													 */{
									extend: 'excel',
									// title:
									// 'Customized EXCEL
									// Title',
									title: 'AlertsDetails',
									filename: 'AlertsDetails',
									exportOptions: {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns: ':visible',
										search: 'applied',
										order: 'applied'
									}
								},
								{
									extend: 'csv',
									title: 'AlertsDetails',
									filename: 'AlertsDetails',
									exportOptions: {
										// columns :[
										// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
										columns: ':visible',
										order: 'applied'
									}
								},
								{
									text: 'JSON',
									className: 'btn btn-primary m-t-10',
									action: function(e,
										dt, button,
										config) {
										var data = dt.buttons
											.exportData();

										$.fn.dataTable
											.fileSave(
												new Blob(
													[JSON
														.stringify(data)]),
												'AlertsDetails.json');
									}
								},
								{
									text: 'RAW',
									className: 'btn btn-primary m-t-10',
									action: function(e,
										dt, button,
										config) {
										var data = dt.buttons
											.exportData();

										$.fn.dataTable
											.fileSave(
												new Blob(
													[JSON
														.stringify(data)]),
												'AlertsDetails.txt');
									}
								},
								{
									text: 'PDF',
									extend: 'pdfHtml5',
									className: 'btn btn-primary m-t-10',
									filename: 'AlertsDetails',
									orientation: 'landscape', // portrait
									// ,
									// landscape
									pageSize: 'A4', // A3 ,
									// A4 ,
									// A5 ,
									// A6 ,
									// legal
									// ,
									// letter

									customize: function(
										doc) {
										doc.content.splice(
											0, 1);

										// console.log(doc.content);

										var veloxlogo = 'data:image/jpeg;base64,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MC666CISZW2m11w2LZHonmEIrusiIkQiEaZMmcI111zTbmwA119//S7ff/myd2X+/PmICNf9/Kd74hV3iG19y0wmI67rrTXHcbBtm379+lFWtuctOXurv7u7aGcPjEajgV/Ax9HHHKuuvfZaLMsim82yceNGlixZsqfHvU34km530Z2P60dY/rsXQn3dFnn11VcpKytDKcWpp55KeUUfBVDZr78677zz0HUd0zSpr6/nlb+/tFtC1Tu+1ycdAt/c3MxLL73Eyy+/zNtvv/2JPLP0HS+6+FJ1+OGHE41GOeyww/ja174WnLdhwwYee+wxnnvuOVauXBn8/XOfP0addtpphEIhRo0axUUXXbRbx7czay0UCmEYni8Y6MRY9hTTAwJ/ez6fx7KsTmP7V5HNZnnllVdYvnw577zzDrlsuselb2zrW8ZiMZVIJNTVV1/NpEmTqKys5MILL9zuvVKpT6byzX8y04MSjc+yLPL5PLqudzKLfPGLX+T3v/89GzZswLIsXn755d0+kJ0NKtgRdpYB9gS89dZbgeSnlOLQQw9td/zII4+ktbWVWCyGZVm8//77273fjqS21tZWKS8v73R8RyaW3S0NiuMQMgxc10XX9U/EZFX6jpl0UmJxT8r+cMVH/PmutkAQy7KIx+Pkcp52V4orr7ySn8z/qVqxYgVDhw7dqednMhnZXaYsEScQWLUetuQ1TcMwDASFaZq7/f75fJ54JEqyuQXlSreZfCaTklhs99GbXUXHvXTuuedu93yfRnY35akXXSPQ+OLxOCIShByXIlFWoWbMmIGmaYRCIZYsWdLtmnvZbLZb5+0uplc69r2N8S1btox4PE42myWRSNC3b992x2PlFWrfffelUCigaRorVqzY5r0ymcwOmVNHppdMJrs1YbtbGjQMA9u2A19yd5hed9dVKbYlLftMryvE43FaWlrQNK2dJQTaNKkdSeHpdGctZFtMr7vfoBSu6+K6bltgSw+C4zjB+JRSpFOt/9Km7GSNcNzSY9u9tlQb3BWm9++whOzqXtpVprcr++Y/EcEusSyLQqHQaXP7GDVqFIVCgUKhwNq1a4luY+HU1tbKokWLpKamRqB7H7aUcGzvw2QyGVmyZIl88MEH0hUxAY/xlf50RZSSyaQ0NDTI4sWLpaGhQbZHbDou9hUrVkhNTc12r2ltbZXa2lpZunSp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';
										// var sebilogo
										// ='data:image/png;base64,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';
										// var nttlogo
										// ='data:image/png;base64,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';

										doc.pageMargins = [
											5, 60, 5,
											40]; // //
										// [left,
										// top,
										// right,
										// bottom]
										doc.defaultStyle.fontSize = 7;
										doc.defaultStyle.alignment = 'center';
										doc.styles.tableHeader.alignment = 'center';
										doc.styles.tableHeader.fontSize = 8;
										doc.content[0].layout = objLayout;

										// For equal column
										// size
										doc.content[0].table.widths = [
											"7%", "7%",
											"7%", "7%",
											"7%", "7%", "7%", "7%", "7%", "7%"];

										var date1 = new Date();
										date1 = ("00" + (date1
											.getMonth() + 1))
											.slice(-2)
											+ "/"
											+ ("00" + date1
												.getDate())
												.slice(-2)
											+ "/"
											+ date1
												.getFullYear();
										var date = new Date();
										var date = ("00" + date
											.getHours())
											.slice(-2)
											+ ":"
											+ ("00" + date
												.getMinutes())
												.slice(-2)
											+ ":"
											+ ("00" + date
												.getSeconds())
												.slice(-2);

										doc['header'] = (function() {

											return {
												columns: [

													{
														alignment: 'left',
														image: veloxlogo,
														width: 55
													},

													{
														alignment: 'centre',
														bold: true,
														text: '',
														color: '#3a3c3e',
														fontSize: 12,
														width: 600,
														margin: [
															250,
															0,
															0,
															0],
													},

													{
														alignment: 'right',
														fontSize: 10,
														color: '#3a3c3e',
														text: 'Generated by VELOX '
															+ '\n'
															+ '\n'
															+ date1
															+ '  '
															+ date,
													}],
												margin: [
													20,
													8]

											}
										});

										doc['footer'] = (function(
											page, pages) {
											return {
												columns: [

													{
														alignment: 'left',
														text: 'Velox Solution Pvt. Ltd.',
														fontSize: 10,
														color: '#3a3c3e',
														margin: [
															-14,
															0]
													},

													{
														alignment: 'right',
														color: '#3a3c3e',
														text: [
															' ',
															{
																text: page
																	.toString()
															},
															' / ',
															{
																text: pages
																	.toString()
															}]
													}],
												margin: [
													20,
													3]
											}
										});
										var objLayout = {};
										objLayout['hLineWidth'] = function(
											i) {
											return .5;
										};
										objLayout['vLineWidth'] = function(
											i) {
											return .5;
										};
										objLayout['hLineColor'] = function(
											i) {
											return '#aaa';
										};
										objLayout['vLineColor'] = function(
											i) {
											return '#aaa';
										};
										objLayout['paddingLeft'] = function(
											i) {
											return 4;
										};
										objLayout['paddingRight'] = function(
											i) {
											return 4;
										};
										doc.content[0].layout = objLayout;
									},
									exportOptions: {
										// columns:
										// ':not(.no-print)',
										columns: [1, 2, 3, 4, 5, 6, 7, 8, 9],
										search: 'applied',
										order: 'applied'
									}
								}, {

									extend: 'colvis'

								}],
							select: true

						});
				$('#Rulelisting tbody').off('click',
					'td.details-control');
				$('#Rulelisting tbody')
					.on(
						'click',
						'td.details-control',
						function() {
							// alert('ok')
							var tr = $(this).closest('tr');
							// alert(JSON.stringify(tr))
							var row = table.row(tr);
							// alert(row)
							if (row.child.isShown()) {
								tr.next('tr').removeClass(
									'details-row');
								row.child.hide();
								tr.removeClass('shown');
							} else {
								// alert('data')
								row.child(
									format(row.data(), row
										.index()))
									.show();
								// Document.getElementById("preidexpand"+row.index()+""
								// ).innerHTML=tempputhere;
								document
									.getElementById("preidexpand"
										+ row.index()
										+ "").innerHTML = tempputhere;
								document
									.getElementById("preidexpand"
										+ row.index()
										+ "").style.color = "#fff";
								document
									.getElementById("preidexpand"
										+ row.index()
										+ "").style.background = "#00000061";

								tr.next('tr').addClass(
									'details-row');
								tr.addClass('shown');
							}

						});
				table.buttons().container().appendTo(
					'#Rulelisting1_wrapper .col-sm-6:eq(0)');
				table.on("click", "td.Rule", function(e) {
					// alert("hi");
				});

			});

}

function showdate_time() {

	$('#modal-Procedure').modal('show');
}
$('#closedate').on('click', function() {

	$('#modal-Procedure').modal('hide');
})

function getRndInteger(min, max) {
	return Math.floor(Math.random() * (max - min)) + min;
}



function onclickdropdwn(time) {
	$('#modal-Procedure').modal('hide');

	// clearInterval(firstInterval);
	// clearInterval(myInterval);

	if (time == '1w') {
		$('#selected_time').html("(This week)");
		const lastweek = new Date();
		lastweek.setDate(lastweek.getDate() - 7);
		let lastweekhours = lastweek.getHours();
		let lastweekMinutes = lastweek.getMinutes();
		let lastweekdate = lastweek.getDate();

		let lastweekmonth = lastweek.getMonth() + 1;
		let lastweekyear = lastweek.getFullYear();

		let lastweekfulldate = `${lastweekdate}-${lastweekmonth}-${lastweekyear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let Minute = date.getMinutes();

		let currentDate = `${day}-${month}-${year}`;

		if (Minute < 10) {
			Minute = '0' + Minute;
		}

		if (hour >= 12) {

			$('#datetime').html(
				lastweekfulldate + ' ' + hour + ':' + Minute + ' pm to '
				+ currentDate + ' ' + hour + ':' + Minute + ' pm');
		}
		if (hour < 12) {

			$('#datetime').html(
				lastweekfulldate + ' ' + hour + ':' + Minute + ' am to '
				+ currentDate + ' ' + hour + ':' + Minute + ' am');
		}

	} else if (time == '1y') {
		$('#selected_time').html("(Last 1 year)");
		const lastYear = new Date();

		// Subtract 1 year from the current date and time
		lastYear.setFullYear(lastYear.getFullYear() - 1);

		let lastYearHours = lastYear.getHours();
		let lastYearMinutes = lastYear.getMinutes();
		let lastYearDate = lastYear.getDate();

		let lastYearMonth = lastYear.getMonth() + 1;
		let lastYearYear = lastYear.getFullYear();

		let lastYearFullDate = `${lastYearDate}-${lastYearMonth}-${lastYearYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;
		if (lastYearHours >= 12) {
			$('#datetime').html(
				lastYearFullDate + ' ' + lastYearHours + ':'
				+ lastYearMinutes + ' pm to  ' + currentDate + ' '
				+ hour + ':' + minute + 'pm'

			);
		}

		if (lastYearHours < 12) {
			$('#datetime').html(
				lastYearFullDate + ' ' + lastYearHours + ':'
				+ lastYearMinutes + ' am to  ' + currentDate + ' '
				+ hour + ':' + minute + ' am'

			);
		}

	} else if (time == '15m') {
		$('#selected_time').html("(Last 15 minutes)");
		const last15Minutes = new Date();

		// Subtract 15 minutes from the current date and time
		last15Minutes.setMinutes(last15Minutes.getMinutes() - 15);

		let last15MinutesHours = last15Minutes.getHours();
		let last15MinutesMinutes = last15Minutes.getMinutes();
		let last15MinutesDate = last15Minutes.getDate();

		let last15MinutesMonth = last15Minutes.getMonth() + 1;
		let last15MinutesYear = last15Minutes.getFullYear();

		let last15MinutesFullDate = `${last15MinutesDate}-${last15MinutesMonth}-${last15MinutesYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (last15MinutesHours >= 12) {
			$('#datetime').html(
				last15MinutesFullDate + ' ' + last15MinutesHours + ':'
				+ last15MinutesMinutes + ' pm  to ' + currentDate
				+ ' ' + hour + ':' + minute + ' pm');
		}

		if (last15MinutesHours < 12) {
			$('#datetime').html(
				last15MinutesFullDate + ' ' + last15MinutesHours + ':'
				+ last15MinutesMinutes + ' am  to ' + currentDate
				+ ' ' + hour + ':' + minute + ' am');
		}

	} else if (time == '30m') {
		$('#selected_time').html("(Last 30 minutes)");
		const last30Minutes = new Date();

		// Subtract 30 minutes from the current date and time
		last30Minutes.setMinutes(last30Minutes.getMinutes() - 30);

		let last30MinutesHours = last30Minutes.getHours();
		let last30MinutesMinutes = last30Minutes.getMinutes();
		let last30MinutesDate = last30Minutes.getDate();

		let last30MinutesMonth = last30Minutes.getMonth() + 1;
		let last30MinutesYear = last30Minutes.getFullYear();

		let last30MinutesFullDate = `${last30MinutesDate}-${last30MinutesMonth}-${last30MinutesYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {
			$('#datetime').html(
				last30MinutesFullDate + ' ' + last30MinutesHours + ':'
				+ last30MinutesMinutes + ' pm to ' + currentDate
				+ ' ' + hour + ':' + minute + ' pm'

			);

		}

		if (hour < 12) {
			$('#datetime').html(
				last30MinutesFullDate + ' ' + last30MinutesHours + ':'
				+ last30MinutesMinutes + ' am to ' + currentDate
				+ ' ' + hour + ':' + minute + ' am'

			);

		}
	}

	else if (time == '1h') {

		$('#selected_time').html("(Last 1 hour)");
		const last1Hour = new Date();

		// Subtract 1 hour from the current date and time
		last1Hour.setHours(last1Hour.getHours() - 1);

		let last1HourHours = last1Hour.getHours();
		let last1HourMinutes = last1Hour.getMinutes();
		let last1HourDate = last1Hour.getDate();

		let last1HourMonth = last1Hour.getMonth() + 1;
		let last1HourYear = last1Hour.getFullYear();

		let last1HourFullDate = `${last1HourDate}-${last1HourMonth}-${last1HourYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {

			$('#datetime').html(
				last1HourFullDate + ' ' + last1HourHours + ':'
				+ last1HourMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');

		}

		if (hour < 12) {
			$('#datetime').html(
				last1HourFullDate + ' ' + last1HourHours + ':'
				+ last1HourMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');
		}

	}

	else if (time == '24h') {
		$('#selected_time').html("(Last 24 hours)");
		const last24Hours = new Date();

		// Subtract 24 hours (1 day) from the current date and time
		last24Hours.setDate(last24Hours.getDate() - 1);

		let last24HoursHours = last24Hours.getHours();
		let last24HoursMinutes = last24Hours.getMinutes();
		let last24HoursDate = last24Hours.getDate();

		let last24HoursMonth = last24Hours.getMonth() + 1;
		let last24HoursYear = last24Hours.getFullYear();

		let last24HoursFullDate = `${last24HoursDate}-${last24HoursMonth}-${last24HoursYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {

			$('#datetime').html(
				last24HoursFullDate + ' ' + last24HoursHours + ':'
				+ last24HoursMinutes + ' pm to ' + currentDate
				+ ' ' + hour + ':' + minute + ' pm');
		}
		if (hour < 12) {
			$('#datetime').html(
				last24HoursFullDate + ' ' + last24HoursHours + ':'
				+ last24HoursMinutes + ' am to ' + currentDate
				+ ' ' + hour + ':' + minute + ' am');
		}
	}


	// else if (time == 'Today') {
	// $('#selected_time').html("(Today)");
	// time = '24h';
	// const last24Hours = new Date();
	//
	// // Subtract 24 hours (1 day) from the current date and time
	// last24Hours.setDate(last24Hours.getDate() - 1);
	//
	// let last24HoursHours = last24Hours.getHours();
	// let last24HoursMinutes = last24Hours.getMinutes();
	// let last24HoursDate = last24Hours.getDate();
	//
	// let last24HoursMonth = last24Hours.getMonth() + 1;
	// let last24HoursYear = last24Hours.getFullYear();
	//
	// let last24HoursFullDate =
	// `${last24HoursDate}-${last24HoursMonth}-${last24HoursYear}`;
	//
	// const date = new Date();
	// let day = date.getDate();
	// let month = date.getMonth() + 1;
	// let year = date.getFullYear();
	//
	// let hour = date.getHours();
	// let minute = date.getMinutes();
	//
	// if (minute < 10) {
	// minute = '0' + minute;
	// }
	//
	// let currentDate = `${day}-${month}-${year}`;
	//
	// if (hour >= 12) {
	//
	// $('#datetime').html(
	// last24HoursFullDate + ' ' + last24HoursHours + ':'
	// + last24HoursMinutes + ' pm to ' + currentDate
	// + ' ' + hour + ':' + minute + ' pm');
	// }
	// if (hour < 12) {
	// $('#datetime').html(
	// last24HoursFullDate + ' ' + last24HoursHours + ':'
	// + last24HoursMinutes + ' am to ' + currentDate
	// + ' ' + hour + ':' + minute + ' am');
	// }
	//
	// }

	else if (time == '24d') {

		const last24Days = new Date();

		// Subtract 24 days from the current date and time
		last24Days.setDate(last24Days.getDate() - 24);

		let last24DaysHours = last24Days.getHours();
		let last24DaysMinutes = last24Days.getMinutes();
		let last24DaysDate = last24Days.getDate();

		let last24DaysMonth = last24Days.getMonth() + 1;
		let last24DaysYear = last24Days.getFullYear();

		let last24DaysFullDate = `${last24DaysDate}-${last24DaysMonth}-${last24DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {

			$('#datetime').html(
				last24DaysFullDate + ' ' + last24DaysHours + ':'
				+ last24DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');

		}

		if (hour < 12) {

			$('#datetime').html(
				last24DaysFullDate + ' ' + last24DaysHours + ':'
				+ last24DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');

		}

	}

	else if (time == '7d') {

		$('#selected_time').html("(Last 7 days)");
		const last7Days = new Date();

		// Subtract 7 days from the current date and time
		last7Days.setDate(last7Days.getDate() - 7);

		let last7DaysHours = last7Days.getHours();
		let last7DaysMinutes = last7Days.getMinutes();
		let last7DaysDate = last7Days.getDate();

		let last7DaysMonth = last7Days.getMonth() + 1;
		let last7DaysYear = last7Days.getFullYear();

		let last7DaysFullDate = `${last7DaysDate}-${last7DaysMonth}-${last7DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;
		if (hour >= 12) {

			$('#datetime').html(
				last7DaysFullDate + ' ' + last7DaysHours + ':'
				+ last7DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + 'pm');
		}
		if (hour < 12) {

			$('#datetime').html(
				last7DaysFullDate + ' ' + last7DaysHours + ':'
				+ last7DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + 'am');
		}

	}

	else if (time == '30d') {
		$('#selected_time').html("(Last 30 days)");

		const last30Days = new Date();

		// Subtract 30 days from the current date and time
		last30Days.setDate(last30Days.getDate() - 30);

		let last30DaysHours = last30Days.getHours();
		let last30DaysMinutes = last30Days.getMinutes();
		let last30DaysDate = last30Days.getDate();

		let last30DaysMonth = last30Days.getMonth() + 1;
		let last30DaysYear = last30Days.getFullYear();

		let last30DaysFullDate = `${last30DaysDate}-${last30DaysMonth}-${last30DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;
		if (hour >= 12) {
			$('#datetime').html(
				last30DaysFullDate + ' ' + last30DaysHours + ':'
				+ last30DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');
		}

		if (hour < 12) {
			$('#datetime').html(
				last30DaysFullDate + ' ' + last30DaysHours + ':'
				+ last30DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');
		}

	}

	else if (time == '90d') {
		$('#selected_time').html("(Last 90 days)");
		const last90Days = new Date();

		// Subtract 90 days from the current date and time
		last90Days.setDate(last90Days.getDate() - 90);

		let last90DaysHours = last90Days.getHours();
		let last90DaysMinutes = last90Days.getMinutes();
		let last90DaysDate = last90Days.getDate();

		let last90DaysMonth = last90Days.getMonth() + 1;
		let last90DaysYear = last90Days.getFullYear();

		let last90DaysFullDate = `${last90DaysDate}-${last90DaysMonth}-${last90DaysYear}`;

		const date = new Date();
		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let minute = date.getMinutes();

		if (minute < 10) {
			minute = '0' + minute;
		}

		let currentDate = `${day}-${month}-${year}`;

		if (hour >= 12) {
			$('#datetime').html(
				last90DaysFullDate + ' ' + last90DaysHours + ':'
				+ last90DaysMinutes + ' pm to ' + currentDate + ' '
				+ hour + ':' + minute + ' pm');

		}

		if (hour < 12) {
			$('#datetime').html(
				last90DaysFullDate + ' ' + last90DaysHours + ':'
				+ last90DaysMinutes + ' am to ' + currentDate + ' '
				+ hour + ':' + minute + ' am');

		}

		// $('#datetime').html(
		// last90DaysFullDate + ' ' + last90DaysHours + ':' + last90DaysMinutes
		// + ' to '
		// + currentDate + ' ' + hour + ':' + minute
		// );

	} else {
		$('#selected_time').html("(Today)");
		const date = new Date();

		let day = date.getDate();
		let month = date.getMonth() + 1;
		let year = date.getFullYear();

		let hour = date.getHours();
		let Minute = date.getMinutes();

		let currentDate = `${day}-${month}-${year}`;

		if (Minute < 10) {
			Minute = '0' + Minute;
		}

		if (hour >= 12) {
			$('#datetime').html(
				currentDate + ' 00:00 pm to  ' + hour + ':' + Minute
				+ ' pm');

		}

	}

	time2 = time;
	Rulelisting('open', time2);
	$('#loaderrrrlist').show();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/Rulelistingon";
	var d = [];
	$
		.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			data: '&time=' + time2
		})
		.done(
			function(data) {
				// alert(JSON.stringify(data));
				console.log("data of rulename ajaxaada::"
					+ JSON.stringify(data));

				$('#loaderrrrlist').hide();

				function format(data, i) {

					var resultsa = data.Message;
					// alert(resultsa)
					// console.log("resultsa"+resultsa)
					tempputhere = resultsa.substring(0,
						resultsa.length - 1);

					var str1234 = tempputhere;
					// str1234 = str1234.split("/r/n").join("<br />");

					str1234 = str1234.split("\\n").join("<br />");
					str1234 = str1234.split("\\t").join("&#9");
					// alert("str1234:"+JSON.stringify(str1234));
					tempputhere = str1234;
					// alert("tempputhere:"+JSON.stringify(tempputhere));
					// alert('myjson')
					console.log("myss jsonn   :: " + tempputhere)

					// const regex = /Image:\s(.+)/;
					//
					// // Use the regex pattern to extract the Image
					// value
					// const match = tempputhere.match(regex);

					// if (match) {
					// const imageValue = match[1].trim();
					// alert("Image:", imageValue);
					// } else {
					// alert("Image not found in the input text.");
					// }

					const imageRegex = /Image:\s+(.+)/;
					const match = tempputhere.match(imageRegex);

					if (match && match.length > 1) {
						const imageValue = match[1].trim();
						// alert("Image:"+ imageValue);
					} else {
						// alert("Image not found in input text.");
					}

					console.log(i)
					return '<pre style="white-space: pre-wrap;max-height: 250px;" id="preidexpand'
						+ i + '"></pre>';
					//							  alert("abc"+data)


				};
				$.fn.dataTable.ext.errMode = 'none';
				$('#Rulelisting').DataTable().destroy();


				// + (JSON.stringify(data)));
				// $('#loaderrrrlist').hide();

				// console.log("data of d ::"
				// + (JSON.stringify(d)));

				var table = $("#Rulelisting"

				).DataTable(
					{
						"data": data,
						"columns": [

							//							{
							//								className: 'details-control',
							//								defaultContent: '',
							//								data: null,
							//								orderable: false
							//							}, 
							{
								"data": "ProcessTree"
							},
							{
								"data": "Type1"
							}, {
								"data": "Action",
								"title": "Action"
							},
							{
								"data": "DateTime",
								"title": "Timestamp"
							}, {
								"data": "rulename",
								"title": "Rule"
							}, {
								"data": "status",
								"title": "Status"
							}, {
								"data": "severity",
								"title": "Severity"
							}, {
								"data": "Risk",
								"title": "Risk Score"
							}, {
								"data": "alertreason",
								"title": "Reason"
							},
							{
								"data": "Hostip",
								"title": "Host Ip"
							}

							// {
							// "data" : "Sourceip",
							// "title" : "Source Ip"
							// },
							// {
							// "data" : "Path",
							// "title" : "Path"
							// }

						],
						"order": [[1, "desc"]],
						lengthChange: !1,
						pageLength: 10,
						lengthChange: false,
						lengthMenu: [[10, 50, 100, -1],
						[10, 50, 100, "All"]],
						retrieve: true,

						fixedColumns: true,
						columnDefs: [
							{
								"width": 20,
								"targets": 0
							},
							{
								// "targets": [11, 12,
								// 13,14],
								"visible": false,
								"searchable": false,
							},
							{
								"targets": [0, 1, 2,
									3, 4, 5],
								"visible": true,
								render: function(data,
									type, row) {

									return (data == 'NA' || data == 'na') ? '-'
										: data
								},

							},
							{

								// "targets": [9, 10],

								"render": function(
									data, type,
									full, meta) {

									if (data == 'NA'
										|| data == 'na') {
										return '-';
									} else {
										return "<div class='text-wrap width-100'>"
											+ data
											+ "</div>";
									}
								},

							},],
						language: {

							search: 'Search:',

						},
						scrollX: true,
						dom: 'Blfrtip',
						buttons: [
							{
								extend: 'copy',
								title: 'AlertsDetails',
								filename: 'AlertsDetails',
								exportOptions: {
									// columns :[
									// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
									columns: ':visible',
									search: 'applied',
									order: 'applied'
								}
							},
							{
								extend: 'print',
								title: 'AlertsDetails',
								filename: 'AlertsDetails',
								exportOptions: {
									// columns :[
									// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
									columns: ':visible',
									search: 'applied',
									order: 'applied'
								}
							},
													/*
													 * { extend: 'pdf', title :
													 * 'SysLog Report', filename :
													 * 'SysLog Report', pageSize :
													 * 'A0', orientation :
													 * 'landscape',
													 * exportOptions : { columns :[
													 * 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],
													 * //columns : ':visible',
													 * //columns : ':visible',
													 * search : 'applied', order :
													 * 'applied' } },
													 */{
								extend: 'excel',
								// title:
								// 'Customized EXCEL
								// Title',
								title: 'AlertsDetails',
								filename: 'AlertsDetails',
								exportOptions: {
									// columns :[
									// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
									columns: ':visible',
									search: 'applied',
									order: 'applied'
								}
							},
							{
								extend: 'csv',
								title: 'AlertsDetails',
								filename: 'AlertsDetails',
								exportOptions: {
									// columns :[
									// 0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],
									columns: ':visible',
									order: 'applied'
								}
							},
							{
								text: 'JSON',
								className: 'btn btn-primary m-t-10',
								action: function(e,
									dt, button,
									config) {
									var data = dt.buttons
										.exportData();

									$.fn.dataTable
										.fileSave(
											new Blob(
												[JSON
													.stringify(data)]),
											'AlertsDetails.json');
								}
							},
							{
								text: 'RAW',
								className: 'btn btn-primary m-t-10',
								action: function(e,
									dt, button,
									config) {
									var data = dt.buttons
										.exportData();

									$.fn.dataTable
										.fileSave(
											new Blob(
												[JSON
													.stringify(data)]),
											'AlertsDetails.txt');
								}
							},
							{
								text: 'PDF',
								extend: 'pdfHtml5',
								className: 'btn btn-primary m-t-10',
								filename: 'AlertsDetails',
								orientation: 'landscape', // portrait
								// ,
								// landscape
								pageSize: 'A4', // A3 ,
								// A4 ,
								// A5 ,
								// A6 ,
								// legal
								// ,
								// letter

								customize: function(
									doc) {
									doc.content.splice(
										0, 1);

									// console.log(doc.content);

									var veloxlogo = 'data:image/jpeg;base64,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MC666CISZW2m11w2LZHonmEIrusiIkQiEaZMmcI111zTbmwA119//S7ff/myd2X+/PmICNf9/Kd74hV3iG19y0wmI67rrTXHcbBtm379+lFWtuctOXurv7u7aGcPjEajgV/Ax9HHHKuuvfZaLMsim82yceNGlixZsqfHvU34km530Z2P60dY/rsXQn3dFnn11VcpKytDKcWpp55KeUUfBVDZr78677zz0HUd0zSpr6/nlb+/tFtC1Tu+1ycdAt/c3MxLL73Eyy+/zNtvv/2JPLP0HS+6+FJ1+OGHE41GOeyww/ja174WnLdhwwYee+wxnnvuOVauXBn8/XOfP0addtpphEIhRo0axUUXXbRbx7czay0UCmEYni8Y6MRY9hTTAwJ/ez6fx7KsTmP7V5HNZnnllVdYvnw577zzDrlsuselb2zrW8ZiMZVIJNTVV1/NpEmTqKys5MILL9zuvVKpT6byzX8y04MSjc+yLPL5PLqudzKLfPGLX+T3v/89GzZswLIsXn755d0+kJ0NKtgRdpYB9gS89dZbgeSnlOLQQw9td/zII4+ktbWVWCyGZVm8//77273fjqS21tZWKS8v73R8RyaW3S0NiuMQMgxc10XX9U/EZFX6jpl0UmJxT8r+cMVH/PmutkAQy7KIx+Pkcp52V4orr7ySn8z/qVqxYgVDhw7dqednMhnZXaYsEScQWLUetuQ1TcMwDASFaZq7/f75fJ54JEqyuQXlSreZfCaTklhs99GbXUXHvXTuuedu93yfRnY35akXXSPQ+OLxOCIShByXIlFWoWbMmIGmaYRCIZYsWdLtmnvZbLZb5+0uplc69r2N8S1btox4PE42myWRSNC3b992x2PlFWrfffelUCigaRorVqzY5r0ymcwOmVNHppdMJrs1YbtbGjQMA9u2A19yd5hed9dVKbYlLftMryvE43FaWlrQNK2dJQTaNKkdSeHpdGctZFtMr7vfoBSu6+K6bltgSw+C4zjB+JRSpFOt/9Km7GSNcNzSY9u9tlQb3BWm9++whOzqXtpVprcr++Y/EcEusSyLQqHQaXP7GDVqFIVCgUKhwNq1a4luY+HU1tbKokWLpKamRqB7H7aUcGzvw2QyGVmyZIl88MEH0hUxAY/xlf50RZSSyaQ0NDTI4sWLpaGhQbZHbDou9hUrVkhNTc12r2ltbZXa2lpZunSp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';
									// var sebilogo
									// ='data:image/png;base64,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';
									// var nttlogo
									// ='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXAAAACJCAYAAAA182NaAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAJdlSURBVHhe7b0HgF1Hdf+/vUq2MYGQAC6S1ba9t1WSbVqA0AmEEkqA5JdQjAkJCf8AoSUBQneXe5Pcu2VZtiSr95VkdbkBBvde1bVanf/3c+bOe3efV7as3bUleEc6e++dO/fOmblvvnPmzJmZEhsI7RHvhnv1Z4fzHtuloF6/tSfe57aOu3t26oT7O6xH/3aKd+/hZop02bsrOeoZXtEj5u2bxc+Jn1Xg07r3uF5352Nmc9aaXTHb7KJpZqdeYfa9U83+/Wdm3/q12Td/afY/Z5uddqXZ5BlmNywxW3Cn2V1Pmj2mFz8r3qJ3bdY7SaNHCe/cvVVnEoDEEQ/W+e49knr3Hpdnq9LeqrCndHxczz8mmdc/bDZrldmVc8zOu8Hs11PM/vNXZt+WHP+f5PiPn5v9YJLZ6VebXXab2bULzZbdbfb7Z5QfPf+8Xrxdae3U+3r4s0eBO8U6VbHlytLvI6cYWQgO5chV4D1+b49nIZeP5HnPS3Lp94tUpCIdlDRwAE8AIQDHLp0G8PAg/XFc4cIDCN9lu3ZvF+/0oJ4entOTuwTsu4EUxdKB53p03CJU3aLzZ3T+G4Hu9OVmPzz9HvurT11nb8ieYlVHnWQVR56h41lWM+oCGzb2Mhs27grxVVbfcJXV6rq+8XIb3niJzi+wypGTrGLEKVY76jQ7bNyv7T2fu9G+d/JGu2WZ2X0C0i0Sagdpi3cInMFP5NgmMbdLti1iGpA7HjQ7/4bHBc732viPXGuVR/7Ayt78Yxs+5kyrH32e1Rwz2WWoGnGF1Y293oY1XG/1466xunFX6vxyqx1zkVWOOMvKjzjZqo74mY1+y7n2mX+ZbadcfK/dLlDfSvpKkyLZA1NMHJU25Qb3KoBjX1KoIvMNuJ+j+FDC8bRIRSrSwUsDA3CRA0EfNBDywMk1B7TDHlA5BiRRnP1Z7gH+uxS025uC5wXcWxW8WmB22sU77F1/N9cOHXu+lR11rtU0XWG1rddZedO1VtFys9V2zLO6zvlW2TbPKlrnW1XHEqtsX2qlmYVW0bZEvMjvVbbPsarW26yq7Varbpsuvsnqxl9r1dlLreSo8wSkZ9vED9xmPz1ji63aKBmU/vOS7znxfVL9r5Zm/dX/vd8Oz15oJSPPscpxl1hFw2VW0SRAbrvR6rtmWnXrTKvIzJYcCyXHMqXbbVXtK/xY0brcylslT3ax3y/PzrOazoWSf66VNt1g1S3XWX3mKit5w6/tNY3n2idOXGuTp5o9qIYF7XwrgB6Li7Kj50Ovhi6LZNyxszeAvm6FCKjtlCYcyjc0sDGMOEUqUpEOVhoQgIO9EQo49z/OAENgNEFMKjB/d+9SeMQVR6Nw2KXjFoWhbd8vwDr36oftPX9/ndUd/XNpy1OkuQp0GxZaZdMyAWS3A2Jlx3IrbV9uJTovaVsZuDXh9jVW0rUucOdaK+lYJV5hpZ3dgQXwJQL20k4dWxYI2FfbIW3r7LDGxVb5ZmnxI0617Hun2K8v3WL/+ovf2GFNv7bacWo8mm+yqpZFAuBVAuNVAunl3kBUdCy18k4BdOcKK++6XemutpLsCsmhY5uuYc6RC+5Ya6Vdkkt5KWkVyE9c71zSove1rrBhnSutsuEWKx95oQ0fe7J97t8X2NQFu+2x50MPYQf2HgqO7kGPLlR+FD1BgPiOHdu4qUAKmgLfpvtwMHOFD8A3KlKRinSw0qAAuHTAiMUigUIONDCLiJMufU7zc/uITrEjKxqmCTTdFdK2/+1H99vwMWdb9ehLrHzcjdKS50hzFqgKfMs7Vut8nQBuvZVnBIZNAjmBYWnbKvHtAs61AlCBYJvutQKUAu82gaRfA6SrrKxd8fSe8k4BsI4lmTVW2XmnVXfcaSUNahSyq2z4eL23ZZZVZW+xkrHXWFnzDVbfeZu05FuttHmBGg/SXWdl2dXS5tdYWUaNSAuNiDi7LDCNhN5T0qWGQ2BM41HSebuVdgDmCvOGZpVVdK5xLskoTGmXTtgQwL9VDYsah5LWxZJjvtU2T7cS9RDGvuNy+9XkZ+3uJ8N4AGUfyl1FSpFzAS7Ho//Jf49w7jeKVKQiHeQ0aBp4APAIFmIHcY6Ci94e3d+hu9utZ892fw4M3yb0AYRm3G72xe+utrpRp7i9uLZ5kQNpRZfAzLVnAVzUYlsF0tl1VikQr9R5SYuAMSswhDM6B6QBRGm4DtwcYQG3A2eMC4AKgMvb7rLS7B06VxwBalmnnmnXewTKNAg840eBctWENVYtcC1VOuVqICrbNrgsVe0braZroxoHgHeF3qF0uvSOloUO5A7EbWj8HJVuO42HnlfvoDSz0s9L1BCQPiDv3KF44/W+CZusZPRiNTCbrK692+qy06101Fl2ePsp9t2zf+uDuM+p8H0AluKPn4APwtELW5z+NjrPBRepSEU6aGlwbODOdM0Z4nMoCYERM9xou0WYssU9T/DxwOvi9nvNPved31rpMedaTct1VpOZYeXNc6ysdUkAUcwegJmbIQDTDVbWIdAU4JW3CShbu12LRoN1bRqThQOoQHY8IMg7EhZowkFbD5p4Ge/MbLCK9jv9uqRN6XYmZhUAuB2gJ3yVVQq8SxrmWvVEZBEoS+Mubw/PljRL02/WfTUCpe1rQwOCFo3m3SptHOAmP0qfdOgt0HiUtOi6TT0GzrkP2JN2p+JjhlE818jHr7Eyl2eh8j3bajtnW2VmupU1XGqHtZ5vP714i/3hGfVkVMwMNfTSpYkAzjeI38IRO4B46BERWKQiFelgpQEDeB4YAO4I4AokHBBJ7u9W9x1cQeO+R2Dzw0n32WFNZ1n5uJt8kI8BvtLsUqscL6CVtuoALJAuweSAhoo5BMYUIpAuaVsW7N96Dq3WgVlaK1wiTdU13naBJ9qvMwAIByB3DVzPlLRJCxboomGXdsI8tyTYsTPdajB0300tS636OMmRWeRplnfpHFmkgYeGZZPeAxgjt97rDY/SIN2uIFu003vjEYFc7/D3kw/SHa8jMgD6NAKUAfnRPWRz232rjnoWU05VZo5VjrvUxr7jMps8VU2kytzN4lhLKPv4fdKcuwEXqUhFOlhpYAAOGKRAond3YmPlWiCCGzPn4DgeHc/qiO/z2HdebdUNF1t9+0yrAKzRNAWugRmYjEALCALesM6TgUjnzuToYcRNjvFeIefi8c6EuUbbda03idO2xkpbpdHnGKANWnvuHf5cwukw54J0I7usNCSFnHqWfCsslMFSaduRde0ySBbJVNqqRqV1g5+XScOvFbhXNc6yqpGX2N9+ZbXd9YjZZpU7xe+kbxNdNDnv2ak//N+1049FKlKRDk4aOICDC4AFM1u4BrzFmMBxL+wRP6NbTJr5t59usLqx51rF2JusumOJlbQIvB2QkoHICOKcK8ztwrCDrcDOgTaCLWEpMI6atQNlfxxBMonPe7nmfV2ShTg0FNKmAzgKJAWYeJqEBiV5h8sSmXcmcuUAuSC9yC5ffE8AaI/vYdwLcsVyALT7AjjgHbT9PEte9SSwydeO32QlTYsE5Dfaa1rOsPOmPuG9HVwx+UR8Gjj3jZKOUggsUpGKdDDSwE0oDgBCgt1C6V4ddXAA12GbkON5Hdc/ZDbm7VdY9agrrFKaYrWbE9ZZRdedPghYkV2Tc8uLWib3A3gDgIDkIvECnSf2cb+/IdGSw7PObYBf1OTzHMPzcQM45+InGm4O4AFdbygiMOfBNgB7op0n2nI45t8TGiY05cDkMz6TSzcnR9T2k8YM5h16Vx70E5DPNR5Bxor2bjc9lTBugPmlY67VjJ9pJSPOsn/83iZ7VN/iaTWeWL75PHvwHdf/AtehIhWpSAchDRDAw8xK76y7L3JA7p0CBxQ8NMALb9pu9aNPtqoxN1td62ppionm2CIWgPfRdCP45QAQIFMYANmxSBwBXGCGppzdmAAfz0dOABpQFvBFgM6F94l7uzccofEI6eY1/gTAo4klAXB/hgYnaXhCOnsD76jN460SPFb6gDhpZ/OyePqxAUkzsqQ5mmWUZhW29swSK53QLQBfFrh1oQ8EVzRebaPeeY6tVQO6GU0csAa8k6NbvIpUpCIdtDRgALc9qHK7pN312s5du6XY9bqXySMK/u6pv7OKI86yuuZ5dtjEDVaBW1+zACa73MrGS4PGf9rd5iI4BVACFAFVXAkDh0HOaAt2kM2ZERJNfS8MmPYXDgOYeYAXsApkaRSifTk0HnkNO8TLA7hrzMgjmQNzrvzk0kC2NCfhDszETXHU8t1ExFHv8zIBwCPn4+cai8ztVqYycs8Ynp+geHisdEluNXp1rbOt8qjTbdois2fVqgLiLF8QZmUmgxRFKlKRDkoaBADvsZ5duBCGXvnTOnlE/LlvLbTqMWfb8MxiqxYgljSvdK+O8okCvokCMYG1H6M2GbVLwCkH4pFTWnIhIOcGOQs4HWev8QDSoKkHrTmvMecBPGrYQctOa/FBY0Zu5I8c88G9fjje78M8lwbv/gBc54XgLcY/3P3ZO/BmURkzAQjGm0eNY3nLehvWssgObzjbLr6xx2e68p127mHZAvyCigBepCIdrDTwQUzmwAsDtkmZw4nw9/rzNyfOdd9uZjPW4iI3blmYtAIQ4a4H0DQvdpfBoN0KcACnNNACWDlwT8AMAPQ4gFcAsghqeVacPlx4X++KnAbcvXF8JgJs1JT7fTZ5b4zfH/dJO82kg7xJ/nMNT8yD4vThEN992bMqD5WtTyBqXmA1xzJJSOEt3d7rKW9a7CassjefZqddusMHlRlcLlKRinRwUwrAGebyoS7H5cgvJDS2hH1KvGLtNl9a9XfPmk345I1W0TjFqtvmWZVApiy7MkwVZ3p5Aj4AuPtZZ5dYOb7P7koo8HHAWicw09Hd9BTfWeeAfwqU8wAewvKacqJR9wF3vaM/IHXg1PNuxtF5lwAaRgOOoJx7PnlH1JIj6OYamSR+DpDhJC1x1OLdDKRjCFccf7/k9x5A2m4ewTvJb7/5Eus6zBTVu9pWholGzYvcM8XBWz2ZSslVzzIDY2+16qPPtpMu3ub+4ixLGz90csh/89xF6ns7F6lIRTpQqCRfUVn8CB2aae8pOPd6qwjJEni7eogndXvPDl2qC67jdl0+tNms62/nSNu+Qt35eQGUsyzMhPkDMAP4YIEOgOlgJxBrX2xlbq9VmK8PArgDXsxKxFtFjQADn63JfQESwFc+Yb2u1yitu62k8Xar7qKxWGDlraz0p/c2SdN3E0eSVueSwA6cgF+4F8BPYZKhZIIamYli5FRarLPitnjeoyMLTTE5p3S85KOxoWECzPuAPukp3BuhkHaFGqvyrPLTsNiqBbRMXCppWyxWWHat0tjoNnVMTZg8mJrv4wMR4B20V0izBuD13sbupIxiQxbykgN7QJ2yUZl52ZKf9mVWlllqw/BYedP59svJ2+w5fdu4siFf3ccvevSX3wPhsP8KMJHB2M7DzyVykYpUpFePSlyp8poIeLNlAhsupAA8V1N7bWdc4U68e6fiK5z5IU8r+MP/vMLKRl9vVUwHzyyzygnrBICr8wCOGyD+1oUAHtmBe60DebWAKs6kDLMgAbGwdkiVQL0cL4vsLAHebVYx7hZPt2Tk2VbTcoG96e0zbNQH19hwAXpVh0DeAZz0I4ADiinAy4SVAEtcKwaIFWc8DYoaC92rABxb0HxvV54Uj+cFrg6krCTojZI4997Yg9C555MGQpqxGolRH7jH/vJtC6w+c4VVt1xipePUU2m5waqapvtEnOFMylFcBm7RnF0GX9dFZUAZjZtvVePXW/X4TcnU/+4EwAF4rhU34fwAa5LvtmUO+tXta+0QGo8jTpcmvsVXLqQjhV18m749X5fPvZtPzQ/B17QJKxiy0G/E9dzPokhFKtKrRikAxyMhaNdoWrGiuvKtOLt3oG33usbGNaZvXAWZYfmVb6/xjRSqmuZYBRqq21+xz64PmiBas/txwzoXeGMOIBxA8gFOtE7suYAeU+BZx7uLqexhvRNfL6R5udUJiCpHX2PVI35t499/uX3pm6vsnMuesZX3mG14xOye58xuWW92aGaulYwV0AJiAubSjiVKU0eAFxtzNNGwWiBT3NG4AWg0X9Ifr8YD1zzAmvVIAPg25GdKu2QYv9pNE+QhuANKW2ddFbEPcGLXB3TbwuqJrKPygX99xDao3dv4tNma35vNWmH288m/s099c64dddylVnH0RVY+4nqrblxgh7CIV5MAOkN5KJ3xkqVjsaftPt++7ovKOjGtuKbutvPgnRNkIM5yK5ugsvP75Gee1bTPtUOzc6zmiDPtkhv3+MAm35LvvXU7vwGRvm+vozk/EDjcJ4ijUxHBi1SkV5VSAM4J1RMgh0Owc4zDcnf6TwXGf+Ep8Xd+/aDVHXOBtEc2SgBclkuDFhgDWi3SqN3PGxBNNEEAR9fRsyQu6MRaIuXj7xLoSrsWuLLca0mLACuzyKraF1pN2ywrEcC9ecI1SvNJ677L7HGBNTvmbBPmMDuc6eP3PmPW+v4rrLZhug3v3JBooYCcgNjTBhDFDt4JuEmTDjbowFUTBZ5tC5X+PCsBvFnfRPHLjkUjFjAn63+X+sYMK9yXO4J3ZQb/cF3HGZQtep96AodMUHrqJZzw07U+K5XNGXZKXiY6PSHZ73zCfJmBz3/7bntty0VWN/Zqq2mcqTwozUZpzJTrW9DuVYZqGKrV2JCXAN5i78korwmAk2/SL0OL9/LX9+hcbWVdyyTbIqtuWmLDm2bZaxvPspkrzZ5ROTowx4/ON4fjtbgvgOsmPwzuFalIRXpVKAfgoY5yQRUVJ5U21k9396bmKoAZlk/qeOZNPVY26gKryy6wshYmj0hrdU11pQA4AXH8nwFMNzEEAEUrr2QdbgGdL8GaEdi0C3gE5hXSPKsFmgzk4SJXy8JNIydbx4evswunbrX7nw3Lp7L1GduceQ+fawEQNt0Pfu5WO6zpKvUGbtN71aB42mjdQY4wgJiYPNCgpalWuCcHvQalzxK2mHzauq3mrSwzK/m8Z6B3YCuX5uumDWmwFZ0Lk/yi+WKfxjc8NEyeP4G5T1xqUXrN0nrHz7H6UefbL8/b7CsH7hJTrL7Il2RnrRh41b1mPzztPvuzhrOsetQ1Nkzg7XbxZmRR2urlsBY52nlokCQvjaPburkOwA6AM1Bcgc+9vkXZxN9KqydvK31Qs069nPJx19th2Ul256Phu/pPgCMfPnLqNN4KAE7h80CRilSkV4PCIKYoVtBQIcUcFMDkHKfoLrgtLBq7/D4TeP/SyltuE/gCEMutcqKAAxt4C0AOeKMNApwCOLRDBtgE3r6etwAOs0MYpERLF5hndR+zQfNiq21fZCWjrrTXtE6xs2+UliqAZsNfIAM5kQreJfnoGDwr/rcfr7S6MRdYZcNMq58YNO8cePvAImAOeKtRQEMVeLMTD+w9AZ8lqueknTIoWtI4T1r1bKtuXeADj8hHQ4MtvqRtgYCcmaECyVwjwTF4msTJPph9ANHK8Xo+M9/qGm6zw8acZ1PnqRyVGd+7WPkgX5gxAHNGIp5RwF0Pm33tf37r7n9o4+6SqcaB5Wq9vHyHH7RrpcH4gq/pQr4BdjTwFcnqjjQ4aoQy663iOIE45eFL4qpnM36lDe+YZi1/fb6bw3YhCN8aoRJOnaa2z+MHQmSORSpSkV4NKqECpitonwsPSGh3j1fe7eJHhDSHNv/aqlqmSmMVOLAJAoOO0sQrJggwpMH6TEtmCCYaYY6lrQZTBSAi0PPdZ4KtubZzfdjWrHWulY38sX3tF8vtD9uCVoq5gR47W7Lt7hHM9e7xvTbRYJmyf+YNZpVjL1YvYI7kkUxo38jloC058DKBE4DDzFEtDba6ZaVV+449egbvkuwyqzleoC4Nng2I3/WF5Tbybdda1ahpVq/45WwG0SiAx8ziy9Wi/cJ6r5tlElu/A7vAdgLavUD92PXJmuILbHj7LDu87RzbJK2XpV9piShqRh+263sA5DDWaBrLNb81e8/fzbSyvzjPDpF89FxK8CZx7xc0b8Cba6XpA6ehMQHE8QQKG0xQ1ipzls71xmx5sKcjZ8tsqxl9pX3pO3e6O6h/9ojNyXXonfERQli4CRepSEV6tagEzwKvnLFi9qmggZgmT43erkrN1mefOPFWqxwzxeoAb4AP0EDTA9Dc/Q+AAcwA0ATY3GQBBwDNacWs+82goICkunmuDRs91f5s7Nl22+0BmNFI2QTCNT/EcIM8Btvg0obpYb2AsL7xfN/uzAHbvUqUtu+uo/RcQxXAjQfwSD9o/wB4lTTkGuRBxonKi7TY8rZbrHrUJDtpSo89paTYrf6TJ2608qOm2KGdi30/TreboxH7+8kX4JkCVD9XWIfisrMO+c52u098VftiK2+8wd79j0vcBdMBXPngO5CrHh239W5V8A7buYddjBhcNJt04U6redMkG5adJVBeHNJIehShgZIcEcCThhJPoJIWAB45JQvmH/du4TuJJb97DDUvstrR59vkqU95mXtZA+Iiyjm/HZ4O3BMVN4QoUpFeXSrpUaVkw+FcxeSosLBWRgjftVParkJZ42TKNLOqo8+0mpY5boLIadY5RvuDdS7QChszLE02KhCQ4MkB8GfEEzaGtTsEaNUts+yQsZfYRz430x55KpgWMI24m1siloMcq+ntkXy7tvs13f73f2GGDcvcYKUOVGj2q61i4galsTSs1ud2b0A2ATC3Ia9MBlLDAKcDfHamAG+W1bacYzPVgGBnR0PeKnX4WZ3/12m/tdKjz9f9xVaLe2AzS7lKK29boXQWWFn7fKtF48YMQ4OA5wiNBuAKkEouBhUr1dAxZlA7boqddemj3rtgr+fdPtDAMSwShu81jVVvMlmqR2WxZK3Zn7WcrIbnlmC/V0PkJp0WlSsDpQzKqtzLWF42E9wJw3cC3CVLZBocvlHXncq3nskssPq2qfb6zOl2txpEbPQUeu8e+gHb1IAqgI/g5R9OQ9+tSEUq0qtFJUzeoK4mNVKEphUWOgLYe4Si3AfM7n7CrPaoU6xizEx7zfF3BJs1nhCwgMJNIgUAntsdpwtPitlW8RYB5nG6N1EA4/tVLhWAzrDykWfYD0562DXSXrRSxEAepYuniXcCIMeMcMHu7BdeZ1ZxxCSB6iyrwQQi0CqZIFDCr1zaNpN62HrNewrIhHlFDJC6B4dAvhLNu3WuDT92ptU0TLLFvw2mi2jeIDmgFFPOL6bssqrRk61s9Ayr61zvXib1yktF60KrbhWINqyQhq68sWgXvZII4AyEtuI5Ipm8AVmlHsct9rqWX9qdD4b3OyCSNTH7iOYuAE8VCgs+kuff6DtM+NhsKx91nQ1XT6cSN0z1CiqOV97x8cZUowayokO9hvSiW7legpi8++DrRivtvMPKJ6psWmZY1bhr7KMn3O49G8xl/lvY87waSzUuXPeqWdfHQFa/XaQiFelVI2ngAaO8NnqNDLPu0pM28PB4WhX6778psDjmJqvNbvKp2gCja7HZ4FkSNPAI3OE8bD0GmIknoIEvsJImgQxeFa1rrTQ71+paLrbJ03fZcwKo3qB0huXFJQ/puySJfL070QaDbvqH58ze1HWZHda+yGqyenfTMmnDdwmIMKGQNnIxOLrad7H3cwG37y/Zhf1Xz7BzfGe3QHC+1Y8+z9cup6eBtuv4yUylHhq0EP60+L/Pu9/qRl9iNc0CQuzRTfiCB5v6sNY7pcneGTxbKIdoH8cjJ7vByhhI1DlciXfJ2Ovtn777G3uGLJIISjgNGLitawAbUfiLFuxh4se2m33hm8ts2KjL7ZCm5T7D010v1ZAEE05osHy9dfdNDwOf8bu46QcG2LnmmOm2YZ3S6MdcYpOuf85NWJR/XHESGXp6d3sYogbTWpGKVKRXi0piZQx/qJARwEPlpSuNNnrNXLPyo8604R34Od8toFA3XcAclnoNHh0OBNHWLXBwwGhZbpXHbdC1QNvNKN0+05Lp6fWt86169Ll29g3mtmYHKqXnm/JKHtLf5fJwU3d3O2x4PMDlP0+9w0rGXmrVHWF/SGZMVnbcZeUd0sDb0DCDmYDeAaaGctwVWUyLSTauiQrEmaHYscBqx0y2mxcnrokx84nnTdhgMjRogDgulCf+4HdWPeqqMIjbtcGquiRLwyqB+gYrHSsgpxfA9Plo90fbza4VgAffeBahYjZlheSpa7jE5q5TOdMqgZWwEsNyQhDFsdtd9iTDjp2Y/z0Knipf+fZd9tqGa21Y0zw1JIvUmyA9zFQ6tgrU0cBZizwCuGvdyZT8COQ+eYpwNTBo5A232FHvuNDueiqkH0g9sd35Wbp8CZalLVKRivTqUWotFCjaXkPFpLJSgR/YbDbiLVdafXZemBmIT7Eqv7vLSYvkGLroAg23r0Y3PYGmD1aijdLNB1QVb9xcG5adYfWjTrfJNzybW+KUVEkTZvBua88zOsMGKynwb1M87j2rPxsfMXtt5zlW/ZbbBFziLqWHti/QZMlanzkJuHYIpKWNohED4GVZtH8xoNrBBhPrrXzc5fbTC+93D4wcQiXCOJh7+fTY9h3P2w6hJ2XypMR6yyemu808+Icv880VSKOydbWbSHygU3LEFRdzszN9sJcegO5ll1rFuGvs8+rdYM93s02ST0QAvGk+QkOSsG5yn3uUxT/82zI7bNzV9hrMIk3zw6xNvgNT7fkGbkZRg8p917oDWDuQq/ELi4thu1e4Ghh2TCo95lI78Se/9YaSJHeqK8CYA+nSrqGJF6lIRXp1KUzkEQfsAsAJECmACsvsxpOmPGG1jVdZNeDrQL3agcAXaQK8fZCQcDHddwF4MK0AqMTVEc8IvEKau+2wTmm8I0+1i6fuDCYCECIkaduFYAGntkkedH/BF111ApFHl5gx/uPXT1p5w1UCnFus/B0Cn3aBNe6LDFQy1dw3NgDABWQ64jPNwCU71XicTvUk9ExVw832/n9a5oOUDkk0FAiUpIcbPOG9u4Ft9QZ6pQErgIHHux41PX+u1U5YaDUTVAaZxVaBxwmad658MDVh2llqZUnjFnYVohFZZhXHSq6W6VZ99Cm2ZJOaK72bQVNKYevuLS4G5eIozgUsBO3ppW8SGliA/1NfUy9k5GVW16H3Sg4aCExIALgz4E3j4Q0I35HBXho6nasR9slLamjLOjaoUVqj3tFCG954ji26K/TAvAyUZ8g/h3pDLleRilSkV41K3KtANZIKihbslZI/CkP7vPt+sze1n2NVLTcJfOcLGAVO41XZM8tdCw+TZQDvBKTRKgXo+CozWccnm6CBCzC5X9u5yqpHTbYfnnq3D4yyF7KnB0AhhLhn93bh1DaB01a3g3s4SCVRiX6vegR/3nW1LxDlswxJgwWv1GigBbvnSdT4ASh3rQO40HxXWLm72W2wiubb7PDGk312Jw1JkIOhyqB3xmRJc1cPxhOQVaEUmQ5MLLpqtgrxL39pddmZ3ji45n+88psJk3zoiaCNwyzvGhahQjZAXvIoXvmExVYz7nr74rd+Y88rMdINPQ+m9EgOTEdKq2dbbxjgDaHiHtvZo3LS7Sf00Ns/P8NKx11rwzBZZfCuWetmE2QI9m+VR3RzjGYuygPbedIj8a3uGrt9zZnaxsvtH767yh6QKJSDD2TuVAsiWbyo9IdjkYpUpFeHBOCqkFK1UewillJBOcGV79s/f8jqpelWtc+3CtzUmO3XOt8Xc3Jf72jjzQE4YJFMJReIO2AxqaZjvduLy4+5zP7x25vcnzzumO6JRlsBAKGTXQJvAMoH9ogESy5g9OQrHrKSEZdKy98oGcKMz8pOgRaugdKqffKKzh2ovfEAwJEB8JJMnWusvHG5VY2cbJdP3+V2fnobnm8Hzeck0i6VRyiXHW5HkXAM5oHcqKBCUnD1OUX4zImL7JBxV/u0/wCMOh5Pmku9IXEAbwkDinH2pJucGGjEA0ba+HA9U3/MuXb3w+E79PhygO4L4+XDZwofRyHqIbBu4G5kkrxAefSH/4uJF1tl481W1Yr2naxDA3DzHfhOPmOTiUaEBQD39VLcV1+NX8cdVqXyrFIDU5e91cqOOcVmrFU+lbab1uidKC1E2eXujkUqUpFeLSqJ61nw1zFSlROwoCt/x0Nmw1umWLm65JgAQhcc7W2JmwXQdH0yCODo9wFybKkbfODM98BkME0AhT38kLbZ1vruC+1Z4U7UbEnXQYDE/YI/DKKG5Uv9JoCh+wBt1DTdD1qAmJvRiaYNUCXAxKCqD6zSoLDJAbKiHY8XsHUuE+DebB/41ILQiJBGDolIH2AM4JS/JSEicnlA6LXganfXg2aHHnG6vZ4NKjJJOTBxxifWYPte7vkPA4eUETJKNgAU8JQm7oOZzdfY/13wmC9wxbtD48oJh2jeCsw55cNkn807nsvJsnCdWc1Rv9C75lhlq75Fy6Iw45JJVTRsxymMhqZL8kjjztnG3VsG0Nd3S1ZUrGBFyKab7ENfX+MLl4UGnrJRA5tsozfUlPZ02bGDX83g00524RbtpneV0Mv1sKFRTT+Dp9RgUlq2NKXTjIPKe4t7MFI6L5QpHPNcWMZ/jIPq/eU/5ptjyZ5etNzcPDuRwEH3MW987/TfS4uepoqviu3gCIAD2N05u24O1Fl3WnF8DRTXjAUUrvUJ7DsXW03LPKsbda51b1KF0bsRy/3M/ejJBnaAiG6MYqbNI5P+on3P0/N1DecIZGa5rTaYBiJ4SxbXJJMBVAAcMwpujNwHxNXYlLbdZnVHnmmLu5XnAfzWkQnTy1bxf/73/VZ/xJVW3cRqigJLFrA6Fu0/DF7mANx7LJIT8JZ2jPnCNWD1UgDLiR+7yR5WRvFASSNkAHBKK1dQHratZ6uH797VY9v0HLKceskzVjPyUqttWWLDWEExuyCU0YRNQa442Qhf+T4ALnnUKLKGi9vNFYfVICvHnm/zNoZOkn+33c/bbvf3DHIMNaV/tBAV1X+zg1Bh0+8FGKgwMWxf3h+fSVP6nQMl3pV+365d1I/8ESL9NJDH89gw/TFQOn9Q4beJ1zFef9/lYKS9/ZZift0LhThkdWevfrwCdMBj4wNmb5pwjlVlb1Fl7w6LVNHlR7tsV8UXMDKAGTRbWF1xATb+zbjKRTuvLw2bnWO14y61SVeFqfj8rDDPkCZiuIiUOxzd5XQBe6AibNUDGBT++8wnrWL0ZKtlIanWYGPeO4ALMNE8M0usylfk070JK6124kz70D/Od/92hgD2l5CbaoTme8f9ZoePPdsORS5MS5htvLwYE1BZOYAzDiBZXQNPmIlGKiPi1KiHUnXUybby7tDbCAUSiLS8nHInfU6lnTLhhqbPfGGvjvfdYodnZlpp062JBq5GlQ2QE/90n7iDbLH8HMCRc5UPQDt4Syb3SBlzqf3Td1a5mWar48YrB95UxPSP+H/+53/sy1/+sv3bv/2b87/8y78MiL/+9a/bV7/6VTvxxBPtP/7jP5JU9p3OOOMMf/Zf//Vf7Wtf+1ruvYXX+8u8B47nMZx3r1271ssmDVQ//OEP/V467h8Dkye+VSxTvtnpp5/+AoD7+c9/bieccMKg/T5ebSbPML+xGMa35fq0004LAE6jxU8AdhDQ9WmXbrOKUQLw1ttUkQFGgbR7daDVApCBAyAFEEDjxfbNpBkfpOtgTeyl0gRvsrd98hZ7WAiMFhdBO07U8U/gAUo4MUZHeTinteGZR3Hd+/gsq2u62erGL5Xmik83QJiAEMCY7Ffpg3eu8YZw3ziiUdonU/lHnGnTl0sWvdTNJ/tJPEojE935vvz9DVY5+ir3SS91LTc0bK5pR3MP8ngjg5xi/NIFknis4EFSe8xldvKFO32AtNebh0C5MoqcEC7qXmQKwzOGxpG1ve98xKzmyJPtsC78w/FKYeKUygATl3vJqGfkU/yT8kvKyRsbNc4cYSZrDe+YY4eMPsUb9W18In0NtDsfXH2FKGpWmUzGSkpKrLy83I8D5dLS0tyRdy5YsMDTgQq1vv7oM5/5jJWVlfX7vhg2EC58T0yroqLCbrvtNpchysk3GT169KClfaAw+SHf6W/O9Uc+8hHPdwRxGrK3vvWtfn+wfh+vNvf3Lck7/MEPfhATCgUAWEj79sIwe+J5s2P/drZPT68U4IWJLwJvHwwEwIPpIpgvsOuGa3ygq5vFOvrgXedSG9Y130oFJBvvE2AqLQAG0AuaVQBpL34EcQDnIoQ766MQhM53x8NmVW863V6L10TjbMnCLjsRhJANcAzAmJMPuQHS5rDqILvRHPG2y+1JgXdsSPafglkD2TDvLLrTrPqY831hqGDbhtFmwwBmsIEjUwrAfUegcM5Yw2ubF9o7P7bQfdIpp1A2KaauemBCZEIFRU8illkE8ZMnP2Elb77EDu2620pa1KjiOsm65my80aKegrs0Iotk8EYQ0KbHEHoNDuDKB4tvVY+6wv530nOJXKIozytEVFJ+M+94xzv6/LA5DoQjIHLk+vDDD3eFYV/AG/rnf/7nPpWqEGQK09sf5l0ANpxOa968eYkUgZ577jmbMGFC7hm48F0HG8d8wDH/sYw/9alPJTkPjRhY8aEPfajPN+jvnQcTp/MR88W35/h3f/d30sBF1ENm2XFkAalZS8zKjjrfKjJMlQ8VOmhoMKAdtNugUUqrA8TRyLMCyZaVVpN4n7DAU8WYi+wHZzzua19Hn+odvXhYhArCteMAphMqDcEKINyBQgG4qwGQF0972mqPvsxq1UhU4ILXmoBQBHAHxwQYE628fKJkY33y5tUCMp0LiH46Zae/b1dKjv0jNUR7gr0eEH9EyDn+b2ZadVPiUujAGMoqZwN3GfMA7ot9YaNXI8PGx8PHrbTDRlzom0QDxF42ECcw4kaRk2t9Oj+lvHbuwiYensXkMfZt06y+mRUUKR+VByYtpR++qdhlCSaTaA/PATjmFZUdZV3bMsfe1HWp3fuEyi2RxZ1zhpgKgfT4449/wQ96oFxTU+PHWGGmT5+e0+peij772c/2eXYouDCvEchmz57dp3y2bNniAJ5+Lp7/MXHM1yc+8Yk+34nzD3zgA7l4sZwOZu7vG0YAJ/8lQfNGI+5xc8JmIdEJ/yWAHHujL4YUtOwARA5IscIDRj4RBAbAVzoAMbUeFzZff6R5uh3a9DN7YIsAJSnnkJ7Aes8uH6AMg3P6EQLg3h3gS+QBnPgomc/r1r//3xqrHz3NKsatcZNDmU8bB6zTAJ4OE6OBt66wmo5NVt04z0redIrdrt5AAMc4z3B/SdL1Apg7bJsaA7xHvn/aUza8ZaqVsh2bys17Amnw9kaQ8kzkQwMGTKWJs/Rr3bh1Vv3Gi23Wil73BM9hZFIuOYY4Un/FTLUPq6NjdqEsgycR26WVH32O1bBFHLb5pkVWPn5lAGfGKSgvsdu+GawmPJE7lKm+KRt1qBGoGn2R3ThfudW7fXUB0n4FKK0Rd3R0+I93MMGJd6W1W47pQcIXo89//vO5Z+K7ANvBlK9Qo4zny5cvT6QIZYTMra2tg9awHShM+fZXnlEDTw/Wvutd78o9Uxj/YGTy0d/vi3PXwIHHYGvt9cHLex81+7PG020YmxKwhRfg7JWdip1UeAAoWVMjmFBU0QXgvriV4mADrmheZtXjLrNzmSqvt/u61yIwJ6zrQUCYth8AHFYQ9VRHj+enzEg0e1qPvOvTN9mh0gTLmsLu9cF1sQDAHSCRUeEw0/07Bfgta622aZa1f/BGe3S7fvAkkEyU2X9CWPIR1o/ZpnfOX29W8ubTrLZtroOhA3jC3hDmADx17gOeipNZacMzd1r9qOvs5Ev+kJsB6YS8aU4oasHhG6r13a2+Bf7qikNv6gll7/1fnG0Vjdf7t/GZopllYUyAQd0EwBm4xG8/AneuwfF13sOEqbJx19rn/n2B96YGMvj7cimCNyD19re/PfdjHmxOg8TVV1/t6b0U/f3f/32ugvF8YWWL5/vL/WneMXzmzJl9ZHz++eft2GOP7Tf+wcyUaSzL9PlHP/rRnGkN4vy9731vLt+DUf4HAqd/V+k8fexjHwsAvmt3cNXDw2DKTWaVIy+yap+1qErsk2FCpc4BTgQgmKVade02X6Zk67xKWm9N82wb/dar7RmVLeYFfmZ9sYeQAOJ+zg2+A6zzEBc3w53+/GP6M/yYX9ghmE0aaEiQKyVHBHCXMwHwuB6IQKkqu9bqG2+2E36wztde8XR8ejwn+0vqufg71AipB0P53fuk2cjjLxZg3hxMEhEQvQFELljn7rsuxksGV0eFMfGopmWdei032xf+v/mu0YfqiYxJOYnyZRjLCYpx0NslkwK9R6Wr29aZlY6YZJUZbPOSB/dKyZb+pgHAU5q3y6cjjUuyLVt122yrH/kTu49FrpRcYqF/xYgKetxxx+V+yINVQaurq3PnacDcti2sfJk2U6TPoS984Qu5+HCUaTDlg9PvjWFpGzhyIm9nZ+egpvtqc3/5jvzxj388yX2e3ve+9+01/sHIL5V/N6GgxMH4fn/8xA1W3zI7dLVZ4Mi1Qyp7wjlADyDJWh4OlgJvdnZBuysVyJaPuMguuEFwonfStY9p6HeWIM6+ATgTevBtXvd7vCpOtWEsRwswdkmDjGDjciFfcs054A1LTmY/4h1TN/ZaO2nyw2HaPMIkaQ2M9JJEdrRSVgh83z/easPab7EKyRc1b2zKscxcvrgWSa4hYtxgtZU2Lbe6pptswkeutKf0rtBTQFAaiqSxIEjEMZZrIMo0iaeblDVXjyvCh0/stqqmqckM2nVBA8eEwvdUQ5IHcGQpKEtvZNQIqldWO/o8u2RaGJPw7ykeSir05U1rmIPBe6votbW1dvLJJ+cA3AfTk/MI4hwBcN4R35PWwAeT+6vIRQAvAngJv0WqCFak3z1tdljmEl9jpIz1vqnAdLFxNwN4qNisYucrDBK2RNfYVgHV5VZ9rO5JIy9vnWFHHHue3f9MBKCwPC3w4tXRw6gEEcB1ThhBcIIKAcB7bLMevHmRegZHnmk1rXMSuUhL4BNnYQI0CRD6tQN4mFxE/PKWlVY1aordtjKxxyMMnKS1v0TFASgTbHXt/uv/t9pqM9dbaQvuelGuvQA4gAlASkYmADFxpr5tuu+687iKBjNI8BNEs4b7AniuTCG/QUgoV8qPK0wx1y8xqxp7hs/4LMniD570mHwMg8k7+PCnBjfT3imdasjb1wrAu61ejcBHvrjQewdhHGFoqdCMAYD3153cX05XEN5bCMDPPvusf+NCArwJ/9znPufPRi4C+OByf/mOXARwATi1HwCgkl+7sMdKRpzvttiajg1+9MoMGKYBHPbwRVbWJY17/Mqw8p2bUZZadeYq++6p99hmfvf+2w8eLqTjdUHswOfhVFABFOEp8I5oDgjhe3yRtPnaURdLS7xN6QOMNCJokQB4oikKIN3u7ECZaOCKC4ADpgzC4YpIo7IHjHOBSGv/yc0IvCPBTQD8pEsetOqGK90rJw/gQb68CSUBcHYKopdDI8PAbNtiG945w8qO/Kk9KDUX325//x5aCHXplVAUOybLdSAiEwLIBwAnzmYh7RM6af8bNc7Nc608c0eYmMWmFj7GEabOB/9vvrUaPv/mkpXlEGgsVd6UI94of5Y52+5lATC9O5/20FAET46AZvRCgQcDLKkYkeM1RzxTeP/PfvYzT5+BskLtGwLAC9+Xvh4sLpQP/lMA8Mj95elPAcAj7y3/AcD1W8Qf48s/EZCMu9xNJ5XZjT4hJ1+h0coAHgE77oMRJN2dD3AXEGUWW1njTDu0+TxbdW+YtJNDGrFXRY7OQb/mrxOH5DQPRAGA8D0+efJ2G9bAAlZzgxzYcX3dlQIATzhokWJplQBPmXoUNY2T3UaNO6O/OJfe/hGvyPlqJwBOYzNlxvNWMfYSN6G4XC5bAOkA5ImtGdnFcXNkB9X2xVbTfouVHPEr2/BQAuDOerlanVBqIe2QfgRRItEqhXJLEyFozL+e8oAaweusvOF2qzpWcrAxMjIhA+ae+E1zAM53JXy9M66QNdmlVnb0mTZDPZloRhlqisCZnqgBD1YlBaij7TttA4/XDz74YCJJoLgmC79hvFDS8SMPNoDE96XfWwTwIoCXULvxmHpSdf7od55rFV1TpZmt8q2/KjMbBJjLBTCq0JhRmPKtSuw+zXFQDu+TzjVWNmGtVavSH5K9xT78xSXeILhzT0SayL1hbQdgLx3smOMnUIKGHksapFDiR5Mes7qGyVbZwZZhAF8CigUAHtYnl1wJULp8uo92OSxzid37uN6stHhvgML9J96BDw+bEEeRcbG7dsEuKxt9sXowAKJk8DGDANYRxIOHirgd80TSexFg0mBWtc20ylFn2pI7VIYRoWll9wTzCUlxTHMoQO7AouQGiiKPP6/gOx4x+/PGS21Ys74lG1swxR4tOzYoLhsy863F8Z6+N0sk8N1xEa1uvNy+f+pd3mtLUhtSitou9Ja3vOUFP+SBcGVlZZ9rALuqqiqn3ePRwJRsCIBMEw0KNvB0TyBWtMEGkP7eWzShFE0oJYDOLiFt9+/MSkb9zKqPm6ZKu0AVdqNVNG/yvRYrcNfzfSRXORDmvBXcBKCK3blR56rwzbda7YiL7aLrg3bGorAOLtQ/mBkn0iRD9z4AS4IzqZMIRAmAKwwb+A9Ov9+qx55nVa4dYn7APAHAROABKNkdiOn7AsIEkFyzFFAi9/Dspfb7J/R2vZNV/HokZTDh7B/RDDHJ37dWAGT0H90MAC8fMznRwMVuIklMJomscbKMe4OIfUGrtmWuhVd1zLWqMefanLWSFfEiiOv9FBFBobgoq8DhOiFO4i2dc0lDA+B++oRue212lr6VAJyd+5NGw+VKyecNT2fozfgO/ux+37pWv4tVVpudahP/5jJ7WpkNYxyvHOHnzI95sCsoQJ3WvgtB+e67704kULHqW0c/8U9/+tMviB+fSV8PlOP70u8tAngRwB3A0fLOucGsbNzFqrQC8PELraxNwNyywTfqZXDLPVGYxYdfNdfe/RcAZDeokgPgK62uY5YdPvYk+w27rDtwBHttABShSWIGAFmCDh5uOSVgE06AKFjnCmMK/v+e9ahVj7lQ2qnAphWvCDR/yeSAkwdFANwH4jwMjVdxfJbjSjuk5TLfvCFg4U69OrhP9iWu9xaWYslFHnZKzh3Je1DEt0rsKbdsttKRALjkdCAMssQJPd57cVOFmPPsap+Y5FPcJW9l2zwrOfJ0m8Fqiami8PLxdCMTGCLEMCdO0qC/B0+jXbZF15dc32s1R59t1TTIfEO0bTeFkX5chRB5xZI9jGus9PGQavUWWIWyOjNN7/iZPaBuVpighRxDQ1H7joOZI0aM2OsPejA5DeaA+xe/+EVPHwIsIWT727/9W49TKM9gy9dfRS4CeBHAfTErAPIrP3rSyppukQYo8GhbGOyy2bUCvriGB2CJxgtzHkApejGUZFbb8I7p9qkTbwwr1gEcAoyII5H46Sc///wF7GCDUSOwA5NP+Onxlfn+75ytVjnyCqttX2a+KQIDhN6IBMAJ5og4CAeAA07I16040mpbVlvNqEts3QPmE1FiEn7MCRUDAcTQyOTDyFTCPmtUpyL2DkLrZllaPEYYxPzfSXdbzbhr3bMjarKUma+xrfL0ZW7xkGFzBcqRBkk9He8pdK3xlRarBODr1Svy/S0Qwf8kabtsUQTCPYJfU4we7uXJSXgObx5WTfztw2ZvaDnVqtDCvYxoTJAv9FbiImU5EHf5BODqSTAFnx5QbeutVj7yfLtmfmioQ6McKDbNHpwAXRAoLyfk98PpoNH69euHpOKiXfPeNWvWeDrkK5e3FMWweHz44Yf7fV9/3J/cY8eOta1b6cv2pcJ0IM73F8D//d//PXlL/5R+3/6W7xFHHGFPP81miP1TOm5/6fWX7mAAOPHe9ra39RnXKKT+5NlXjvEPPfRQe+SRR5I35imm9+d//ud94hc+31+6DuA9Qh1Ap/kDc6yscYGv8OfeCWi4HXT7pWW7l0LQcHNeFGkQ9xXuVlvZ6Ml2xmV3h251AiAc3E6sYwwOIicVmgu/wXnQ2IGocI+zHbZDgSdd2Gu1Y66zmuyiHMAgX9QYI4AHzRY5EwCfEO5VN0t7PHKyXTlni+vLPXwvcAcxogx+AXhHACc4Ajmy8ECCqB4/XG3eHfzcsfmzKuEJP1ij3sL1YUOFCOBu3lnhpogA4JKzS4x27oOxikfPRlzRPNPK/vwXdsfv9X4SUFrB1JMI7W6FUQTO89fIAfsfglWG9DQoWZ5+Upn/wBemW212mpXTSGPiSb6nNyCSEc4DOI0g9zFZLfExiHo18lWNN9pPL1ID5rL5aIcTK0wiB+zac7xIyQnlggeRhgLAeV98J7MuY4+AYzyPVAisRQDPcxHAhwjAef5x/UbKjzrTt9EKa0cDJMuDFo5dVOyVug+AxwouVsVn+nzl2AvtdmmNzACM4MjpPgG4a7UBwB2AII8Ytjy7+EYTgOOjPjeRTekm7ndwXgNH+5aMhBNHcpe0LLf69g02rOFG+9r/rszteMMmCLn0kwMcZXgpJm4ArF22q/d5h7GH9fLRx0+2Q9okZ7NAj0bEzU/BtINWzmCggyLAjnwO4iprQLSz22raZtnwkafZE5tVdo4RlF9oWLzJSADcyWUP12nZY/GGRnCX7ZSWzE+UxvonZz9k5aMv928aNHC+Zyi/FwA4jYv7gSuOyr28dbHVqodW1XirfeCfV7qHEOvoQPnyCPTHAuAcMaNwvmjRoiQ1lXPBJKNCYC0CeJ6LAD5UGrieX7ZBBXjE2VbLan24BeKBAAiiFTqAS2ukUhcAeKjkOs8uc9PG2Pfeao/o9+YATp3W75vT6GoXzsMx/ImVmorOA/l4+RN2nTGbs9qs6uiwxoj7gXu3H7e7BHxyAE54CpjYHad1tbHOx/CWmTbm7RfYvc8EF8ecC2CKYrIRCNOMhGn2Z/2BHgdw3nmL6nfdyHN9V/fyzvWSQeUHQLtbHjvzJACO+QeAZPA3LtVLfqSpY2M+ov18e04tgpeloDeYlhKKQqY5OeTylCtaWlKGk1mUIAD4tMX63iMuCIPTXlahzPoCePjGeTMZDUzw5qnKSBNvnGuvz15km/l0em9kPHL8XD9M/3HGGzmBAuWCB5GG0oQSBylZ7Q4qBG8oVsZ4LAJ4nvcXwF8sbDABfPt2am/fMo2Ufte+vjdyjL+/AB65v3AHcLTbKTc+5QtPudeEg+LS/ABhAjTBPa8QwIP3BHsn1mZvs09+4y7fDcZ/2tRVyYb5IQ3gkcOfWKmBw3gu4l7qkqnvv3kcYPypGorbfMZi2FwCwEOW/gA8yqrGR0BaxjK3zbOtVuB6+W3mezzyyXJabZQhLWSKOZCvwCFP/gwAmZhQWDHxi9+626pGXmO1bvdW+eHyGAEcLRw5W8PmDj62gDdNl/Lhs13D5g7VzTfZuz91iw86kq5g19+PhOFalMiVDwinLwBwXzYw9IE4w0/9rsfM3tB5tTT9xfly8rILZp6+AE4vDDnRxDdYucCcxrA2u9JKjzjD7ldB5stFnALwQFGQvuRxwumg0VABeKF3Csu4FgH85fGBCuAwcwsOWgAHJP7vrN9ZTeN1VpJRxWV9arfZ6hwThFdiwDFxNysAcB8gbF+o56+xH5y1xVhPxUXi9+3nsfsfwv0e5Cc5lPF4HhQjpeo9muNTQp8xbz/DKpunBrmihu3ypUwoyTFnC29FRmngAqLqzEI7rHm6vetzC+1RvTO/mGzQUsOVEk2nDycyhUPID+zxd+nDKw5Lt3bfbXbYuIusrkXaN5p1Vgx4s2lDbp1yySrwZtNnnxAFgHMPe7iAnAWtqptutO+f8nsfXCbNNIAnxdpXthTlyjHe92UDFbYnSExZssDYWz+1VFr0rPw3TQF4aAST8sV8EgG8bUPwTsqsFfgLLI88z5ZvDHIF18w8gOcpCtKXiFMg+oBpqAA8zbyf2aBQYWWP1/FYBPA8H6gmFBgAp+wow8IyhfqTZ185xh8yE8rzqnX/8B8LXesryajCjldlRbv1jYCTSpwAeADFAOCYTzAH4FbGtmu1Yy6yaxeEWZNeM6nVLhsVOg/gOUruBQYQAUYR4TEY1jWvQrP/wn/OtoqGqwIoO4hL1jSAi5EpB+BoveMFPFn1FBSHHW+GtSyx8qPPszNn7DCKM2jhrpsmnAwUQlHoRNaQj9DY5IBUf7brkcf16Ce+tsKqxl4nbX+Ja9JB85YskWODI0CMGriPM7DaH7Mi0dCbJevIy+2aOT3BW8YLIawlA/imijWF5vGIjIH9OjIHB/DQ32AM4Es/uN/KRt8ojXqJ5JJsDuB5Dr0Y5MJ0ImbZAnoM+P2r8SlrUc/mmMvsqhmb3ZUwblTtScZ0YRcUTlPh9eDQUJpQODLBJ4bdcMMNfSo7FK/jsQjgeS4C+BAB+LOq0R3vm2J1rbNUOdGyBDy+fCjaIhUZ0KEyJxqkcx7AWTq2OjPdDm082zY9HPygnZDLB9teBMA9IMThsRcAeBKHe6yrcuplf7Dapkt9wDSszwEHEEeeKFPwmKGxETtgkp9uq+6SJt7UbcOys6yq+Re2GJdCvZt0AzPBiLW9kwlISfqBAHXAHZZwCid7+NBjOjn98rAMb0XLXKtkFUeW2cW27Y0eLBlyjU70nNE1LoRuElrue1RWtiy3mmMuso0PBsAOuc9752AMcYCmfAiM8vkxDeCRFdobwmh2aCh9IPPcrVbbcJ1VsEcoDXTsweTAO2Fp5C67rx9OWa7zjT5YK55e26RLH3FXQkwzURx3zkjkCVJzTFPh9eDQUAB4BO+4xnTkhoaG4iDmy+AigA8RgLNk6SGjfpIMDgp4ABMqLZUZLTJXoRPwprsvbTKCJVPtq1um2ti3T7HfPxU0MSeOvfzAQyXmMt7Kn4iS8wBOIn8uYQ468hY05bV/MKsYcZqvx1GSFaC03yneG4DnGxsHcYERIIUbX7Wer2ufaq9rP91+IxBnQw9MAKRPWmwZ5pIr7ShqTy96K0YXQT7rpysyfu7ssn/BtN1WdcyFVptZqLLDBZPyWu2mHpYh8KUIvDcjWZ0lTyxX5FcPgZ5CpWSsbphtx/7tXE8p9AOCEMgRyiiYcHLlFCkRNAfg/pwYt5AkvKc3NE6U5ayV5jJXsjyvyseXsqWhQ844SOzfmyPjIjRGKlfyRcOTXW21LTfaf/5svZt6aNZcvjDqqrJJZPBQZAoiBiZ88GmoTSjpdwPsl19++QtWS0wDwCsB4PEcOfCkaGtrc9leTjmwyzmUlj2dr/S79rd89wbg0R0zevkQNzaajD3E83SeOBI/DeCupEj+97///X3e8VJMGpjE2AwDSpdtpIHkP8bfG4BHesMb3uBx0+Mt6efT6cZy8Q0dHtbvo27kz6ya2X8AuHuiBODOaWOR+wXwFVbfNs3e+alp9qRqMeuMoJl4BfYyCBU5Vxyc5Msmd+6VnxMHHZ7luUCAKffY1f6dn51nh2Rmu6mhvONuyQUgAjqYJYKPdR8Ad+CEyYPCFQdXvsrWpXZI6zT7y6ZTbNVGAbESeWJbACJ2AAKHULB2u1DIv1VybNFRAMo9hT+jsjtpyhNWNfqXNrxjvqddNhHPE4BQcrWGAd7ydrRc0qchSQDcGxdp3ex0g6dKZrW094VWP/ZK+8WFW3M9Ay+fpChCObwQwL0I/U845AHcg5xCdJoEXArNlmwwGzbm3PDdUw1gAHDAOvW9mRvgHBt1xVEZ12Rusr//VzU2agBpFHYiG0kHIURcUIAHL4BTWVgvhfdGUIgbQHAvAqy7TIrSAPDQQw/1edeLcX9y7wuAp9NlIG5Cak/MfQEx0v3Wt77l74gUexbx3WnZ9rd8X0wDZ1mCwjQikKXDyU8a4NiVPsoIUQYf/vCHc/f3VdZ3vvOdOTdC3lf4LQtlSz/7UhzjvxiAk38AvPDZyLyjv2/pGvjdj+Ke9ysBcaKBA+BoWmhjAqC+AC4uAHAGvWqab7BPnjjXvSYc71RB8y04hZECcK7zF+FczE8m+dnommdCxYfQ6riHff30S7dZ5dHnCzwkB1o4A2wJgDuIOxAB4FFu3YsA7iCu+z6IuNE3eahvmSut/lz79ulP2z1qhOMOQv7tSF4fc+cOgDvMuHxKguDBsuRusw9+aYlVjj7L6tqm+zKwJcjkGzTgOsgyAwD4Ugfx0KAgB+DNkWtxi4CxeaUNm3C3VY6dYcNG/tLWq6fBJhZeHkn5wBwoleABI/ZySsrW/+QO4SQV5gtu+XM93tvYcJ+6bZlz1BtRY+jAneI0gDuIYwLCVs5R15Sr4lQLwN/2satyAI5snmQu7ZBelDHPhCcXg0ivxCBm5LgI1plnnulpU9mpiGmzCqsYFj63N+5P7n01oXCEWfIWE0rhe16KWayL59NgCMU6nJZtf8t3bwAeywtghqOpKp1OGrzSi4/FPTGRPcqKm2ehueulmF2e2NGf7xfXuEnTQPIf478YgCP/61//epebMihMI53/dMPme2Ku+q0A/KiTA4AzWJUAuK/ih6tYIRAWADhxqpqusS9/Z4lPuEl60H1+yDmQcdKPBDCJAfxmdE7s/BME8kHCR3EA1zMA6IZ7zd7YepZPlPGp6lGuBHwcvBP2e4SnAZMw1vzI3CP+rVV03KGjtOfmS+ywjtPsC/+1wKYt3WObfm8+iEie8Ky57xmzVQK9c2/Zbu/4x1usuuksq2i82uraF1hJ4zxfE51Znz4hB//vltutqmO9m5jC+iyAH6CILHl5fOo89uUxC+3P2m62z5x4m68ciJacWD9CWSV1K19O+TJyQCROjA8l19yDe9ycFcKY9v+AWqFRb7nIarMzXZvOgTdM2bmMCYgD4D7Y2RfAa7I329jjzvLeCzCDzd5FSL5pMKEhYz8AHi8GkYYKwBm8jAOY6YHMWLHQfNMb68a1wx9//PFc3Jfi/uTeVxNKvCZuU1NT7vn+tLZCBhBOOOEEfz4S70vX37Rs+1u++2oDjwAVwYzzdD5i+gA5GnjMO8Q5YBzj76usPNMXr/SrVYMQ3z2Q/Mf4LwbgpNXf7yo+m04z3iP/7P9Zwia8TJDxBZRyYLhKwJysidEvgC93gAwAvsp3n/mvn61zf23yTGGQ9XzRps4dvJMKDCWVPcTPV/RQ8eFIYaATzfQbP1pjlaMutPrOZXnNNgdAQf7AXKtB4pgDIsBHYdm7AmdWWvmxAt/WGcrTTVbWcoWVjLtIYH69vbbrevvLY6fbUe+8zQ7vvM7Kxk1x0K5uvdVq2xf5zNXK9nXSvtVzGa/3qyFwLx58pcffoesCc46z5HJ5g4mKcgTka1tmWfXRJ9u8lWo0lFEaQoDWiQKhnJJiC8EEBL+SvQK4CHMLzEQeD9IfJqA+LUWj80NXOAiHnlYsP8nPIlxeZkFO5KYBCsw5ZciqhDPttWN+ZgyEpwGcsYFwgoxoNCHtXHB/8g4CDZUJpTAMcCEdmPNf/epXnn6+1xnolTChRKLBYCDuv//7vx2Qv/rVr/oCXF/5yldeks8666yc9hnfmdbG07Ltb/m+FIAjB/Ii95e+9CX7p3/6J+cvf/nLfo9wmLxxn/CTTjqpTxlw/qMf/cjfw/347IsxcX/84x/n8p7mSAPJf4z/UjZwekEnnniiy4Tc5JG8EsY153DMF2Xxy1/+0kqmL2cw60yrahf4JANVeQAPGm0ODLlXAOBwdcPV9uNT77Sdqqt8d+ygVNZYYaHkZ6GTyB4QcMjPg6YYnwvgTSvoFyIBuG6gma6TFn5Y8ySraLnZSjsWSa6kgXEASsnrZpXEUwXwZqd91yB1P1kiIORXwIQG3dntu7a7n3nDEgdmB+esuGmF8rrGKrhupneyOnhjtARtm/dXHq93tdBIBPfAvGlC4a7NwkE2yi+wyjCzyA5tv97++vO32GaVoReP8knWPfv8SRVoCKe8AEY8ZlRWucjJITkHvPmXnuADzqA1v/3T11hN61SVA4OUQa6w7K3yGBs+D6exAbgDePtvQmVb0zbbao/8sTcG2OwZIo1pOCcAHuRM/x76yjtYNNQmlLq6utx5YTp0wSFsqbHyv1I2cI5Rgyw0g3Dvpbiw4SEMiuFp2fa3fPcG4DGNQrnT1F+e0s/BMf8xT5Hi9d4YSuc/fR7THUj+Y/y9AXi0vcd0kamwN5C+Rqa07CXXzTerPuYcq+5YEMBFHHym8dhINEgH8QSMCjVwVfbSYy61Uy78ve2QCsZ7eTVJIlIsynBUgVAocLxBGfk5lTy4ywVxuSFhie4BfKRd3jhg0jjhx7+z8ubLrbxDPYe0acIBJ8oLgEsTBpR8HXHyCIATH20YjXKFVbAhBaDVoucEzG5SkFZc5kuuLnVQJ4wB0MrOTSHPlElGgN+xPnhwoGW3LfOZqSwShWmkpBkwlxxu9044KcfY+DExpio738pHn2Rz1BvCLZFVBSii3TpxbRWiMGFdUlwBwAFHYFM3QqCTH5LzAODo33qUsOT9jFf89ecE4NlrXe4+AJ7jAOLhWwf2MQb8wdX41bTOs7qjf254MgUAT6VNF8IBPMiXJJ2I1VfewaKhAvD0rvUwaURbLF1atPDoyRGJSvdKeKGkwS3abwGDQhB4KYrvhNLmICgt2/6W70sNYkIxPxGk0nlIyxcpnXcoyk3cyPtKaeAupIHkP8Z/MQ08PYCalhmZCvOYJuKWXDFTGvjIs62aZWRdk5Wm2SkQbxEQCWACeIvRZqng7lYWNDEHISr66Mvs8qmbfeElypxi396jD0AinlT+KIkCp2/4OQWYBnBRcs8B3OOQmV57Tvm9T7/r10+g4ZkuefL22T6NjQNQAkSANS59gLcDOM8k15nb1QPZKGAKsyMru3hG4QxMti+xcrRzzAxq0Hz2JCsv6v2+CUMLS6wK0DOh3Px9An+Av3wi6UqeNIAnjQxASANZ0bzMqpuut899b5U9ruwxwIgHDwtEBZCmXCgzHTjlfjj4PUDcbxBAnEhciwDvsBKKzpPCBcCf12Pv/vurrSZzveRV2cRy8++clFnyzbmX5yROBPCjfm1P6Hts1qtz1Z603QsJgQ5uDTxtQuE8vp9jtEfG4wMPPOByADxULipsfPaluD+5X84gZn+AHe/vCxWCR/p9adn2t3z3BuARoCKIQ3uTI1L6PueFWvOLgV5/lG74IqXlGUj+Y/y9AXjMC8f+ztN5iWWRvl9yxWyzmlHnCYxn+UQSKnNFewRvVVbAG9DxSit2QIpd6gB+ZWOusutm7LIdyjPpkQx7OXKMRc3Rz90+UFjAXAfOxUsokTOXEdcudNyitK68bbOVjjlD8s6xUibnAMiZla4l+2Cir5USNW1W0kOLDO6GOZNGAlphWnuSxxeAVgCuqHkGDu/BrxwOZSWmfGjkWO+bRiLZM9TNMuw+30pPoNtwHyxpWmTDm2bY6LdcYfc8G6f28yNCn6WcdPByIYwfVP4H9sKCSjhS8izgGWe5elnqdbhAMvnonX9/o3uSxLXIIwdtPM2UkxjvFL8mn6utpn2u1Rx1kv3usWgDRz692H8EYqUXwDv9XRWezscg0kAAPD4XwfjlcHwGGyUUKxeAHuPw/heTrb97L8cGPpSUlu3F8vBi/FI28AOZBpL/GP+lbOD7SyWXzpIGPupcqxQA+lKyAnDXLDElOGAnQJcAlldeVeYcgCte1bhr7Pyrn3ANnN8UFZYqGgE8zWkA92uv0GnuS/FHmm4RY6P0nIJO+MndVtl0mdW3z/QVEfH8YJZgie9HyWxINPOgaXujFAE8gq3nJ80BtNKAFjg2aOIE6HkPDUKuUeBe0sAFm3uyKFjLctfYMbm4Nk+jkllihx67xOqOmWTXqhEFvHHF27b7adu9R2hOtnMtICCIKSJ0tZwKi4t4oagS4ibP5Xs1Xm6K4wCugL/6zE0C8Gn65ql8+reV/Htjz5+483YH8LqjT7UHJS4w43o+35aEUhOIov09hES5CsQdBNpfAOcZzCDvec977Nhjj81p3S/nXTwDkN9xxx05Temxxx7rN25/7+0vrAjgBwYNJP8x/pAB+GUCDwC8um12AJa2ZWGhf2nWaQDPaaAOcnkABxRrm661n595j3fRXxrA+UMlTk79PM39E5Ui/mDZhIJTBjTve15A9NkZVnEM9lxkpvsvEJ+wyUonbgxg48CjvDkIcZ3m5F4Bh/y9kP2+vyfhdPmI+4wZoHVnAUU2fN5gtZ0brax5hZVlgmthyYjz7ftnPGjPKR95E4RaJUCQwiPAswwAsh4KIJ6EUVR+kRDn6WuPwFfIg6W3mzrBPP2czt/x2ZtyXigRwD1PPqiZyqNzUl4RwJU/ALz+6JPchJIDcNIFwBNZ0gAe/gS5OE2iDBoNBMA54kO8caN+MzoH0NNxXox5PmrhcXYgdk008P7kIawwvL94RQA/MGgg+Y/xhwzAr1uICeVcr4xUVNfAAB4WtsIO6jbvPEDBVOSoqbkboQD8B7/aEAbg/DclrU9oEX9eHCOHP1Ti5NTP09yX0jagvrYuVRJhHTvCrL3X7E1tk214623BC0Tg7SDutm+AFNAJ+XB2QEq4ALhfANAvFg8t21cR1DllIgBk019APDR0NHiYcvBUwZNFjR1bz7UuspqWq+zj/3G7TwoCTNGt3dBBodDZALwTPAwmCLZFw54s4g/FkhRNLqwPcTMAOO/Nx9GVjs/o1ls+eeOAAJxGv/ao4EZI74E2x30IaSkSeYLs+esoE5QLGiTaXwBnkBINuqOjw0GR9aEJ31cQj/GiFj5//nyX59FHH31B5d+bfP2FFwH8wKCB5D/GHzIAn7FSAM4gpk+lD5XUAdwnyYhzAE4FfyGAM3jHUrLf+ulG3/qMQTgHjWSXFoigyOFPQB4/3QfqbyDDSS8A01lMaeU9Zoc1/NSqm29x32yfTMNKhL6UK/kSmNKjcCAiTxGIQ/7SwBSAt5CT8ojxeAaPHMAb9mcF3r7pc+CgsSseZdZxl5W1brKa5sVWP+4y+9sTZtqjAukwgzGYOrxAKDbAGxAn2woLIIgpJGiu/oci9ItwP4fmkbjnKreecVBNwhQPAH9YKn/r+y+32tbpBQAuztm605zkP7LKEjfCYSN+as9I1m16Z/hKSrM/AA8XYjIYfhtJlEGj/QHwdPy3v/3t/p4NGzb49b7Yw6O5JTLvY2IIlPZCIZz3pdPb23nkIoAfGDSQ/Mf4QwbgS+40qzjyFKvMCMB9t3dVVkwogBZAngLw/MAmxwDi5dlun4n51e+t9pmLoRKjKYJAoeJ6vU04/MmH7wulARwtHM5p5mj6ehGa+Lw1Zn/RcYFVjptqpdJyfVIN4O0Anpc7AHjCLwAn8t0f6x5MnAjiPlgpBsA5Uh4CcMwjrH/ii1jRSPga2+t9/ZXKYybb3/zzPAc9X8WvhwHLLba7R1AesY2ii0cRABgGIgvBMJ4SFjmh3P2+4Xi40Mjeo9/SUcee45OSIniHshHvI4AzkecvW08NedG7/St5uuF7BRFSGrhzzGS4HEzaXw08AnUEXugf/uEfXhCvP47PckQTj9czZ860Z599tk9cZNsbGPQndxHADwwaSP5j/CED8Dv0zsojf+3LoAbviqSyshciFdcBHG0SezeVPFTgCOCV6m7jBvfRL82zZ1WRWckvj0AwFTipu+L8Se6w3+Qgzkt0YACVVfE2PGg27p1nu1mnVNpuyIvy4W6GyZokDkgCZbEPauZ6FjBxyfNeuBDQHMTRtKOdHLDWddeCwHictC6TpitZ3nyWff3Ha+1padg+4Os4RlkJvMkHuCfuZW1WL5wAfhG8A4DnyzVyAPAYlhCnyTsioEK9PdLjFbT6XrPXNJ/q+2/mgDtyHwCP5RI4lhXlxu70be+52AdED2YAj1o0C0HFsZa77rrrBfH2xmng5ogMLJDEWiiFZpi9gUF/chcB/MCggeQ/xh8yAH9AXem6kb/wzYLLOtR1jNOo8YWmIicA7lttRQDHA4NKLLCqaJcG3nyjHfexafak6iU703gFpaLuAZxCBY71N0378vOLmjY/1viDTQ9ogg27SUaXwALrht8vpfYjJyy1qpGTrT47z5eP9QWlEm8Uz19ut/24giHAFBqlYFrph/3ZoKlGIAvAFsMi6AHqajA6F1lZdoHVZadbxVEn2c/Oe9w3U0DOncHoLZbwmBwIVNn1opa7CWKn9e7Z5mVHkQamHMksD/OAv8DjxOukVMItLvxdAVAhio0kVvzGrHbsaW7Hdtm9d5HIvxcAj7NLPd/Z1Z6vd3/mOl9fHIl2kRYJ9wHwhOLFAQbgEXgB8bQGzu/rG9/4xgviF3IauNPnHCdNmmT19fV9QHxv8vUXXgTwA4MGkv8Yf8gA/OFtZq9t+IXVZBgAXG1VEwVsLdIkJzAFXRU4sfcG04C0SzxR3JYcAXyZD4S9ofMCQ5t3TaxXf6mouzHm7h3AB4UiePdiIRaACzv4yT+j45mXP2f1R5xhw0ffIo18se/l6C5/7eutqksaVvNaaemYgVZaVftqgbyAKdOt/HULrAAxAFvMoB6Tc1pXujsg27MRt7J1tVW3b7SSBjV6jauT9U8UV72X8vZNvjlD9ahr7IiOc2zRhrSdWKVCqxMLBU6wLxQSJijAO7+ZcWDKkRJOANzjcuBBcp8q5/gu39S4J2eGIghzE+6jtQ3nCcDnJI1aBOwC9kZJ5aLGu2r8eh+0LmlSvjrXWWXDtfbvP1nnqxF6u+Mp5AE8vUO9n3hjgpxw6t4g0f5q4PEZXAgj4UXyxBNP9LFxR2CGC2dn7o2HDRtWBHBxEcCHCMCfVl1rePuZvksNXhJM6iifKO07KyBic4cXAXDArTS72IZ1zbWaMefZwrsCODiQ7FKt9so6xACevHjHLtbr3iFoCFNh4Oe3m931B7MP//0SGzZ6stU13Wx17YsEugKsMUutpmOT1aqngVtfWYYZlWt8Wr2Dttu4BeJ+vN03UkZLdS0bIBfol2dWW3nDGqttu8tqWZu8ZZWVtS7xhcEqxt1ipW8+z75/yjP2qHoEQC7mj142g/BWB4RNKMlDKB/KCo+TbWKOEby5zzMJgCfPQPnnAtj7dQGAQ1xyH1PXj89/3irHTHFZXxTAE82b5QJYHjf0VlapAVN5jLnUTp3yiH9zL3M1ogyYsuQBaUV28osDE8AjpwEcYu7B97//fQfuwvcWDl7ujYsmlMBFAB8iAMeF7TP/MkvgNlUa5dpEg1TFze2FKKDWNeDN5g2FAI7fOOuolI++1CbPDHMIoQDgoEi03YYK2/cnx/2BUdhwgfcCdqzbjea6y7Zvw/sCUAmTVq6dvcMa33W2lR71K3tNxy1WMmq2b8zrbn+Yh3ygU/lhL1A2L/Bd7zGDAOYqE9/kAg6AxubDTBqqyUgrbVhh1ZlVbudmUhNp/MP/t9Tu1e+VNczphzA2AMDu2KEuD+cEJoURG7gI0vQlAqfBG6K8AHAhcCja3Du42BcA54zFpz7zzU2+eXJl26L+Adwb7rxpxRu25mWh58HvATAfM1nlut398T1dB5QgGGd5uUV+S/dyjXrq3iDRQAEcE0rabRVikap4PwJ5eunPl8M8m5Zvb+eRiwB+YNBA8h/jDxmAs/b0jyfdY8PUHa4WMLNvZEnjYiufgB91AuBUYIH3CwBcmjmmBuy8lY032Xcm7Qg23lhzBeBpUElz+NO3suwP8Zow6Q/f883S/p7VOSCpZkOCoA0CGei9mFVuWWn20a8tsdpxZ0qDnGIVTTdYRfZWgfFc5X2hVXQo713LwoxJpsHn7N8sXbtU92HFaZsvrX22VannUpudZiUjzrbD286x//zlw7b+PgG3srZZIB3gaqfk7LVtO7bn855DN1wD0VhDQ5fnFHgTz+NSXgkgc82lh0P5soY93O8hQXA/xE8fU8eTekXmA7dYXetsAXJY0KsPeMNpAG8TWOOZ1Lrcwbustdt/C2WjzrPFG1Xayqd/A08PofgWvUmjlRAnBQDueRMPFg0UwNlaCwCH0+DIpg3cT7+7ULN+KebZQk1+b+eRiwB+YNBA8h/jDxmA0/2dcuNTVj/2crfZVnWiYQq8WsW+qFMAaypsJWtmRAD3Ck7FV0WW1lrRPMfef8ImwyTjP6sEXAoBPF9piQC/XIrP5UEg7MNImICqR+DtWmd4t/fadWQmPu5zVIenddzwlCrmLY/Y2//pVvvLt11hpaMmiS+yioYbrHzcDCtvXGBVzcutWnmuEWDVZBfpWuEN14gnW1XjBQLuc+zwY8+1T363265eus0eVCvhtmAJ5SLo6FvMhdNQBsl9xPMOioNrXLEvgLDHixxPnHigAMBhvx+ejWmFhzkJLp2csj4Nm07f85jZIc1TrDKzSN81eM4UAneOGdAUs7wC8XydnOwy9dbUqB1xqj2oFrtPej5wzeShvouZ+YkDOByeAcpz9weBBgrgb3nLW5I35QmX1aeeeioHvukdYfZFEy+s/HuTr7/wIoAfGDSQ/Mf4QwbgdH+XSYsqefMkAdRSr5y+fKpr2IB3AHDAOwfg7iutyu3mBSp5t9uVX9txhT20mR+W3uzgsscraKyocL5Se4R48TIoeU4MYO1M0ggjZrxP3CMQEUoy5Z5Tj5CkwwHrBRo5uvoT4jv0Z84GNic2+/pPHrB3fW6xtX9ornX8zWI75q3TreHdM6zjw7Ptrz473z71jdvte5MescvmmS34ndn9el546GuZ8F63caNlklHEUII0HGijO3YGH3Zolwo+1D+uETLmq4CIQ7DH5YT44R2F98Jkn0JARftPAFxMg33jQnN/9Ao2s2Bc48UAHE27U5o4cVrD76NKPZLyzGKrb7rAlwHg3TG9Pb2kEhqj/LcWcRIBXBRzkbs/CLQ/AJ4emMSEsjdQnDJlSi7evtq/4f7k2dewIoAfGDSQ/Mf4QwbggMtj+o1UHH2W1bd3Wzmr5albXYE3Ch4HvrRofwCuCu0+0AJ6hfu2YGoE5q5R15k66jy0AA7Hx+n29rCjREwosihZGE+xBeq+64QuIoLonPuUA37kbGiM3RpTEOtcP6KywWbM7vOsQ869uNUa2jYW6QBZSRrMQEUL9YuEdc5l0K57bNuOzX7uFOMk8ZzTgTEsF05KAGQAyfQ9wribBvAwaBqAHTnJwzd/qh7FuGt9DMBdQ19UA8f+n4A8K1ViRsG01LTA3vlP630ZAMeR2IC6XMEkFMskyhIAnICYi9zloND+AHg6PoOY0UU1cmxw2TatsbHR48NpTfzlcn8y9hdWBPADgwaS/xh/yACc3wB+vEcdd7kNb1/oNlEqLV4XwYUsaOBhevgKd8PLmVB8c4fQxQbYy8ddaT89507vqvtMer0b4MCmC8BA/pPzP1yHyvHyKL4rvA/a7SaUhAQk2L6jAdYrooKxhAfQFEc0A9sYBd2N2YUAgHeXYuxO5M4zrwOjguzJ0UFLzzuHV0HY3XN2EsL8GQFa7w79DRrxbvy8KaSYFZh4SdwcxDkoigvuRZBMhwdQTy7jSSKH9wB09pSy+o6PXWbVjdP0PQV4fGNp1HkQZ8wjYX1j/x1I6+Y+E5SqOpZZefMcq2y41f73AjVoiAN54QTZcCNFNi8evylyWRJ5RbFcc/cHgQZiQuE5bOD9gWIE8htuuMHjRq395djBef+LydbfvSKAHxg0kPzH+EMG4GAWg1sn/vdvrKLhKqvuxAca8Jbm5dpXqMxUXvfWyK4TWEs7TwC8XFyaFehn11pV4wz74Bdu8w0XfINjJRDwS4ngn4Jm2qfmEh4RYJCp4Lfd55ILkoUjQPbhEKWQX0AemH+mX+rzYDqN5Jm9JpDEieH9vkeUPBsaJwBfB06TcGfRdjUWtFfr7jE79Ohfu9+/f2cfpA3rpQcQp8fF9w2NNABf3Yl3UgDw8rbZ6qndalVHT7GbF6tRSMTIU0q2NKVkgQouB4UGagMvnMgTCXdCrgFTFrx6uQOY+8L9yV0E8AODBpL/GH/oAFx1Ho+/82/osdJRZ1n9RFXipm4r70IDo3KjldHNDhU8AHgwq/j91oVW2bHCqsffaZXN823YyEm2/g9hRiTgHbTvfgDciRj9VPYi7TtRh3P1WGUZ8RNO7qEJu/lEPOninfaacVdYLbvMZ/m+hQBOj0vf18c/1PNiZm4zvwc10BPUkGdnWV32Oqs76hT7wxN67wH0+YYCwNPr0KOFL1q0KBd/IGaUQu5P7iKAHxg0kPzH+EOqgTNJb+XvzcpH/dyqWmf7UrJlPqEFVzoqdbCBOksjC91uOPGfbhEYtHRbdesSG954nf38oq1uQ97eG9zn8ogi4jeX+90dQLX/IKVcUebKNSnr5JoOBu0lAM43eecnZ9uwRmnQ7IOJh0mugQ7fOTe24eFqpJtXWu3EO/V9BfLqnbHrUU3jVXbcR66z59T+MnZwoNBQaeCFQPlXf/VXL2sgc1+4P7mLAH5g0EDyH+MPHYDvUAVXJX9ENfyYd4XV6XyD39ZgOgmVOmhnuUqe41D5fXq5NDQGQEtHT7O3f26RPaHfFjbXHLCI42meigA+EKIs6eF4mYLSXpz8yZtSAHD6OdiqWcDq0IaLrLppkTTp5WHjZcYz3K+fb6lvmuwklAPwLEsEbFQcAX7zAqvp6Lb65qvsv359t23WO9PDD682DQWAx2P0DYcXLFjQx3tlMLg/uYsAfmDQQPIf4w8dgKsS0kvEDe6E/1tlw1qnudaV60ajkdHNTsA6XscuN5q621Ibl1jthLVWllHlP+Ycm7MxjBE6noj5qYExHJMqIS6aUAZClCMl6BapXDmHAc58Qff6TEnMJ989eaNVjL5WvaxNYYIOgB0B3Aemdd3Fnp1ivrXCcuYyttsTsAPgJW883W5bERro8C0PDBoqDTzOzkyHsXvPYIJ4f3IXAfzAoIHkP8YfUgBHA6d7feNSBRxxjpU2LQ8LM7G4E5U8AribTQKIBwBXONOrJ26Sxi7Qb1hs1cdKW2u8xr76f2vs2QRU3H1M1BfAgZ4igA+EKEfK1AE8KdjgnQK0qly9oHvc3fEJ9bAa3n2xVWcWSqu+y8rU2LLBsq8u2Me3P2jgIVzgnVllpayr3r7EyiZ2W2XLXHtN47n2pJLAfOJJHCA0VAAeXQmhCOYrV64cVDNKf3IXAfzAoIHkP8YfOgDfHVzP8G/+jcr3zzIXW11GlZVp9A7gqtQ5cwnXQSPzTQuYhk3lZj0RdsABxDPdNuzYRVY77hR7gFl6/htLAEXEby787KgUDBAVAXwgRFnmmfKkrOHYOAYAv/CmHqsbd6FP3inJqHF2sE5MY9FdlB6X278VJvAuz24ImjprmR+v30PrPCsZfY198Xu/dZ/55EMeMDQUAM6qhJHSG4tAH/vYx/p9z/5wf3IXAfzAoIHkP8YfOgDfs1sgGyaAYEb55NfXWn3z9LAeSudG18Ty2rfOOwDwNQHA8WRgoJNwlmoVuLtdtWmOVY252n41eXeyOmHSpU8qffjZBXApAvgAKSnTsPhVBG84+IlT1iz3euxHptmw5hlW2qjvxMqJTIWXRp3zPnFzGWYzvrfiCLzd44hlFdxTZaXOF1hN8xS74CZ9ObDsAAPxodbA0wDO/TvvvLPf9+wP9yd3EcAPDBpI/mP8oQPwhHZIE+encvUcs/IRZ1lNVtp1y3ora2NRK4BblZxZl1Ty1tvDgkbMyGvvVpjAHRtqdrX7ijPVmr0f68aea4/rN48N1vv5jtd7vMGAXqkf4B8tUXxJGwiAB0/vAOC7dj/nRb5Nbefcbv0I33imDWc2bWaNVXSwW7++W2dYoCsAON820cJpoAXeYdJWsrBX2zqrap9vh2ZPtYeUhE/UIoFX8BNG8wUUwTSGcQ2gRrPGy3Hxi7ZsJvKkzSXpWZl7oy9/+csvMKXESjvQKfeDAeB7k39fnoUog1g+aZv/y83bm9/8Zl9TJn6v9LeEYllDUebCOPtDhe+I1y8n//3l9eVO4jr88MN9j9T+KC1j2m11X/Jf4pPjPC+9tkV14g/Pm72x8zRV9oVWja00s1aVly62KjxLrCYzNFnYH7D2FfvodgvAywTgzNasal1p5c23W3XDtfbzS/7gA2hs+QjY7N4VZ0QWacDEd9M3Y2naXbu365SPH3mH+2izlO5ffWKaHdo0wyobV1lFRt8SUxffbHwcywDAFe4NdALgzKxtJe5SfdtuK9fvoKJhmv3Dd1d4T83Bm5Z53+rBgChWNn7Qn/rUp3zKe1dXl02cONGPaM7t7e3W0tLiFeblgEtkKtlrX/tae+tb32rZbNbfybtjWkceeaTdcccdLwD19MbFMGn3B8YvxUMF4IUUAWLz5s323ve+18aPH/+iTDkgS3rhrijrvpQzoB+Bn8XC4ntpLNva2pxJgzDK/cQTT/QyHkyKE7HStHPnTvvkJz+Zk2dvzEbXyE5e0w1YDEtf98cAfYzHb6mzszP3bs5bW1s9/0wQI4yt+PYFuCOVUAF9MqII3YPBzK/+z2KrH3ODVTZICwPAqfAAOFPnu3RUhQfYXUNzAKcrjgeKKnlmpQO4A3yLQGP0T+xhAYybEvkuSo8Fpnp13mcKfJFePlF8fLvk+23ZuVWnmE7CuAZba06eJu37zWfb4ezLqe/D5hVhUJrvmdqN3gGcIyaU4BeeWye9pVvPrraqUZfa9JXBo8W/ZfI9h5qogPFHTYUvBMk0SOxLpdoXTlfWqG395je/cRmgNIiz6QNx0loZW6nF833hoQTwtKyUI+C1ZcsWe+Mb3/iCNF+MYzlHWdNl9FJcGDeWVeH3olGB0proYBKNA70symPEiBF90t5XTn/nfeX0M+mySOefcmUHJwgZ90kD98qvb8siT3ziZ4XiS+8yGz7qIhvWtMrYhiyngfvaJ0scALyLLfZ1shMAB9ABcLRwQKBMXe6KhsvsX37ye/dD9j0eYqXft99ekV6MYjmKd+8K9m6KF8UYflYX4951g9W3zLba5m5f751lD8Ja5/qerGGDtwnjHA7giSYu8EYzZxcmdiliEbP6xrnW/oGZ9tA2ATi/mcgk+goQFY4f9Nve9rbcD76Q05WhEORfjDG3pEGpP2BCA8VE0x+lN32A47v2NX24v7iDAeBpbTYdf9u2bdbQ0ODpvhhHU1TaJEV4PH8pjsDF87FsY/mmyzl+r7/5m795WRroS1F8VzrvhNGAof2m89ofx3zH31b6XpT9xZg8xrjxfel8x3uEkcZrXvOaRMp9oxI04QgCLK7ESs6swveOj8+yQxtnWY00N/dE8IqNzXuxV25cz9zNTN1rBrrwBSeMrcZCl5yu+VKryi6U5naurXvAfEATl8Xtud/k4H2oP11SGVKoHNSjoReFtep5Xf/6os1WdswU/4ZVTMxq1jehsfX1bgJw0+i6G2EOwPPfDgAvVYM8rKPbyo44X+/b6t5KpOH1AR5iKqyAmE3iDz9yGrjh/dGQ0gAFx0rGu+L53Xff7XJEmaK9nLBf/vKXHof3pCs7x33h/uIOtgklHR8TysiRI1+Q5t447gEayzyep+P0x+k48Tx+n/S7Yhl/6EMf8h4CNFhATr5jQxbfSf5ZXZI094WjCSmdnzQQ7wunf2PpvKd/r1EDR+Z9yb+bUCL37GbHmF1uC58y1axmBJvezgsAjn3UtbZlvoFDcCkEBJIuuLsZihMA8CNaeHaVDW+fZcd9/HrfSGELphT/HfV6eo48RRoY+fdTOepIx/MZnd7xqFntyDN81x2fdclkq6yAeIK+EStOtgbtuw+AeyMN5/38y1put0PUk3pdy+l21yPS7D1BgIvVFfPa3VATP2Z+1NhOqTiFFakwDC687o/TlSfGL3xXBGUAHDnSYBBBnOVmC9/zcri/ZwYTwCMoRjBDA41jBi/GlE+6gUyDVmHD+VKcBu70ebzP+z760Y+6nPsCXvtC/b2HMEw02Nxj2ntj8lu4cQdhyPpyvjPxI4D391uFCWMcBqKHtC/kXij+Q/Dfgn6cPdu9kj60xaz1Q9dbRcvN3tUuAQAE2GjYeKBEkA6DXQAA5hUBAzP5urCxop2vC3spNky3uoZLbMqtQQvv6WGNFOy0AQiKtH/EJ8st2cpIphhoYeu4v/78CqtuvNWqWxdYxXi+lYAZn30GoqVZ47vv4xTSzIOrqNjt33AC4mqYK7JrrKb5JvvK/97u4yPBNBlcFEnL0x5CSpsAAKG0CYUffKwIaWCBXw64pOMWAlS8x3HTpk0uBwCQBoYIjpdcckmfZ19OBe8v7mAAeLQlU47psgTAR48e/YI0++NYBhGAkDWGvRSnv1G8jsfCsub4vve9L5FwcCiWEd8rff78889bU1NTLv194dgLgZG98DfXH6cVhDSnywSuqanx4yGHHJKTcV9IAI4WEX6AXhvFjC0yi/JnFz/sNuzSFib2CLzbV6vSw2hrgLS08bb1wZSCeQXwngCIAxJsCKF7AoXKziVWmZlph7RMsjulGbqjW/63lEs3xwkBEpH/WCmX3VzeyWs+vzE4F6/gPsRO8GzcQJzn9SknXfmUVYy43DdarmxH256nbwJAC8BZgVC9qYrOtQ7cOfBOOISF74sZpZJNHMZcYLffb+5mGgRhPfOwSURerqGj9I+Zkfs0CHBMg0m6wuxLBYN5T3xXfD79bDy/6667Eiko877ueVHG173udf1qly/F/cUdLA087RoZ5QTAsYEXplnIhWVIWcewvYFTIRMv5q+/96Wv0cBjgzhYlP79xHdTrplMpk/a/TFyI3OUn2M839dGDA2+MP/x2XR5cI6/eKR9+b4C8KAFE9W9UfwkDFTdLy38jV2TrbrpNt8D0WdntkgrG48vuLRwNkCWlu3sNlTAAWBPNPPsurCqYdcKxZmtZy+2d/y/qfaUkmCQjR543PegD+te0PAACXabf6HrYSLmQU3IHxajUt4ofH5oOFi7n3z4JpzB+OmHMuB+4pXhL9B1b9CIqeor7zWrPWaSDWtbYqUZQFsA7gPPCYAz4zIF2CWs9e2mFIE9x6SHVa6GuKxjplU0X2ef/969bpbhp4+iL1VOf165hjUNQBMmTMj94GOlGEqOaQBCAHiUJc7QTHtLoOFOnTq1j1yc93cdwwqPaR43bpwDTWFF3lfgjtQfgPNeGojCNF8NTjcEH/nIR3I9hZebz71RuucRywITxb6YkIaa+e7phiBq4PtKJb5GdwIWvqlKQmQTL4b/PetxG9ZwuVU0zbOaro0+27KkabmVH8vUeWziAgQ4NwgmABdXMDMT0wouiBnMKgKUrhlWMvYc+68zHrVn9ftn7M0xQOmwiY0LkRMkzCzMA3j+dpoPdsrlgz8Oyir5BJwJ4qfHt6AEAPtduwCOcD+MCKuV1Tm4+odnBXAfmW21Dbe6N1Alm1ID3l2LwvcBvOP3igDOOdp4ZoWe6bYyHVk61nfmb59qdc2n2/w71aDr/Wz8kUs31/IOLaUrMefYwF8M9IaCYzp4oRTKEykNknFwbF80tKiBpfMUzwHY/myh+wNsEcQ48jwNEA1ElOPV5HTeP/jBD7qcaa15IBTznf4+5B/Poebm5hfI8kpzzHvU0pnw83KoJFRGTnuBB+cIGtir733GrOGdF9mwrDToRlX2jCr7xI0CZml2uBDS5Y6DYK6BCywEGmh02Fd9IHPCaqs8boOeWe7rrNSPutg31mV7r/Cd+JH25kCKrcf2OCSB6qHgERG54NzP9+X/jg88Iv9JPtBo++RNTFvGtPWYd5/Czj2e86LZ5f7ezyn8i9++02pGXq9vpZ5R0xIrYyyiC/OJ2E1e4Vv594oAnlljZeM3+UCn+4hLA6879i4raVhm1c3X2v/7/mLf/JmvsbMnaPqeeOL54rIMIaU1XCoeAM4PHuBLdz+Hmqlcv/3tb12OCIIRZCI4cCRs/vz5fZ57KS5MJ56/FIDH44tRlK3QLMF799UGPtTMd4z5ZpVHCLnToDtQiu+KZUZ5HAgaeGzkY/6ZPwDxG4uNz4uRAFx/PU84EO4UHOwQM91dmRSjeZ1++aNWcfRkqwEY2KGFwbA2uthsghyBWoznSWo5UrevSqvD+6GkRQCh56ub11r16On2F63n2fLfBGAAhLbuVMoqXDaBCDMK8VDREdnEHBA1J24EkoOdEhAkX3yBmMdc9sSANj+/yLnC0JHvwwoTv7hwu1UfcbEdzsBkw+1Wexw9pAX6HmIaVWzaSWMbAByNXI2rwLsko2/K5CvWPeE7Ni2zWjXQr8lMtrXYviUDSfbu2aZkw36XOfnCx3hFiMrHTMn0D3+oOW2rjIOYL0VUPAZb025jL8Zp0E6fv5QJZV8AfG9xnnnmmZc9iDcUnM4vPNh+4IXEu+H9GcQcKk7/TqIXyr58Wyg3kSfAB1v/wgmgKJzp2Axojv/wDKtummmlrAvNQkht3VbdxdR5NjsWWPtAZrSFY0rRUd3zCBjYz5kUUi4gf814dddHX29/2XWu3ScNH6MAq9uRLuAAUKCV75Em7rKJyU84RWAAnqc4cn3wEnnysnZOeXaQrcgiPPR3Ks/BU1+loPaNDfYZT7hicZhteWjLMqtpwVOIhlY9pA5s3/oW3phGzg9S+lZqnEvrduBmIbLO2626Y5FVqpf0/VMfTa06SFnrm0gGNmQOguum3xs6ilpI1MSZjhx/7FT+oeaYFowJJcpDBUufR4paOAtrpZ/t733xOt2TSIfFQUze31+F3tdKXgiIyIgGvi8TeV4JjnnHFo4fOOUay3YwKZYD7yb/uBH2J88ryYXfnUFMfuvIWPjd+qMA4PTT3acXeIgQwQ+EP4JKxblhoVnFqDPV1Z4d/MKlsVW0h1mXaOFhUk8C4O4LriM21+w6q+i4w7V0XwALzT27yCqyS6y25UZrfd9Fbrtl4gnLnm7fCTAHcO713d2DDBwCAXUB4AO/dCYPVCJPlHooecA7NTDo30XMzT3qsgOcyi9fh+9BD2mL+KplZlVNp9rwtgUCb5V1VgCNJg2A4y7YtkHfZoOXv38nANwnWi1RPAE8SwcTnynzeKq0LbO61put5d2X2ZMqXsdNL3xO+C6Uf8oW/wpTrHTpH/1QcwTYaEIppAg46S4/55/97Gdz74gVNi17+jzGi0yarOAH0EQALwTsfQFwQCBymnjv61//+hek+2oy5fDXf/3XLh952xcA21eKDUI8Qvs7lX4wubAnSRm8nHynAJwfAyCCDTxoO15xdX+rtD3soJ/5z/lW1XijtOiVVjd+rZU0JxsCYCpxmyrgjdcD2h+anwC8FXt5MviZXWZlulfWudgBprx1odU03GAf/OIK+600cbwo+E3u3qEEsRskv8/kkBACI98fF4AD3MEvPgCk3yRr7p0isOxlCaltyvkeNy5xNWO1WW3mDKtun2FlzeoZtQigcRtsm2+l41daaZe0wOxdanTvUlmHxalyAO5jFYuslmn1alBLJgjMJ4qb51r1Mefb1bf22HbaT8mxc6dkivLs0on+s3jWK+XHn/b4+MpXvuJaGoNdVHb8hoeSscmSDiaRjRs35gAggmJ/IBorIFr4u9/9bnvPe96Tex9rfXDNMYa9//3v92vS4sg155/+9Kdzed8XsH45xCDeP/7jP+ZkeLWYfPI9KRP4m9/8Zh+QHShRbun3xUYWG/jnP//5fmV6JTn+Dsj7hz/8Yf9dx9/PvgB5AuBi6iX+xIIHbOExjG4yB2ytvxGK10kLP4z9ERvmWQUamwN35KDZBQ6DZiWZ9VbecafvdF8h0C/DpVDAzUp4zOys5pmjL7f3/b/Z9geh0laVNb9V96QjYdiFSSh3HTXC1L2DkAJwk4c0i2LeUYH3KJ9uVupxezSN6U2rzF438VSrzN7oXiOVndKyu1h4jLJV+aN9Z1YLvO9wTgO4N7SMUwjAy1qJKwAHvDtnqYG+zj71tTW2lcEJpZVM8AzMN0kYmXdKriD70NHegGswK/mLUWH66evCexEc0uF7A/k0cT/dMKSPaa2+kF7qvZGIx/v2BRBeaYoyxbxQDvuar5dD6TI+kCidV86jqZDzfSmHPgAeTniBfjQxTEwlZXAREL/oRrPKI8+2uuwCN6M4UHSuSLS9FVY5QeCenW1VxwokfFErBsywjycgzwQfrpOFsdgYoqp1rlWNu8be+tl5dteTZpuVjhd1r2Sh0BMZ+daItBMtUAF7JFO4ebASsoOGlLl6P/x4dcZ3Y8VGL4RdioOv904BuMIxm1y/xGxYyzlW1jLVN9VwUI6ugW7bpvEMYF3Roe/SssIqdF6JH39WoM6sWnpI6g1VT9R3ktZdcdwqq2ifboeMO8V++1hIkvT59sEfPynnJBzRoqmtSEUq0qtDqUHM5OgqlzgVvm3HVp0ygBZs1R/94lyrb7rBqjtWJkCtbnurtL8sNu8lVjVR4JBZJI0w0faiXdwBnL022VBAYW5qYUOBpW4TrxYgNX3gSlt5X9D46cK7HD3IpKOYcTPAA+gYau1v6Eny00hJte1xm7LKejsaiE5gsger4PkkaN9nXfWcvab5bCtrusUBOW++SsragTth9W4Yd2DtGsYrKqWhu5auhhavIF/fRuVeM0HX426z8tEX2qW3mj29VclSyJIBM0k0qyFSlInzJEqRilSkV4nCYlaROE8qaAxPFC5ph1ukle10z5QHnzP789aLrbJphpW2LgqmkXYBc6u66p0CZ8AEzwY0cLTBpLseZmky2LnRPVMccHxhLDxb9J72eTa8fYYNbzrbbu4Oa5N7+mjhAbW9WxEhZYc014MbQCho5aYnmEeclKHdsWOhcxaMAtof2W72w0lPWP2Yy6xejSPT5CvaAHBAm8WnEhagu2unekZx39Ia31EnceXs1L2uNd5jKu3St8qssBrFGTZumn3265vc44jkQ7nSTOZK248efnAXepGK9EdDLwrgXOILvt1nj4RBQ8wYuJZdv8isYsS5Nqx9ru+fWdbGlGzWP8FcstHKOpi4gxbIoGYYMHON22cDrnMAd7CZgOlFwOKr5C3zKft12VutctSv7JQrn7VnSF8p43WBQLulitKd3yyUywPNwU/kih4F4xB+rTJ2TxOd36uW7DPfXm9lo9VoNqtn07xOvMaq2wXCroED3mH1QAfvBMDDgOYSq2BtGrRuX5RMjShgjsmlKeyedEh2hh3VNsUeUzpb1Y4gwU41KmGTZEA7cDClhPte8H8shV+kIh2kVJKvhwlyp0atqKho3D108/F7wBPCr82eUUX/+YXPWfXIyTYsu9hqHBgwpQgYOpgcIpBp3xCAxAc1MZeggYfuftAWBdpM93Y7rcAHV7bGeVY/odvK2QJs3CX2qX9fY/c8rW69hAGw0VMxgXO+tSdMsT9YCdnpXOxIQBNtd49t1t/Nnj96IHM3mL3xuCuttOkGle8CqzqWns1SXXdbRUvYRCOYSxSGa2AC5DDljcZdwgxL3D7xHKK3g5mrY63V6TscmplrpW/4ha2+W3IkjQa9HOYEYDYLTQiDlcnvITkmX0LM76ZIRSrSq0ElATggKiQcKiTh6Xt7duP7IC08qeRU7ed0/pmvrbaqkZeoGz47TPKZKM0bbVzgzYAZk3yY7BMBJdjD83ZaBthKOnlmja+Qx+SgkqbFApj1VpFdZuUN19hfHne+Xbtkjz2l9NDGaVTcuyoId/CS5HfrEEddblPGAG4GcSnt7532G6s85hwb3rU4ePz4HqR4mSyz2vHr1VtZ6/73aOEBtBlPoJEkHuYrNZI+a5Yy5qjy1reoGX+7VbWvChOz/vIUu3x66FUhgw+eernyO+CCnpcKW2HY5uPvItwrAniRivRqUgmQHQYDVRndTyzUX84wVfTu2eFLlXoUr6vBLsoRsHl0q1nLeyZbReP1QdvDro2mNxG7+O2+CzrsGyA7gCcgnqxiyKCaa4YsosQMwubVVi0NvrQFt7fbfef7iuw0q2w82z7xjcV2vzoBvqhSxA8Hm4OYJP+unXvc2YQ2iQXEZqwyO/6Tt1pd0xXeE6kFvKU140dfcazKiMXBWBaWCVXR+ySCdtLDcaacAfTOFXoueAkxI9YbyVEzrbrxMvvOr+9wzxbWU8E85eUpdkuOn+tbOyfhydF7akUAL1KRXlVKNHAqIaAMh/pJODbPoH2pohJFHBaaYnbY8x5vs6Ksf8js8LaLrDQzU+ANaKibL5BghbvKzDpn7LIO3gxkJgDuszcduAPj8lbRKqBpEni36z7ubmiOAq/y7Bwblr3a/iL7a7voqqeNJcz3uHFcnAMVcY4SgZ1Ffe6lKR0vFX+vtI9x95JeWlQYWzcmqW3KxwNSu7/+3xutfswkget0K88sDRtitKhnw87wALm7ZnZb2fEqG8xSOcCm3OF4Laac+R54CfmOPCusRr2cyub5VpeZah/66nLX9Gk4KMZeXytWwvjErnAa8qGTPkLHc34fXBSpSEV6Ncht4IFijQ0U6moME+cict0X7Nkn8dbbzYY3n2uVLbN80k5d1yYrb77dato2hrU5BB6lx2Lv7ha4rwxbfDV3J94oYTYnJpXclO+oUXYqLsCVWWZ1bcvssOxMq3zzWfaWj9xqN8wS+EgMtEW6/lE7ZG/P0KPYKUUxASWF57VKgvyPOImbyxOscN3fwySm3HofxA3x/Z0OdpwHzt3PvT85il2u5HJXMgiLBw1vwDXwkefNTp+802qPPMmqRlxtw1qXWxU+2xmBLyAcOQK1N4TzxAsc2BksrujaEO5LS/f76rl4jwhtm2faVrvXSr3u146+0sZ/+Fp7Qtlm+YJETBFCJ5TInDsWkoen4hepSEV6xcm3VNt/wsSy0yHveVXo6+YLxMee5+tR1wEq+IW3CJQ7pVXT3e8USE8QiLdII2xeZtV4oAA6LHoVAbwteFTkzC24GQq82PWehqCqZaXVZ5ZY9djpVnnUJBv/3nNt1mKzZ4SGgCGAxAJc4PNuX0uFCyE3gAODOQ7ekF+IBcLMQhUQB/AnrC+FmWzxHsfAYeAxFT+mQZKpxZ5oO3hii/7QcaDRe2SL2c/Pe8jekD3DSt50jh2amW/DGQ9oEOgysMsGDDnw1jnmEspKDVtpxyIxk6mWBBMUvZhmAf949XbclKVya1kcwtUoMlOzomWhDWu82o7725vcFIUs7t1TpCIV6aCkAQN4z56tAszdPunmGfXFr51j9pqmSVbeMC1o2T6IhgaNL7LOG1c6mLh5xO3iEaDQLhmMSwO47k/EPi4wkhZZPhG7ebdPIDpEQFXTssBqMzdbyZGT7Oh3XG7nTDN7QOj4nEDJNUvxzu2CTgAV9mnpLrjt2s2yUHscWPfGAO4OgXBhGA0EjN6+XSEw2jR47e+P7LGlaUvbZm117MzP6yUbfmv2f6c8b68bfa7VjbvSKjNq8MYv9wk3vvSubyC91CqOB8BVDsq7u122hoWpAnNP5TaBcl3i5UIjWIkrp8oY01Pl8RtV/moImleoYVhvw1um2YjjT7H1jwTfEmROiqNIRSrSQUgDBvDoIwzt0GGzAOrSmbutvvkcq2yfpS48GuAqq5qwyX3FK5nIg1aO9o1t16faw4AW4B1mZgYAB9wBKjGmgAmKgw29WZplY3diL19hlYpb2TrDSkacZX/Wdob9xy/uspndQSsHv7erYdklLEUZdw8WnQOtcA6YFc5AIi6K6fDcfTH3CsPJfZ93EYd3iH11RYUBlg9uVg9lntnHvrLIho+YZMNHXmfDGuZbNZ4hrJkOaJO/NuVtItdoz/O9HGjU4hZ1gLf728clCbooo+VWcawaOvVqKGP3yWeQk1mYAvLS5oVW33iTtb//Rl/fmwYO8N7RG/bRLFKRinRw0gABXACWLCvqKwiKAIanBYSXLTArG/Vzq20TCDVg8xYIM5HEVyQU6Ej79s0EWpnBudHNJ/gxl3fMc9OA28Ddw0Ja5IQ7ddSzLLwEuE3UOVpp13qrHB+eZVGmyrZ5VtVykzTzq6xUINn64VvsO6c9Y7NuDwD6lFAWMGXVQ5YE2CpEz1lTColwsU8p3wv5YjOpeLvETHzCPPKkiuX+582umGX2xR/cY6/Jnmslx5xvlc2s5jjTqjqWqVGjcVLDBHj7GuqAt4D3WDVg45daGUsSJADu5QPY09DF/S3dNZCGTQ1Zp47ZpdK6AfSFOl+g999u5U1LrbbhBuv44OW27g9qUCQbjQ1ih7MiFalIBysNGMAjgME7d253VzQg/WldXy0QHz72HN+OraZ1WQCiCQLgdgEV2jW72yfLzTpASfMub1/kCzS5LRwzgbROZwFU6bG6du1UQO7+zgLyJmmZaPZd69z+W4JWKy29XnF8vZCGa6306LPtTRMn2yf/tdtOufwZm7Pe7HfPSEMXiOP/HE0iMLvlpzl9b7vwLh3m12JW7ntKLcM9D5vNWG72o7PutXd8eqod1jzJSo46yw5pv1WgfZt6H2q8OlaqgRIAs58oHiUAL9do3/Q8mK3KQmFMfmJiFA1ZAuBhADNhB31Y2jZgnlGDyC487IiUnevT5yuab7PhTdfYuz871zY+GMCblWEx5fsArdv0i1SkIh2sNDAAB7gBs+27pYnvDiYEXbsZIQG4uSvM/iJ7knfhS6UNVjBlvhUAZ+VCAU8OoPA+WeMbEjgzCCqubF/jvssOenhYZBZ5I1B5HM92C7TXBy+XBrT31T7hha3eKnSvNLtY71xsdR1Lrb5VwN4sQB99lZUceb4d1nK5dX14tp3wnbvs+z//vZ11yXa7aZ7Zsk1m635vtuF+s/X3mW18IBzRXjfoCC/baHbNrWanXLzVvvajP9hHvrbGGt9zk/J4vpWMvMAnH1W3zlSPYIFvXsF6JKXSjgFvdiViZcDyzCqrbl8b8ul5J3943Kz1vLJeSfCrRwvnCMCn2LVwei1qxPBEIQ4NWEZpTNhk1ezOM+oS++iXpvtgqQ/u0j3iI4Hb+j6JGl6kIhXpIKWBa+AAgoAALPC1/sW+FCkAIUZT3SQwbHvfDVbbdL2VZeZ61959k9Ewk2n2roG3rrPy7EbxBvdg8Z3tBWqsqIdGDjj7wKgDORtDJMCmeJWYEfqYaKSZC9yYTFQmTR+ubF1tNWoQKrNqPFqWWl3LfBs29jo7ZOwlVj/qQqs95hzxWQo70w5tPNte03KmDRt3qh8PbznHho87S/cnebz6Uedb7ZjJVjbuSoHxzVbdNkdAvMRX/XMfdkw/GWnHeJUInMsm6LxVvQb3ClnpDRMgzuYY1W3kdZ0PQJa1KR8Z5SmtcTto02AJoN2sxLUaPfVCfJZrVswqg2ocStvX672LrfSoi+xf/vf3bu/ObYvG0VvZ5DxZd6VIRSrSwUkDHsSMDD44RaBIGEDHOv6YtL+Pf3WeVR9zudULPFk+1gcr2xYHW6/AHK2TNVRKMpsEQncInATmAu6wql6yUFMykOfmFcAM84GzQM3BDo01TCuPq/GFlflCWBggpdFgS7FFAs1F0pYX5LlNMuZ4TsKzUxzD5giE51hp9Mf2d2LWAXwlD2AbB2eRCxu3r4HOMWE06GRwkkbLp8Xrmt6IgzfMu2jMuu5Ug7TJSvCtZ/2YloVukqExqpEmX55R70Pad700/ZI3nWmnXP6c79qDTb7PN/EPxQmtbGxpi1SkIh2MNAgAngYCcQQMB4pwYJEkQPzJXWY/OnOrlfzFWXZo660CwXlW1anuf2ZR2KlHIMs6KqWddwq0BFaAtWuaaQAX0LmWHsAuAGQCks56TwLiAcjDMc8COOzM2NG5joCbZtdwUyC6V07SibNLYQft9HuS8DRw4zkCY8NWPAftBLjzg5Ww7qvX4Oust/BOafNo5wLt+mNXq1ex2Mobl1t1S7dVN86zw1putrqjT7W568JG1Lgt+mfgD5/HLzjBawguAniRinQw08BNKDngjsDAECZrR4fNkdnjHpigs+6Dm4oyo9ts2Mhf2iFN11ttKwtXCZyaF1vt8QJtBuWaBHLj77CyCXckwKhrgNzNLABZXlMNS6emBvki+OY08xQnGnEASrEDZ/SrTjTgCKLecIQGIHCSfu45ZEhMGv0w8UJaBXJxP5pDOHr+aARCzyD2EkiP+EyCKp/AQK+eza6y6uNVJvjFZ5a7uYblYA9tm291o861v/7U9XbfU2ZbVMapPTACbueI7xQb3SKAF6lIBzMNHMBzKAFiAAhhrRQ2AOgRfDNt3E2uisMiVIyj4cp3zyNmn/zqSis9+lw7tGue1bCx7th57rdcgimFwTkWcMKendNu0xxAmF3xMSMwGOgDgQ6UPA8LJCM7YIqTNVjynALvtBa8jwAezB9iD4vPB44y5p9hga48exwaJ+8RJACeA3EAXPnEZp7pDqsKorErPgOX7iIo4C5vuM5KjviVnTx5s08SArj9O/SqCd2Jl3o0e8dFyIrAXaQi/bHQwAAcdAAHHDQICBSml29JmHMBiOIAJAHixQpkgO3cqVut5pif2mFNU+3Q1uVWLcDyGYnjF1rJcQLwrmieiGAHqGP+CCDOQGelNFMf8BSAw3mtl+cSdmCHBYQRzJ0JS8XPxUtzDE/HA8xDutFrJiwDAPAm4MszUSMH7AXa7lmjfFYyBb4NsI5xw/vyjUfynk41cuP1Hny8Jypv2cVW0qIGr22hlY6ZYi0fnmzL7wtluY3W0b8HAB7OGYMIkM1mDDSulL5C+ChwkYpUpIOWBk8Dj5S7DqaUXtYjEREEgLO7j2uEib/4Zt3Y9JDZ352w0mpHnGPDmm8SiM+2svbZAl6BuA/2CcD2AuBuQkm07zSAp8EwACqcgKozQM6R92MLj/f7Am+Oc89xP/9O0siZcRJtve/7wnNRO3dvmralwWMlDeCeTugF+DPe8OieryaI/3i3NP0FdkjnXKttvtLqx51j/3XGY/a4yvApFShl6cXuM4qwoXCuMAV6eTuAs8tOCsAB+SIVqUgHLQ0IwAMoh9X1fEGnCApB5QvIobBegXaIK06iBXu5LvQfV8PnFf/q2bts1NvPs+qGKb7kKdPu0VwDgKaBk3MALgE5Z8ISsIxmC+e8Rpvm/LsiJ+/McQTsQk7F8fTTrPcIvMOga6EHTEz3hfH96OYdpscnU+QxHSWNF5sRV2eXW824m636qDPs705caBv+EGZ8Up49CR57GftYRLjoZT4/gf59Chbeig8UqUhFOmhpgAAOeKPZJcAAIIAPEcBhrhXuEM8xAY09vWiCAnEeExOVnWge0/lPLn7ODs9calVjbrL6DO59aKuAoUAQuzFACgCmPTu4fgHYpkAcTVnPpzkP5DwbuTDshe/M3XMZxO5RklzrWbRwB29mlIr72LT9eRoksT8vAHcvFsIA741iAbiDu/LdOd/Kmm6yymMm21s+PtduXmy+imCwdYcipAx3SeumjGkkd6qQk2IWETF8CL5RLpyTfKQiFalIByEN2IQSQAGQSCgCQ5r7peQZ3ScKwAOk+zolYqZ+//CUe+11DafbYU1X2/Dm2VYL6PqqhuLjVgs4u3WuY9s6K/PBSp0nm0k4M12dsGQlxKqujYYdmm3cmNiD6cPfxTOAaU4jXh4mAYl9BmgEbu8JwMm1A7CecVY6nj73AGoW6sLcwwAl71ktMN9glZ2b1BittTKmvmPr99UEdWzVNV43LWGws0phta23WvmYc6zlQ1fYuVO32NNJ+TBhiuLbvWPnC8q44DKh1PcpUpGK9EdDA7eBD5Aci/QHXZ5VDVkhb3tv2K7teWmXv3/c7L9+db+9IXuhlYy40Ia1z5ZWulDguMjBj40M3MyCvzTAyWxHFr0CjAWcgHMF+3Ryv2GZ7/pTPWGDgzezNH1ZW9jXFRHQdnYHTjxPHOClvfvzaQB3mzygn5hAiMMqgK0w79Q1DQwbWLgHiWRs0TMs9drcbez3WY0PfMsSq3krboJqNDJLrb5zmVU1TbOasRdZy/uvsQtv2WMPCLVp1CiPYJXaZbu2KdA9fxRQpCIV6U+SXnUAZ6MEaPduIRFgxAFc0pGOPxOAmFG44RGzX17yhLV+6EarHnWRbxpR3rjAp5H7rusC24rxq8OEIDRf14DFrBPCtPpOadzs7OOgLK3Y7wH2AtsIug7CAHZ4JmjnesYHGBN2DRvwBvSJu9jf5RtOdGyy8o471TBIk2YKPVo5DYrbs5VGl3oK48UszNW+NOz3qR6ET6dvWmR1DdNs2Jjz7X2fn2mXz9zsg5OMDdCYAdxufoI5+DT4YBopUpGK9KdJrzqA72ZbdgjQjngkZgAOuy5bkGFawXccIH9IiucVM80+9qU1dnjjFPfIqG672Wrbb7PK7BzfdaamY6XVduFrzTrkAl2FlWQXhl3zWQlRwFk2AQAGnMNAafQSCVp5nvsAeATvaAOn0ZiwwsoxoWCOada9ZtITWGd5To0GmwmjjTP5Btv7eMwp6j2wNVzrLQLuqVZ25EX2ps5r7MT/edDmrFY+lX/cLEPJYORWCdCqUTYJgNNj2e3buhWpSEX6U6UDwoTixAkAlQLxCFg+yKkjzMJM8BbxxvvMfnHhA3bcx66xqiN+YXWjL7U/yyy2ylFLrfSYFQL1O3252Zpj11jlsZg6BOTj0YgFrg7Ym6wss14ctmsLi15Jq24VyAp8AzMIGjl6tAR3QXcZZE0XVhps7bZKAXV1xxoxO+N0+8ArO8hXdqzwXYSqdF2Vuc0qmm5Q7+FSG9Z8pn36Xxfa9XP22H1qndhgGBs3sLx9R6+vNZXbuDl2R7jpZUTB6FikIhXpT5YOCADfyY7EkQiABVo9bKXjOyoIrR3NiCCdVADm7nO6xpXu8W1mK+8yO+XC7fbXn1xmrxt7pdUceZXVjZlmNU3ScjPTrSIrbmNN7sUOtgB3lQC+IsPKh+v6TMbhfjSj5IFc4J4MbLLnJKAcOPFuyS7zVQCrsoutNjPfaltmiaf57u+HtU+1mrGXWMmbTrE3tF9of/eNtTblNrM7Hw8NEeuJbyW/ytuOPUx+Uoa4Ir9kPXHYSTdq5tvZKzApkyIVqUh/evSqAjjeKzulYrKjZPAlB5xTrm4B0oRVm505DzvC61T4BbYD4r51WcJsbHz/k2bXz+617/z8Thv//ivttQ1nWMURk6x+3HVW2zTL7c01GYFw8+1W3bLOKjNiB/AVvo44tumyzqUCarT2wGFAU8DP8ras263ngycLy9WuVEPQrYZiidU1z7G6hqlWO+piqxtxih06+sf2vs/fYCdf/LAtWWf2yDOSF7lpj8S+ab6OIdNMfd+mv9tsyy6OypPuxds9PT3Kc4LmoPqeiOpFKlKR/hTpVQfw3QIjAIt1U1j4CrCCd+zaqfssh4XdgBmEGBcAL4WBfuAW7MAXLsL7EhOEeIvuYU/+vQCdPTJPnmL2/751v7W+d4YNH32ulR15llWMuNTKjrnKykdfaWVjdGy4zsobb7Dy5mni6QL2WQJnccsMXd9qFY03W/m4G61srOKNvdZKRl1hJUddKD7PXpu9zN7yiQX2jZ89apfPMFtyh9mzEug58Va1RSztyuCsi8tWdMxSZdo73Yld271xIs/41bOKDPmIeSFfcPKwWGWyB02d6yIVqUh/ivQqm1AA3bApcpwlGDgPWDDXcB+KgeBXZBFBQW8PwAfsMwCK/u5HxUNLhx9+zmz+BrNr5plddpvZOTeYffvUp+27Z/TYP//gGfv41x8SPyZ+xD7+L/fZN36+1b518nP204t22tlTzS6dZTZjhdmKu80eF9KyhCvufqRDuqSPHAA3PYWYlyAh4EtMjgCySDe5D+fzHxqlFzIQX9TAi1SkP10y+/8BCOIvaC8z1McAAAAASUVORK5CYII=';

									doc.pageMargins = [
										5, 60, 5,
										40]; // //
									// [left,
									// top,
									// right,
									// bottom]
									doc.defaultStyle.fontSize = 7;
									doc.defaultStyle.alignment = 'center';
									doc.styles.tableHeader.alignment = 'center';
									doc.styles.tableHeader.fontSize = 8;
									doc.content[0].layout = objLayout;

									// For equal column
									// size
									doc.content[0].table.widths = [
										"7%", "7%",
										"7%", "7%",
										"7%", "7%", "7%", "7%", "7%", "7%"];

									var date1 = new Date();
									date1 = ("00" + (date1
										.getMonth() + 1))
										.slice(-2)
										+ "/"
										+ ("00" + date1
											.getDate())
											.slice(-2)
										+ "/"
										+ date1
											.getFullYear();
									var date = new Date();
									var date = ("00" + date
										.getHours())
										.slice(-2)
										+ ":"
										+ ("00" + date
											.getMinutes())
											.slice(-2)
										+ ":"
										+ ("00" + date
											.getSeconds())
											.slice(-2);

									doc['header'] = (function() {

										return {
											columns: [

												{
													alignment: 'left',
													image: veloxlogo,
													width: 55
												},

												{
													alignment: 'centre',
													bold: true,
													text: '',
													color: '#3a3c3e',
													fontSize: 12,
													width: 600,
													margin: [
														250,
														0,
														0,
														0],
												},

												{
													alignment: 'right',
													fontSize: 10,
													color: '#3a3c3e',
													text: 'Generated by VELOX '
														+ '\n'
														+ '\n'
														+ date1
														+ '  '
														+ date,
												}],
											margin: [
												20,
												8]

										}
									});

									doc['footer'] = (function(
										page, pages) {
										return {
											columns: [

												{
													alignment: 'left',
													text: 'Velox Solution Pvt. Ltd.',
													fontSize: 10,
													color: '#3a3c3e',
													margin: [
														-14,
														0]
												},

												{
													alignment: 'right',
													color: '#3a3c3e',
													text: [
														' ',
														{
															text: page
																.toString()
														},
														' / ',
														{
															text: pages
																.toString()
														}]
												}],
											margin: [
												20,
												3]
										}
									});
									var objLayout = {};
									objLayout['hLineWidth'] = function(
										i) {
										return .5;
									};
									objLayout['vLineWidth'] = function(
										i) {
										return .5;
									};
									objLayout['hLineColor'] = function(
										i) {
										return '#aaa';
									};
									objLayout['vLineColor'] = function(
										i) {
										return '#aaa';
									};
									objLayout['paddingLeft'] = function(
										i) {
										return 4;
									};
									objLayout['paddingRight'] = function(
										i) {
										return 4;
									};
									doc.content[0].layout = objLayout;
								},
								exportOptions: {

									// columns:
									// ':not(.no-print)',
									columns: [1, 2, 3, 4, 5, 6, 7, 8, 9],
									search: 'applied',
									order: 'applied'
								}
							}, {

								extend: 'colvis'

							}],
						select: true

					});

				$('#Rulelisting tbody').off('click',
					'td.details-control');
				$('#Rulelisting tbody')
					.on(
						'click',
						'td.details-control',
						function() {							//											 alert('ok')

							var tr = $(this).closest('tr');

							// alert(JSON.stringify(tr))
							var row = table.row(tr);
							// alert(row)
							if (row.child.isShown()) {
								tr.next('tr').removeClass(
									'details-row');
								row.child.hide();
								tr.removeClass('shown');
							} else {
								// alert('data')
								row.child(
									format(row.data(), row
										.index()))
									.show();
								// Document.getElementById("preidexpand"+row.index()+""
								// ).innerHTML=tempputhere;
								document
									.getElementById("preidexpand"
										+ row.index()
										+ "").innerHTML = tempputhere;
								document
									.getElementById("preidexpand"
										+ row.index()
										+ "").style.color = "#fff";
								document
									.getElementById("preidexpand"
										+ row.index()
										+ "").style.background = "#00000061";

								tr.next('tr').addClass(
									'details-row');
								tr.addClass('shown');
							}

						});

				// $('#loaderrrrlist').hide();
				table.buttons().container().appendTo(
					'#Rulelisting1_wrapper .col-sm-6:eq(0)');
				table.on("click", "td.Rule", function(e) {
					// alert("hi");
				});

			});

}


$(document).ready(function() {

	var modal = document.getElementById('modal-viewAssign');
	var searchButton = document.getElementById('searchbtn');
	var currentOccurrences = [];
	var currentOccurrenceIndex = 0;

	searchButton.onclick = function() {
		var searchText = document.getElementById('searching').value.trim();
		clearPreviousHighlight(); // Clear previous highlighting before applying a
		// new search

		// Perform the search and collect occurrences
		currentOccurrences = findOccurrences(modal, searchText);

		// Highlight and scroll through occurrences
		highlightAndScroll();
		// highlightAndScrollBackward();
		document.getElementById('searching').focus();
	};

	function findOccurrences(container, searchText) {
		var regex = new RegExp(escapeRegExp(searchText), 'gi');
		var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
		var occurrences = [];

		// Collect all occurrences
		while (walker.nextNode()) {
			var node = walker.currentNode;
			var matches = node.nodeValue.match(regex);

			if (matches) {
				occurrences.push({ node: node, matches: matches[0] });
			}
		}

		return occurrences;
	}

	function escapeRegExp(text) {
		return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
	}

	function highlightAndScroll() {
		if (currentOccurrenceIndex < currentOccurrences.length) {
			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the next occurrence for the next search
			currentOccurrenceIndex++;
		} else {
			// Reset the index for the next search


			currentOccurrenceIndex = currentOccurrences.length - 1;
			highlightAndScrollBackward();

			// highlightAndScrollBackward();
		}
	}




	function highlightAndScrollBackward() {

		while (currentOccurrenceIndex >= 0 && currentOccurrenceIndex < currentOccurrences.length) {
			clearPreviousHighlight();

			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the previous occurrence for the backward search
			currentOccurrenceIndex--;

			// Exit the loop if at the beginning
			if (currentOccurrenceIndex < 0) {
				break;
			}
		}

		// Reset the index if the search is completed or at the beginning
		if (currentOccurrenceIndex < 0) {
			currentOccurrenceIndex = 0;
		}
	}



	function clearPreviousHighlight() {
		var highlightedElements = modal.querySelectorAll('.highlight');
		highlightedElements.forEach(function(element) {
			var parent = element.parentNode;
			while (element.firstChild) {
				parent.insertBefore(element.firstChild, element);
			}
			parent.removeChild(element);
		});
	}
});



function RuleDescription1(ruleName, severity, riskScore, id, reason, workflowStatus) {
	// alert("severitymmmmmm"+severity)
	// myaction(button, id, path, Sourceip, name ,ipHost, targetUserName,index1,severity);
	console.log("RuleDescription1 function called with parameters:", ruleName, severity, riskScore, id, reason, workflowStatus);
}



function myaction(button, id, path, Sourceip, name, ipHost, targetUserName, severity) {
	console.log("targetUserName:", targetUserName);
//		alert("ipHostmyaction" + ipHost);

	var select = document.getElementById("username1");
	var options = [];
	options.push(targetUserName);
	options.push(name);

	// Clear existing options in the dropdown
	select.innerHTML = '';

	for (var i = 0; i < options.length; i++) {
		var opt = options[i];

		// Check if the option already exists in the dropdown
		if (!optionExists(select, opt)) {
			var el = document.createElement("option");
			el.textContent = opt;
			el.value = opt;
			if (i === 0) {
				el.setAttribute("selected", "selected");
			}
			select.appendChild(el);
		}
	}

	// Function to check if an option already exists in the dropdown
	function optionExists(select, value) {
		var options = select.options;
		for (var i = 0; i < options.length; i++) {
			if (options[i].value === value) {
				return true; // Option already exists
			}
		}
		return false; // Option does not exist
	}


	$(document).ready(function() {
		$('#ruleAction').change(function() {
			var selectedAction = $(this).val();
			if (selectedAction === 'allow' || selectedAction === 'block' || selectedAction === 'notify') {
				$('#inputField').show();
			} else {
				$('#inputField').hide();
			}
		});
	});


	$("#APPPATH").val(path)
	$("#WLAPPPATH").val(path)
	$("#REFILE").val(path)
	$("#BlockIp").val(Sourceip)

	// $("#UnblockIP").val(Sourceip)

	// $("#username1").val(name)
	$("#usernameAC").val(name)

	// $("#inputValue").val(Action)

	$("#passuser").val()
	$("#targetuser").val(targetUserName)

	$("#EnableHostIp").val(ipHost)
//	$("#DisableHostIp").val(ipHost)
	$("#DisableNetwork").val(Sourceip)

	var conditionMet = true;
	var dropdown = document.getElementById("Action");
	dropdown.selectedIndex = 0;

	// $("#Action").val();
	// $("#Action").prepend("<option value=''>Please Select</option>");

	$("#ActionableModal11").modal("show");

	var action = $(button).closest('tr').find('td:eq(4)').text();

	// var clientip = $(button).closest('tr').find('td:eq(10)').text();

	$("#type").val(action)

	var actionDropdown = $("#Action");
	actionDropdown.empty();
	if (action === "Enumeration of Administrator Accounts") {
		// $("#Action").val("Unblock Account");
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');

		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');

		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
	    actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}


	else if (action === "Unusual Parent-Child Relationship") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');


	}

	else if (action === "Windows Network Enumeration") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');

		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');


	}

	else if (action === "Suspicious MS Office Child Process") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Start Process">Start Process</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	//	else if (action === "Whoami Process Activity") {
	//		$("#Action").val("Unblock Account");
	//	}

	else if (action === "Svchost spawning Cmd") {
		$("#Action").val("Unblock Account");
	}

	//	else if (action.trim() === "Whoami Process Activity") {
	//		$("#Action").val("Unblock Account");
	//	}

	else if (action === "Whoami Process Activity") {
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');
	}


	else if (action === "Credential Acquisition via Registry Hive Dumping") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');

		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');

		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}


	else if (action === "Multiple Alerts in Different ATT&CK Tactics on a Single Host") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Network">Disable Network</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	else if (action === "Mounting Hidden or WebDav Remote Shares") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');


	}

	else if (action === "Suspicious CertUtil Commands") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	else if (action === "Unusual Network Activity from a Windows System Binary") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Network">Disable Network</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	else if (action === "Disable Windows Firewall Rules via Netsh") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');


	}


	else if (action === "Failed logins Followed By Successful Login and a Password Change") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');


	}

	else if (action === "Multiple Failed logins Followed By Successful Login") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');


	}

	else if (action === "Multiple Failed logins") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	else if (action === "Windows Firewall State : OFF") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');

		//		actionDropdown
		//                .append('<option value="Get Hash">Get Hash</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');
		//        actionDropdown
		//               .append('<option value="Install package">Install package</option>'); 
		//        actionDropdown
		//               .append('<option value="Uninstall package">Uninstall package</option>'); 
		//        actionDropdown
		//               .append('<option value="Rename File">Rename File</option>'); 
		//        actionDropdown
		//               .append('<option value="Registry recovery">Registry recovery</option>'); 

	}

	else if (action === "Disable Windows Firewall Rules via Netsh") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');
	}


	else if (action === "Windows Service Installed via an Unusual Client") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');
	}


	else if (action === "Service Command Lateral Movement") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}


	else if (action === "Multiple Alerts Involving a User") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	else if (action === "File Creation Time Changed") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');

		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	else if (action === "Clearing Windows Event Logs") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');

		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}

	else if (action === "Mshta Making Network Connections") {
		actionDropdown
			.append('<option value="Please Select">Please Select</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');

	}


	else {
		// Add different options when the condition is not met
		actionDropdown
			.append('<option value="Please Select">Please Select </option>');
		actionDropdown
			.append('<option value="Unblock Account">Unblock Account</option>');
		actionDropdown
			.append('<option value="Unblock IP">Unblock IP</option>');
		//		actionDropdown
		//				.append('<option value="Application Blacklist">Application Blacklist</option>');
		//		actionDropdown
		//				.append('<option value="Application Whitelist">Application Whitelist</option>');
		actionDropdown
			.append('<option value="Block Account">Block Account</option>');
		actionDropdown
			.append('<option value="Block IP">Block IP</option>');
		actionDropdown
			.append('<option value="Enable Firewall">Enable Firewall</option>');
		actionDropdown
			.append('<option value="Disable Firewall">Disable Firewall</option>');
		//		actionDropdown
		//                .append('<option value="Get Hash">Get Hash</option>');
		actionDropdown
			.append('<option value="Block Port">Block Port</option>');
		actionDropdown
			.append('<option value="Allow Port">Allow Port</option>');
		actionDropdown
			.append('<option value="Start Service">Start Service</option>');
		actionDropdown
			.append('<option value="Stop Service">Stop Service</option>');
		actionDropdown
			.append('<option value="Stop Process">Stop Process</option>');
		actionDropdown
			.append('<option value="Delete File">Delete File</option>');
		actionDropdown
			.append('<option value="Reset Password">Reset Password</option>');
		actionDropdown
			.append('<option value="Service enable">Service enable</option>');
		actionDropdown
			.append('<option value="Service disable">Service disable</option>');
		actionDropdown
			.append('<option value="Block File">Block File</option>');
		actionDropdown
			.append('<option value="Unblock File">Unblock File</option>');
		actionDropdown
		.append('<option value="Isolate Endpoint">Isolate Endpoint</option>');
		actionDropdown
		.append('<option value="USB Allow">USB Allow</option>');
		actionDropdown
		.append('<option value="USB Prevent">USB Prevent</option>');
		actionDropdown
		.append('<option value="Get Remote Shell">Get Remote Shell</option>');



		// actionDropdown
		// .append('<option value="Disable Network">Disable Network</option>');

	}

	getTypeAction();
	ActionableSubmit(id, ipHost, severity);
	// $("#Action").val();
}

//function addtocase(button, id, rulename,reason) {
//
//	// alert(rulename)
//	// alert(reason)
//	$("#Addcase").modal("show");
//
//	$("#case_Name").val(rulename)
//
//	$("#sub_case_name").val(reason)
//	
//}


function addtocase(button, id) {
	//alert("id"+id)
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	window.location.href = base_url + "/Playbook/caseplaybookdata/" + id;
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
				+ $('#case_summery').val() + "&Sub_Case_Name="
				+ $('#sub_case_name').val(),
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
							+ "/admin/all_eventDashboard"
					}
				})
				// procedure();
			});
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

function ActionableSubmit(id, ipHost, severity) {
	// console.log("TargetUser:::"+selectedValue)
//		alert("severity::: " + severity + "Iddddd " + id + "ipHosttttttt " + ipHost);

	$('#submit-action')
		.click(
			function() {

//	            alert("iphost " + ipHost);

				var Action = $('#Action').val();
				var values;

				//var values1;
				if (Action === "Block Account") {

					values = $("#usernameAC").val();
				}

				if (Action === "Unblock Account") {

					values = $("#usernameAC").val();
				}

				if (Action === "Start Service") {

					values = $("#startser").val();
				}

				if (Action === "Stop Service") {

					values = $("#stopser").val();
				}

				if (Action === "Start Process") {

					values = $("#startpro").val();
				}

				if (Action === "Stop Process") {

					values = $("#stoppro").val();
				}

				if (Action === "Delete File") {

					values = $("#delfil").val();
				}

				if (Action === "Reset Password") {

					//values = $("#passuser").val();
					values = $("#Repass").val();
					// alert("Reset Password"+values)
				}

				if (Action === "Rename File") {

					// values = $("#REFILE").val();
					values = $("#RENAMEFILE").val();
				}

				if (Action === "Registry recovery") {

					values = $("#REGRECOVERY").val();
				}

				if (Action === "Get Hash") {

					values = $("#HASHPPATH").val();
				}

				if (Action === "Block File") {

					values = $("#BLOCKFILE").val();
				}

				if (Action === "Unblock File") {

					values = $("#UNBLOCKFILE").val();
				}

				if (Action === "Service enable") {

					values = $("#Serenb").val();
				}

				if (Action === "Service disable") {

					values = $("#Serdis").val();
				}

				if (Action === "Block Port") {

					values = $("#PortB").val();
				}

				if (Action === "Allow Port") {

					values = $("#PORTALLOW").val();
				}

				if (Action === "Install package") {

					values = $("#INSTALLPKG").val();
				}

				if (Action === "Uninstall package") {

					values = $("#UNINSTALLPKG").val();
				}

				if (Action === "Block Email") {

					values = $("#Email").val();
				}

				if (Action === "Block IP") {

					values = $("#BlockIp").val();
				}

				if (Action === "Unblock IP") {

					values = $("#UnblockIP").val();
				}
				
				if (Action === "Isolate Endpoint") {

					values = $("#isolatepro").val();
				}

				if (Action === "Block URL") {

					values = $("#URL").val();
				}

				if (Action === "Detonate File") {

					values = $("#dfle").val();
				}

				if (Action === "Detonate URL") {

					values = $("#Durl").val();
				}

				if (Action === "Email Address Enrichment") {

					values = $("#Addemail").val();
				}

				if (Action === "Extract Indicators From File") {

					values = $("#efle").val();
				}

				if (Action === "Application Blacklist") {

					values = $("#APPPATH").val();
				}

				if (Action === "Application Whitelist") {

					values = $("#WLAPPPATH").val();
				}

				if (Action === "Enable Firewall") {

					values = $("#EnableHostIp").val();
				}

				if (Action === "Disable Firewall") {

					values = $("#DisableHostIp").val();
				}

				if (Action === "Disable Network") {

					values = $("#DisableNetwork").val();
				}
				if (Action === "USB Allow") {

					values = $("#EnableHostIp").val();
				}
				if (Action === "USB Prevent") {

					values = $("#EnableHostIp").val();
				}
				if (Action === "Get Remote Shell") {

					values = $("#DisableNetwork").val();

					    var remoteIp = $("#sshIp").val();
					    var username = $("#sshUsername").val();
					    var password = $("#sshPassword").val();

					    if (!remoteIp || !username || !password) {
					    	swal({
			                    background: '#191c24',
			                    title: "Failed!",
			                    text: "Please enter Remote IP, Username, and Password!",
			                    type: "error",
								width: 300
							});
// alert("Please enter Remote IP, Username, and Password!");
					        return;
					    }

					    $('#headerspinner').show();

					    var l = window.location;
					    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
					    var serviceUrl = base_url + "/ssh/getRemoteShell";
                        
					    $.ajax({
					        type: 'POST',
					        url: serviceUrl,
					        data: {
					            ip: remoteIp,
					            username: username,
					            password: password
					        },
					        success: function(response) {
// alert("response: "+response);
					            $('#headerspinner').hide();
					            if (response.includes("SUCCESS")) {
					                $('#ActionableModal11').modal('hide'); // hide
																			// current
																			// modal
//					                swal({
//					                    background: '#191c24',
//					                    title: "Connected!",
//					                    text: "SSH connection established to " + remoteIp,
//										type: "success",
//										width: 300
//										
//									});

					
                                     
					                // Save SSH details for later command
									// execution
					                $("#cmdIp").val(remoteIp);
					                $("#cmdUsername").val(username);
					                $("#cmdPassword").val(password);

					                // Show modal for executing commands
					                $("#ExecuteCommandModal").modal("show");
					            } else {
					                swal({
					                    background: '#191c24',
					                    title: "Failed!",
					                    text: "Unable to connect to SSH host.",
					                    type: "error",
					                    width: 300
					                });
					                $('#ActionableModal11').modal('hide');
					                $("#ExecuteCommandModal").modal("hide");
					            }
					        },
					        error: function() {
					            $('#headerspinner').hide();
					            swal({
					                background: '#191c24',
					                title: "Error!",
					                text: "Server not reachable or request failed.",
					                type: "error",
					                width: 300
					            });
					        }
					    });
					    return;
				}

				var myObject = {};

				console.log("data:::::MMMMMM")

				var searchVal = [];
				myObject.requestType = "SOARAGENT";
				if(Action === "USB Prevent" || Action === "USB Allow"){
					alert("Inside Action"+Action)
					if(ipHost ===null || ipHost==="NA" || ipHost===""){
						alert("Inside if "+ipHost)
						myObject.ipaddress = values;
					}
					else{
						alert("Inside else "+ipHost)
						myObject.ipaddress = ipHost;
					}
					
				}else{
//					alert("Inside else Action"+Action)
				     myObject.ipaddress = ipHost;
				}
				myObject.action = Action;
				myObject.typerules = $("#type").val();
				myObject.id = id;
				myObject.actionType = "Manual";

				if ($("#passuser").val() != values && $("#passuser").val() !== "") {
					myObject.suspicious = $("#passuser").val();
				} else {
					myObject.suspicious = values;
				}
				myObject.password = $("#Repass").val();

				const date = new Date();
				const formattedDate = `${date.getDate().toString().padStart(2, '0')}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getFullYear()} ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;

				console.log(formattedDate);
				console.log("formattedDateformattedDateformattedDate" + formattedDate);

				myObject.timestamp = formattedDate;
				//console.log(myObject);
				myObject.severity = severity;

				searchVal.push(myObject);

				var myString = JSON.stringify(searchVal);

				console.log("myString: " + myString)

				var l = window.location;
				var base_url = l.protocol + "//" + l.host + "/"
					+ l.pathname.split('/')[1];
				var serviceUrl = base_url + "/Soar/RequestInsertForApproval";
				$('#headerspinner').show();

				$
					.ajax({
						type: 'GET',
						url: serviceUrl,
						//						data: "jsonString=" + myString,
						data: "jsonString=" + encodeURIComponent(myString), // ✅ Encoding added
					})
					.done(
						function(data) {
							//  alert("Raw server response:" + JSON.stringify(data));
							console.log("Raw server response:", JSON.stringify(data));

							// Make sure data is a string and check case-insensitively for 'SUCCESS'
							if (String(data).toUpperCase().includes('SUCCESS')) {
								var requerString = data.substring(data.indexOf('~') + 1).trim();
								console.log("Parsed requerString:", requerString);

								var l = window.location;
								var base_url12 = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
								var serviceUrl2 = base_url12 + "/Soar/sendRequestofServer";

								$.ajax({
									url: serviceUrl2,
									type: 'GET',
									data: { requerString: requerString },
									timeout: 10000, // 10 seconds timeout added
									success: function(data12) {
										//										 alert("Secondary server response (data12):" + data12)
										console.log("Secondary server response (data12):", data12);
										$('#headerspinner').hide();

										if (data12 === "success") {
											swal({
												background: '#191c24',
												title: "Successfully!",
												text: "Action Taken!",
												icon: "success",
												//												type: "success",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard";
												}
											});
										} else if (data12 === "clientfail") {
											swal({
												background: '#191c24',
												title: "Fail!",
												text: "Server Not Reachable",
												icon: "error",
												type: "error",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard";
												}
											});
										}
									},
									error: function(jqXHR, textStatus, errorThrown) {
										$('#headerspinner').hide();

										var l = window.location;
										if (textStatus === 'timeout') {
											swal({
												background: '#191c24',
												title: "Timeout!",
												text: "Connection to server timed out.",
												type: "error",
												icon: "error",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard";
												}
											});
										} else {
											swal({
												background: '#191c24',
												title: "Error!",
												type: "error",
												text: "Could not contact secondary server",
												icon: "error",
												width: 300,
												showCancelButton: false,
												confirmButtonClass: "btn btn-success",
												cancelButtonClass: "btn btn-danger m-l-10",
												preConfirm: function() {
													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
													window.location.href = base_url + "/admin/all_eventDashboard";
												}
											});
										}
									}

								});

							} else {
								$('#headerspinner').hide();
								swal({
									background: '#191c24',
									title: "Failed!",
									text: "Fail to Insert Data",
									icon: "error",
									type: "error",
									width: 300,
									showCancelButton: false,
									confirmButtonClass: "btn btn-success",
									cancelButtonClass: "btn btn-danger m-l-10",
									preConfirm: function() {
										var l = window.location;
										var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
										window.location.href = base_url + "/admin/all_eventDashboard";
									}
								});
							}
						}

						//						function(data) {
						//							console.log("Raw server response:", JSON.stringify(data));
						//
						//							// Make sure data is a string and check case-insensitively for 'SUCCESS'
						//							if (String(data).toUpperCase().includes('SUCCESS')) {
						//								var requerString = data.substring(data.indexOf('~') + 1).trim();
						//								console.log("Parsed requerString:", requerString);
						//
						//								var l = window.location;
						//								var base_url12 = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
						//								var serviceUrl2 = base_url12 + "/Soar/sendRequestofServer";
						//
						//								$.ajax({
						//									url: serviceUrl2,
						//									type: 'GET',
						//									data: { requerString: requerString },
						//									success: function(data12) {
						//										console.log("Secondary server response (data12):", data12);
						//										$('#headerspinner').hide();
						//
						//										if (data12 === "success") {
						//											swal({
						//												background: '#191c24',
						//												title: "Success!",
						//												text: "Action Taken!",
						//												icon: "success",
						//												width: 300,
						//												showCancelButton: false,
						//												confirmButtonClass: "btn btn-success",
						//												cancelButtonClass: "btn btn-danger m-l-10",
						//												preConfirm: function() {
						//													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
						//													window.location.href = base_url + "/dashboard/ActionReport";
						//												}
						//											});
						//										} else if (data12 === "clientfail") {
						//											swal({
						//												background: '#191c24',
						//												title: "Fail!",
						//												text: "Server Not Reachable",
						//												icon: "error",
						//												width: 300,
						//												showCancelButton: false,
						//												confirmButtonClass: "btn btn-success",
						//												cancelButtonClass: "btn btn-danger m-l-10",
						//												preConfirm: function() {
						//													var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
						//													window.location.href = base_url + "/dashboard/ActionReport";
						//												}
						//											});
						//										}
						//									},
						//									error: function() {
						//										$('#headerspinner').hide();
						//										swal({
						//											background: '#191c24',
						//											title: "Error!",
						//											text: "Could not contact secondary server",
						//											icon: "error",
						//											width: 300
						//										});
						//									}
						//								});
						//
						//							} else {
						//								$('#headerspinner').hide();
						//								swal({
						//									background: '#191c24',
						//									title: "Failed!",
						//									text: "Fail to Insert Data",
						//									icon: "error",
						//									width: 300,
						//									showCancelButton: false,
						//									confirmButtonClass: "btn btn-success",
						//									cancelButtonClass: "btn btn-danger m-l-10",
						//									preConfirm: function() {
						//										var l = window.location;
						//										var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
						//										window.location.href = base_url + "/admin/all_eventDashboard";
						//									}
						//								});
						//							}
						//						}
					);



			});


	$('#backbutton').click(function() {
		resetForm(); // Reset the form fields

		$('#headerspinner').hide();

		window.history.back();
	});


	function resetForm() {
		$('#Action').val('');

	}




}

function getTypeAction() {
	$("#actionmodal").show();
	var Action = $("#Action").val();
	if (Action === "Get Remote Shell") {
// alert("Get Remote Shell");
		$("#isolateprocess").hide();
		$("#getremoteshell").show();
		$("#username").hide();
		$("#username1").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ubip").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#acntenc").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		
		$("#sshIpdDiv").show();
		$("#sshUsernameDiv").show();
		$("#sshPasswordDiv").show();
		$("#sshIpdDiv").show();
		
		
		
    }
	if (Action === "Account Enrichment") {
		$("#username").hide();
		$("#username1").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ubip").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#acntenc").show();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Block Account") {
		$("#userSelect").hide();
		$("#username1").hide();
		$("#UBA").show();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Unblock Account") {
		$("#UBA").hide();
		$("#username1").hide();
		$("#userSelect").hide();
		$("#UBA").show()
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}


	if (Action === "Block Email") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").show();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#dip").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}


	if (Action === "Block IP") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").show();
		$("#dip").show();
		$("#ulr").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Unblock IP") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").show();
		$("#ubip").show();
		$("#ulr").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}
	
	if (Action === "Isolate Endpoint") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#isolateprocess").show();
		$("#ubip").hide();
		$("#ulr").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
	}
	

	if (Action === "Block URL") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Convert file hash to corresponding hashes") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#hfile").show();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Block URL") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#ulr").show();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Application Blacklist") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#blapppath").show();
		$("#wlapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}
	if (Action === "Application Whitelist") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#wlapppath").show();
		$("#blapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Detonate File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#ulr").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#dip").hide();
		$("#bip").hide();
		$("#dfile").show();
		$("#Ademail").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Detonate URL") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#ulr").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#durl").show();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Email Address Enrichment") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#Ademail").show();
		$("#dip").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Extract Indicators From File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#dip").hide();
		$("#bip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").show();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Enable Firewall") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").show();
		$("#hdip").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}
	
	if (Action === "USB Allow") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").show();
		$("#hdip").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Disable Firewall") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").hide();
		$("#hdip").show();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}
	if (Action === "USB Prevent") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").show();
		$("#hdip").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}
	
	

	if (Action === "Disable Network") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#ulr").hide();
		$("#email").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").show();
		$("#tuser").hide();
		$("#ubl").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Start Service") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#startprocess").hide();
		$("#stoprocess").hide();
		$("#deletefil").hide();
		$("#stopservice").hide();
		$("#startservice").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}


	if (Action === "Stop Service") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#deletefil").hide();
		$("#startservice").hide();
		$("#stopservice").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}


	if (Action === "Start Process") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#deletefil").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#stoprocess").hide();
		$("#startprocess").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}


	if (Action === "Stop Process") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#deletefil").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#startprocess").hide();
		$("#stoprocess").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Delete File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").show();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Reset Password") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").show();
		$("#serenable").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").show();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Service enable") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serenable").show();
		$("#serdisable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Service disable") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#username").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#email").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#eip").hide();
		$("#hdip").hide();

		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#serdisable").show();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").hide();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Get Hash") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#bip").hide();
		$("#url").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#dip").hide();
		$("#durl").hide();
		$("#fle").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#hashppath").show();
		$("#blockfile").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Block File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").show();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Unblock File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").show();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Block Port") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").show();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();
	}

	if (Action === "Allow Port") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").show();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}
	if (Action === "Install package") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").show();
		$("#uninstallpkg").hide();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}
	if (Action === "Uninstall package") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").show();
		$("#addrule").hide();
		$("#inputField").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Rename File") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#refile").show();
		$("#renameFile").show();
		$("#regrecovery").hide();
		$("#isolateprocess").hide();

	}

	if (Action === "Registry recovery") {
		$("#username1").hide();
		$("#UBA").hide();
		$("#userSelect").hide();
		$("#email").hide();
		$("#blapppath").hide();
		$("#wlapppath").hide();
		$("#username").hide();
		$("#fle").hide();
		$("#bip").hide();
		$("#ulr").hide();
		$("#dip").hide();
		$("#Ademail").hide();
		$("#dfile").hide();
		$("#durl").hide();
		$("#hfile").hide();
		$("#efile").hide();
		$("#ubip").hide();
		$("#eip").hide();
		$("#hdip").hide();
		$("#dnip").hide();
		$("#tuser").hide();
		$("#ubl").hide();


		$("#stoprocess").hide();
		$("#startprocess").hide();
		$("#startservice").hide();
		$("#stopservice").hide();
		$("#deletefil").hide();
		$("#resetpass").hide();
		$("#serdisable").hide();
		$("#serenable").hide();
		$("#passur").hide();
		$("#blockfile").hide();
		$("#hashppath").hide();
		$("#Unblockfile").hide();
		$("#portblock").hide();
		$("#portallow").hide();
		$("#installpkg").hide();
		$("#uninstallpkg").hide();
		$("#refile").hide();
		$("#renameFile").hide();
		$("#regrecovery").show();
		$("#isolateprocess").hide();

	}



	// $('#backButton').click(function() {
	// // Hide the spinner
	// $('#headerspinner').hide();
	// // Perform any other actions needed when the back button is clicked
	// // For example, you might want to navigate back in history
	// window.history.back();
	// });

}

// function showdate_time() {
// $("#modal-Procedure").modal("show");
// }
// function onclickdropdwn(selText) {
//
// // alert(selText);
// var datatext;
// datatext = selText;
// $('#FromDate').val(datatext); // Set the value of the input field with the
// // content of datatext
// }
// validation for submit



function submitCheck() {
	// alert("reportCheck()....")
	indexError = 0;

	var fname = $("#type").val();
	if ($('#type').val().trim() === '') {
		validations('type', 'show');
		if (indexError == 0) {
		}
		indexError = indexError + 1;
	}

	if (indexError > 0) {
		return false;

	} else {
		return true;
	}
}

// ------call tool tip------------------------

var validations = function(fieldName, status) {
	if (fieldName == "type") {
		var errorMessage = "<span>Please Enter type</span>";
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

$('#type').on('focusout', function() {
	if ($('#type').val().trim() == "") {
		callToolTipAddUser('type', 'show');
	} else {
		validations('type', 'hide');
	}
});



function myFunction(id) {
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url
		+ "/dashboard/getAllEventListingparticularidalert";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: 'id=' + id
	}).done(function(data) {
		console.log("Data:" + data)

		var jsonObj = JSON.parse(data);
		var jsonPretty = JSON.stringify(jsonObj, null, '\t');

		$("#json").JSONView(jsonObj);
		$("#json-collapsed").JSONView(jsonObj, { collapsed: true, nl2br: true, recursive_collapser: true });


		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/dashboard/getAllEventListingdistinctrulename";

		// var serviceUrl = base_url +
		// "/geographicaldashboard/getAllEventListingdistinctrule";


		$.ajax({
			type: 'POST',
			url: serviceUrl,
			dataType: 'json',
			// data: 'id=' + msg
		}).done(function(rulename) {
			// console.log("RuleName Data:" + data);
			const filterStrings = rulename;
			// console.log("RuleName filterStrings:" + filterStrings);

			var filterKeyMappings = {
				'firewall off': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message', 'event.code'],

				'Kernel Object data5': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message'],
				'Kernel Object data': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message'],
				'Kernel Object data4': ['alert.rule.name', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'logger_ip', 'message'],
				'Alerting': ['alert.rule.name', 'alert.rule.severity', 'host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Indicator Match': ['host.hostname', 'alert.rule.tags', 'host.mac', 'event.code', 'host.ip', 'host.id', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'alert.workflow_status', 'message'],
				'The access history in hive': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'RDP Inbound Traffic': ['host.hostname', 'host.mac', 'source.ip', 'source.port', 'destination.port', 'host.ip', 'log.level', 'logger_ip', 'rule.name'],
				'Linux User Account Creation': ['host.mac', 'host.ip', '@timestamp', 'message'],
				'Windows Firewall State : OFF': ['host.hostname', 'host.mac', 'event.code', 'host.ip', 'log.level', 'logger_ip', 'message'],
				'Multiple Failed logins': ['host.hostname', 'log.level', '@timestamp', 'alert.rule.risk_score', 'alert.reason'],
				'Account Added to Administrators Group and Removed': ['host.hostname', '@timestamp', 'log.level', 'alert.rule.risk_score', 'alert.rule.name'],
				'Failed logins Followed By Successful Login and a Password Change': ['host.hostname', '@timestamp', 'alert.rule.name', 'log.level',],
				'Multiple Failed logins Followed By Successful Login': ['host.hostname', 'source.ip', 'alert.rule.name', 'log.level'],
				'Python script execution ': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'SeDebugPrivilege Enabled by a Suspicious Process': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'alert.rule.name', 'log.level', 'logger_ip', 'message'],
				'Process Execution from an Unusual Directory': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'event.code', '@timestamp', 'logger_ip'],
				'Unusual Network Activity from a Windows System Binary': ['host.hostname', 'alert.rule.risk_score', 'log.level'],
				'User Account Creation': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Enumeration of Administrator Accounts': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip', 'alert.reason'],
				'File Creation Time Changed': ['host.hostname', 'host.mac', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Enumeration of Privileged Local Groups Membership': ['host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Windows Event Logs Cleared': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'alert.rule.name', 'log.level', 'logger_ip', 'alert.reason', 'message'],


				'Service Command Lateral Movement': ['host.hostname', '@timestamp', 'log.level', 'alert.reason'],
				'Suspicious MS Office Child Process': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip', 'alert.reason'],
				'Multiple Failed  logins Followed By Successful Login': ['host.hostname', 'source.ip', '@timestamp', 'log.level'],
				'Linux Group Creation': ['host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'host.os.platform', 'alert.rule.name'],
				'Unusual Process Network Connection': ['host.hostname', 'log.level'],
				'Multiple Alerts in Different ATT&CK Tactics on a Single Host': ['alert.rule.name', 'alert.reason', 'alert.rule.risk_score', '@timestamp'],
				'Windows Network Enumeration': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score', '@timestamp', 'alert.rule.name', 'logger_ip'],
				'Application Installed': ['host.hostname', 'host.mac', 'host.ip', 'alert.rule.risk_score', '@timestamp', 'log.level', 'logger_ip', 'message'],

				'Unusual Discovery Signal Alert with Unusual Process Command Line': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score', '@timestamp', 'logger_ip'],
				'MS Office child process data': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Microsoft Build Engine Started an Unusual Process': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Multiple Alerts Involving a User': ['@timestamp', 'alert.rule.name', 'alert.reason', 'alert.rule.risk_score'],
				'Application Uninstalled': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'My First Rule': ['alert.reason', 'alert.rule.risk_score', '@timestamp', 'host.name'],
				'User Delete': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip', 'message'],
				'Whoami Process Activity': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],

				'firewall': ['host.hostname', 'host.mac', 'log.level', 'logger_ip', 'message'],
				'Clearing Windows Event Logs': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'timestamp', 'logger_ip'],
				'Enumeration Command Spawned via WMIPrvSE': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score'],
				'Potential PowerShell HackTool Script by Function Names': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'log.level', 'logger_ip'],
				'Suspicious CertUtil Commands': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Credential Acquisition via Registry Hive Dumping': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Microsoft Build Engine Using an Alternate Name': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', 'alert.rule.risk_score', '@timestamp', 'logger_ip'],
				'Mounting Hidden or WebDav Remote Shares': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Suspicious Account Removal': ['host.hostname', 'host.mac', 'host.ip', 'log.level', 'message', '@timestamp', 'logger_ip'],
				'Account Discovery Command via SYSTEM Account': ['host.hostname', 'host.mac', 'host.ip', 'log.level', '@timestamp', 'logger_ip'],
				'default': ['host.hostname', 'host.mac', 'host.ip', '@timestamp', 'logger_ip', 'message', 'log.level', 'alert.rule.name', 'alert.rule.risk_score']
			};





			iterateObjectWithFilterAndKeys(jsonObj, filterStrings, filterKeyMappings, function(jsondata1) {
				// console.log("jsondata1:" + JSON.stringify(jsondata1));
				var jsonObj1 = JSON.parse(JSON.stringify(jsondata1));


				// Check if jsonObj1 is not empty before displaying it
				if (!$.isEmptyObject(jsonObj1)) {
					// alert("hi");
					var jsonPretty1 = JSON.stringify(jsonObj1, null, '\t');

					// Function to recursively remove empty objects from the JSON
					function removeEmptyObjects(obj) {
						for (var key in obj) {
							if (obj[key] !== null && typeof obj[key] === 'object') {
								obj[key] = removeEmptyObjects(obj[key]);
								if ($.isEmptyObject(obj[key])) {
									delete obj[key];
								}
							}
						}
						return obj;
					}

					// Remove empty objects before displaying
					var jsonObjWithoutEmpty = removeEmptyObjects(jsonObj1);

					$("#json1").JSONView(jsonObjWithoutEmpty);
					$("#json1-collapsed").JSONView(jsonObjWithoutEmpty, { collapsed: true, nl2br: true, recursive_collapser: true });
					$('#line').show();
				} else {
					// alert("bye");
					// Clear the content inside #json1
					$("#json1").empty();
					// Optional: If jsonObj1 is empty, you can hide the line
					$('#line').hide();
				}



				// console.log("jsonObj v:"+JSON.stringify(jsonObj));
				var score = jsonObj.score;
				var index = jsonObj.index;

				// var hostname = jsonObj.fields.agent.hostname;
				// var eventId = jsonObj.fields.winlog.event_id;
				// var processName = jsonObj.fields.winlog.event_data.ProcessName;


				$("#modal-viewAssign").modal("show");
			});
		});
	});
}

function iterateObjectWithFilterAndKeys(obj, filterStrings, filterKeyMappings, callback) {
	var jsondata1 = {};

	function iterate(obj) {
		for (var key in obj) {
			if (obj.hasOwnProperty(key)) {
				// Replace the condition for 'alert' and 'rule' with
				// 'alert.rule.name'
				if (key === 'alert.rule.name') {
					var alertRuleName = obj[key];
					console.log('alertRuleName: ' + alertRuleName);
					if (filterStrings.includes(alertRuleName) && filterKeyMappings && filterKeyMappings.hasOwnProperty(alertRuleName)) {
						var mapping = filterKeyMappings[alertRuleName];
						for (var i = 0; i < mapping.length; i++) {
							var mappedKey = mapping[i];
							var value = obj;
							mappedKey.split('.').forEach(function(k) {
								value = value && value[k]; // Check for
								// existence
								// before
								// accessing
							});
							assignValueToObject(jsondata1, mappedKey.split('.'), value);
							console.log(`"${mappedKey}" : ${JSON.stringify(value, null, 2)},`);
						}
					} else {
						// Default mappings if alert.rule.name is not in
						// filterStrings or not in filterKeyMappings
						var defaultMapping = filterKeyMappings['default'];
						for (var i = 0; i < defaultMapping.length; i++) {
							var mappedKey = defaultMapping[i];
							var value = obj;
							mappedKey.split('.').forEach(function(k) {
								value = value && value[k]; // Check for
								// existence
								// before
								// accessing
							});
							assignValueToObject(jsondata1, mappedKey.split('.'), value);
							console.log(`"${mappedKey}" : ${JSON.stringify(value, null, 2)},`);
						}
					}
				}

				if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
					iterate(obj[key]);
				}
			}
		}

		if (callback) {
			callback(jsondata1);
		}
	}
	iterate(obj);
}



function assignValueToObject(obj, keys, value) {
	var lastKey = keys.pop();
	keys.reduce(function(nestedObj, key) {
		return nestedObj[key] = nestedObj[key] || {};
	}, obj)[lastKey] = value;
}



function performSearch(jsonData) {
	const searchInput = document.getElementById("searching").value;
	const resultsContainer = document.getElementById("json");

	// Perform search and get the highlighted result
	const result = search(jsonData, searchInput);
	console.log("result:" + result)
	// var highlightedHtml = highlightMatch(originalText, query);
	// $('#json').html(result);
	// Use JSONView to render the result with highlighting
	console.log(JSON.stringify(result))
	// var highlightedJsonObject = JSON.parse(result);
	// alert(highlightedJsonObject)
	// Use JSONView to render the result
	// $("#json").JSONView(result);
	const resultObject = JSON.parse(result);

	// Use JSONView to render the result in the #json element
	$("#json").JSONView(resultObject);
	// $("#json").JSONView(result);
	$("#json-collapsed").JSONView(resultObject, {
		collapsed: true,
		nl2br: true,
		recursive_collapser: true,
	});
}

function search(data, query) {
	return searchInObject(data, query);
}
function highlightMatch(text, query) {
	return text.toString().replace(new RegExp(query, 'gi'), match => `<span style="background-color: yellow;">${match}</span>`);
}

function searchInObject(obj, query) {
	const result = {};

	for (const key in obj) {
		if (obj.hasOwnProperty(key)) {
			const value = obj[key];
			const isKeyMatch = key.toString().toLowerCase().includes(query.toLowerCase());
			const isValueMatch = (typeof value === 'number' || typeof value === 'string') && value.toString().toLowerCase().includes(query.toLowerCase());

			if (isKeyMatch) {
				result[highlightMatch(key, query)] = value;
			} else if (isValueMatch) {
				result[key] = highlightMatch(value, query);
			} else if (typeof value === 'object') {
				result[key] = searchInObject(value, query);
			} else {
				result[key] = value;
			}
		}
	}

	return result;
}

var index = 0;

// function highlightOccurrence($element, findText) {
// var content = $element.html();
// alert("content:"+content)
// alert("findText:"+findText)
// var regex = new RegExp(escapeRegExp(findText), 'gi');
// alert("regex:"+regex)
// var highlightedContent = content.replace(regex, '<span
// class="hilite">$&</span>');
// alert("highlightedContent:"+highlightedContent)
// $element.html(highlightedContent);
// }

function searchAndHighlight(obj, query) {
	// var $modalContent = $('.modal-content');
	var results = [];
	// alert('hiii')
	function searchInObject(obj, query) {
		for (const key in obj) {
			if (obj.hasOwnProperty(key)) {
				const value = obj[key];

				if (
					key == query ||
					(typeof value === 'number' && value == query) ||
					(typeof value === 'string' && value.includes(query)) ||
					(Array.isArray(value) && value.includes(query)) ||
					(typeof value === 'object' && searchInObject(value, query))
				) {
					results.push({ key, value });
					// alert("result:" + JSON.stringify(results));
				}
			}
		}
	}

	searchInObject(obj, query);
	// alert("result1:" + JSON.stringify(results));
	searchAndHighlight1(results)
}

$(document).ready(function() {

	var modal = document.getElementById('modal-viewAssign');
	var searchButton = document.getElementById('searchbtn');
	var currentOccurrences = [];
	var currentOccurrenceIndex = 0;

	searchButton.onclick = function() {
		var searchText = document.getElementById('searching').value.trim();
		clearPreviousHighlight(); // Clear previous highlighting before
		// applying a
		// new search

		// Perform the search and collect occurrences
		currentOccurrences = findOccurrences(modal, searchText);

		// Highlight and scroll through occurrences
		highlightAndScroll();
		// highlightAndScrollBackward();
		document.getElementById('searching').focus();
	};

	function findOccurrences(container, searchText) {
		var regex = new RegExp(escapeRegExp(searchText), 'gi');
		var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
		var occurrences = [];

		// Collect all occurrences
		while (walker.nextNode()) {
			var node = walker.currentNode;
			var matches = node.nodeValue.match(regex);

			if (matches) {
				occurrences.push({ node: node, matches: matches[0] });
			}
		}
		return occurrences;
	}
	function escapeRegExp(text) {
		return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
	}

	function highlightAndScroll() {
		if (currentOccurrenceIndex < currentOccurrences.length) {
			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the next occurrence for the next search
			currentOccurrenceIndex++;
		} else {
			// Reset the index for the next search

			currentOccurrenceIndex = currentOccurrences.length - 1;
			highlightAndScrollBackward();

			// highlightAndScrollBackward();
		}
	}




	function highlightAndScrollBackward() {

		while (currentOccurrenceIndex >= 0 && currentOccurrenceIndex < currentOccurrences.length) {
			clearPreviousHighlight();

			var occurrence = currentOccurrences[currentOccurrenceIndex];
			var range = document.createRange();
			range.setStart(occurrence.node, occurrence.node.nodeValue.indexOf(occurrence.matches));
			range.setEnd(
				occurrence.node,
				occurrence.node.nodeValue.indexOf(occurrence.matches) + occurrence.matches.length
			);

			var span = document.createElement('span');
			span.className = 'highlight';
			range.surroundContents(span);

			// Scroll to the highlighted element
			span.scrollIntoView({ behavior: 'smooth', block: 'center' });

			// Move to the previous occurrence for the backward search
			currentOccurrenceIndex--;

			// Exit the loop if at the beginning
			if (currentOccurrenceIndex < 0) {
				break;
			}
		}

		// Reset the index if the search is completed or at the
		// beginning
		if (currentOccurrenceIndex < 0) {
			currentOccurrenceIndex = 0;
		}
	}



	function clearPreviousHighlight() {
		var highlightedElements = modal.querySelectorAll('.highlight');
		highlightedElements.forEach(function(element) {
			var parent = element.parentNode;
			while (element.firstChild) {
				parent.insertBefore(element.firstChild, element);
			}
			parent.removeChild(element);
		});
	}
});



// function searchAndHighlight1(results) {
// alert("result2:" + JSON.stringify(results))
// var $modalContent = $('.modal-content');
//
// $modalContent.find('.hilite').contents().unwrap();
//
// if (index >= results.length) {
// index = 0;
// }
// alert(results.length)
// const resultToHighlight = results[index];
// const keyToFind = resultToHighlight.key;
// const valueToFind = resultToHighlight.value;
// alert("valueToFind:"+valueToFind)
//    
// const $occurrence = $(results[0]);
//
// alert('$occurrence:', $occurrence);
// if ($occurrence.length > 0 && $occurrence[0]) {
// highlightOccurrence($occurrence, valueToFind);
//	      	
// $occurrence[0].scrollIntoView({
// behavior: 'smooth',
// block: 'center',
// inline: 'center'
// });
// } else {
// console.error('Element not found or invalid:', $occurrence);
// }
// }


function searchAndHighlight1(results) {
	// alert("result2:" + JSON.stringify(results));
	var $modalContent = $('.modal-content');

	$modalContent.find('.hilite').contents().unwrap();

	if (index >= results.length) {
		index = 0;
	}

	// alert("Index: " + index);
	const resultToHighlight = results[index];
	// alert("Results[index]: " + JSON.stringify(resultToHighlight));

	if (resultToHighlight) {
		const keyToFind = resultToHighlight.key;
		const valueToFind = resultToHighlight.value;
		// alert("keyToFind:" + keyToFind);
		// alert("valueToFind:" + valueToFind);
		const $occurrence = $modalContent.find('*').filter(function() {
			return $(this).children().length === 0 && $(this).text().indexOf(valueToFind) !== -1;
		});

		// alert('$occurrence:', $occurrence);

		if ($occurrence.length > 0 && $occurrence[0]) {
			highlightOccurrence($occurrence, valueToFind);

			$occurrence[0].scrollIntoView({
				behavior: 'smooth',
				block: 'center',
				inline: 'center'
			});
		} else {
			console.error('Element not found or invalid:', $occurrence);
		}
	} else {
		console.error('Invalid resultToHighlight:', resultToHighlight);
	}
}



// Helper function to check if the element contains the value
function contains(elementText, valueToFind) {
	// Convert both to lower case for case-insensitive comparison
	return String(elementText).toLowerCase().includes(String(valueToFind).toLowerCase());
}



function escapeRegExp(text) {
	return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
}

function highlightOccurrence($element, findText) {
	// var content = $element.html();
	var content = findText;
	content = '"' + content + '"';
	// alert(content)
	// alert('"' + findText + '"')
	var regex = new RegExp('"' + findText + '"', 'gi');
	// alert(regex)
	var highlightedContent = content.replace(regex, '<span class="hilite">$&</span>');
	$element.html(highlightedContent);
}


function collapseJSON(json) {
	// jsonevent=json;
	jsonevent = json;

	$("#json").JSONView(json);
	$("#json-collapsed").JSONView(json, {
		collapsed: true,
		nl2br: true,
		recursive_collapser: true
	});

}

$('#collapse-btn').on('click', function() {
	$('#json').JSONView('collapse');
});
$('#expand-btn').on('click', function() {
	$('#json').JSONView('expand');
});
$('#toggle-btn').on('click', function() {
	$('#json').JSONView('toggle');
});
$('#toggle-level1-btn').on('click', function() {
	$('#json').JSONView('toggle', 1);
});
$('#toggle-level2-btn').on('click', function() {
	$('#json').JSONView('toggle', 2);
});

$('#closebtn1111').on('click', function() {
	// alert('seetinf');
	// $('#para').show();
	$('#modal-viewAssign').modal('hide');

});


function toggleIp(spanId, fullIp) {
	let el = document.getElementById(spanId);
	if (!el) return;

	try {
		// Show full IP
		el.innerText = fullIp;

		// After 3 seconds, hide/encrypt again
		setTimeout(() => {
			let encrypted = btoa(fullIp); // encrypt/mask again
			el.innerText = encrypted;
		}, 3000); // 3 seconds
	} catch (e) {
		console.error("Error toggling IP:", e);
		el.innerText = fullIp; // fallback
	}
}



let currentPage = 1;
function changePage(direction) { // <-- accept direction
//	alert("inside" + direction); // this will now trigger
	if (direction === -1 && currentPage > 1) {
		currentPage--;
		fetchtabledata(currentPage);
	} else if (direction === 1) {
		currentPage++;
		fetchtabledata(currentPage);
	}

	document.getElementById('current-page').innerText = "Page " + currentPage;
}


// function RuleDescription(rule) { // alert(user)
//
// var rule = rule;
// // alert("rule:::"+rule);
// window.location.href = "dataFlowList.jsp?data=" + encodeURIComponent(rule);
// var l = window.location;
// var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
// window.location.href = base_url + "/login/dataflowList/"
// + encodeURIComponent(rule);
//
// }

//============================================================================
//Global variables
let mainData = null;
let network = null;
let nodes = null;
let edges = null;
let physicsEnabled = true;

// Add CSS for Vis Network
const visNetworkStyles = `
#network {
    width: 100%;
    height: 600px;
    border: 1px solid #374151;
    border-radius: 6px;
    background: #1f2937;
}

.vis-network {
    background: #1f2937 !important;
}

.vis-node {
    border: 2px solid #3b82f6;
    border-radius: 8px;
    background: #1e40af !important;
}

.vis-node .vis-label {
    color: #f8fafc !important;
    font-family: Arial, sans-serif;
    font-size: 12px;
    padding: 4px 8px;
}

.vis-edge {
    background-color: #6b7280 !important;
}

.vis-edge .vis-label {
    background-color: #374151 !important;
    color: #f8fafc !important;
    border: 1px solid #4b5563 !important;
    font-size: 10px;
    padding: 2px 4px;
}

.vis-navigation {
    background-color: #374151 !important;
    border: 1px solid #4b5563 !important;
}

.vis-button {
    background-color: #4b5563 !important;
    color: #f8fafc !important;
}

.vis-button:hover {
    background-color: #6b7280 !important;
}

.process-tree-modal .modal-content {
    background: #1f2937;
    color: #f8fafc;
}

.tree-header {
    background: #374151;
    border-bottom: 1px solid #4b5563;
}

.btn-tree-control {
    background: #4b5563;
    border: 1px solid #6b7280;
    color: #f8fafc;
    border-radius: 4px;
    padding: 6px 10px;
    margin-left: 5px;
    cursor: pointer;
}

.btn-tree-control:hover {
    background: #6b7280;
}

.details-table {
    width: 100%;
    border-collapse: collapse;
}

.details-table td {
    padding: 8px 12px;
    border-bottom: 1px solid #374151;
    word-break: break-word;
}

.details-table td:first-child {
    font-weight: bold;
    width: 30%;
    color: #e5e7eb;
}

.details-table td:last-child {
    color: #9ca3af;
}

.error-message {
    color: #ef4444;
    text-align: center;
    padding: 20px;
    font-size: 16px;
}

.no-selection {
    text-align: center;
    color: #9ca3af;
    padding: 40px 20px;
}

.no-selection i {
    font-size: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
}

/* Process List Styles */
.process-list-container {
    margin-bottom: 20px;
}

.process-list {
    max-height: 300px;
    overflow-y: auto;
}

.process-event {
    display: flex;
    align-items: center;
    padding: 12px;
    border: 1px solid #374151;
    border-radius: 6px;
    margin-bottom: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    background: #1f2937;
}

.process-event:hover {
    background: #374151;
    border-color: #4b5563;
}

.process-event.active {
    background: #1e40af;
    border-color: #3b82f6;
}

.process-icon {
    width: 24px;
    height: 24px;
    margin-right: 12px;
}

.process-info {
    flex: 1;
}

.process-name {
    font-weight: 600;
    color: #f8fafc;
    margin-bottom: 4px;
}

.process-timestamp {
    font-size: 12px;
    color: #9ca3af;
}

.severity-badge {
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 4px;
    margin-left: 8px;
}

.severity-critical {
    background: #dc2626;
    color: white;
}

.severity-high {
    background: #ea580c;
    color: white;
}

.severity-medium {
    background: #d97706;
    color: white;
}

.severity-low {
    background: #65a30d;
    color: white;
}

.back-button {
    background: #374151;
    border: 1px solid #4b5563;
    color: #f8fafc;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.back-button:hover {
    background: #4b5563;
}

.time-diff-badge {
    font-size: 9px;
    padding: 1px 4px;
    border-radius: 3px;
    background: #4b5563;
    color: #f8fafc;
    margin-left: 5px;
}
`;

// Inject styles
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = visNetworkStyles;
document.head.appendChild(styleSheet);

function openParentTreeModal(pid) {

	var data = null;
	console.log('Opening modal for PID:', pid);
	$('#ParentTree').modal('show');
	$('#parentTreeHeading').html(`<i class="fas fa-sitemap me-2"></i>Process Tree`);
	$("#modalspinner").show();

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/"
		+ l.pathname.split('/')[1];

	$.ajax({
		type: 'POST',
		//        url: base_url + "/alert/processTree",
		url: base_url + "/dashboard/getProcessDetails",
		//        data: {pid: pid},
		data: { id: pid },
		dataType: 'json',
		success: function(alldata) {
//			        	 alert('AJAX success data:'+ JSON.stringify(alldata));
			//            console.log('AJAX success data:', JSON.stringify(alldata));
			data = alldata;

			showProcessList();

			if (data && data.process_tree && data.process_tree.length > 0) {
				mainData = data.process_tree;
				buildVisNetwork(data.process_tree);
				updateProcessCount(data.process_tree);
				// Populate process list with actual data
				populateProcessList(data.process_tree);
			} else {
				//            	alert("e")
				showErrorMessage('No process tree data available.');
			}

		},

	});






	$("#modalspinner").hide();
}

function closeParentTreeModal() {
	$('#ParentTree').modal('hide');
}

function getBaseUrl() {
	const l = window.location;
	return l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
}

function showErrorMessage(message) {
	const networkContainer = document.getElementById('network');
	if (networkContainer) {
		networkContainer.innerHTML = `<div class="error-message">${message}</div>`;
	}
}

function updateProcessCount(processTree) {
	const count = processTree ? processTree.length : 0;
	const processCountElement = document.getElementById('processCount');
	if (processCountElement) {
		processCountElement.textContent = `${count} process${count !== 1 ? 'es' : ''}`;
	}
}

/* ---------- Process List Functions ---------- */
function showProcessList() {
	const details = document.getElementById("details");
	if (!details) return;

	details.innerHTML = `
        <div class="process-list-container">
            <div class="process-list" id="processList">
                <div class="no-selection">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Loading processes...</p>
                </div>
            </div>
        </div>
    `;

	// Repopulate the list with data if we have it
	if (mainData) {
		populateProcessList(mainData);
	}
}

function populateProcessList(processTree) {
	const processList = document.getElementById("processList");
	if (!processList) return;

	processList.innerHTML = '';

	if (!processTree || !Array.isArray(processTree)) {
		processList.innerHTML = '<div class="no-selection"><p>No process data available</p></div>';
		return;
	}

	// Sort processes by timestamp to show in chronological order (cmd.exe first)
	const sortedProcesses = [...processTree].sort((a, b) =>
		new Date(a.timestamp) - new Date(b.timestamp)
	);

	// Add processes to list in chronological order
	sortedProcesses.forEach((process, index) => {
		addProcessItem(processList, process, index);
	});

	// If no processes were added, show message
	if (processList.children.length === 0) {
		processList.innerHTML = '<div class="no-selection"><p>No processes found</p></div>';
	}
}

function addProcessItem(container, processData, index) {
	const div = document.createElement("div");
	div.className = "process-event";
	div.setAttribute('data-process-id', processData.process_entity_id);

	const processName = safeToString(processData.process_name);
	const processId = safeToString(processData.process_entity_id);
	//    const timestamp = formatTimestamp(processData.timestamp);
	const timestamp = processData.timestamp;
	const severity = safeToString(processData["kibana.alert.severity"]);

	const severityBadge = severity ? `<span class="severity-badge severity-${severity.toLowerCase()}">${severity}</span>` : '';

	div.innerHTML = `
        <img src="${getBaseUrl()}/static/img/cube.png" alt="Process icon" class="process-icon">
        <div class="process-info">
            <div class="process-name">${processName} ${severityBadge}</div>
            <div class="process-timestamp">${processData.command_line} • ${timestamp}</div>
        </div>
        ${index === 0 ? '<i class="fas fa-play text-success" title="First Process"></i>' : ''}
    `;

	div.onclick = () => {
		// Remove active class from all events
		document.querySelectorAll('.process-event').forEach(item => {
			item.classList.remove('active');
		});
		// Add active class to clicked event
		div.classList.add('active');
		showProcessDetails(processData);
		highlightTreeNode(processData);
	};

	container.appendChild(div);
}

function showProcessDetails(dataObj) {
	const details = document.getElementById("details");
	if (!details) return;

	if (!dataObj) {
		details.innerHTML = `
            <div class="no-selection">
                <i class="fas fa-exclamation-triangle"></i>
                <p>No data available for selected process</p>
            </div>
        `;
		return;
	}

	const importantFields = {
		'Process Name': safeToString(dataObj.process_name),
		'Process Entity ID': safeToString(dataObj.process_entity_id),
		'Executable': safeToString(dataObj.process_executable),
		'Command Line': safeToString(dataObj.command_line),
		'Timestamp': formatTimestamp(dataObj.timestamp),
		'User': safeToString(dataObj.user),
		'Host IP': safeToString(dataObj["Host.ip"]),
		'Working Directory': safeToString(dataObj.working_directory),
		//        'Parent Entity ID': safeToString(dataObj.process_parent_entity_id),
		//        'Document ID': safeToString(dataObj.document_id),
		'Rule': safeToString(dataObj.rule),
		'Severity': safeToString(dataObj["kibana.alert.severity"])
		//        'Reason': safeToString(dataObj["kibana.alert.reason"])
	};

	let tableHTML = `
        <button class="back-button" onclick="showProcessList()">
            <i class="fas fa-arrow-left"></i>
            Back to Process List
        </button>
        <table class="details-table">
            <tbody>
    `;

	for (let key in importantFields) {
		if (importantFields[key]) {
			tableHTML += `
                <tr>
                    <td><strong>${key}:</strong></td>
                    <td>${importantFields[key]}</td>
                </tr>
            `;
		}
	}

	tableHTML += `
            </tbody>
        </table>
    `;

	details.innerHTML = tableHTML;
}


/* ---------- Vis Network Functions ---------- */
function buildVisNetwork(processTree) {
	const container = document.getElementById('network');
	if (!container) {
		console.error('Network container not found');
		return;
	}

	// Clear existing network
	if (network) {
		network.destroy();
	}

	// Convert data to Vis Network format
	const networkData = convertToVisNetworkFormat(processTree);
	nodes = new vis.DataSet(networkData.nodes);
	edges = new vis.DataSet(networkData.edges);

	const data = {
		nodes: nodes,
		edges: edges
	};

	// Configuration for hierarchical layout with STRAIGHT arrows
	const options = {
		nodes: {
			borderWidth: 3,
			shape: 'box',
			font: {
				size: 14,
				face: 'Arial',
				color: '#f8fafc',
				bold: true
			},
			color: {
				border: '#3b82f6',
				background: '#1e40af',
				highlight: {
					border: '#60a5fa',
					background: '#3b82f6'
				}
			},
			margin: 15,
			widthConstraint: {
				minimum: 150,
				maximum: 300
			},
			shadow: {
				enabled: true,
				color: 'rgba(0,0,0,0.5)',
				size: 10,
				x: 5,
				y: 5
			}
		},
		edges: {
			arrows: {
				to: {
					enabled: true,
					scaleFactor: 1.5,
					type: 'arrow'
				}
			},
			color: {
				color: '#9ca3af',
				highlight: '#d1d5db',
				hover: '#e5e7eb'
			},
			width: 3,
			// STRAIGHT ARROWS - NO CURVES
			smooth: {
				enabled: false, // Changed to false for straight lines
				type: 'straight'
			},
			font: {
				color: '#ffffff',
				size: 12,
				face: 'Arial',
				background: '#1f2937',
				strokeWidth: 2,
				strokeColor: '#1f2937',
				align: 'middle'
			},
			shadow: {
				enabled: true,
				color: 'rgba(0,0,0,0.3)',
				size: 5,
				x: 3,
				y: 3
			},
			length: 250
		},
		physics: {
			enabled: true,
			stabilization: {
				enabled: true,
				iterations: 1000,
				updateInterval: 100
			},
			barnesHut: {
				gravitationalConstant: -80000,
				centralGravity: 0.3,
				springLength: 120,
				springConstant: 0.04,
				damping: 0.09
			},
			forceAtlas2Based: {
				gravitationalConstant: -100,
				centralGravity: 0.01,
				springConstant: 0.08,
				springLength: 200,
				damping: 0.4,
				avoidOverlap: 1
			},
			repulsion: {
				centralGravity: 0.2,
				springLength: 200,
				springConstant: 0.05,
				nodeDistance: 300,
				damping: 0.09
			},
			hierarchicalRepulsion: {
				centralGravity: 0.0,
				springLength: 200,
				springConstant: 0.01,
				nodeDistance: 300,
				damping: 0.09
			},
			maxVelocity: 50,
			minVelocity: 0.1,
			solver: 'forceAtlas2Based',
			timestep: 0.5
		},
		interaction: {
			dragNodes: true,
			dragView: true,
			zoomView: true,
			hover: true,
			tooltipDelay: 300,
			keyboard: {
				enabled: true,
				speed: { x: 10, y: 10, zoom: 0.02 },
				bindToWindow: true
			}
		},
		layout: {
			improvedLayout: true,
			hierarchical: {
				enabled: true,
				direction: 'UD', // Top to Bottom
				sortMethod: 'directed',
				levelSeparation: 200,
				nodeSpacing: 150,
				treeSpacing: 200,
				blockShifting: true,
				edgeMinimization: true,
				parentCentralization: true,
				shakeTowards: 'leaves'
			}
		},
		groups: {
			root: {
				color: { background: '#059669', border: '#10b981' },
				font: { color: '#ffffff', size: 16 },
				shape: 'ellipse',
				size: 30
			},
			child: {
				color: { background: '#1e40af', border: '#3b82f6' },
				font: { color: '#ffffff', size: 14 },
				shape: 'box'
			}
		},
		manipulation: {
			enabled: false
		}
	};

	// Initialize network with error handling
	try {
		network = new vis.Network(container, data, options);

		// Click handler
		network.on("click", function(params) {
			if (params.nodes && params.nodes.length > 0) {
				const nodeId = params.nodes[0];
				const node = nodes.get(nodeId);
				if (node && node.originalData) {
					showProcessDetails(node.originalData);
					highlightListEvent(node.originalData);
				}
			}
		});

		// Double click to focus
		network.on("doubleClick", function(params) {
			if (params.nodes && params.nodes.length > 0) {
				network.focus(params.nodes[0], {
					scale: 1.2,
					animation: {
						duration: 1000,
						easingFunction: 'easeInOutQuad'
					}
				});
			}
		});

		// Hover effects
		network.on("hoverNode", function(params) {
			network.canvas.body.container.style.cursor = 'pointer';
		});

		network.on("blurNode", function(params) {
			network.canvas.body.container.style.cursor = 'default';
		});

		// Fit to screen after layout stabilizes
		network.on("stabilizationIterationsDone", function() {
			network.fit({
				animation: {
					duration: 1500,
					easingFunction: 'easeOutQuart'
				}
			});
		});

	} catch (error) {
		console.error('Error initializing Vis Network:', error);
		showErrorMessage('Error initializing network visualization');
	}
}

function convertToVisNetworkFormat(processTree) {
	const nodes = [];
	const edges = [];

	if (!processTree || !Array.isArray(processTree)) {
		return { nodes, edges };
	}

	// Create a map for quick lookup
	const processMap = new Map();
	processTree.forEach(process => {
		processMap.set(process.process_entity_id, process);
	});

	// Create timestamp map for time difference calculation
	const timestampMap = new Map();
	processTree.forEach(process => {
		timestampMap.set(process.process_entity_id, new Date(process.timestamp));
	});

	// Create nodes and edges based on parent-child relationships
	processTree.forEach(process => {
		const processId = process.process_entity_id;
		const processName = safeToString(process.process_name) || 'Unknown Process';
		//        const commandLine = safeToString(process.command_line) || '';
		const commandLine = safeToString(process.parentPid) || '';
		const severity = safeToString(process["kibana.alert.severity"]);
		const isRoot = process.process_parent_entity_id === "{00000000-0000-0000-0000-000000000000}";

		// Create clean label without timestamp
		const truncatedCommand = commandLine.length > 35 ? commandLine.substring(0, 35) + '...' : commandLine;
		const label = `${processName}\n${truncatedCommand}`;

		nodes.push({
			id: processId,
			label: label,
			color: getNodeColor(process),
			font: {
				size: isRoot ? 14 : 12,
				face: 'Arial',
				color: '#ffffff',
				bold: isRoot
			},
			originalData: process,
			shape: isRoot ? 'ellipse' : 'box',
			group: isRoot ? 'root' : 'child',
			size: isRoot ? 30 : 25,
			shadow: {
				enabled: true,
				color: 'rgba(0,0,0,0.6)',
				size: 15,
				x: 8,
				y: 8
			},
			borderWidth: isRoot ? 4 : 3,
			level: calculateProcessLevel(process, processMap)
		});

		// Create edge from parent to child if parent exists and is in our tree
		const parentId = process.process_parent_entity_id;
		if (parentId && parentId !== "{00000000-0000-0000-0000-000000000000}" && processMap.has(parentId)) {
			// Calculate time difference between parent and child
			const parentTime = timestampMap.get(parentId);
			const childTime = timestampMap.get(processId);
			const timeDiff = calculateTimeDifference(parentTime, childTime);

			edges.push({
				from: parentId,
				to: processId,
				arrows: {
					to: {
						enabled: true,
						scaleFactor: 1.5
					}
				},
				color: {
					color: '#6b7280',
					highlight: '#9ca3af',
					hover: '#d1d5db'
				},
				label: `⏱ ${timeDiff}`,
				font: {
					color: '#ffffff',
					size: 11,
					face: 'Arial',
					background: '#374151',
					strokeWidth: 3,
					strokeColor: '#374151',
					align: 'top'
				},
				width: 2,
				// STRAIGHT ARROWS - NO CURVES
				smooth: {
					enabled: false, // Changed to false for straight lines
					type: 'straight'
				},
				shadow: {
					enabled: true,
					color: 'rgba(0,0,0,0.3)',
					size: 3,
					x: 2,
					y: 2
				}
			});
		}
	});

	return { nodes, edges };
}

function calculateProcessLevel(process, processMap) {
	let level = 0;
	let currentProcess = process;

	// Traverse up the parent chain to determine the level
	while (currentProcess && currentProcess.process_parent_entity_id &&
		currentProcess.process_parent_entity_id !== "{00000000-0000-0000-0000-000000000000}" &&
		processMap.has(currentProcess.process_parent_entity_id)) {
		level++;
		currentProcess = processMap.get(currentProcess.process_parent_entity_id);
	}

	return level;
}

function calculateTimeDifference(parentTime, childTime) {
	if (!parentTime || !childTime) return 'N/A';

	const diffMs = Math.abs(childTime - parentTime);

	// Show milliseconds if less than 1 second, otherwise show in appropriate units
	if (diffMs < 1000) {
		return `${diffMs}ms`;
	} else {
		const diffSeconds = Math.floor(diffMs / 1000);
		const diffMinutes = Math.floor(diffSeconds / 60);
		const diffHours = Math.floor(diffMinutes / 60);

		if (diffHours > 0) {
			return `${diffHours}h ${diffMinutes % 60}m`;
		} else if (diffMinutes > 0) {
			return `${diffMinutes}m ${diffSeconds % 60}s`;
		} else {
			return `${diffSeconds}s`;
		}
	}
}

function highlightTreeNode(processData) {
	if (!network || !nodes) return;

	const nodeId = processData.process_entity_id;
	if (nodeId) {
		network.selectNodes([nodeId]);
		network.focus(nodeId, {
			scale: 1.3,
			animation: {
				duration: 800,
				easingFunction: 'easeInOutQuad'
			}
		});
	}
}

function highlightListEvent(processData) {
	// Remove active class from all events
	document.querySelectorAll('.process-event').forEach(item => {
		item.classList.remove('active');
	});

	// Find and highlight the corresponding list item
	const eventElement = document.querySelector(`[data-process-id="${processData.process_entity_id}"]`);
	if (eventElement) {
		eventElement.classList.add('active');
		eventElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
	}
}

// Safe string conversion function
function safeToString(value) {
	if (value === null || value === undefined) {
		return '';
	}
	if (typeof value === 'string') {
		return value;
	}
	if (typeof value === 'number' || typeof value === 'boolean') {
		return String(value);
	}
	try {
		return String(value);
	} catch (error) {
		console.warn('Error converting value to string:', value, error);
		return '';
	}
}

function getNodeColor(nodeData) {
	if (!nodeData) {
		return getDefaultNodeColor();
	}

	const severity = safeToString(nodeData["kibana.alert.severity"]);
	const severityLower = severity ? severity.toLowerCase() : '';
	const isRoot = nodeData.process_parent_entity_id === "{00000000-0000-0000-0000-000000000000}";

	// Root node gets special color
	if (isRoot) {
		return {
			background: '#059669',
			border: '#10b981',
			highlight: {
				background: '#10b981',
				border: '#34d399'
			}
		};
	}

	const colors = {
		'critical': { background: '#dc2626', border: '#ef4444' },
		'high': { background: '#ea580c', border: '#fdba74' },
		'medium': { background: '#d97706', border: '#fbbf24' },
		'low': { background: '#65a30d', border: '#a3e635' },
		'default': { background: '#1e40af', border: '#3b82f6' }
	};

	const colorConfig = colors[severityLower] || colors['default'];

	return {
		background: colorConfig.background,
		border: colorConfig.border,
		highlight: {
			background: colorConfig.border,
			border: '#f8fafc'
		}
	};
}

function getEdgeColor(nodeData) {
	if (!nodeData) {
		return '#6b7280';
	}

	const severity = safeToString(nodeData["kibana.alert.severity"]);
	const severityLower = severity ? severity.toLowerCase() : '';

	const colors = {
		'critical': '#ef4444',
		'high': '#f97316',
		'medium': '#eab308',
		'low': '#84cc16',
		'default': '#6b7280'
	};

	return colors[severityLower] || colors['default'];
}

function getDefaultNodeColor() {
	return {
		background: '#1e40af',
		border: '#3b82f6',
		highlight: {
			background: '#3b82f6',
			border: '#f8fafc'
		}
	};
}

function formatTimestamp(timestamp) {
	if (!timestamp) return "Unknown";

	try {
		const date = new Date(timestamp);
		if (isNaN(date.getTime())) {
			return safeToString(timestamp);
		}
		return date.toLocaleString('en-US', {
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit'
		});
	} catch (e) {
		console.warn('Error formatting timestamp:', timestamp, e);
		return safeToString(timestamp);
	}
}

/* ---------- Network Control Functions ---------- */
function fitToScreen() {
	if (network) {
		try {
			network.fit({
				animation: {
					duration: 1000,
					easingFunction: 'easeInOutQuad'
				}
			});
		} catch (error) {
			console.error('Error fitting to screen:', error);
		}
	}
}

function resetZoom() {
	if (network) {
		try {
			network.moveTo({
				scale: 1,
				animation: {
					duration: 1000,
					easingFunction: 'easeInOutQuad'
				}
			});
		} catch (error) {
			console.error('Error resetting zoom:', error);
		}
	}
}

function togglePhysics() {
	if (network) {
		try {
			physicsEnabled = !physicsEnabled;
			network.setOptions({
				physics: {
					enabled: physicsEnabled,
					stabilization: { enabled: physicsEnabled }
				}
			});

			const physicsButton = document.getElementById('togglePhysics');
			if (physicsButton) {
				if (physicsEnabled) {
					physicsButton.innerHTML = '<i class="fas fa-magnet"></i> Physics ON';
					physicsButton.title = 'Disable Physics';
				} else {
					physicsButton.innerHTML = '<i class="fas fa-magnet" style="opacity: 0.5"></i> Physics OFF';
					physicsButton.title = 'Enable Physics';
				}
			}
		} catch (error) {
			console.error('Error toggling physics:', error);
		}
	}
}
function RuleDescription(rule, act, id) {
    var rule = rule;
    var id = id;
    console.log("Rule: " + rule + ", ID: " + id);
    
    // Redirect to killchain dashboard page with ID as URL parameter
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    window.location.href = base_url + "/KillChainDashboard?ruleId=" + encodeURIComponent(id) + "&ruleName=" + encodeURIComponent(rule);
}
