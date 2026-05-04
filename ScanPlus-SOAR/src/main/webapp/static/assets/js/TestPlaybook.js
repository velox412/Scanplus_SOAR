 var playbookName = $('#testplaybookname').val();
 
 //alert("playbookName::::"+playbookName)


document.addEventListener("DOMContentLoaded", function() {
    var dropdowns = document.querySelectorAll('.hover-dropdown');

    dropdowns.forEach(function(dropdown) {
        dropdown.addEventListener('click', function() {
            this.classList.toggle('active');
            var dropdownMenu = this.querySelector('.dropdown-menu');
            dropdownMenu.style.display = dropdownMenu.style.display === 'block' ? 'none' : 'block';
        });
    });
});



window.onload = function() {
	
	
	
	getDataPlaybookTest(playbookName);
}



function getDataPlaybookTest(playbookName) {
    //alert("playbookName:::" + playbookName);
    var l = window.location;
    var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
    var serviceUrl = base_url + "/Playbook/getTestPlaybookData";

    $.ajax({
        type: 'POST',
        url: serviceUrl,
        dataType: 'json',
        data: 'playbookName=' + playbookName,
    })
    .done(function (data) {
        // alert(JSON.stringify(data));
         if (data.length > 0) {
             var playbookData = data[0]; // Assuming single object for simplicity
             var table = document.getElementById("PlaybookNameTable");

             // Update table rows with data
             table.rows[1].cells[0].textContent = playbookData.PlaybookName + " - (RUN TEST)";
             table.rows[1].cells[1].textContent = playbookData.Status; // STATUS
             table.rows[1].cells[2].textContent = playbookData.ResponseTime; // START
             table.rows[1].cells[3].textContent = playbookData.ClosureTime; // END
             
             
             
             var divContainer = document.querySelector(".runbook-info-container h5");
             divContainer.textContent = playbookData.PlaybookName + " - (RUN TEST)";
         } else {
             console.error("No data found for playbook: " + playbookName);
         }
     })
     .fail(function (jqXHR, textStatus, errorThrown) {
         console.error("Error fetching playbook data: " + errorThrown);
     });
    
}