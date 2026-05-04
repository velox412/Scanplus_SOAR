window.onload = function() {
  
	cardtablelists();
	setCheckboxStates();
	
}

var cardlistingvariable = "";

function cardtablelists() {

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/cardtablefilterrulelists";

	// serviceUrl = "getEventData11";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				async : true,
				dataType : 'json',
			})
			.done(
					function(data) {
						cardlistingvariable = data;
						length = data.length;
						var html;
						var finalhtml = "";
//						let lowcount = 0;
//						let mediumcount = 0;
//						let highcount = 0;
//						let severcount = 0;

						for (let i = 0; i < length; i++) {
							var playbook_description = data[i].playbook_description;
							var playbook_name = data[i].playbook_name;
							var status = data[i].status;						
							var Sr_no = data[i].Sr_no;
							
							console.log(Sr_no)
							console.log(playbook_description)
							console.log(playbook_name)

													
                                html = '<div class="col-md-3 newclass">';
								html += '<div class="card" style="max-width: 100%;">';
								html += '<div class="card-header" style="height:53px; background: linear-gradient(90deg,#f5700c,#fb9600);">';
								html += '<div class="card-header-title font-size-lg text-capitalize font-weight-normal"></div><input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked_' + i + '" ';
								html += 'onclick="checkedFunction(\'' + data[i].playbook_name + '\', \'flexSwitchCheckChecked_' + i + '\')" ';
							      if (status === "enable") {
								  html += 'checked'; // If action is "enabled", set the checkbox as checked
							    }
							    html += '>';
							    
								html += '<span><a href="#" style="color:#ffffff" data-toggle="modal" onclick="filtercardonclick('+ Sr_no +')">'+playbook_name+'</a></span>';

								html += '<center>';
								html += '</center>';
								html += '</div>';
								html += '<div class="card-body" style="padding: 8%; color: white;">';
								html += '<div class="row">';
								html += '<span style="font-size: 15px; font-weight: bold;">Description: </span>';
                                html += '<span style="font-size: 13px; display: inline-block; max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">' + playbook_description + '</span><br>';

								html += '</div>';
								html += '</div>';
								html += '</div>';
								html += '</div>';
								html += '</div>';

								html += '</div></div></div></a></div>';

								finalhtml += html;

						}

						document.getElementById("FilterMasterDiv").innerHTML = finalhtml;

					})

}




function checkedFunction(rulename, chkid) {
	var checkbox = document.getElementById(chkid);
	// var checkbox = document.getElementById("flexSwitchCheckChecked");
	var status;
	
	if (checkbox.checked) {

		status = "enable";
		//alert("Checkbox is checked!"+rulename+status);
		// Perform actions when the checkbox is checked
	} else {
		status = "disable";
		//alert("Checkbox is unchecked!"+rulename+status);
		// Perform actions when the checkbox is unchecked
	}
	
	//localStorage.setItem(chkid, checkbox.checked);

	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/Playbook/getPlaybookAutomationStatus";

	$.ajax({
		type: 'POST',
		url: serviceUrl,
		data: 'status=' + status + '&rulename=' + rulename
		// processData: false,
		//				async : true,
		//dataType: 'json',
	})
		.done(
			function(data) {
				//alert(data)
			});

}


//function setCheckboxStates() {
//    for (var i = 0; i < localStorage.length; i++) {
//        var checkboxId = localStorage.key(i);
//        var checkboxState = localStorage.getItem(checkboxId);
//        var checkbox = document.getElementById(checkboxId);
//
//        if (checkbox) {
//            checkbox.checked = (checkboxState === "true"); // Convert the stored value to boolean
//        }
//    }
//}
//



 function myFunction() {
 var input, filter, cards, cardContainer, h4, title, i;
 input = document.getElementById("myFilter");
 filter = input.value.toUpperCase();
 cardContainer = document.getElementById("FilterMasterDiv");
 cards = cardContainer.getElementsByClassName("card");
 for (i = 0; i < cards.length; i++) {
 title = cards[i].querySelector(".card-body span");
 if (title.innerText.toUpperCase().indexOf(filter) > -1) {
 cards[i].style.display = "";
 } else {
 cards[i].style.display = "none";
 }
 }
 }

function myFilter() {
	if (event.key === "Enter") {
		// Cancel the default action, if needed
		$('#headerspinner').show();
		event.preventDefault();
		// Trigger the button element with a click

		// console.log('Filter Search');

		searchhere();

	}
}

function searchhere() {

	var input, filter, cards, cardContainer, h4, title, i;
	input = document.getElementById("myFilter");
	filter = input.value.toUpperCase();
	cardContainer = document.getElementById("FilterMasterDiv");
	cards = cardContainer.getElementsByClassName("card");
	for (i = 0; i < cards.length; i++) {
		title = cards[i].querySelector(".card-body span");
		if (title.innerText.toUpperCase().indexOf(filter) > -1) {
			cards[i].style.display = "";
		} else {
			cards[i].style.display = "none";
		}
	}
	$('#headerspinner').hide();

}




//function showallbuttononclick() {
//
//	cardtablelists();
//
//}
function filtercardonclick(sr_no) {
	



	$("#row_card_main12").removeClass("col-md-12").addClass("col-md-8");
	$("#showdataonclickDiv").show()
	$(".newclass").removeClass("col-md-12").addClass("col-md-4");
//$("#closeIcon").removeClass("col-md-8").addClass("col-md-12");
//$("#showdataonclickDiv").show()


	var l = window.location;
	var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
	var serviceUrl = base_url + "/dashboard/CardDetailsonclick";

	// serviceUrl = "getEventData11";
	$
			.ajax({
				type : 'POST',
				url : serviceUrl,
				async : true,
				dataType : 'json',
				data : "sr_no=" + sr_no,
			})
			.done(
					function(data) {
						//alert(data)

						var playbook_name = data[0].playbook_name;
						var playbook_description = data[0].playbook_description;

						var packID = data[0].packID;
						var packName = data[0].packName;
						var version = data[0].version;
						var vcShouldKeep = data[0].vcShouldKeepItemLegacyProdMachine;
						var system = data[0].system;
						var itemVersion = data[0].itemVersion;
						var view_system = data[0].view_system;
						var tasks = data[0].tasks;
						var inputs = data[0].inputs;
						var outputs = data[0].outputs;
						
						var jsonObj = JSON.parse(tasks);
		                var jsonPretty = JSON.stringify(jsonObj, null, '\t');
		                collapseJSON(jsonObj);
		                
		                //alert("hiiiiii"+jsonPretty);
		                
//		                $("#modal-viewAssign").modal("show");
		                

						console.log(playbook_name)
						console.log(playbook_description)
						console.log(packID)
						console.log(packName)
						console.log(version)
						console.log(vcShouldKeep)


							var html = '<div class="card" style="position: relative; background-color: #ffff;width: 109%;height: 97%;">';
							html += '<span id="closeIcon" style="position: absolute;top: 11px;right: 5px;cursor: pointer;font-size: 24px;color: red;left: 93%;">&times;</span>';
							
							html += '<div class="card-body" style="border-left: 0.5rem solid #4bc77c; overflow-y: auto; height: 300px;">';
							html += '<label style="color: black;">Playbook Name :</label><span style="color: black;">'
									+ playbook_name + '</span> <br>';
							html += '<label style="color: black;">Playbook Description :</label><span style="color: black;">'
									+ playbook_description + '</span> <br>';
							html += '<label style="color: black;">PackID :</label><span style="color: black;">'
									+ packID + '</span> <br> <br>';
							html += '<label style="color: black;">Pack Name :</label><span style="color: black;">'
									+ packName + '</span> <br> <br>';
							html += '<label style="color: black;">Version :</label><span style="color: black;">'
									+ version + '</span> <br><br>';
							
							html += '<label style="color: black;">VcShouldKeep Item Legacy ProdMachine :</label><span style="color: black;">'
									+ vcShouldKeep + '</span> <br><br>';
							html += '<label style="color: black;">System :</label><span style="color: black;">'
									+ system + '</span> <br><br>';
							html += '<label style="color: black;">ItemVersion :</label><span style="color: black;">'
									+ itemVersion + '</span> <br><br>';
							html += '<label style="color: black;">View System :</label><span style="color: black;">'
									+ view_system + '</span> <br><br>';	
						   // html += '<label style="color: black;">Tasks :</label><span style="color: black;">' + jsonPretty + '</span> <br><br>';
                           // html += '<a href="#" data-toggle="modal" data-target="#actionTakenModel" onclick="myFunction(\'' + id + '\')"><i class="fa fa-solid fa-expand" title="Logs"></i></a>';
                             html += '<label style="color: black;">Tasks :</label>';
                             html += ' <button id="toggleTasksButton" onclick="showTasksModal(\'' + json + '\'); return false;">View Tasks</button><br><br>';


//data-toggle="modal" data-target="#actionTakenModel"

                          //html += '<div id="tasks" style="display: none; color: black;">' + tasks + '</div> <br><br>';

	                       // $("#modal-viewAssign").modal("show");
							
							html += '<label style="color: black;">Inputs :</label><span style="color: black;">'
									+ inputs + '</span> <br><br>';	
							html += '<label style="color: black;">Outputs :</label><span style="color: black;">'
									+ outputs + '</span> <br>';																		
//							html += '<label style="color: black;">References :</label><span style="color: black;"> <a href="'
//									+ references
//									+ '">'
//									+ references
//									+ '</a></span> <br> <br>';
//							html += '<label style="color: black;">Message :</label><span style="color: black;">'
//									+ message + '</span></div></div>';
                             html += '</div>';
							document.getElementById("showdataonclickDiv").innerHTML = html;
							
							
							$('#AlertcountDiv').hide();

							$('#headerRulesDiv').show();
							
							document.getElementById("showdataonclickDiv").innerHTML = html;

	        // Add the event listener for the close icon after setting the HTML content
	        document.getElementById('closeIcon').addEventListener('click', function() {
	            document.getElementById("showdataonclickDiv").innerHTML = ""; // Clear content or hide modal
	            document.getElementById('row_card_main12').classList.add('col-md-12');
	            
	            document.getElementById('newclass_divid').classList.remove('newclass col-md-4');
	            document.getElementById('newclass_divid').classList.add('col-md-3');
//	            newclass col-md-4
	             //$("#newdiv").removeClass("col-md-8").addClass("col-md-12");
	             //document.getElementById('row_card_main12').classList.add('col-md-12');
	            // window.location.reload();
	             
	            
	        });

					});

}



//show tasks
function showTasksModal(json) {
	//alert("TASK"+json)
   
    $("#modal-viewAssign").modal("show");
   
    
}


function collapseJSON(json) {
	
	jsonevent = json;
	$("#json").JSONView(json);
	$("#json-collapsed").JSONView(json, {

		collapsed : true,
		nl2br : true,
		recursive_collapser : true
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






