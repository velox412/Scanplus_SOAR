window.onload = function() {
    
    

    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true,
        
    });


        //alert("Branch");
        
    var getBranch = 'getBranchnames';
//alert('action='+getBranch);
    $.ajax({
        url:  getBranch,
          type: 'POST',
         //dataType : 'JSON'


    }).done(function(data) {
      //  alert(data)
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <option value=''>--Select Branch Name--</option>";
        html=html+"<option value='All'>All</option>";
        for (var i = 0; i < length; i++) {
            html += '<option value="' + d[i] + '">' + d[i]
                    + '</option>';
        }

        document.getElementById("branchname").innerHTML = html;


    });

 function multi() {
    $("#ipadd1").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true,
        
    });
}
};



function getIPA() {

    var getuser = 'getHostname2';
    //alert('action='+getuser);
    $.ajax({
        url: getuser,
        type: 'POST',
        dataType : 'json',
        data: "branchname=" + $('#branchname').val()
        
    }).done(function(data) {
//alert(data);
console.log(data);
//     var pollingHost = data;
//        var d = pollingHost.split(",");
//        var length = d.length - 1;
//        var html = " <option value=''>--Select OEM--</option>";
//        html=html+"<option value='All'>All</option>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

                                                var pollingHost = data;
						var d = pollingHost.toString().split(
								",");
						var length = d.length;
						var html = " <option value=''>Please Select</option>";
						var ind, ip, atmid, len;
        var html = " <select class='form-control'  id='ipadd' name='ipadd'  multiple='multiple' onchange='multipleValues1()'>";
 var ind, ip, atmid, len;
        for (var i = 0; i < length; i++) {
            console.log(d[i]);
					            ind = d[i].indexOf("#~");
					            len = d[i].length;
					            ip = d[i].substring(0, ind);
					            atmid = d[i].substring(ind + 2, len);
					            console.log("index" + ind)
            

             html += '<option value="' + ip + '">' + atmid
                    + '</option>';
        }

 html += "</select>";
//        for (var i = 0; i < length; i++) {
//            html += '<option value="' + d[i] + '">' + d[i]
//                    + '</option>';
//        }

        document.getElementById("ip").innerHTML = html;
        multi();

    });



}

function multi() {
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        enableFiltering:true,
        
    });
}



function Validateform1()
        {

            $('#spinner2').show();


            indexError = 0;

            if ($('#branchname').val() === '') {

                callToolTipusb('branchname', 'show');
                indexError = indexError + 1;
            }
            
//            if ($('#ipadd').val() === '') {
//                //alert("inside bname")
//                callToolTipusb('ipadd', 'show');
//                // alert("inside bname after")
//                indexError = indexError + 1;
//            }
            var selectedValues = [];

              $("#ipadd :selected").each(function () {
        selectedValues.push($(this).val());
      
    });
    if (selectedValues.toString() === '')
    {

        callToolTipusb('ip', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;

    }




            $('#spinner2').hide();

            if (indexError > 0)
            {
                return false;
            }

            else
            {

                return true;
            }
        }







        var callToolTipusb = function (fieldName, status) {
            if (fieldName == "branchname") {
                //$("#email").tooltip('destroy');
                var errorMessage = "<span>Please Select OEM<span>";
            }
            else if (fieldName == "ip") {
                //$("#email").tooltip('destroy');
                var errorMessage = "<span>Please Select  Host Name<span>";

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



        function resetdata()
        {
            callToolTipusb('branchname', 'destroy');
            callToolTipusb('ip', 'destroy');
            $('#branchname').val()
            $('#ip').val()
            
            
        }

   $('#branchname').on('focusout', function () {
            
            var usertype = $('#branchname').val();

            if (usertype.trim() == "") {
                callToolTipusb('branchname', 'show');
            }
            else {
                callToolTipusb('branchname', 'hide');
            }
        });


        $('#ipadd').on('focusout', function () {
            var usertype = $('#ipadd').val();

            if (usertype.trim() == "") {
                callToolTipusb('ipadd', 'show');
            }
            else {
                callToolTipusb('ipadd', 'hide');
            }
        });
        $('#branchname').on('focus', function () {
            callToolTipusb('branchname', 'destroy');
        });

        $('#ipadd').on('focus', function () {
            callToolTipusb('ipadd', 'destroy');
        });
		
//
//function Validateform1()
//        {
//
//            $('#spinner2').show();
//
//
//            indexError = 0;
//
//            if ($('#oem').val().trim() === '') {
//
//                callToolTipusb('oem', 'show');
//                indexError = indexError + 1;
//            }
//            
//            if ($('#bname').val().trim() === '') {
//                //alert("inside bname")
//                callToolTipusb('bname', 'show');
//                // alert("inside bname after")
//                indexError = indexError + 1;
//            }
//
//
//
//
//            $('#spinner2').hide();
//
//            if (indexError > 0)
//            {
//                return false;
//            }
//
//            else
//            {
//
//                return true;
//            }
//        }
//
//
//
//
//
//
//
//        var callToolTipusb = function (fieldName, status) {
//            if (fieldName == "oem") {
//                //$("#email").tooltip('destroy');
//                var errorMessage = "<span>Please Select OEM<span>";
//            }
//            else if (fieldName == "bname") {
//                //$("#email").tooltip('destroy');
//                var errorMessage = "<span>Please Select  Branch Name<span>";
//
//            }
//
//
//            $("#" + fieldName).tooltip({
//                trigger: 'manual',
//                placement: 'top',
//                title: errorMessage,
//                animation: true,
//                delay: 1000,
//                html: true
//            });
//
//            if (status == "show") {
//
//                $("#" + fieldName).tooltip('show');
//
//            } else {
//                $("#" + fieldName).tooltip('hide');
//            }
//
//
//
//        }



        function resetdata()
        {
            callToolTipusb('bname', 'destroy');
            callToolTipusb('oem', 'destroy');
            $('#bname').val()
            $('#oem').val()
            
            
        }

   $('#oem').on('focusout', function () {
            
            var usertype = $('#oem').val();

            if (usertype.trim() == "") {
                callToolTipusb('oem', 'show');
            }
            else {
                callToolTipusb('oem', 'hide');
            }
        });


        $('#bname').on('focusout', function () {
            var usertype = $('#bname').val();

            if (usertype.trim() == "") {
                callToolTipusb('bname', 'show');
            }
            else {
                callToolTipusb('bname', 'hide');
            }
        });
        $('#oem').on('focus', function () {
            callToolTipusb('bname', 'destroy');
        });

        $('#bname').on('focus', function () {
            callToolTipusb('bname', 'destroy');
        });
        
        function multipleValues1()
     {
    //  alert($('#ipadd').val());
                 var getValues35 = $('#ipadd').val();
                 $('#multipleHost').val(getValues35);
         
        
     }