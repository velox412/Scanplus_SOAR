window.onload = function() {

    $('#frDate').datepicker({
        autoclose: true,
        format: 'yyyy-mm-dd',
        todayHighlight: !0
    }).on('change', function() {

    });

    $('#toDate').datepicker({
        autoclose: true,
        format: 'yyyy-mm-dd',
        todayHighlight: !0
    }).on('change', function() {

    });

$("#tbl").hide();
$("#frm").show();

    $.ajax({
        url: 'getUSBReportBranch1',
        type: 'post',
        success: function(branches) {
            var gethtml = "";
            var temp = branches.slice(0, branches.length - 1);
            var temp1 = temp.split(",");
            for (var i = 0; i < temp1.length; i++)
            {
                gethtml = gethtml + '<option value="' + temp1[i] + '">' + temp1[i] + '</option>';
            }
            $('#bname').html(gethtml);
            multi();
        }
    })
};

function multi() {

//alert(("i m multi")
    $("#bname").multiselect({
        includeSelectAllOption: true,
        buttonWidth: '500px',
        maxHeight: 150,
        enableFiltering: true

    });

}

$("#submit").click(function() {
    if(!validate()){
//        alert("dd")
    }else{
        getWakeData()
    }
});

function getWakeData(){
    
    $.ajax({
        url:'wakeOnLANReport',
        type:'post',
        data:'from='+$("#frDate").val()+"&to="+$("#toDate").val()+"&banme="+$("#bname").val(),
        dataType:'json',
        success:function(data1){
            $("#tbl").show();
            $("#frm").hide();
//            alert(data1)
            var table = $("#reportTable").DataTable({
                data: data1
            })
        }
        
        
    })
}

function validate() {

    var a = $('#frDate').val().trim();
    var b = $('#toDate').val().trim();
    var indexError = 0;
    if (a === '') {
        ToolTip('frDate', 'show');
        indexError = indexError + 1;
    }
    else
    {
        var date = a.substring(0, 2);
        var month = a.substring(3, 5);
        var year = a.substring(6, 10);
        var myDate = new Date(year, month - 1, date);
        var today = new Date();     
        var date1 = new Date(a.split('-')[2], a.split('-')[1], a.split('-')[0]);       
        var date2 = new Date(b.split('-')[2], b.split('-')[1], b.split('-')[0]);
        if (date1 > date2) {
            swal({
                text: "To Date should be Greater than From Date",
                width: 200
            })
            indexError = indexError + 1;
        }
    }
    if (b === '') {
        ToolTip('toDate', 'show');
        indexError = indexError + 1;
    }
    if ($('#bname').val() === '') {
        ToolTip('bname', 'show');
        indexError = indexError + 1;
    }
   
    if (indexError > 0)
    {
        return false;
    }else
    {
        return true;
    }
}

function ToolTip(fieldName, status) {

    if (fieldName == "frDate") {
        var errorMessage = "<span>Please Select From Date<span>";
    } else if (fieldName == "toDate") {
        var errorMessage = "<span>Please Select To Date<span>";
    }
    else if (fieldName == "bname") {
        var errorMessage = "<span>Please Select Branch Name<span>";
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

