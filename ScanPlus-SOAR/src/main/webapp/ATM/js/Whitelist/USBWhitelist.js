window.onload = function() {

    var getBranch = 'getBranchnames';

    $.ajax({
        type: 'POST',
        url: getBranch,
        success: function(data) {

            //  alert( "hiiihgfhjgjgfjgfj@@@@@@@@@@"+data);
            var pollingHost = data;
            var d = pollingHost.split(",");
            var length = d.length - 1;
            var html = " <option value=''>--Select Branch Name--</option>";
            html = html + "<option value='All'>All</option> ";
            for (var i = 0; i < length; i++) {
                html += '<option value="' + d[i] + '">' + d[i]
                        + '</option>';
                // alert(d[i])
            }

            document.getElementById("branchname").innerHTML = html;

        }
    })


}

function getIPA() {

    var getuser = 'getHostnameWithIPAddress';
    $.ajax({
        url: getuser,
        type: 'POST',
        data: "branchname=" + $('#branchname').val()
    }).done(function(data) {
        var pollingHost = data;
        var d = pollingHost.split(",");
        var length = d.length - 1;
        var html = " <select class='form-control' tabindex='2' id='ipadd' name='ipadd'  multiple='multiple' ><option value=''>Please Select Host Name</option>";
//        html += " <option>--Please Select--</option>";
        var ind, ip, atmid, len;
        for (var i = 0; i <= length - 1; i++) {

            var d1 = d[i].split("~");

            html += '<option value="' + d[i] + '">' + d1[0]
                    + '</option>';
        }

        html += "</select>";

        document.getElementById("ipadd").innerHTML = html;
        testFun();

    });

}

function multi() {
    $("#ipadd").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '100%',
        buttonHeight: '80%',
        enableFiltering: true,
        enableCaseInsensitiveFiltering: true,
    });
}

function testFun() {
    $("#ipadd").select2();
}

$("#submit_Whitelist").click(function() {
    if (addWhitelistCheck())
    {
        $('#spinner2').show();
        $('#result').hide();
        var serviceUrl = "whitelistUSBReport";
        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json',
                    data: "&ip=" + $('#ipadd').val(),
                })
                .done(
                        function(data) {
                            $('#step1').hide();
                            $('#spinner2').hide();
                            $('#backbtn').show();
                            $('#result').show();
                            $('#reporttitle').hide();
                            $('.reportHeader').hide();
                            $('.reportHeaderIP').show();
                            var a = $("#datatable-buttons").DataTable(
                                    {
                                        "pageLength": 10,
                                        retrieve: true,
                                        data: data,
                                        "scrollY": "300px",
                                        "scrollX": "300px",
                                        scrollCollapse: true,
                                        lengthChange: false,
                                        scroller: false,
                                        "paging": false,
                                        buttons: [
                                            {
                                                extend: 'copy',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'excel',
                                                filename: 'WhiteList Application',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                        ],
                                        "oLanguage": {// the caption next to the search box
                                            "sSearch": "Search:"
                                        }
                                    });
                            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")



                        });

        $('.reportHeaderSelection').show();
        $('#datatable-buttons').dataTable().fnDestroy();
        $('.dateWiseHide').show();
        $('.stepwizardd').hide();
        $('.btn-danger').show();

    }
});

var addWhitelistCheck = function() {
    indexError = 0;
    if ($('#branchname').val().trim() === '') {
        callToolTip59('branchname', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;
    }
    var selectedValues = [];
    $("#ipadd :selected").each(function() {
        selectedValues.push($(this).val());
    });

    if (selectedValues.toString() === '')
    {

        callToolTip59('ip', 'show');
        if (indexError == 0) {
            //$('#lastName').focus();
        }
        indexError = indexError + 1;

    }


    if (indexError > 0) {
        return false;

    } else {
        return true;
    }

}

var callToolTip59 = function(fieldName, status) {
    if (fieldName == "branchname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
    }

    if (fieldName == "ip") {
        var errorMessage = "<span>Please Select Host Name<span>";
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

$('#branchname').on('focusout', function() {
    var usertype = $('#branchname').val();

    if (usertype.trim() == "") {
        callToolTip59('branchname', 'show');
    }
    else {
        callToolTip59('branchname', 'hide');
    }

});


$('#ip').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "-1") {
        callToolTip59('ip', 'hide');
    }
    else {
        callToolTip59('ip', 'hide');
    }
});

$('#branchname').on('focus', function() {
    callToolTip59('branchname', 'destroy');
});

$('#ip').on('focus', function() {
    callToolTip59('ip', 'destroy');
});

$("#resetbtn").click(function() {

    callToolTip59('branchname', 'destroy');
    callToolTip59('ip', 'destroy');
    $('#branchname').val("");
    $('#ipadd').val('').trigger('change');


}).show();


//
//function checkStatus1() {
//    
//    ($(this).prop("checked", false) ? $("#selectall66").prop("checked", false) : $("#selectall66").prop("checked", true));
////    alert(($(this).prop("checked", false) ? $("#selectall66").prop("checked", false) : $("#selectall66").prop("checked", true)));
//    
//}

$("#selectall66").click(function() {
//                alert("inside function")
    if (this.checked) {
        // Iterate each checkbox
        $('.check2').each(function() {
            this.checked = true;
        });
    }
    else
    {
        $('.check2').each(function() {
            this.checked = false;
        });
    }
});

$("#Add_Blacklist").click(function() {
//    alert("on blacklist")
    $('#spinner3').show();
    var checkboxes1 = document.querySelectorAll('input[name="check22"]:checked'), values2 = [];
    Array.prototype.forEach.call(checkboxes1, function(el) {
        values2.push(el.value);

    });
//    alert("Add_Blacklist...." + values2);
    if (values2 == "") {
        swal({
            text: "Please Select At least One Check Box..",
            type: "warning",
            width: 300,
            showCancelButton: !0,
            confirmButtonClass: "btn btn-danger",
        })
        $('#spinner3').hide();
    }
    else {

        var serviceUrl = 'addtolist';

        $.ajax({
            url: serviceUrl,
            type: 'POST',
            data: "ipaddress=" + values2

        }).done(function(data) {
            $('#spinner3').hide();
            if (data == "true") {
                swal({
                    title: "Success!",
                    text: "Device Blacklisted Successfully",
                    type: "success",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                       window.location.href =base_url+"/dashboard/ViewUSBWhitelistedApp.jsp";
                    }
                })
            }
            else {
                swal({
                    title: "Failed!",
                    text: "Client is Not Communicating",
                    type: "error",
                    width: 300,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    preConfirm: function() {
                        var l = window.location;
                        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                       window.location.href =base_url+"/dashboard/ViewUSBWhitelistedApp.jsp";
                    }
                })
            }

        });
    }
});


$("#submit_Blacklist").click(function() {
    if (addWhitelistCheck())
    {
        $('#spinner2').show();
        $('#result').hide();
        var serviceUrl = "blacklistUSBReport";
        $.ajax(
                {
                    type: 'POST',
                    url: serviceUrl,
                    dataType: 'json',
                    data: "&ip=" + $('#ipadd').val(),
                })
                .done(
                        function(data) {
                            $('#step1').hide();
                            $('#spinner2').hide();
                            $('#backbtn').show();
                            $('#result').show();
                            $('#reporttitle').hide();
                            $('.reportHeader').hide();
                            $('.reportHeaderIP').show();
                            var a = $("#datatable-buttons").DataTable(
                                    {
                                        "pageLength": 10,
                                        retrieve: true,
                                        data: data,
                                        "scrollY": "500px",
                                        "scrollX": "1000px",
                                        scrollCollapse: true,
                                        lengthChange: false,
                                        scroller: false,
                                        "paging": false,
                                        buttons: [
                                            {
                                                extend: 'copy',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                            {
                                                extend: 'excel',
                                                filename: 'Blacklist Application',
                                                exportOptions: {
                                                    columns: ':visible',
                                                    search: 'applied',
                                                    order: 'applied'
                                                }
                                            },
                                        ],
                                        "oLanguage": {// the caption next to the search box
                                            "sSearch": "Search:"
                                        }
                                    });
                            a.buttons().container().appendTo("#datatable-buttons_wrapper .col-md-6:eq(0)")



                        });

        $('.reportHeaderSelection').show();
        $('#datatable-buttons').dataTable().fnDestroy();
        $('.dateWiseHide').show();
        $('.stepwizardd').hide();
        $('.btn-danger').show();

    }
});

$('#resetvalue').click(function() {

    $('input[type="checkbox"]:checked').prop('checked', false);
});