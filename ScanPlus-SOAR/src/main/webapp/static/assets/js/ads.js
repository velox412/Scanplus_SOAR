window.onload = function() {

	var defaultTab = "#image";

	$('a[data-toggle="tab"]').on(
			'shown.bs.tab',
			function(e) {

				var $this_button = $(this);

				// set data-href to default tab if not already set
				if (!$this_button.attr("data-href"))
					$this_button.attr("data-href", defaultTab);

				// reset active buttons
				$('a.active[data-toggle="tab"]').removeClass("active");

				// if not second click // Nice to have feature
				if ($this_button.attr("href") != defaultTab)
					$this_button.addClass("active"); // set this button to
														// active

				// reset tabs with href to dafaultTab, ignore this button
				$("a[data-toggle='tab'][href='" + defaultTab + "']")
						.each(
								function(i, obj) {

									// ignore this_button
									// if($(this) != $this_button) // does not
									// work
									if ($(this).get(0) != $this_button.get(0)) // works
									{
										$(this).attr("href",
												$(this).attr("data-href"));
										$(this).attr("data-href", defaultTab);
									}
								});

				// temp var for href
				var this_temp_href = $this_button.attr("href");
				// toogle href for next click
				$this_button.attr("href", $(this).attr("data-href"));
				$this_button.attr("data-href", this_temp_href);

			});

}
/*function Tip() {

	console.log("in Tip");
	alert("in Tip");

	var c = $('#type').val();

	if (c == "virustotal") {
		$('#UserName1').show();
		$('#Password1').show();
		$('#APIKey').show();
		$('#UserName2').hide();
		$('#Password2').hide();
		$('#AuthKey').hide();
	} else {
		$('#UserName1').hide();
		$('#Password1').hide();
		$('#APIKey').hide();
		$('#UserName2').show();
		$('#Password2').show();
		$('#AuthKey').show();

	}

}*/
