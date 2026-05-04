(function () {
  "use strict";

  // Plugin Constructor
  var TagsInput = function (opts) {
    this.options = Object.assign({}, TagsInput.defaults, opts);
    this.init();
  };

  // Initialize the plugin
  TagsInput.prototype.init = function (opts) {
    this.options = opts ? Object.assign(this.options, opts) : this.options;

    if (this.initialized) this.destroy();

    this.orignal_input = document.getElementById(this.options.selector);
    if (!this.orignal_input) {
      console.error("tags-input couldn't find an element with the specified ID");
      return this;
    }

    this.arr = [];
    this.wrapper = document.createElement("div");
    this.input = document.createElement("input");
    init(this);
    initEvents(this);

    this.initialized = true;
    return this;
  };

  // Add Tags
  TagsInput.prototype.addTag = function (string) {
    if (this.anyErrors(string)) return;

    this.arr.push(string);
    var tagInput = this;

    var tag = document.createElement("span");
    tag.className = this.options.tagClass;
    tag.innerText = string;

    var closeIcon = document.createElement("a");
    closeIcon.innerHTML = "&times;";

    closeIcon.addEventListener("click", function (e) {
      e.preventDefault();
      var tag = this.parentNode;

      for (var i = 0; i < tagInput.wrapper.childNodes.length; i++) {
        if (tagInput.wrapper.childNodes[i] == tag)
          tagInput.deleteTag(tag, i);
      }
    });

    tag.appendChild(closeIcon);
    this.wrapper.insertBefore(tag, this.input);
    this.orignal_input.value = this.arr.join(",");

    return this;
  };

  // Delete Tags
  TagsInput.prototype.deleteTag = function (tag, i) {
    tag.remove();
    this.arr.splice(i, 1);
    this.orignal_input.value = this.arr.join(",");
    return this;
  };

  // Validate
  TagsInput.prototype.anyErrors = function (string) {
    if (this.options.max != null && this.arr.length >= this.options.max) {
      console.log("max tags limit reached");
      return true;
    }

    if (!this.options.duplicate && this.arr.indexOf(string) != -1) {
      console.log('duplicate found "' + string + '" ');
      return true;
    }

    return false;
  };

  // Add tags programmatically
  TagsInput.prototype.addData = function (array) {
    var plugin = this;
    array.forEach(function (string) {
      plugin.addTag(string);
    });
    return this;
  };

  // Get as string
  TagsInput.prototype.getInputString = function () {
    return this.arr.join(",");
  };

  // Destroy
  TagsInput.prototype.destroy = function () {
    this.orignal_input.removeAttribute("hidden");

    // ⚡ Keep the ID intact
    var currentId = this.orignal_input.id;
    delete this.orignal_input;

    var self = this;
    Object.keys(this).forEach(function (key) {
      if (self[key] instanceof HTMLElement) self[key].remove();
      if (key != "options") delete self[key];
    });

    this.orignal_input.id = currentId; // restore ID
    this.initialized = false;
  };

  // Private init
  function init(tags) {
    tags.wrapper.append(tags.input);
    tags.wrapper.classList.add(tags.options.wrapperClass);
    tags.orignal_input.setAttribute("hidden", "true");
    tags.orignal_input.parentNode.insertBefore(
      tags.wrapper,
      tags.orignal_input
    );
  }

  // Private events
  function initEvents(tags) {
    tags.wrapper.addEventListener("click", function () {
      tags.input.focus();
    });

    tags.input.addEventListener("keydown", function (e) {
      var str = tags.input.value.trim();

      if (~[9, 13, 188].indexOf(e.keyCode)) {
        e.preventDefault();
        tags.input.value = "";
        if (str != "") tags.addTag(str);
      }
    });
  }

  TagsInput.defaults = {
    selector: "",
    wrapperClass: "tags-input-wrapper",
    tagClass: "tag",
    max: null,
    duplicate: false,
  };

  window.TagsInput = TagsInput;
})();

// Example init
var tagInput1 = new TagsInput({
  selector: "tag-input1",
  duplicate: false,
});

var tagInput2 = new TagsInput({
  selector: "tag-input2",
  duplicate: false,
});




$("#submit-btn").click(function() {


	$('#Event_log_savequery').hide();
	$('#Event_log_editquery').hide();
	$('#Event_log').show();


	if (!addNodeCheck()) {
		document.getElementById("windowsAllDetails1").innerHTML = "";
		event.preventDefault();

	} else if (addNodeCheck()) {
		callToolTip3('kqlQuery', 'hide');

		kqlsearch('today');
		

		console.log('titlequery' + $('#TitleQuery').text());
		if ($('#TitleQuery').text().trim() === '') {
			$('#querytitle').hide();
		} else {
			console.log('titlequery' + $('#TitleQuery').text());
			$('#querytitle').show();
		}


	}

}).show();

$('#tags-btn').on('click', function(e) {
    e.preventDefault();
    $('#savedQueryList').toggle();
    
    // Your existing AJAX code for loading the query list
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/geographicaldashboard/EventPieCharttag";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
    }).done(function(data) {
        var titles = [];
        titles.push('please select');
        for (let i = 0; i < data.length; i++) {
            titles.push(data[i]['Title']);
        }

        var selectColor = document.getElementById('selectColor');
        selectColor.innerHTML = '';
        titles.forEach(function(title) {
            var option = document.createElement('option');
            option.value = title;
            option.text = title;
            selectColor.appendChild(option);
        });

        $("#selectColor").select2();
        setTimeout(function() {
            var searchInput = $('.select2-search__field');
            if (searchInput.length > 0) {
                searchInput.attr('placeholder', 'Search');
            }
        }, 10);

        $('#selectColor').show();
        $("#selectColor").select2("open");
    });
});

// Close dropdown when clicking elsewhere
$(document).on('click', function(e) {
    if (!$(e.target).closest('#tags-btn, #savedQueryList').length) {
        $('#savedQueryList').hide();
    }
});


$('#closejson').on('click', function() {

	$('#modal-opensearch').modal('hide');

})



$("#editdevice_button").click(function() {

	if (!addUpdateCheck()) {
		
		event.preventDefault();

	}
	else if (addUpdateCheck()) {
		
		$('#taglabel').hide();
		callToolTip3('kqlQuery', 'hide');
		callToolTip3('Title', 'hide');
		callToolTip3('Description', 'hide');
		callToolTip3('Tag', 'hide');
//alert( $("#ToDateLabel").val())
		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/geographicaldashboard/insertQuerieswithTag";
		//
//		alert(totaltime);
		$("#loaderspinner").show();
		
		
		
		$.ajax({
			type: 'POST',
			url: serviceUrl,
			data: 'query=' + $("#kqlQuery").val() + '&FromDate=' + $('#FromDate').val()
				+ '&ToDate=' + $('#ToDate').val() + '&Title=' + $('#Title').val() + '&Description=' + $('#Description').val() + '&Tag=' + $('#tag-input1').val()+'&label='+$("#ToDateLabel").val()


		}).done(function(data) {


			if (data.includes('success')) {
				if (data == 'success') {
					swal({
						background: '#191c24',
						title: "Successful!",
						text: "Query Saved Successfully!",
						type: "success",
						width: 300,
						
						buttons: false,
						allowOutsideClick: false,
						preConfirm: function() {
							var l = window.location;
							var base_url = l.protocol + "//" + l.host + "/"
								+ l.pathname.split('/')[1];
							window.location.href = base_url + "/dashboard/QueryDashboardd";
						}
					});
				}
			}
			else if (data.includes('Duplicate found')) {

				swal({
					background: '#191c24',
					title: "Duplicate!",
					text: "Duplicate Query Found!",
					type: "warning",
					width: 300,
					
					buttons: false,
					allowOutsideClick: false,
					
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url + "/dashboard/QueryDashboardd";
					}
				});



			}
			else {

				swal({
					background: '#191c24',
					title: "Error!",
					text: "Query not Saved!",
					type: "error",
					width: 300,
					// showCancelButton: false,
					// confirmButtonClass: "btn btn-danger",
					// cancelButtonClass: "btn btn-danger m-l-10",
					// confirmButtonText: "OK",
					buttons: false,
					allowOutsideClick: false,
					// }).then(function (data) {
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url + "/dashboard/QueryDashboardd";
					}
				});

				$("#loaderspinner").hide();

			}

		})

	}

}).show();



$("#Update_query").click(function() {
	console.log('id::::' + $('#documentid').val());
	if (!addUpdateCheckedit()) {
		
		event.preventDefault();

	}
	else if (addUpdateCheckedit()) {
		// $('#tageditlabel').hide();

		$('#tageditlabel').hide();
		callToolTip3('kqlQuery', 'hide');
		callToolTip3('TitleEdit', 'hide');
		callToolTip3('DescriptionEdit', 'hide');
		callToolTip3('Tagedit', 'hide');

		// kqlsearch('today');

		var l = window.location;
		var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
		var serviceUrl = base_url + "/geographicaldashboard/updateQuerieswithTag";
		//
		
		$("#updateloaderspinner").show();
		$.ajax({
			type: 'POST',
			url: serviceUrl,
			data: 'query=' + $("#kqlQuery").val() + '&FromDate=' + $('#FromDate').val()
				+ '&ToDate=' + $('#ToDate').val() + '&Title=' + $('#TitleEdit').val() + '&Description=' + $('#DescriptionEdit').val() + '&Tag=' + $('#tag-input2').val() + '&documentid=' + $('#documentid').val()


		}).done(function(data) {
			console.log('data' + data);

			swal({
				background: '#191c24',
				title: "Successful!",
				text: "Query Updated Successfully!",
				type: "success",
				width: 300,
				// showCancelButton: false,
				// confirmButtonClass: "btn btn-danger",
				// cancelButtonClass: "btn btn-danger m-l-10",
				// confirmButtonText: "OK",
				buttons: false,
				allowOutsideClick: false,
				preConfirm: function() {
					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
					window.location.href = base_url + "/dashboard/QueryDashboardd";
				}
			});
			
			$("#updateloaderspinner").hide();


		})

	}

}).show();


var addUpdateCheck = function() {
	indexError = 0;

	if ($('#Title').val().trim() === '') {
		callToolTip3('Title', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#kqlQuery').val().trim() === '') {
		callToolTip3('kqlQuery', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#Description').val().trim() === '') {
		callToolTip3('Description', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#tag-input1').val().trim() === '') {

		$('#taglabel').show();

	}


	if (indexError > 0) {
		return false;

	} else {

		return true;
	}

};


var addUpdateCheckedit = function() {
	indexError = 0;

	if ($('#DescriptionEdit').val().trim() === '') {
		callToolTip3('DescriptionEdit', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#kqlQuery').val().trim() === '') {
		callToolTip3('kqlQuery', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}

	if ($('#tag-input2').val().trim() === '') {
		$('#tageditlabel').show();
	}

	if ($('#TitleEdit').val().trim() === '') {
		callToolTip3('TitleEdit', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}


	if (indexError > 0) {
		return false;

	} else {

		return true;
	}

};


var addNodeCheck = function() {

	indexError = 0;

	if ($('#kqlQuery').val().trim() === '') {
		callToolTip3('kqlQuery', 'show');
		if (indexError === 0) {

		}
		indexError = indexError + 1;
	}


	if (indexError > 0) {
		return false;

	} else {

		return true;
	}
};


function close_updatemodal() {

	$('#modal-editquery').modal('hide');
	// callToolTip3()
	callToolTip3('kqlQuery', 'hide');
	callToolTip3('TitleEdit', 'hide');
	callToolTip3('DescriptionEdit', 'hide');
	callToolTip3('Tagedit', 'hide');
	$('#TitleEdit').val();
	$('#DescriptionEdit').val();
	$('#Tagedit').val();
	$('#tag-input2').val();

	
}

function close_update() {

	$('#modal-editdevice').modal('hide');
	// callToolTip3()
	callToolTip3('kqlQuery', 'hide');
	callToolTip3('Title', 'hide');
	callToolTip3('Description', 'hide');
	callToolTip3('Tag', 'hide');
	$('#Title').val();
	$('#Description').val();
	$('#Tag').val();

}



var callToolTip3 = function(fieldName, status) {

	if (fieldName === "kqlQuery") {
		var errorMessage = "<span>Please Enter Query<span>";
	}

	else if (fieldName === "Title") {
		var errorMessage = "<span>Please Enter Title<span>";
	}
	else if (fieldName === "Description") {
		var errorMessage = "<span>Please Enter Description<span>";
	}

	else if (fieldName === "Tag") {
		var errorMessage = "<span>Please Enter Tag<span>";
	}

	else if (fieldName === "tag-input1") {
		var errorMessage = "<span>Please Enter Tag<span>";
	}



	else if (fieldName === "TitleEdit") {
		var errorMessage = "<span>Please Enter Title<span>";
	}
	else if (fieldName === "DescriptionEdit") {
		var errorMessage = "<span>Please Enter Description<span>";
	}

	else if (fieldName === "Tagedit") {
		var errorMessage = "<span>Please Enter Tag<span>";
	}

	$("#" + fieldName).tooltip({
		trigger: 'manual',
		placement: 'top',
		title: errorMessage,
		animation: true,
		delay: 1000,
		html: true
	});

	if (status === "show") {

		$("#" + fieldName).tooltip('show');

	} else {
		$("#" + fieldName).tooltip('hide');
	}



};


function kqlsearch(timerange) {
	$('#kqlspinners').show();
	// $('#Event_log3').hide();

	var FromDate1 = $('#FromDate').val();
	var ToDate1 = $('#ToDate').val();
	$("#datetime").html(FromDate1 + ' to ' + ToDate1);


	$("#from_date").text(FromDate1);
	$("#to_date").text(ToDate1);
	var columns = [];

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geographicaldashboard/listquery";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		data: 'query=' + $("#kqlQuery").val() + '&FromDate=' + $('#FromDate').val()
			+ '&ToDate=' + $('#ToDate').val(),


	}).done(function(data) {



		$('#headerspinner').hide();

		$('#loaderrrr').hide();

		$('#kqlspinners').hide();
		
		$('#Event_log').show();

		// 10 by default
		console.log("data:" + JSON.stringify(data));



		if (data == 'Bad') {
			document.getElementById("windowsAllDetails1").innerHTML = "Bad Request";
			$('.savequery').hide();


			$('#exportdiv').hide();


		}
		else {
			$('.savequery').hide();

			$('#exportdiv').show();
			
			var columnNames = data[0].columns;
			var rows = data[0].rows;
			createTable(rows, columnNames);

			console.log("Rows:", JSON.stringify(rows));
			console.log("Columns:", columnNames);
		
			for (var i in columnNames) {
				columns.push({
					data: columnNames[i],
					title: columnNames[i]
				});
			}
			console.log("Columns push:", columns);
		}

	});

}


function createTable(tableData, coldata) {

	var myTableDiv = document.getElementById("myDynamicTable");

	// myTableDiv.innerHTML="";

	var table = document.getElementById("windowsAllDetails1")
		, tableBody = document.createElement('tbody');
	table.innerHTML = "";
	const header = document.createElement("thead");
	const headerRow = document.createElement("tr");
	header.appendChild(headerRow);
	for (const column of coldata) {
		const newCell = document.createElement("th");
		newCell.scope = "col"
		newCell.textContent = column;
		headerRow.appendChild(newCell);
	}



	tableData.forEach(function(rowData) {
		var row = document.createElement('tr');

		rowData.forEach(function(cellData) {
			var cell = document.createElement('td');
			cell.appendChild(document.createTextNode(cellData));
			row.appendChild(cell);
		});

		tableBody.appendChild(row);
	});

	table.appendChild(tableBody);
	table.appendChild(header);

	myTableDiv.appendChild(table);
}



$(document).ready(function() {


})

document.getElementById('tags-btn').addEventListener('click', function() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geographicaldashboard/EventPieCharttag";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
	}).done(function(data) {
		var titles = [];

		titles.push('please select');

		for (let i = 0; i < data.length; i++) {
			titles.push(data[i]['Title']);
		}

		var selectColor = document.getElementById('selectColor');

		// Remove existing options
		selectColor.innerHTML = '';

		// Add new options
		titles.forEach(function(title) {
			var option = document.createElement('option');
			option.value = title;
			option.text = title;
			selectColor.appendChild(option);
		});

		// Initialize Select2 after populating options
		$("#selectColor").select2();

		setTimeout(function() {
			// Find the Select2 search input element
			var searchInput = $('.select2-search__field');

			// Check if the search input element exists
			if (searchInput.length > 0) {
				// Set the placeholder attribute for the search input
				searchInput.attr('placeholder', 'Search');
			}
		}, 10);


		$('#selectColor').show();
		$("#selectColor").select2("open");
	});

	$('#selectColor').on('change', function() {
		var tagname = $(this).val();
		console.log('Selected value: ' + tagname);
		viewhostip(tagname);

	});
});



window.onload = function() {

	$('#Event_log_savequery').hide();
	$('#Event_log_editquery').hide();
	var inputElement = document.querySelector('.tags-input-wrapper input');

	inputElement.placeholder = "Add tags";

	adjustTableHeadersWidth();



// $('#FromDate').datetimepicker({
// autoclose: true,
// format: "yyyy-mm-ddThh:ii:ss",
// todayHighlight: !0
// }).on('change', function() {
// callToolTipCreateUser('FromDate', 'hide');
// });
//
//
// $('#ToDate').datetimepicker({
// autoclose: true,
// format: "yyyy-mm-ddThh:ii:ss",
// todayHighlight: !0
// }).on('change', function() {
// callToolTipCreateUser('ToDate', 'hide');
// });
	
	
	
	
	// Initialize datetimepickers
	$('#FromDate').datetimepicker({
	    autoclose: true,
	    format: "yyyy-mm-ddThh:ii:ss",
	    todayHighlight: true
	}).on('show', function () {
	    $(this).datetimepicker('update', parseInputDate($(this).val()));
	}).on('change', function () {
	    callToolTipCreateUser('FromDate', 'hide');
	});

	$('#FromDateVisible').datetimepicker({
	    autoclose: true,
	    format: "yyyy-mm-ddThh:ii:ss",
	    todayHighlight: true
	}).on('show', function () {
	    $(this).datetimepicker('update', parseInputDate($(this).val()));
	}).on('change', function () {
	    callToolTipCreateUser('FromDate', 'hide');
	});

	$('#ToDate').datetimepicker({
	    autoclose: true,
	    format: "yyyy-mm-ddThh:ii:ss",
	    todayHighlight: true
	}).on('show', function () {
	    $(this).datetimepicker('update', parseInputDate($(this).val()));
	}).on('change', function () {
	    callToolTipCreateUser('ToDate', 'hide');
	});

	$('#FromDateVisible').on('change', function () {
	    const toDateVal = $(this).val();
	    if (!toDateVal) return;

	    // Parse input like "yyyy-MM-ddThh:mm:ss" into a Date object


	    const toDate = parseLocalISO(toDateVal);
	    const labelType = $(this).data('label'); // "Last" or "After"
	    const durationLabel = $(this).data('id'); // e.g., "7d", "1h"

	    let fromDate = new Date(toDate);

	    if (labelType === "Last") {
	        // From = To - duration
	        if (durationLabel.endsWith("m")) fromDate.setMinutes(fromDate.getMinutes() - parseInt(durationLabel));
	        else if (durationLabel.endsWith("h")) fromDate.setHours(fromDate.getHours() - parseInt(durationLabel));
	        else if (durationLabel.endsWith("d")) fromDate.setDate(fromDate.getDate() - parseInt(durationLabel));
	        else if (durationLabel.endsWith("w")) fromDate.setDate(fromDate.getDate() - 7 * parseInt(durationLabel));
	        else if (durationLabel.endsWith("y")) fromDate.setFullYear(fromDate.getFullYear() - parseInt(durationLabel));

	    } else if (labelType === "After") {
	        // To = From + duration
	        fromDate = new Date(toDate); // FromDate is now
	        if (durationLabel.endsWith("m")) toDate.setMinutes(toDate.getMinutes() + parseInt(durationLabel));
	        else if (durationLabel.endsWith("h")) toDate.setHours(toDate.getHours() + parseInt(durationLabel));
	        else if (durationLabel.endsWith("d")) toDate.setDate(toDate.getDate() + parseInt(durationLabel));
	        else if (durationLabel.endsWith("w")) toDate.setDate(toDate.getDate() + 7 * parseInt(durationLabel));
	        else if (durationLabel.endsWith("y")) toDate.setFullYear(toDate.getFullYear() + parseInt(durationLabel));
	    }

	    // Convert to Local ISO string
	    function toLocalISOString(date) {
	        const pad = n => n.toString().padStart(2,'0');
	        return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
	    }

	    $("#FromDate").val(toLocalISOString(fromDate));
	    $("#ToDate").val(toLocalISOString(toDate));
	    
	});


	
//	onclickdropdwn('Now', '24h');
	
	  $('#CustomDateDiv').hide(); 

	queryAutocomplete();

// var l = window.location;
// var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
// var serviceUrl = base_url + "/dashboard/getfieldnames";
// var serviceUrlnew = base_url + "/geographicaldashboard/queriesList";
//
// $.ajax({
// type: 'POST',
// url: serviceUrl,
// dataType: 'json',
//

// }).done(function(data) {
//		
// const allKeysSet = new Set();
//		
// for (let i = 0; i < data.length; i++) {
// collectKeys(data[i], allKeysSet);
// }
//		
// var allKeys1 = Array.from(allKeysSet);
//		
//
// $("#kqlQuery").autocomplete({
// source: function(request, response) {
// // Check if the last character is a space or if the input is empty
// if (request.term.slice(-1) === ' ' || request.term.length === 0) {
// response(allKeys1); // Return all suggestions
// } else {
// // Optional: Filter the suggestions based on the input
// var lastTerm = request.term.split(' ').pop();
// var filteredKeys = $.grep(allKeys1, function(key) {
// return key.toLowerCase().startsWith(lastTerm.toLowerCase());
// });
// response(filteredKeys);
// }
// },
// minLength: 0,
// select: function(event, ui) {
// var terms = this.value.split(' ');
// // Remove the current input (last term) if it's not a space
// if (terms[terms.length - 1] !== '') terms.pop();
// // Add the selected item
// terms.push(ui.item.value);
// // Add placeholder to get the space at the end
// terms.push('');
// this.value = terms.join(' ');
//
// return false;
// }
// }).focus(function() {
//			
// $(this).autocomplete("search", $(this).val());
// });
//
// console.log('merged array:::' + allKeys1);
//
// })
	
	
	// sql query fields
	
	 $("#querySpinner").show();
	  
	  var l = window.location;
	    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	    var serviceUrl = base_url + "/QueryDashboards/getAllFieldNames";
	    
	    $.ajax({
	        type: 'POST',
	        url: serviceUrl,
	        dataType: 'json',
	    }).done(function(data) {
// alert("fields "+ JSON.stringify(data));
	        $("#querySpinner").hide();
	        kqlFields = data;
	    });
	  


}

function collectKeys(obj, keysSet) {
	for (const key in obj) {
		if (typeof obj[key] === 'object' && obj[key] !== null) {
			collectKeys(obj[key], keysSet);
		} else {
			keysSet.add(key);
		}
	}
}


document.addEventListener('keyup', event => {
	// alert('hii')
	if (event.code === 'Space') {
		console.log('hii in space')
		
	}
})


function updateAutComplete(type, value) {
	console.log(value)
	var jsonaArray = [];
	var jsonObject = new Object();
	var event1 = value;
	var myArray = []
	myArray.push(event1);
	// console.log(" counter " + value);
	if (event1.includes(" ")) {
		myArray = event1.split(" ");
	}
	// document.getElementById("branch").innerHTML = myArray[1];

	var counterOfSplit = 0;
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/getfieldnames";
	//
	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',
		
	}).done(function(data) {
		// alert(JSON.stringify(data));
		var src = [];
		var keys = [];

		const allKeysSet = new Set();

		for (let i = 0; i < data.length; i++) {
			collectKeys(data[i], allKeysSet);
		}

		var allKeys1 = Array.from(allKeysSet);
		var arrayofsearchsuggestion = []


		console.log(allKeys1);


		var columns = allKeys1;
		var operators = ['equal', 'not_equal', 'contains',
			'not_contains', 'in', 'not_in', 'begins_with',
			'not_begins_with'];

		var joints = ['and', 'or'];


		var items = null;


		var text = value;

		for (let i = myArray.length - 1; i >= 0; i--) {

			text = myArray[i];
			if (text !== '') {
				console.log("[INFO] last word to be validated " + text);
				break;
			}
		}

		if (text.trim().length == 0) {


			console.log("Blank Value found at index :" + text);
			items = allKeys1;
		} else {

			if (columns.includes(text)) {
				console.log("columns Value found at index " + text);
				callToolTipSearchBAr1();
				items = ['equal', 'not_equal', 'contains', 'not_contains', 'in',
					'not_in', 'begins_with', 'not_begins_with'];

			} else if (operators.includes(text)) {



			} else if (joints.includes(text)) {



				items = allKeys1;

			} else {


				if (text.includes("\"")) {

					var countOfCharacters = (text.match(/\"/g) || []).length

					if (countOfCharacters == 2) {
						items = ['and', 'or'];

					}

				} else {

				}

			}
		}

		console.log("[INFO] wilaa suggest " + items);
		if (items != null) {
		
			$("#kqlQuery").autocomplete(
				{
					minLength: 0,
					source: function(request, response) {


						response($.ui.autocomplete.filter(items, extractLast(request.term)));
					},
					focus: function() {
						return false;
					},
					select: function(event, ui) {
						var terms = split(this.value);
						// remove the current input
						terms.pop();
						// add the selected item
						terms.push(ui.item.value);
						// add placeholder to get the comma-and-space at the end
						terms.push("");
						this.value = terms.join(" ");
						qString += this.value;
						inputcount++;
						updateAutComplete(inputcount, this.value);
						return false;
					}
				});
		} else {


			$("#kqlQuery").autocomplete("disable");



		}
	})
}

function split(val) {
	// console.log("1split " + val);
	var tet = val.split(/\s/g);
	// console.log("2split " + tet);
	return tet;
}
function extractLast(term) {
	// console.log("extractLast " + term);
	return split(term).pop();
}


var qString = "";


function callToolTipSearchBAr1() {
	$("#kqlQuery").tooltip('hide');

	var suggestionMassege = "<span>Select your operator<span>";

	$("#kqlQuery").tooltip({
		trigger: 'manual',
		placement: 'top',
		title: suggestionMassege,
		animation: true,
		delay: 1000,
		html: true
	});
	$("#kqlQuery").tooltip('show');

}

function callToolTipSearchBAr2() {


	var suggestionMassege = "<span>press down arrow to start<span>";

	$("#kqlQuery").tooltip({
		trigger: 'manual',
		placement: 'top',
		title: suggestionMassege,
		animation: true,
		delay: 1000,
		html: true
	});
	$("#kqlQuery").tooltip('show');

}

$('#open-btn').on('click', function() {

	if (!addNodeCheck()) {
		document.getElementById("windowsAllDetails1").innerHTML = "";
		event.preventDefault();

	}
	else if (addNodeCheck()) {
		callToolTip3('kqlQuery', 'hide');
		$('#Event_log_editquery').hide();
		$('#Event_log').hide();
		$('#Event_log_savequery').show();

	}

})



$('#edit-query').on('click', function() {
	// alert('alert open')

	if (!addNodeCheck()) {
		document.getElementById("windowsAllDetails1").innerHTML = "";
		event.preventDefault();

	}
	else if (addNodeCheck()) {
		callToolTip3('kqlQuery', 'hide');

		// $('#modal-editquery').modal('show');
		$('#Event_log_savequery').hide();
		$('#Event_log').hide();
		$('#Event_log_editquery').show();

		;

	}


})


$('#save-btn').on('click', function() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geographicaldashboard/insertQueries";
	//
	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: 'query=' + $("#kqlQuery").val() + '&FromDate=' + $('#FromDate').val()
			+ '&ToDate=' + $('#ToDate').val()


	}).done(function(data) {

		
		if (data.includes('success')) {
			if (data == 'success') {
				swal({
					background: '#191c24',
					title: "Successful!",
					text: "Query Saved Successfully!",
					type: "success",
					width: 300,
					
					buttons: false,
					allowOutsideClick: false,
					preConfirm: function() {
						var l = window.location;
						var base_url = l.protocol + "//" + l.host + "/"
							+ l.pathname.split('/')[1];
						window.location.href = base_url + "/dashboard/QueryDashboardd";
					}
				});
			}
		}
		else if (data.includes('Duplicate found')) {

			swal({
				background: '#191c24',
				title: "Duplicate!",
				text: "Duplicate Query Found!",
				type: "warning",
				width: 300,
				// showCancelButton: false,
				// confirmButtonClass: "btn btn-danger",
				// cancelButtonClass: "btn btn-danger m-l-10",
				// confirmButtonText: "OK",
				buttons: false,
				allowOutsideClick: false,
				// }).then(function (data) {
				preConfirm: function() {
					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
					window.location.href = base_url + "/dashboard/QueryDashboardd";
				}
			});



		}
		else {

			swal({
				background: '#191c24',
				title: "Error!",
				text: "Query not Saved!",
				type: "error",
				width: 300,
				// showCancelButton: false,
				// confirmButtonClass: "btn btn-danger",
				// cancelButtonClass: "btn btn-danger m-l-10",
				// confirmButtonText: "OK",
				buttons: false,
				allowOutsideClick: false,
				// }).then(function (data) {
				preConfirm: function() {
					var l = window.location;
					var base_url = l.protocol + "//" + l.host + "/"
						+ l.pathname.split('/')[1];
					window.location.href = base_url + "/dashboard/QueryDashboardd";
				}
			});



		}
	});

})



function removeDuplicates(arr) {
	var uniqueArray = [];
	var uniqueMap = {};

	for (var i = 0; i < arr.length; i++) {
		var item = arr[i];
		// Convert each object to a string for comparison
		var key = JSON.stringify(item);
		if (!uniqueMap[key]) {
			uniqueArray.push(item);
			uniqueMap[key] = true;
		}
	}

	return uniqueArray;
}

$(window).on('resize', function() {
	adjustTableHeadersWidth();
});


$('#modal-opensearch').on('shown.bs.modal', function() {
	setTimeout(function() {
		adjustTableHeadersWidth();
	}, 500); // Adjust the delay as needed
});


function adjustTableHeadersWidth() {
	$('#EventAllDetails1').find('thead th').each(function(index) {
		var dataWidth = $('#EventAllDetails1').find('tbody tr:eq(0) td:eq(' + index + ')').width();
		$(this).width(dataWidth);
	});
}
var callToolTipCreateUser = function(fieldName, status) {

	if (fieldName == "FromDate") {
		var errorMessage = "<span>Please select From Date<span>";
	} else if (fieldName == "ToDate") {
		var errorMessage = "<span>Please Select To Date<span>";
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

function viewhostip(tagname) {
    console.log('tagname: ' + tagname);

    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/geographicaldashboard/queriesbytagname";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: { tag: tagname }
    }).done(function (data) {
        if (!data || data.length === 0) {
            console.warn("No data found for tag:", tagname);
            return;
        }

        const item = data[0];
        console.log('data:', JSON.stringify(item));

        // Populate fields
        $('#kqlQuery').val(item.query);
        $('#TitleEdit').val(item.title);
        $('#DescriptionEdit').val(item.description);

        // Handle tags
        let taglist = item.tag;
        let elementsArray = [];

        if (taglist && taglist.includes(',')) {
            taglist.split(',').forEach(tag => {
                if (tag.trim()) elementsArray.push(tag.trim());
            });
        } else if (taglist) {
            elementsArray.push(taglist.trim());
        }

        tagInput2.addData(elementsArray);

        // Metadata
        $('#documentid').val(item.id);
        $('#TitleQuery').html(item.title);
        $('#edit-query').show();
        $('#modal-opensearch').modal('hide');

        // Handle label time range
        if (item.label && item.label.includes("~")) {
            const [label, time] = item.label.split("~").map(s => s.trim());
            const localfrDateStr = convertUtcToLocalISOString(item.fromdate);
            const localtoDateStr = convertUtcToLocalISOString(item.todate);
            console.log(localfrDateStr+":"+localtoDateStr); //
            // ✅ Pass fromdate & todate if label is Custom~Custom
            if (label === "Custom" && time === "Custom") {
                onclickdropdwn(label, time,localfrDateStr, localtoDateStr);
            } else {
                onclickdropdwn(label, time,null,null);
            }
        }

    }).fail(function (xhr, status, error) {
        console.error('AJAX error:', error);
    });
}
function convertUtcToLocalISOString(utcDateStr) {
    const date = new Date(utcDateStr); // Parses UTC automatically
    const pad = n => n.toString().padStart(2, '0');

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

$('#submitdate').on('click', function() {

	$('#headerspinnerexport').show();
	
})
function exportData() {
	
	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];

	var serviceUrl = base_url + "/geographicaldashboard/resultqueryexport" +
		"?query=" + encodeURIComponent($("#kqlQuery").val()) +
		"&FromDate=" + encodeURIComponent($('#FromDate').val()) +
		"&ToDate=" + encodeURIComponent($('#ToDate').val())
	//


	var anchor = $('<a></a>');

	// Set the href attribute to the endpoint URL
	anchor.attr('href', serviceUrl);

	
	anchor.attr('download', 'Empty.xlsx');
	// $('#headerspinnerexport').hide();
	// Append the anchor element to the document body
	$('body').append(anchor);

	// Trigger a click event on the anchor element
	anchor[0].click();

	anchor.remove();
	
	setTimeout(function() {
		$('#headerspinnerexport').hide();
	}, 1000);
	

}

function queryAutocomplete() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/geographicaldashboard/EventPieCharttag";

	//
	// var uniqueData;
	$.ajax({
		type: 'POST',
		url: serviceUrl,
		dataType: 'json',


	}).done(function(data) {


		console.log('suggestion:' + JSON.stringify(data));
		const allKeysSet = new Set();

		var titles = new Array();

		for (let i = 0; i < data.length; i++) {
			titles.push(data[i]['Title']);
			
		}


		$("#SqlQuery").autocomplete({
			source: function(request, response) {
				// Check if the last character is a space or if the input is
				// empty
				if (request.term.slice(-1) === ' ' || request.term.length === 0) {
					response(titles); // Return all suggestions
				} else {
					// Optional: Filter the suggestions based on the input
					var lastTerm = request.term.split(' ').pop();
					var filteredKeys = $.grep(titles, function(key) {
						return key.toLowerCase().startsWith(lastTerm.toLowerCase());
					});
					response(filteredKeys);
				}
			},
			minLength: 0, // Set to 0 to show suggestions even when there's no
							// input

			open: function() {
				$("ul.ui-menu").width($(this).innerWidth());
			},
			select: function(event, ui) {
				var terms = this.value.split(' ');

				if (terms[terms.length - 1] !== '') terms.pop();
				
				terms.push(ui.item.value);
				
				terms.push('');
				this.value = terms.join(' ');
			
				viewhostip(this.value);


				return false; 
			}
		}).focus(function() {
			
			$(this).autocomplete("search", $(this).val());
		});
	})
}




// //////////// SQL query code ///////////////


var kqlFieldsBk = {
  "baseFields": [
      "winlog.event_id.keyword",
      "file.path",
      "event.category",
      "host.name.keyword",
      "dns.question.subdomain",
      "event.category.keyword",
      "process.hash.sha256",
      "event.outcome.keyword",
      "source",
      "host.hostname",
      "destination.geo",
      "file.hash",
      "process.hash.md5.keyword",
      "network.connected_to.keyword",
      "host",
      "source.ip",
      "host.name",
      "logger_ip",
      "file.directory.keyword",
      "event.kind",
      "event.outcome",
      "file.hash.sha256.keyword",
      "domainname",
      "dns",
      "destination.geo.region_iso_code.keyword",
      "process.args.keyword",
      "event.provider",
      "event.code",
      "source.port",
      "process.hash",
      "host.hostname.keyword",
      "event.module.keyword",
      "destination.geo.country_name.keyword",
      "destination.port",
      "dns.question.registered_domain.keyword",
      "process.parent",
      "destination",
      "process.entity_id",
      "network",
      "host.ip",
      "file",
      "network.protocol",
      "event.type.keyword",
      "event.module",
      "file.hash.sha256",
      "dns.question.registered_domain",
      "process.command_line.keyword",
      "process.entity_id.keyword",
      "destination.geo.city_name.keyword",
      "event",
      "host.id",
      "dns.question.name",
      "process.executable",
      "network.type",
      "network.type.keyword",
      "file.directory",
      "process",
      "winlog",
      "process.args_count",
      "file.name",
      "process.args",
      "network.transport.keyword",
      "network.transport",
      "process.parent.args",
      "event.action",
      "file.name.keyword",
      "process.parent.args.keyword",
      "event.type",
      "process.command_line",
      "event.dataset",
      "dns.question"
  ],
  "tablenames": [
      "winlog_events",
      "file_system",
      "event_logs",
      "host_data",
      "dns_records",
      "process_info",
      "network_activity",
      "security_events"
  ],
//  "fieldValues": {
//      "winlog.event_id.keyword": [],
//      "file.path": ["/var/log/system.log", "/etc/passwd", "data/newData"],
//      "event.category": ["process", "iam", "network"],
//      "host.name.keyword": ["server1", "server2", "workstation1"],
//      "dns.question.subdomain": [],
//      "event.category.keyword": [],
//      "process.hash.sha256": [],
//      "event.outcome.keyword": [],
//      "source": [
//          "{port=2425, domain=host.docker.internal, ip=192.168.0.39}",
//          "{port=2425, domain=-, ip=192.168.0.255}",
//          "{port=59157, domain=OmkarD, ip=192.168.0.80}",
//          "{port=2425, domain=OmkarD, ip=192.168.0.80}"
//      ],
//      "host.hostname": ["OmkarD", "Neeraj-Sharma"],
//      "destination.geo": [],
//      "file.hash": [],
//      "process.hash.md5.keyword": [],
//      "network.connected_to.keyword": [],
//      "host": [
//          "{hostname=Neeraj-Sharma, os={build=19045.4780, kernel=10.0.19041.4780 (WinBuild.160101.0800), name=Windows 10 Pro, type=windows, family=windows, version=10.0, platform=windows}, ip=[fe80::c069:2d3a:ef07:2147, 192.168.0.39], name=Neeraj-Sharma.velox.co.in, id=5a18c822-4b87-43d5-ae7b-cb1046f66b9b, mac=[74:56:3c:83:4c:8d], architecture=x86_64}",
//          "{hostname=OmkarD, os={build=26100.4349, kernel=10.0.26100.4343 (WinBuild.160101.0800), name=Windows 10 Pro, type=windows, family=windows, version=10.0, platform=windows}, ip=[fe80::3ed0:78a5:da77:aa6d, 192.168.0.80], name=OmkarD, id=78761336-ba80-4570-8718-7c7c27186643, mac=[74:56:3c:e9:b0:b4], architecture=x86_64}"
//      ],
//      "source.ip": ["192.168.0.255", "192.168.0.39", "192.168.0.80"],
//      "host.name": ["OmkarD", "Neeraj-Sharma.velox.co.in"],
//      "logger_ip": ["192.168.0.39", "192.168.0.80"],
//      "file.directory.keyword": [],
//      "event.kind": ["event"],
//      "event.outcome": ["success", "failure"],
//      "file.hash.sha256.keyword": [],
//      "domainname": [],
//      "dns": [],
//      "destination.geo.region_iso_code.keyword": [],
//      "process.args.keyword": [],
//      "event.provider": ["Microsoft-Windows-Security-Auditing", "Microsoft-Windows-Sysmon"],
//      "event.code": ["5152", "3", "26", "5156", "5157", "5158", "4688", "4689"],
//      "source.port": ["2425", "59157"],
//      "process.hash": [],
//      "host.hostname.keyword": [],
//      "event.module.keyword": [],
//      "destination.geo.country_name.keyword": [],
//      "destination.port": ["2425", "3389"],
//      "dns.question.registered_domain.keyword": [],
//      "process.parent": ["{name=chrome.exe, executable=C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe}"],
//      "destination": [
//          "{port=2425, domain=DESKTOP-A48MF2P, ip=192.168.0.30}",
//          "{port=2425, domain=-, ip=192.168.0.206}",
//          "{port=3389, domain=Vikas-Team-Test, ip=192.168.0.40}",
//          "{port=2425, domain=DESKTOP-5B7J8V8, ip=192.168.0.89}"
//      ],
//      "process.entity_id": [
//          "{5a18c822-1769-6848-0101-000000003401}",
//          "{78761336-a43c-684a-7109-000000000300}",
//          "{78761336-d74f-6849-3202-000000000300}"
//      ],
//      "network": [
//          "{protocol=-, community_id=1:CRwPZSCGCn0ha9rjYYxa5zB4YU8=, transport=udp, type=ipv4, direction=egress}",
//          "{protocol=-, community_id=1:+X3vGjqVYvbh+7o1MGYk749IWGo=, transport=udp, type=ipv4, direction=ingress}",
//          "{protocol=-, community_id=1:8C+Olw9qdyEMMNK344h8nWw8OAw=, transport=udp, type=ipv4, direction=egress}",
//          "{protocol=-, community_id=1:oZegNgLdwn/kC8xJOidOaV/hmkQ=, transport=udp, type=ipv4, direction=ingress}",
//          "{protocol=-, community_id=1:dPxcbfSQdV2oETuaCJJ8YlBVk9I=, transport=udp, type=ipv4, direction=ingress}",
//          "{protocol=-, community_id=1:+veJKUSidH6crWopPpCY1cpKL54=, transport=udp, type=ipv4, direction=egress}",
//          "{protocol=ms-wbt-server, community_id=1:lkx7M1a65TiZ9Sui6T1sHURloEY=, transport=udp, type=ipv4, direction=ingress}",
//          "{protocol=-, community_id=1:1MPcy3Tu8eK7QqG/jfiiiS9Oux4=, transport=udp, type=ipv4, direction=egress}"
//      ],
//      "host.ip": ["fe80::3ed0:78a5:da77:aa6d", "192.168.0.39", "192.168.0.80", "fe80::c069:2d3a:ef07:2147"],
//      "file": [],
//      "network.protocol": ["-", "ms-wbt-server"],
//      "event.type.keyword": [],
//      "event.module": ["security", "sysmon"]
//  }
};

// Common SQL keywords and aggregate functions
const sqlKeywords = {
  select: "SELECT",
  from: "FROM",
  where: "WHERE",
  group: "GROUP BY",
  order: "ORDER BY",
  limit: "LIMIT",
  join: "JOIN",
  inner: "INNER JOIN",
  left: "LEFT JOIN",
  right: "RIGHT JOIN",
  having: "HAVING"
};

const aggregateFunctions = [
  "COUNT()",
  "SUM()",
  "AVG()",
  "MIN()",
  "MAX()",
  "GROUP_CONCAT()",
  "STD()",
  "STDDEV()",
  "VARIANCE()",
  "BIT_AND()"
];

const input = document.getElementById('kqlQuery');
const suggestions = document.getElementById('suggestions');
let currentSuggestions = [];
let highlightedIndex = -1;

// Show all aggregate functions and fields without filtering
function showAllAggregatesAndFields() {
  suggestions.innerHTML = '';
  currentSuggestions = [];
  highlightedIndex = -1;
  
  aggregateFunctions.forEach(func => {
      currentSuggestions.push(func);
      addSuggestionItem(func);
  });
  
  kqlFields.baseFields.forEach(field => {
      currentSuggestions.push(field);
      addSuggestionItem(field);
  });
  
  showSuggestionsList();
}

// Show all table names
function showAllTableNames() {
  suggestions.innerHTML = '';
  currentSuggestions = [];
  highlightedIndex = -1;
  
  kqlFields.tablenames.forEach(table => {
      currentSuggestions.push(table);
      addSuggestionItem(table);
  });
  
  showSuggestionsList();
}

// Show field values for a specific field
function showFieldValues(fieldName) {
  suggestions.innerHTML = '';
  currentSuggestions = [];
  highlightedIndex = -1;
  
  const values = kqlFields.fieldValues[fieldName] || [];
  values.forEach(value => {
      // Format the value properly for SQL (add quotes for strings)
      const formattedValue = typeof value === 'string' ? `"${value}"` : value;
      currentSuggestions.push(formattedValue);
      addSuggestionItem(formattedValue);
  });
  
  showSuggestionsList();
}


// bk method
function showSuggestionsBkk() {
  const inputText = input.value.toLowerCase();
  const words = inputText.split(/\s+/);
  const lastWord = words[words.length - 1];
  
  suggestions.innerHTML = '';
  currentSuggestions = [];
  highlightedIndex = -1;
  
  // If input is empty or just starting, show SELECT first
  if (inputText.trim() === '') {
      currentSuggestions.push(sqlKeywords.select);
      addSuggestionItem(sqlKeywords.select);
      showSuggestionsList();
      return;
  }
  
  // Check query parts
  const hasSelect = words.some(word => word.toLowerCase() === 'select');
  const hasFrom = words.some(word => word.toLowerCase() === 'from');
  const hasWhere = words.some(word => word.toLowerCase() === 'where');
  const hasTableName = hasFrom && kqlFields.tablenames.some(table => 
      words.some(word => word.toLowerCase() === table.toLowerCase())
  );
  const hasWhereValue = hasWhere && words.some(word => 
      word.includes('=') || word.includes('>') || word.includes('<') || word.includes('"') || word.includes("'")
  );
  const isAfterSelect = hasSelect && !hasFrom;
  const isAfterFrom = hasFrom && !hasWhere && !hasTableName;
  const isAfterTableName = hasFrom && hasTableName && !hasWhere;
  const isAfterWhere = hasWhere && !hasWhereValue;
  const isAfterWhereValue = hasWhere && hasWhereValue;
  
  // Check WHERE clause details
  const whereClause = inputText.split('where')[1] || '';
  const hasOperatorInWhere = whereClause.includes('=') || 
                            whereClause.includes('>') || 
                            whereClause.includes('<') ||
                            whereClause.includes('!=') ||
                            whereClause.includes('<>');
  
  const operatorPosition = Math.max(
      whereClause.lastIndexOf('='),
      whereClause.lastIndexOf('>'),
      whereClause.lastIndexOf('<'),
      whereClause.lastIndexOf('!='),
      whereClause.lastIndexOf('<>')
  );
  
  const fieldBeforeOperator = hasOperatorInWhere ? 
      whereClause.substring(0, operatorPosition).trim().split(/\s+/).pop() : null;
  
  // Check if we're after a complete condition in WHERE clause
  const hasCompleteCondition = hasWhere && 
      (whereClause.includes('"') || whereClause.includes("'")) && 
      (whereClause.includes('=') || whereClause.includes('>') || whereClause.includes('<'));
  
  const isAfterCompleteCondition = hasCompleteCondition && 
      (lastWord === '' || ['and', 'or', 'not'].includes(lastWord.toLowerCase()));
  
  // Check if we're after ORDER BY or GROUP BY
  const inputTextLower = inputText.toLowerCase();
  const hasOrderBy = inputTextLower.includes('order by');
  const hasGroupBy = inputTextLower.includes('group by');
  const isAfterOrderBy = hasOrderBy && !inputTextLower.endsWith('order by');
  const isAfterGroupBy = hasGroupBy && !inputTextLower.endsWith('group by');

  if (isAfterOrderBy || isAfterGroupBy) {
      kqlFields.baseFields.forEach(field => {
          if (lastWord === '' || field.toLowerCase().includes(lastWord.toLowerCase())) {
              currentSuggestions.push(field);
              addSuggestionItem(field);
          }
      });
      
      if (isAfterOrderBy) {
          ['ASC', 'DESC'].forEach(sortOption => {
              if (lastWord === '' || sortOption.toLowerCase().includes(lastWord.toLowerCase())) {
                  currentSuggestions.push(sortOption);
                  addSuggestionItem(sortOption);
              }
          });
      }
      
      showSuggestionsList();
      return;
  }

  // If we're after a complete condition in WHERE clause, show AND/OR/NOT
  if (isAfterCompleteCondition) {
      ['AND', 'OR', 'NOT'].forEach(logicalOp => {
          if (lastWord === '' || logicalOp.toLowerCase().startsWith(lastWord.toLowerCase())) {
              currentSuggestions.push(logicalOp);
              addSuggestionItem(logicalOp);
          }
      });
      showSuggestionsList();
      return;
  }
  
  // If we're after a logical operator in WHERE clause, show field names
  const isAfterLogicalOp = hasWhere && 
      (lastWord.toLowerCase() === 'and' || lastWord.toLowerCase() === 'or' || lastWord.toLowerCase() === 'not');
  if (isAfterLogicalOp) {
      kqlFields.baseFields.forEach(field => {
          currentSuggestions.push(field);
          addSuggestionItem(field);
      });
      showSuggestionsList();
      return;
  }
  
  // If we're after operator in WHERE (with or without space), show field
	// values
  if (hasOperatorInWhere && (lastWord === '' || 
      whereClause.trim().endsWith('=') || 
      whereClause.trim().endsWith('>') || 
      whereClause.trim().endsWith('<') ||
      whereClause.trim().endsWith('!=') ||
      whereClause.trim().endsWith('<>'))) {
      if (fieldBeforeOperator && kqlFields.fieldValues[fieldBeforeOperator]) {
          showFieldValues(fieldBeforeOperator);
          return;
      }
  }
  
  // If we're right after SELECT (with no text after it or just starting to
	// type)
  if (isAfterSelect && (lastWord === '' || lastWord === 'select')) {
      showAllAggregatesAndFields();
      return;
  }
  
  // If we're typing 'from' (even partially), suggest FROM keyword
  if (hasSelect && !hasFrom && lastWord.startsWith('f')) {
      if ('from'.startsWith(lastWord.toLowerCase())) {
          currentSuggestions.push(sqlKeywords.from);
          addSuggestionItem(sqlKeywords.from);
      }
  }
  
  // If we're after FROM, show table names
  if (isAfterFrom) {
      if (lastWord === '' || lastWord === 'from') {
          showAllTableNames();
      } else {
          kqlFields.tablenames.forEach(table => {
              if (table.toLowerCase().includes(lastWord.toLowerCase())) {
                  currentSuggestions.push(table);
                  addSuggestionItem(table);
              }
          });
      }
      showSuggestionsList();
      return;
  }
  
  // If we're after a table name in FROM clause, show WHERE
  if (isAfterTableName && (lastWord === '')) {
      currentSuggestions.push(sqlKeywords.where);
      addSuggestionItem(sqlKeywords.where);
      showSuggestionsList();
      return;
  }
  
  // If we're after WHERE, show field names
  if (isAfterWhere) {
      if (lastWord === '' || lastWord === 'where') {
          kqlFields.baseFields.forEach(field => {
              currentSuggestions.push(field);
              addSuggestionItem(field);
          });
      } else {
          kqlFields.baseFields.forEach(field => {
              if (field.toLowerCase().includes(lastWord.toLowerCase())) {
                  currentSuggestions.push(field);
                  addSuggestionItem(field);
              }
          });
      }
      showSuggestionsList();
      return;
  }
  
  // After WHERE value is entered, show ORDER BY, GROUP BY, etc.
  if (isAfterWhereValue && (lastWord === '')) {
      // Show SQL clauses
      [sqlKeywords.order, sqlKeywords.group, sqlKeywords.having, sqlKeywords.limit].forEach(clause => {
          currentSuggestions.push(clause);
          addSuggestionItem(clause);
      });
      
      // Also show field names for potential sorting/grouping
      kqlFields.baseFields.forEach(field => {
          currentSuggestions.push(field);
          addSuggestionItem(field);
      });
      
      showSuggestionsList();
      return;
  }
  
  // If the query doesn't start with SELECT, suggest it
  if (!hasSelect && words.length === 1) {
      currentSuggestions.push(sqlKeywords.select);
      addSuggestionItem(sqlKeywords.select);
      showSuggestionsList();
      return;
  }
  
  // After SELECT, show filtered fields and aggregate functions
  if (isAfterSelect) {
      aggregateFunctions.forEach(func => {
          if (func.toLowerCase().includes(lastWord.toLowerCase())) {
              currentSuggestions.push(func);
              addSuggestionItem(func);
          }
      });
      
      kqlFields.baseFields.forEach(field => {
          if (field.toLowerCase().includes(lastWord.toLowerCase())) {
              currentSuggestions.push(field);
              addSuggestionItem(field);
          }
      });
      
      showSuggestionsList();
      return;
  }
  
  // For other SQL keywords (only if SELECT is already present)
  if (hasSelect) {
      const logicalOperators = ['and', 'or', 'not'];

      const hasLogicalOperator = logicalOperators.some(op =>
          words.includes(op)
      );

      // If one of the logical operators is being typed and NOT already
		// present, show it
      if (!hasLogicalOperator && logicalOperators.some(op => op.startsWith(lastWord.toLowerCase()))) {
          logicalOperators.forEach(op => {
              if (op.startsWith(lastWord.toLowerCase())) {
                  currentSuggestions.push(op.toUpperCase());
                  addSuggestionItem(op.toUpperCase());
              }
          });
          showSuggestionsList();
          return;
      }

      // Suggest other SQL keywords as fallback
      Object.keys(sqlKeywords).forEach(key => {
          if (key !== 'select' && key.startsWith(lastWord.toLowerCase())) {
              currentSuggestions.push(sqlKeywords[key]);
              addSuggestionItem(sqlKeywords[key]);
          }
      });

      showSuggestionsList();
      return;
  }
  
  showSuggestionsList();
}
// bk end


function showSuggestions() {
  const inputText = input.value.toLowerCase();
  const words = inputText.split(/\s+/);
  const lastWord = words[words.length - 1];
  
  suggestions.innerHTML = '';
  currentSuggestions = [];
  highlightedIndex = -1;
  
  // If input is empty or just starting, show SELECT first
  if (inputText.trim() === '') {
      currentSuggestions.push(sqlKeywords.select);
      addSuggestionItem(sqlKeywords.select);
      showSuggestionsList();
      return;
  }
  
  // Check query parts
  const hasSelect = words.some(word => word.toLowerCase() === 'select');
  const hasFrom = words.some(word => word.toLowerCase() === 'from');
  const hasWhere = words.some(word => word.toLowerCase() === 'where');
  const hasTableName = hasFrom && kqlFields.tablenames.some(table => 
      words.some(word => word.toLowerCase() === table.toLowerCase())
  );
  const hasWhereValue = hasWhere && words.some(word => 
      word.includes('=') || word.includes('>') || word.includes('<') || word.includes('"') || word.includes("'")
  );
  const isAfterSelect = hasSelect && !hasFrom;
  const isAfterFrom = hasFrom && !hasWhere && !hasTableName;
  const isAfterTableName = hasFrom && hasTableName && !hasWhere;
  const isAfterWhere = hasWhere && !hasWhereValue;
  const isAfterWhereValue = hasWhere && hasWhereValue;
  
  // Check WHERE clause details
  const whereClause = inputText.split('where')[1] || '';
  const hasOperatorInWhere = whereClause.includes('=') || 
                            whereClause.includes('>') || 
                            whereClause.includes('<') ||
                            whereClause.includes('!=') ||
                            whereClause.includes('<>');
  
  const operatorPosition = Math.max(
      whereClause.lastIndexOf('='),
      whereClause.lastIndexOf('>'),
      whereClause.lastIndexOf('<'),
      whereClause.lastIndexOf('!='),
      whereClause.lastIndexOf('<>')
  );
  
  const fieldBeforeOperator = hasOperatorInWhere ? 
      whereClause.substring(0, operatorPosition).trim().split(/\s+/).pop() : null;
  
  // Check if we're after a complete condition in WHERE clause
  const hasCompleteCondition = hasWhere && 
      (whereClause.includes('"') || whereClause.includes("'")) && 
      (whereClause.includes('=') || whereClause.includes('>') || whereClause.includes('<'));
  
  const isAfterCompleteCondition = hasCompleteCondition && 
      (lastWord === '' || ['and', 'or', 'not'].includes(lastWord.toLowerCase()));
  
  // Check if we're after ORDER BY or GROUP BY
  const inputTextLower = inputText.toLowerCase();
  const hasOrderBy = inputTextLower.includes('order by');
  const hasGroupBy = inputTextLower.includes('group by');
  const isAfterOrderBy = hasOrderBy && !inputTextLower.endsWith('order by');
  const isAfterGroupBy = hasGroupBy && !inputTextLower.endsWith('group by');

  if (isAfterOrderBy || isAfterGroupBy) {
      kqlFields.baseFields.forEach(field => {
          if (lastWord === '' || field.toLowerCase().includes(lastWord.toLowerCase())) {
              currentSuggestions.push(field);
              addSuggestionItem(field);
          }
      });
      
      if (isAfterOrderBy) {
          ['ASC', 'DESC'].forEach(sortOption => {
              if (lastWord === '' || sortOption.toLowerCase().includes(lastWord.toLowerCase())) {
                  currentSuggestions.push(sortOption);
                  addSuggestionItem(sortOption);
              }
          });
      }
      
      showSuggestionsList();
      return;
  }

  // If we're after a complete condition in WHERE clause, show AND/OR/NOT
  if (isAfterCompleteCondition) {
      ['AND', 'OR', 'NOT'].forEach(logicalOp => {
          if (lastWord === '' || logicalOp.toLowerCase().startsWith(lastWord.toLowerCase())) {
              currentSuggestions.push(logicalOp);
              addSuggestionItem(logicalOp);
          }
      });
      showSuggestionsList();
      return;
  }
  
  // If we're after a logical operator in WHERE clause (or typing one), show
	// field names
  const isAfterLogicalOp = hasWhere && 
      (['and', 'or', 'not'].some(op => 
          lastWord.toLowerCase() === op || 
          op.startsWith(lastWord.toLowerCase())
      ));
  
  if (isAfterLogicalOp) {
      // Show base fields when:
      // 1. After complete logical operator (AND/OR/NOT)
      // 2. Or when starting to type one (A, O, N)
      kqlFields.baseFields.forEach(field => {
          currentSuggestions.push(field);
          addSuggestionItem(field);
      });
      
      // Also show the matching logical operators if partially typed
      if (lastWord.length > 0) {
          ['AND', 'OR', 'NOT'].forEach(logicalOp => {
              if (logicalOp.toLowerCase().startsWith(lastWord.toLowerCase())) {
                  currentSuggestions.push(logicalOp);
                  addSuggestionItem(logicalOp);
              }
          });
      }
      
      showSuggestionsList();
      return;
  }
  
  // If we're after operator in WHERE (with or without space), show field
	// values
  if (hasOperatorInWhere && (lastWord === '' || 
      whereClause.trim().endsWith('=') || 
      whereClause.trim().endsWith('>') || 
      whereClause.trim().endsWith('<') ||
      whereClause.trim().endsWith('!=') ||
      whereClause.trim().endsWith('<>'))) {
      if (fieldBeforeOperator && kqlFields.fieldValues[fieldBeforeOperator]) {
          showFieldValues(fieldBeforeOperator);
          return;
      }
  }
  
  // If we're right after SELECT (with no text after it or just starting to
	// type)
  if (isAfterSelect && (lastWord === '' || lastWord === 'select')) {
      showAllAggregatesAndFields();
      return;
  }
  
  // If we're typing 'from' (even partially), suggest FROM keyword
  if (hasSelect && !hasFrom && lastWord.startsWith('f')) {
      if ('from'.startsWith(lastWord.toLowerCase())) {
          currentSuggestions.push(sqlKeywords.from);
          addSuggestionItem(sqlKeywords.from);
      }
  }
  
  // If we're after FROM, show table names
  if (isAfterFrom) {
      if (lastWord === '' || lastWord === 'from') {
          showAllTableNames();
      } else {
          kqlFields.tablenames.forEach(table => {
              if (table.toLowerCase().includes(lastWord.toLowerCase())) {
                  currentSuggestions.push(table);
                  addSuggestionItem(table);
              }
          });
      }
      showSuggestionsList();
      return;
  }
  
  // If we're after a table name in FROM clause, show WHERE
  if (isAfterTableName && (lastWord === '')) {
      currentSuggestions.push(sqlKeywords.where);
      addSuggestionItem(sqlKeywords.where);
      showSuggestionsList();
      return;
  }
  
  // If we're after WHERE, show field names
  if (isAfterWhere) {
      if (lastWord === '' || lastWord === 'where') {
          kqlFields.baseFields.forEach(field => {
              currentSuggestions.push(field);
              addSuggestionItem(field);
          });
      } else {
          kqlFields.baseFields.forEach(field => {
              if (field.toLowerCase().includes(lastWord.toLowerCase())) {
                  currentSuggestions.push(field);
                  addSuggestionItem(field);
              }
          });
      }
      showSuggestionsList();
      return;
  }
  
  // After WHERE value is entered, show ORDER BY, GROUP BY, etc.
  if (isAfterWhereValue && (lastWord === '')) {
      // Show SQL clauses
      [sqlKeywords.order, sqlKeywords.group, sqlKeywords.having, sqlKeywords.limit].forEach(clause => {
          currentSuggestions.push(clause);
          addSuggestionItem(clause);
      });
      
      // Also show field names for potential sorting/grouping
      kqlFields.baseFields.forEach(field => {
          currentSuggestions.push(field);
          addSuggestionItem(field);
      });
      
      showSuggestionsList();
      return;
  }
  
  // If the query doesn't start with SELECT, suggest it
  if (!hasSelect && words.length === 1) {
      currentSuggestions.push(sqlKeywords.select);
      addSuggestionItem(sqlKeywords.select);
      showSuggestionsList();
      return;
  }
  
  // After SELECT, show filtered fields and aggregate functions
  if (isAfterSelect) {
      aggregateFunctions.forEach(func => {
          if (func.toLowerCase().includes(lastWord.toLowerCase())) {
              currentSuggestions.push(func);
              addSuggestionItem(func);
          }
      });
      
      kqlFields.baseFields.forEach(field => {
          if (field.toLowerCase().includes(lastWord.toLowerCase())) {
              currentSuggestions.push(field);
              addSuggestionItem(field);
          }
      });
      
      showSuggestionsList();
      return;
  }
  
  // For other SQL keywords (only if SELECT is already present)
  if (hasSelect) {
      // Suggest other SQL keywords as fallback
      Object.keys(sqlKeywords).forEach(key => {
          if (key !== 'select' && key.startsWith(lastWord.toLowerCase())) {
              currentSuggestions.push(sqlKeywords[key]);
              addSuggestionItem(sqlKeywords[key]);
          }
      });

      showSuggestionsList();
      return;
  }
  
  showSuggestionsList();
}





function addSuggestionItem(text) {
  const div = document.createElement('div');
  div.className = 'suggestion-item';
  div.textContent = text;
  div.addEventListener('click', () => {
      selectSuggestion(text);
  });
  suggestions.appendChild(div);
}

function showSuggestionsList() {
  if (currentSuggestions.length > 0) {
      suggestions.style.display = 'block';
  } else {
      suggestions.style.display = 'none';
  }
}

// function selectSuggestion(text) {
// const words = input.value.split(/\s+/);
// const lastWord = words[words.length - 1].toLowerCase();
//  
// // If we're selecting SELECT and it's not already in the query
// if (text === 'SELECT' && !words.some(w => w.toLowerCase() === 'select')) {
// if (words.length === 1 && lastWord !== '') {
// // Replace the current word with SELECT
// words[0] = 'SELECT';
// } else {
// // Add SELECT to the query
// words.push('SELECT');
// }
// input.value = words.join(' ') + ' ';
// }
// // For other selections
// else {
// words.pop(); // Remove the last incomplete word
// words.push(text);
// input.value = words.join(' ') + (text.endsWith('(') ? '' : ' ');
// }
//  
// suggestions.style.display = 'none';
// input.focus();
//  
// // Show suggestions immediately after selection
// setTimeout(() => {
// showSuggestions();
// }, 0);
// }

function selectSuggestion(text) {
  const inputText = input.value;
  const cursorPos = input.selectionStart;
  const textBeforeCursor = inputText.substring(0, cursorPos);
  
  // Check if we're selecting a value after an operator (=, >, <)
  const hasOperatorBefore = /(=|>|<)\s*$/i.test(textBeforeCursor);
  
  if (hasOperatorBefore) {
      // Just insert the value without replacing anything
      const newText = inputText.substring(0, cursorPos) + text + ' ';
      input.value = newText;
      input.setSelectionRange(cursorPos + text.length + 1, cursorPos + text.length + 1);
  } else {
      // Normal selection behavior - replace the last word
      const words = inputText.split(/\s+/);
      words.pop(); // Remove the last incomplete word
      words.push(text);
      input.value = words.join(' ') + (text.endsWith('(') ? '' : ' ');
  }
  
  suggestions.style.display = 'none';
  input.focus();
  
  // Show suggestions immediately after selection
  setTimeout(() => {
      showSuggestions();
  }, 0);
}

// Event listeners
input.addEventListener('focus', showSuggestions);
input.addEventListener('input', showSuggestions);
input.addEventListener('keydown', (e) => {
  if (suggestions.style.display === 'block') {
      if (e.key === 'ArrowDown') {
          e.preventDefault();
          highlightSuggestion(highlightedIndex + 1);
      } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          highlightSuggestion(highlightedIndex - 1);
      } else if (e.key === 'Enter') {
          e.preventDefault();
          if (highlightedIndex >= 0 && highlightedIndex < currentSuggestions.length) {
              selectSuggestion(currentSuggestions[highlightedIndex]);
          }
      } else if (e.key === 'Escape') {
          suggestions.style.display = 'none';
      }
  }
});

document.addEventListener('click', (e) => {
  if (e.target !== input) {
      suggestions.style.display = 'none';
  }
});

function highlightSuggestion(index) {
  // Remove highlight from all items
  const items = suggestions.querySelectorAll('.suggestion-item');
  items.forEach(item => item.classList.remove('highlighted'));
  
  // Ensure index is within bounds
  if (index < 0) index = items.length - 1;
  if (index >= items.length) index = 0;
  
  // Highlight the selected item
  if (items[index]) {
      items[index].classList.add('highlighted');
      items[index].scrollIntoView({ block: 'nearest' });
      highlightedIndex = index;
  }
}



function showdate_time() {

	$('#modal-Procedure').modal('show');
}
$('#closedate').on('click', function() {

	$('#modal-Procedure').modal('hide');
})

function onclickdropdwn(label, time, customFromDate = '', customToDate = '') {
    $('#modal-Procedure').modal('hide');
    const now = new Date();

    function toLocalISOString(date) {
        const pad = n => n.toString().padStart(2, '0');
        return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    }

    function formatDisplayDate(date) {
        const pad = n => n.toString().padStart(2, '0');
        return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    }

    let fromDate = new Date(now);
    let toDate = new Date(now);

    // Hide both date sections initially
    $('#CustomDateDiv').hide();
    $('#DateDiv').hide();
    
    // Clear values
    $('#FromDate, #ToDate, #FromDateVisible, #ToDateVisible').val('');
    $("#selected_time").html('');

    if (label === "Custom" && time === "Custom") {
        // Show custom date inputs
        $('#CustomDateDiv').show();
        $('#DateDiv').hide();
        
        // Initialize datetimepickers for custom selection
        initDateTimePickers();
        
        // Restore from/to date if passed
        if (customFromDate) {
            $('#FromDate').val(customFromDate);
        }
        if (customToDate) {
            $('#ToDate').val(customToDate);
        }
        
        $("#selected_time").html(" ( Custom Range ) ");
        return;
    }

    if (label.startsWith("Now")) {
        if (time === "24h") {
            fromDate.setHours(0, 0, 0, 0);
            $("#selected_time").html(" ( Today ) ");
        } else if (time === "1w") {
            let day = fromDate.getDay();
            let diff = fromDate.getDate() - day + (day === 0 ? -6 : 1);
            fromDate.setDate(diff);
            fromDate.setHours(0, 0, 0, 0);
            $("#selected_time").html(' ( This Week ) ');
        }

        // Show readonly display
        $('#DateDiv').show();
        $('#CustomDateDiv').hide();
        
        $("#FromDateVisible").val(formatDisplayDate(fromDate));
        $("#ToDateVisible").val(formatDisplayDate(toDate));
        
        // Set hidden values in proper format
        $("#FromDate").val(toLocalISOString(fromDate));
        $("#ToDate").val(toLocalISOString(toDate));
        return;
    }

    if (label.startsWith("Last")) {
        if (time.endsWith("m")) fromDate.setMinutes(fromDate.getMinutes() - parseInt(time));
        else if (time.endsWith("h")) fromDate.setHours(fromDate.getHours() - parseInt(time));
        else if (time.endsWith("d")) fromDate.setDate(fromDate.getDate() - parseInt(time));
        else if (time.endsWith("w")) fromDate.setDate(fromDate.getDate() - 7 * parseInt(time));
        else if (time.endsWith("y")) fromDate.setFullYear(fromDate.getFullYear() - parseInt(time));

        // Show readonly display
        $('#DateDiv').show();
        $('#CustomDateDiv').hide();
        
        $("#FromDateVisible").val(formatDisplayDate(fromDate));
        $("#ToDateVisible").val(formatDisplayDate(toDate));
        
        // Set hidden values
        $("#FromDate").val(toLocalISOString(fromDate));
        $("#ToDate").val(toLocalISOString(toDate));
        $("#selected_time").html(" ( " + label + " ) ");
        return;
    }

    if (label.startsWith("After")) {
        if (time.endsWith("m")) toDate.setMinutes(toDate.getMinutes() + parseInt(time));
        else if (time.endsWith("h")) toDate.setHours(toDate.getHours() + parseInt(time));
        else if (time.endsWith("d")) toDate.setDate(toDate.getDate() + parseInt(time));
        else if (time.endsWith("w")) toDate.setDate(toDate.getDate() + 7 * parseInt(time));
        else if (time.endsWith("y")) toDate.setFullYear(toDate.getFullYear() + parseInt(time));

        // Show readonly display
        $('#DateDiv').show();
        $('#CustomDateDiv').hide();
        
        $("#FromDateVisible").val(formatDisplayDate(now));
        $("#ToDateVisible").val(formatDisplayDate(toDate));
        
        // Set hidden values
        $("#FromDate").val(toLocalISOString(now));
        $("#ToDate").val(toLocalISOString(toDate));
        $("#selected_time").html(" ( " + label + " ) ");
        return;
    }

    // Default case - show custom inputs
    $('#CustomDateDiv').show();
    $('#DateDiv').hide();
    initDateTimePickers();
}

// Initialize datetimepickers for custom date selection
// Initialize datetimepickers for custom date selection
function initDateTimePickers() {
    // Destroy existing datetimepickers to avoid duplicates
    $('#FromDate').datetimepicker('destroy');
    $('#ToDate').datetimepicker('destroy');
    
    // Initialize From Date picker
    $('#FromDate').datetimepicker({
        format: 'yyyy-mm-ddThh:ii:ss',
        autoclose: true,
        todayHighlight: true,
        useCurrent: false,
        showOnFocus: true,
        keepOpen: false,
        icons: {
            time: 'fa fa-clock',
            date: 'fa fa-calendar',
            up: 'fa fa-chevron-up',
            down: 'fa fa-chevron-down',
            previous: 'fa fa-chevron-left',
            next: 'fa fa-chevron-right',
            today: 'fa fa-crosshairs',
            clear: 'fa fa-trash',
            close: 'fa fa-times'
        }
    }).on('show', function(e) {
        // Prevent the dropdown from closing on mouseup
        e.stopPropagation();
    }).on('hide', function(e) {
        // Only hide if it's a legitimate hide event
        if (e.type === 'hide' && !$(this).is(':focus')) {
            return true;
        }
        return false;
    });
    
    // Initialize To Date picker
    $('#ToDate').datetimepicker({
        format: 'yyyy-mm-ddThh:ii:ss',
        autoclose: true,
        todayHighlight: true,
        useCurrent: false,
        showOnFocus: true,
        keepOpen: false,
        icons: {
            time: 'fa fa-clock',
            date: 'fa fa-calendar',
            up: 'fa fa-chevron-up',
            down: 'fa fa-chevron-down',
            previous: 'fa fa-chevron-left',
            next: 'fa fa-chevron-right',
            today: 'fa fa-crosshairs',
            clear: 'fa fa-trash',
            close: 'fa fa-times'
        }
    }).on('show', function(e) {
        // Prevent the dropdown from closing on mouseup
        e.stopPropagation();
    }).on('hide', function(e) {
        // Only hide if it's a legitimate hide event
        if (e.type === 'hide' && !$(this).is(':focus')) {
            return true;
        }
        return false;
    });
    
    // Linked datetimepickers - To date should be after From date
    $("#FromDate").on("change.datetimepicker", function (e) {
        if (e.date) {
            $('#ToDate').datetimepicker('setStartDate', e.date);
        }
    });
    
    $("#ToDate").on("change.datetimepicker", function (e) {
        if (e.date) {
            $('#FromDate').datetimepicker('setEndDate', e.date);
        }
    });
    
    // Fix for dropdown closing issue
    $(document).on('mousedown', '.bootstrap-datetimepicker-widget', function(e) {
        e.stopPropagation();
    });
    
    // Prevent closing when clicking inside the datetimepicker
    $('body').on('mousedown', '.bootstrap-datetimepicker-widget', function(e) {
        e.stopPropagation();
    });
}

// Helper function to format date for display
function formatDisplayDate(date) {
    if (!date) return '';
    const d = new Date(date);
    const pad = n => n.toString().padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function parseLocalISO(val) {
    if (!val) return new Date();
    // Split ISO into parts manually to prevent UTC conversion
    const parts = val.split(/[:T-]/).map(Number);
    if (parts.length < 6) return new Date();
    // new Date(year, monthIndex, day, hours, minutes, seconds)
    return new Date(parts[0], parts[1]-1, parts[2], parts[3], parts[4], parts[5]);
}

function parseInputDate(val) {
    if (!val) return new Date(); // default to now

    // Try to parse as ISO string first
    let date = new Date(val);
    if (!isNaN(date.getTime())) return date;

    // Fallback: try parsing "dd-mm-yyyy hh:mm"
    const parts = val.split(" ");
    if (parts.length < 2) return new Date();

    const dateParts = parts[0].split("-");
    const timeParts = parts[1].split(":");
    if (dateParts.length !== 3 || timeParts.length < 2) return new Date();

    return new Date(
        parseInt(dateParts[2], 10),
        parseInt(dateParts[1], 10) - 1,
        parseInt(dateParts[0], 10),
        parseInt(timeParts[0], 10),
        parseInt(timeParts[1], 10),
        0
    );
}