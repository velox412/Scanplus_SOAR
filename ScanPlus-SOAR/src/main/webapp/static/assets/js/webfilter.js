$(document).on('click', '.toggle-button', function() {
	$(this).toggleClass('toggle-button-selected');
});

$(".toggle-btn:not('.noscript') input[type=radio]").addClass("visuallyhidden")
		.change(
				function() {
					if ($(this).attr("name")) {
						$(this).parent().addClass("success").siblings()
								.removeClass("success")
					} else {
						$(this).parent().toggleClass("success");
					}
				});

var to = false;

$('#ricerca-enti').keyup(function() {
	if (to) {
		clearTimeout(to);
	}
	to = setTimeout(function() {
		var v = $('#ricerca-enti').val();
		$('#test').jstree(true).search(v);
	}, 250);
});

$(document).ready(function() {

	$("#test").on("changed.jstree", function(e, data) {
//		console.log('Selezionati ' + data.changed.selected);
//		console.log('Deselezionati ' + data.changed.deselected);
	}).jstree({
		plugins : [ 'checkbox', 'search', 'changed', 'contextmenu' ],
		contextmenu : {
			select_node : false,
			items : contextMenu
		},
		checkbox : {
			three_state : false
		},
		search : {
			show_only_matches : true
		},
		core : {

			themes : {
				icons : false
			},

			data : [ {
				id : "padre1",
				parent : "#",
				text : "Local Categories",

			}, {
				id : "padre2",
				parent : "#",
				text : "Potentially Liable"
			}, {
				id : "padre3",
				parent : "#",
				text : "Adult/Mature Content"
			}, {
				id : "padre4",
				parent : "#",
				text : "Bandwidth Consuming"
			}, {
				id : "padre5",
				parent : "#",
				text : "Security Risk"
			}, {
				id : "padre6",
				parent : "#",
				text : "General Interest-Personal"
			}, {
				id : "padre7",
				parent : "#",
				text : "General Interest-Business"
			}, {
				id : "padre8",
				parent : "#",
				text : "Unrated"
			}, {
				id : "id3",
				parent : "padre1",
				text : "Custome 1"
			}, {
				id : "id4",
				parent : "padre1",
				text : "Custome 2"
			}, {
				id : "id5",
				parent : "padre2",
				text : "Child Abuse"
			}, {
				id : "id6",
				parent : "padre2",
				text : "Discrimination"
			}, {
				id : "id7",
				parent : "padre2",
				text : "Drug Abuse"
			}, {
				id : "id8",
				parent : "padre2",
				text : "Explicit Violence"
			}, {
				id : "id9",
				parent : "padre2",
				text : "Extremist Groups"
			}, {
				id : "id10",
				parent : "padre2",
				text : "Hacking"
			}, {
				id : "id11",
				parent : "padre2",
				text : "Illegal or Unethical"
			}, {
				id : "id12",
				parent : "padre2",
				text : "Plagiarism"
			}, {
				id : "id13",
				parent : "padre2",
				text : "Proxy Avoidance"
			}, {
				id : "id14",
				parent : "padre3",
				text : "Abortion"
			}, {
				id : "id15",
				parent : "padre3",
				text : "Advocacy Organizations"
			}, {
				id : "id16",
				parent : "padre3",
				text : "Alcohol"
			}, {
				id : "id17",
				parent : "padre3",
				text : "Alternative Beliefs"
			}, {
				id : "id18",
				parent : "padre3",
				text : "Dating"
			}, {
				id : "id19",
				parent : "padre3",
				text : "Gambling"
			}, {
				id : "id20",
				parent : "padre3",
				text : "Lingerie and Swimsuit"
			}, {
				id : "id21",
				parent : "padre3",
				text : "Marijuana"
			}, {
				id : "id22",
				parent : "padre3",
				text : "Nudity and Risque"
			}, {
				id : "id23",
				parent : "padre3",
				text : "Other Adult Materials"
			}, {
				id : "id24",
				parent : "padre3",
				text : "Pornography"
			}, {
				id : "id25",
				parent : "padre3",
				text : "Sex education"
			}, {
				id : "id26",
				parent : "padre3",
				text : "Sports Hunting and war games"
			}, {
				id : "id27",
				parent : "padre3",
				text : "Tobacco"
			}, {
				id : "id28",
				parent : "padre3",
				text : "Weapons(sales)"
			}, {
				id : "id29",
				parent : "padre4",
				text : "File Sharing and Storage"
			}, {
				id : "id30",
				parent : "padre4",
				text : "Freeware and Software Downloads"
			}, {
				id : "id31",
				parent : "padre4",
				text : "Internet Ration and TV"
			}, {
				id : "id32",
				parent : "padre4",
				text : "Internate Telephony"
			}, {
				id : "id33",
				parent : "padre4",
				text : "Peer-topeer File Sharing"
			}, {
				id : "id34",
				parent : "padre4",
				text : "Streaming Media and Download"
			}, {
				id : "id35",
				parent : "padre5",
				text : "Dynamic DNS"
			}, {
				id : "id36",
				parent : "padre5",
				text : "Malicious Websites"
			}, {
				id : "id37",
				parent : "padre5",
				text : "Newly Observed Domain"
			}, {
				id : "id38",
				parent : "padre5",
				text : "Newly Registred Domain"
			}, {
				id : "id39",
				parent : "padre5",
				text : "Phishing"
			}, {
				id : "id40",
				parent : "padre5",
				text : "Spam URLs"
			}, {
				id : "id41",
				parent : "padre6",
				text : "Advertising"
			}, {
				id : "id42",
				parent : "padre6",
				text : "Arts and Culture"
			}, {
				id : "id43",
				parent : "padre6",
				text : "Auction"
			}, {
				id : "id44",
				parent : "padre6",
				text : "Brokerage and Trading"
			}, {
				id : "id45",
				parent : "padre6",
				text : "Child Education"
			}, {
				id : "id46",
				parent : "padre6",
				text : "Content Servers"
			}, {
				id : "id47",
				parent : "padre6",
				text : "Digital Postcards"
			}, {
				id : "id48",
				parent : "padre6",
				text : "Domain Parking"
			}, {
				id : "id49",
				parent : "padre6",
				text : "Dynamic Content"
			}, {
				id : "id50",
				parent : "padre6",
				text : "Education"
			}, {
				id : "id51",
				parent : "padre6",
				text : "Entertainment"
			}, {
				id : "id52",
				parent : "padre6",
				text : "Folklore"
			}, {
				id : "id53",
				parent : "padre6",
				text : "Games"
			}, {
				id : "id54",
				parent : "padre6",
				text : "Global Religion"
			}, {
				id : "id55",
				parent : "padre6",
				text : "Health and Wellness"
			}, {
				id : "id56",
				parent : "padre6",
				text : "Instant Messaging"
			}, {
				id : "id57",
				parent : "padre6",
				text : "Job search"
			}, {
				id : "id58",
				parent : "padre6",
				text : "Meaningless Content"
			}, {
				id : "id59",
				parent : "padre6",
				text : "Medicine"
			}, {
				id : "id60",
				parent : "padre6",
				text : "News and Media"
			}, {
				id : "id61",
				parent : "padre6",
				text : "Newsgroups and Message Boards"
			}, {
				id : "id62",
				parent : "padre6",
				text : "Personal Privacy"
			}, {
				id : "id63",
				parent : "padre6",
				text : "Personal Vehicles"
			}, {
				id : "id64",
				parent : "padre6",
				text : "Personal Websites and Blogs"
			}, {
				id : "id65",
				parent : "padre6",
				text : "Political Organization"
			}, {
				id : "id66",
				parent : "padre6",
				text : "Real Estate"
			}, {
				id : "id67",
				parent : "padre6",
				text : "Reference"
			}, {
				id : "id68",
				parent : "padre6",
				text : "Restaurant and Dining"
			}, {
				id : "id69",
				parent : "padre6",
				text : "Shopping"
			}, {
				id : "id70",
				parent : "padre6",
				text : "Social and Lifestyles"
			}, {
				id : "id71",
				parent : "padre6",
				text : "Sports"
			}, {
				id : "id72",
				parent : "padre6",
				text : "Travel"
			}, {
				id : "id73",
				parent : "padre6",
				text : "Web Chat"
			}, {
				id : "id74",
				parent : "padre6",
				text : "Web-based Email"
			}, {
				id : "id75",
				parent : "padre7",
				text : "Armed Forces"
			}, {
				id : "id76",
				parent : "padre7",
				text : "Business"
			}, {
				id : "id77",
				parent : "padre7",
				text : "Charitable Organizations"
			}, {
				id : "id78",
				parent : "padre7",
				text : "Finance and Banking"
			}, {
				id : "id79",
				parent : "padre7",
				text : "General Organizations"
			}, {
				id : "id80",
				parent : "padre7",
				text : "Government and Legal Organizations"
			}, {
				id : "id81",
				parent : "padre7",
				text : "Information Technology"
			}, {
				id : "id82",
				parent : "padre7",
				text : "Information and Computer Security"
			}, {
				id : "id83",
				parent : "padre7",
				text : "Online Meeting"
			}, {
				id : "id84",
				parent : "padre7",
				text : "Remote Access"
			}, {
				id : "id85",
				parent : "padre7",
				text : "Search Engine and Portals"
			}, {
				id : "id86",
				parent : "padre7",
				text : "Secure Website"
			}, {
				id : "id89",
				parent : "padre7",
				text : "Web Analytics"
			}, {
				id : "id90",
				parent : "padre7",
				text : "Web Hosting"
			}, {
				id : "id91",
				parent : "padre7",
				text : "Web-based Applications"
			}, {
				id : "id92",
				parent : "padre8",
				text : "Unrated"
			} ]
		}
	});
});

function contextMenu(node) {
	var items = {};
	if (node.children.length > 0) {/*
									 * items.selezionaTutti = { label :
									 * 'Seleziona tutti', icon : 'fa
									 * fa-check-square', action :
									 * function(questo) { console.log(this);
									 * console.log(questo); } }
									 */
	}
	return items;
}

function createonclick() {

	$("#modal-onaddbutton").modal("show");
}