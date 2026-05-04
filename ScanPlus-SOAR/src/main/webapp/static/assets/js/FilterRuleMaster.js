window.onload = function() {

	cardtablelists();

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
						let lowcount = 0;
						let mediumcount = 0;
						let highcount = 0;
						let severcount = 0;

						for (let i = 0; i < length; i++) {

							var Risk_Score = data[i].Risk_Score;
							var Name = data[i].Name;
							let RiskNumber = parseInt(Risk_Score);
							var sr_no = data[i].Sr_no;

							if (RiskNumber >= 0 && RiskNumber < 25) {

								lowcount = lowcount + 1;

								html = '<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
								html += '<div class="card" style="background: linear-gradient(to right, #0a504a, #27bf61) !important; color: #fff;">';
								html += '<a onclick="filtercardonclick('
										+ sr_no
										+ ')" style="cursor: pointer;">';
								html += '<div class="card-body" style="padding: 0%;">';
								html += '<div class="row">';
								html += '<div class="col-md-9" style="padding: 1%;">';
								html += '<div class="row" style="margin-left: 2%;">';
								html += '<div class="col-sm-12">';
								html += '<span style="">' + Name + '</span>';
								html += '</div>';
								html += '<div class="col-sm-12">';
								html += '<div class="row">';
								html += '<div class="col-sm-4">';
								html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
										+ RiskNumber + '</span>';
								html += '</div>';
								html += '<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
								html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
								html += '<div class="progress-bar l-bg-green" role="progressbar" data-width="'
										+ RiskNumber
										+ '%" aria-valuenow="'
										+ RiskNumber
										+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
										+ RiskNumber + '%;"></div>';
								html += '</div></div></div></div></div></div>';
								html += '<div class="col-md-3">';
								html += '<i class="fa fa-exclamation-triangle fa-5x fa-gradient-green" aria-hidden="true" style="margin-left: 24%;"></i>';
								html += '</div></div></div></a></div></div>';

								finalhtml += html;

							}

							if (RiskNumber >= 25 && RiskNumber < 50) {

								mediumcount = mediumcount + 1;

								html = '<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
								html += '<div class="card" style="background: linear-gradient(to right, #373b44, #4286f4); color: #fff;">';
								html += '<a onclick="filtercardonclick('
										+ sr_no
										+ ')" style="cursor: pointer;">';
								html += '	<div class="card-body" style="padding: 0%;">';
								html += '		<div class="row">';
								html += '			<div class="col-md-9" style="padding: 1%;">';
								html += '				<div class="row" style="margin-left: 2%;">';
								html += '					<div class="col-sm-12">';
								html += '            <span style="">' + Name
										+ '</span>';
								html += '					</div>';
								html += '          <div class="col-sm-12">';
								html += '<div class="row">';
								html += '<div class="col-sm-4">';
								html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
										+ RiskNumber + '</span>';
								html += '						</div>';
								html += '							<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
								html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
								html += '								<div class="progress-bar l-bg-cyan" role="progressbar" data-width="'
										+ RiskNumber
										+ '%" aria-valuenow="'
										+ RiskNumber
										+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
										+ RiskNumber + '%;"></div>';
								html += '								</div></div></div></div></div></div>';
								html += '			<div class="col-md-3">';
								html += '				<i class="fa fa-exclamation-triangle fa-5x fa-gradient-blue" aria-hidden="true" style="margin-left: 24%;"></i>';
								html += '</div></div></div></a></div></div>';

								finalhtml += html;

							}

							if (RiskNumber >= 50 && RiskNumber < 75) {

								highcount = highcount + 1;

								html = '<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
								html += '<div class="card" style="background: linear-gradient(to right, #a86008, #ef9d27) !important; color: #fff;">';
								html += '<a onclick="filtercardonclick('
										+ sr_no
										+ ')" style="cursor: pointer;">';
								html += '<div class="card-body" style="padding: 0%;">';
								html += '<div class="row">';
								html += '<div class="col-md-9" style="padding: 1%;">';
								html += '<div class="row" style="margin-left: 2%;">';
								html += '<div class="col-sm-12">';
								html += '<span style="">' + Name + '</span>';
								html += '</div>';
								html += '<div class="col-sm-12">';
								html += '<div class="row">';
								html += '<div class="col-sm-4">';
								html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
										+ RiskNumber + '</span>';
								html += '</div>';
								html += '<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
								html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
								html += '<div class="progress-bar l-bg-orange" role="progressbar" data-width="'
										+ RiskNumber
										+ '%" aria-valuenow="'
										+ RiskNumber
										+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
										+ RiskNumber + '%;"></div>';
								html += '</div></div></div></div></div></div>';
								html += '<div class="col-md-3">';
								html += '<i class="fa fa-exclamation-triangle fa-5x fa-gradient-orange" aria-hidden="true" style="margin-left: 24%;"></i>';
								html += '</div></div></div></a></div></div>';

								finalhtml += html;

							}

							if (RiskNumber >= 75 && RiskNumber <= 100) {

								severcount = severcount + 1;

								html = '	<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
								html += '<div class="card" style="background: linear-gradient(to right, #493240, #d30450) !important; color: #fff;">';
								html += '<a onclick="filtercardonclick('
										+ sr_no
										+ ')" style="cursor: pointer;">';
								html += '		<div class="card-body" style="padding: 0%;">';
								html += '			<div class="row">';
								html += '			<div class="col-md-9" style="padding: 1%;">';
								html += '					<div class="row" style="margin-left: 2%;">';
								html += '<div class="col-sm-12">';
								html += '<span style="">' + Name + '</span>';
								html += '		</div>';
								html += '<div class="col-sm-12">';
								html += '<div class="row">';
								html += '<div class="col-sm-4">';
								html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
										+ RiskNumber + '</span>';
								html += '</div>';
								html += '<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
								html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
								html += '<div class="progress-bar l-bg-red" role="progressbar" data-width="'
										+ RiskNumber
										+ '%" aria-valuenow="'
										+ RiskNumber
										+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
										+ RiskNumber + '%;"></div>';
								html += '</div></div></div></div></div></div>';
								html += '<div class="col-md-3">';
								html += '<i class="fa fa-exclamation-triangle fa-5x fa-gradient-red" aria-hidden="true" style="margin-left: 24%;"></i>';
								html += '</div></div></div></a></div></div>';

								finalhtml += html;

							}

						}

						document.getElementById("FilterMasterDiv").innerHTML = finalhtml;

						$('#lowcount').text(lowcount);
						$('#mediumcount').text(mediumcount);
						$('#highcount').text(highcount);
						$('#severcount').text(severcount);

						$('#lowheadercount').text(lowcount);
						$('#mediumheadercount').text(mediumcount);
						$('#highheadercount').text(highcount);
						$('#Criticalheadercount').text(severcount);

						$('#Totalheadercount')
								.text(
										lowcount + mediumcount + highcount
												+ severcount);

					})

}

// function myFunction() {
// var input, filter, cards, cardContainer, h4, title, i;
// input = document.getElementById("myFilter");
// filter = input.value.toUpperCase();
// cardContainer = document.getElementById("FilterMasterDiv");
// cards = cardContainer.getElementsByClassName("card");
// for (i = 0; i < cards.length; i++) {
// title = cards[i].querySelector(".card-body span");
// if (title.innerText.toUpperCase().indexOf(filter) > -1) {
// cards[i].style.display = "";
// } else {
// cards[i].style.display = "none";
// }
// }
// }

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

function CriticalSeverityonclick() {
	var data = cardlistingvariable;

	cardlistingvariable = data;

	length = data.length;

	var html;
	var finalhtml = "";
	let lowcount = 0;
	let mediumcount = 0;
	let highcount = 0;
	let severcount = 0;

	for (let i = 0; i < length; i++) {

		var Risk_Score = data[i].Risk_Score;
		var Name = data[i].Name;
		let RiskNumber = parseInt(Risk_Score);
		var sr_no = data[i].Sr_no;

		if (RiskNumber >= 75 && RiskNumber <= 100) {

			severcount = severcount + 1;

			html = '	<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
			html += '<div class="card" style="background: linear-gradient(to right, #493240, #d30450) !important; color: #fff;">';
			html += '<a onclick="filtercardonclick(' + sr_no
					+ ')" style="cursor: pointer;">';
			html += '		<div class="card-body" style="padding: 0%;">';
			html += '			<div class="row">';
			html += '			<div class="col-md-9" style="padding: 1%;">';
			html += '					<div class="row" style="margin-left: 2%;">';
			html += '<div class="col-sm-12">';
			html += '<span style="">' + Name + '</span>';
			html += '		</div>';
			html += '<div class="col-sm-12">';
			html += '<div class="row">';
			html += '<div class="col-sm-4">';
			html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
					+ RiskNumber + '</span>';
			html += '</div>';
			html += '<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
			html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
			html += '<div class="progress-bar l-bg-red" role="progressbar" data-width="'
					+ RiskNumber
					+ '%" aria-valuenow="'
					+ RiskNumber
					+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
					+ RiskNumber + '%;"></div>';
			html += '</div></div></div></div></div></div>';
			html += '<div class="col-md-3">';
			html += '<i class="fa fa-exclamation-triangle fa-5x fa-gradient-red" aria-hidden="true" style="margin-left: 24%;"></i>';
			html += '</div></div></div></a></div></div>';

			finalhtml += html;

		}

	}

	document.getElementById("FilterMasterDiv").innerHTML = finalhtml;

}

function HighSeverityonclick() {
	var data = cardlistingvariable;

	cardlistingvariable = data;

	length = data.length;

	var html;
	var finalhtml = "";
	let lowcount = 0;
	let mediumcount = 0;
	let highcount = 0;
	let severcount = 0;

	for (let i = 0; i < length; i++) {

		var Risk_Score = data[i].Risk_Score;
		var Name = data[i].Name;
		let RiskNumber = parseInt(Risk_Score);
		var sr_no = data[i].Sr_no;

		if (RiskNumber >= 50 && RiskNumber < 75) {

			highcount = highcount + 1;

			html = '<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
			html += '<div class="card" style="background: linear-gradient(to right, #a86008, #ef9d27) !important; color: #fff;">';
			html += '<a onclick="filtercardonclick(' + sr_no
					+ ')" style="cursor: pointer;">';
			html += '<div class="card-body" style="padding: 0%;">';
			html += '<div class="row">';
			html += '<div class="col-md-9" style="padding: 1%;">';
			html += '<div class="row" style="margin-left: 2%;">';
			html += '<div class="col-sm-12">';
			html += '<span style="">' + Name + '</span>';
			html += '</div>';
			html += '<div class="col-sm-12">';
			html += '<div class="row">';
			html += '<div class="col-sm-4">';
			html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
					+ RiskNumber + '</span>';
			html += '</div>';
			html += '<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
			html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
			html += '<div class="progress-bar l-bg-orange" role="progressbar" data-width="'
					+ RiskNumber
					+ '%" aria-valuenow="'
					+ RiskNumber
					+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
					+ RiskNumber + '%;"></div>';
			html += '</div></div></div></div></div></div>';
			html += '<div class="col-md-3">';
			html += '<i class="fa fa-exclamation-triangle fa-5x fa-gradient-orange" aria-hidden="true" style="margin-left: 24%;"></i>';
			html += '</div></div></div></a></div></div>';

			finalhtml += html;

		}

	}

	document.getElementById("FilterMasterDiv").innerHTML = finalhtml;

}

function MediumSeverityonclick() {
	var data = cardlistingvariable;

	cardlistingvariable = data;

	length = data.length;

	var html;
	var finalhtml = "";
	let lowcount = 0;
	let mediumcount = 0;
	let highcount = 0;
	let severcount = 0;

	for (let i = 0; i < length; i++) {

		var Risk_Score = data[i].Risk_Score;
		var Name = data[i].Name;
		let RiskNumber = parseInt(Risk_Score);
		var sr_no = data[i].Sr_no;

		if (RiskNumber >= 25 && RiskNumber < 50) {

			mediumcount = mediumcount + 1;

			html = '<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
			html += '<div class="card" style="background: linear-gradient(to right, #373b44, #4286f4); color: #fff;">';
			html += '<a onclick="filtercardonclick(' + sr_no
					+ ')" style="cursor: pointer;">';
			html += '	<div class="card-body" style="padding: 0%;">';
			html += '		<div class="row">';
			html += '			<div class="col-md-9" style="padding: 1%;">';
			html += '				<div class="row" style="margin-left: 2%;">';
			html += '					<div class="col-sm-12">';
			html += '            <span style="">' + Name + '</span>';
			html += '					</div>';
			html += '          <div class="col-sm-12">';
			html += '<div class="row">';
			html += '<div class="col-sm-4">';
			html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
					+ RiskNumber + '</span>';
			html += '						</div>';
			html += '							<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
			html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
			html += '								<div class="progress-bar l-bg-cyan" role="progressbar" data-width="'
					+ RiskNumber
					+ '%" aria-valuenow="'
					+ RiskNumber
					+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
					+ RiskNumber + '%;"></div>';
			html += '								</div></div></div></div></div></div>';
			html += '			<div class="col-md-3">';
			html += '				<i class="fa fa-exclamation-triangle fa-5x fa-gradient-blue" aria-hidden="true" style="margin-left: 24%;"></i>';
			html += '</div></div></div></a></div></div>';

			finalhtml += html;

		}

	}

	document.getElementById("FilterMasterDiv").innerHTML = finalhtml;

}

function LowSeverityonclick() {
	var data = cardlistingvariable;

	cardlistingvariable = data;

	length = data.length;

	var html;
	var finalhtml = "";
	let lowcount = 0;
	let mediumcount = 0;
	let highcount = 0;
	let severcount = 0;

	for (let i = 0; i < length; i++) {

		var Risk_Score = data[i].Risk_Score;
		var Name = data[i].Name;
		let RiskNumber = parseInt(Risk_Score);
		var sr_no = data[i].Sr_no;

		if (RiskNumber >= 0 && RiskNumber < 25) {

			lowcount = lowcount + 1;

			html = '<div class="col-md-12" style="padding: 1%; margin-top: -3%;">';
			html += '<div class="card" style="background: linear-gradient(to right, #0a504a, #27bf61) !important; color: #fff;">';
			html += '<a onclick="filtercardonclick(' + sr_no
					+ ')" style="cursor: pointer;">';
			html += '<div class="card-body" style="padding: 0%;">';
			html += '<div class="row">';
			html += '<div class="col-md-9" style="padding: 1%;">';
			html += '<div class="row" style="margin-left: 2%;">';
			html += '<div class="col-sm-12">';
			html += '<span style="">' + Name + '</span>';
			html += '</div>';
			html += '<div class="col-sm-12">';
			html += '<div class="row">';
			html += '<div class="col-sm-4">';
			html += '<span style="font-size: 13px;">Risk</span> &nbsp; <span style="font-size: 40px; font-weight: bolder;">'
					+ RiskNumber + '</span>';
			html += '</div>';
			html += '<div class="col-sm-8" style="padding: 0%; margin-top: 5%;">';
			html += '<div class="progress mt-1 " data-height="10" style="height: 10px; background-color: #ffffffa3; border-radius: 8px;">';
			html += '<div class="progress-bar l-bg-green" role="progressbar" data-width="'
					+ RiskNumber
					+ '%" aria-valuenow="'
					+ RiskNumber
					+ '" aria-valuemin="0" aria-valuemax="100" style="width: '
					+ RiskNumber + '%;"></div>';
			html += '</div></div></div></div></div></div>';
			html += '<div class="col-md-3">';
			html += '<i class="fa fa-exclamation-triangle fa-5x fa-gradient-green" aria-hidden="true" style="margin-left: 24%;"></i>';
			html += '</div></div></div></a></div></div>';

			finalhtml += html;

		}

	}

	document.getElementById("FilterMasterDiv").innerHTML = finalhtml;

}

function Totalheadercountonclick() {

	cardtablelists();

}

function showallbuttononclick() {

	cardtablelists();

}
function filtercardonclick(sr_no) {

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

						var Risk_Score = data[0].risk_score;
						var Name = data[0].Name;

						var datamodel = data[0].datamodel;
						var description = data[0].description;
						var how_to_implement = data[0].how_to_implement;
						var references = data[0].references;
						var message = data[0].message;

						let RiskNumber = parseInt(Risk_Score);

						if (RiskNumber >= 0 && RiskNumber < 25) {

							var html = '<div class="card" style="background-color: #ffff; width: 100%;">';
							html += '<div class="card-body" style="border-left: 0.5rem solid #4bc77c;">';
							html += '<label style="color: black;">Name :</label><span style="color: black;">'
									+ Name + '</span> <br>';
							html += '<label style="color: black;">Datamodel :</label><span style="color: black;">'
									+ datamodel + '</span> <br>';
							html += '<label style="color: black;">Description :</label><span style="color: black;">'
									+ description + '</span> <br> <br>';
							html += '<label style="color: black;">How to Implement :</label><span style="color: black;">'
									+ how_to_implement + '</span> <br> <br>';
							html += '<label style="color: black;">Risk Score :</label><span style="color: black;">'
									+ RiskNumber + '</span> <br>';
							html += '<label style="color: black;">References :</label><span style="color: black;"> <a href="'
									+ references
									+ '">'
									+ references
									+ '</a></span> <br> <br>';
							html += '<label style="color: black;">Message :</label><span style="color: black;">'
									+ message + '</span></div></div>';

							document.getElementById("showdataonclickDiv").innerHTML = html;

						}
						if (RiskNumber >= 25 && RiskNumber < 50) {

							var html = '<div class="card" style="background-color: #ffff; width: 100%;">';
							html += '<div class="card-body" style="border-left: 0.5rem solid #4f90ea;">';
							html += '<label style="color: black;">Name :</label><span style="color: black;">'
									+ Name + '</span> <br>';
							html += '<label style="color: black;">Datamodel :</label><span style="color: black;">'
									+ datamodel + '</span> <br>';
							html += '<label style="color: black;">Description :</label><span style="color: black;">'
									+ description + '</span> <br> <br>';
							html += '<label style="color: black;">How to Implement :</label><span style="color: black;">'
									+ how_to_implement + '</span> <br> <br>';
							html += '<label style="color: black;">Risk Score :</label><span style="color: black;">'
									+ RiskNumber + '</span> <br>';
							html += '<label style="color: black;">References :</label><span style="color: black;"> <a href="'
									+ references
									+ '">'
									+ references
									+ '</a></span> <br> <br>';
							html += '<label style="color: black;">Message :</label><span style="color: black;">'
									+ message + '</span></div></div>';

							document.getElementById("showdataonclickDiv").innerHTML = html;

						}
						if (RiskNumber >= 50 && RiskNumber < 70) {

							var html = '<div class="card" style="background-color: #ffff; width: 100%;">';
							html += '<div class="card-body" style="border-left: 0.5rem solid #ecab4e;">';
							html += '<label style="color: black;">Name :</label><span style="color: black;">'
									+ Name + '</span> <br>';
							html += '<label style="color: black;">Datamodel :</label><span style="color: black;">'
									+ datamodel + '</span> <br>';
							html += '<label style="color: black;">Description :</label><span style="color: black;">'
									+ description + '</span> <br> <br>';
							html += '<label style="color: black;">How to Implement :</label><span style="color: black;">'
									+ how_to_implement + '</span> <br> <br>';
							html += '<label style="color: black;">Risk Score :</label><span style="color: black;">'
									+ RiskNumber + '</span> <br>';
							html += '<label style="color: black;">References :</label><span style="color: black;"> <a href="'
									+ references
									+ '">'
									+ references
									+ '</a></span> <br> <br>';
							html += '<label style="color: black;">Message :</label><span style="color: black;">'
									+ message + '</span></div></div>';

							document.getElementById("showdataonclickDiv").innerHTML = html;

						}
						if (RiskNumber >= 75 && RiskNumber <= 100) {

							var html = '<div class="card" style="background-color: #ffff; width: 100%;">';
							html += '<div class="card-body" style="border-left: 0.5rem solid #d0054f;">';
							html += '<label style="color: black;">Name :</label><span style="color: black;">'
									+ Name + '</span> <br>';
							html += '<label style="color: black;">Datamodel :</label><span style="color: black;">'
									+ datamodel + '</span> <br>';
							html += '<label style="color: black;">Description :</label><span style="color: black;">'
									+ description + '</span> <br> <br>';
							html += '<label style="color: black;">How to Implement :</label><span style="color: black;">'
									+ how_to_implement + '</span> <br> <br>';
							html += '<label style="color: black;">Risk Score :</label><span style="color: black;">'
									+ RiskNumber + '</span> <br>';
							html += '<label style="color: black;">References :</label><span style="color: black;"> <a href="'
									+ references
									+ '">'
									+ references
									+ '</a></span> <br> <br>';
							html += '<label style="color: black;">Message :</label><span style="color: black;">'
									+ message + '</span></div></div>';

							document.getElementById("showdataonclickDiv").innerHTML = html;

						}

						$('#AlertcountDiv').hide();

						$('#headerRulesDiv').show();

					});

}

function Criticalheadercountonclick() {

	CriticalSeverityonclick();

}
function Highheadercountonclick() {

	HighSeverityonclick();

}

function Mediumheadercountonclick() {

	MediumSeverityonclick();

}

function Lowheadercountonclick() {

	LowSeverityonclick();

}
