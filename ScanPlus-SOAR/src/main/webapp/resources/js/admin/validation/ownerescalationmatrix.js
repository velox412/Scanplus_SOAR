//
//var callToolTip15 = function(fieldName, status){
//   
//
//    if (fieldName == "branch_name") {
//
//        var errorMessage =  "<span>Please Select Branch<span>";
//    }else if(fieldName == "device"){
//
//        var errorMessage = "<span>Please Add Device Type<span>";
//    }else if(fieldName == "desktop"){
//
//        var errorMessage = "<span>Please Add Desktop Type<span>";
//    }
//    else if(fieldName == "critical"){
//
//        var errorMessage = "<span>Please Critical Type<span>";
//    }
//    else if(fieldName == "sms"){
//
//        var errorMessage = "<span>Please Sms Type<span>";
//    }
//    else if(fieldName == "downer"){
//
//        var errorMessage = "<span>Please Device Owner Type<span>";
//    }
//    else if(fieldName == "mail1"){
//
//        var errorMessage = "<span>Please Email Type<span>";
//    }
//    else if(fieldName == "contact1"){
//
//        var errorMessage = "<span>Please Contact Type<span>";
//    }else if(fieldName == "time1"){
//
//        var errorMessage = "<span>Please Time Type<span>";
//    }
//    else if(fieldName == "escalator1"){
//
//        var errorMessage = "<span>Please Escalator <span>";
//    }
//    else if(fieldName == "mail2"){
//
//        var errorMessage = "<span>Please Email <span>";
//    }
//    else if(fieldName == "contact2"){
//
//        var errorMessage = "<span>Please Contact <span>";
//    }
//    else if(fieldName == "time2"){
//
//        var errorMessage = "<span>Please Time <span>";
//    }
//    else if(fieldName == "select"){
//
//        var errorMessage = "<span>Please select<span>";
//    }
//    else if(fieldName == "select2"){
//
//        var errorMessage = "<span>Please select<span>";
//    }
//
//
//
//
//
//    $("#" + fieldName).tooltip({
//        trigger : 'manual',
//        placement : 'top',
//        title : errorMessage,
//        animation : true,
//        delay : 1000,
//        html : true
//    });
//
//    if (status == "show") {
//
//        $("#" + fieldName).tooltip('show');
//
//    } else {
//        $("#" + fieldName).tooltip('hide');
//    }
//}
//
////focus out
//$('#branch_name').on('focusout', function() {
//    var usertype = $('#branch_name').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('branch_name', 'show');
//    }
//    else{
//        callToolTip15('branch_name', 'hide');
//    }
//});
//$('#device').on('focusout', function() {
//
//    var usertype = $('#device').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('device','show');
//    }else{
//        callToolTip15('device','hide');
//    }
//});
//$('#desktop').on('focusout', function() {
//
//    var usertype = $('#desktop').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('desktop','show');
//    }else{
//        callToolTip15('desktop','hide');
//    }
//});
//$('#critical').on('focusout', function() {
//
//    var usertype = $('#critical').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('critical','show');
//    }else{
//        callToolTip15('critical','hide');
//    }
//});
//$('#sms').on('focusout', function() {
//
//    var usertype = $('#sms').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('sms','show');
//    }else{
//        callToolTip15('sms','hide');
//    }
//});
//$('#downer').on('focusout', function() {
//
//    var usertype = $('#downer').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('downer','show');
//    }else{
//        callToolTip15('downer','hide');
//    }
//});
//$('#mail1').on('focusout', function() {
//
//    var usertype = $('#mail1').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('mail1','show');
//    }else{
//        callToolTip15('mail1','hide');
//    }
//});
//$('#contact1').on('focusout', function() {
//
//    var usertype = $('#contact1').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('contact1','show');
//    }else{
//        callToolTip15('contact1','hide');
//    }
//});
//$('#time1').on('focusout', function() {
//
//    var usertype = $('#time1').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('time1','show');
//    }else{
//        callToolTip15('time1','hide');
//    }
//});
//$('#escalator1').on('focusout', function() {
//
//    var usertype = $('#escalator1').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('escalator1','show');
//    }else{
//        callToolTip15('escalator1','hide');
//    }
//});
//$('#mail2').on('focusout', function() {
//
//    var usertype = $('#mail2').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('mail2','show');
//    }else{
//        callToolTip15('mail2','hide');
//    }
//});
//$('#contact2').on('focusout', function() {
//
//    var usertype = $('#contact2').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('contact2','show');
//    }else{
//        callToolTip15('contact2','hide');
//    }
//});
//$('#time2').on('focusout', function() {
//
//    var usertype = $('#time2').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('time2','show');
//    }else{
//        callToolTip15('time2','hide');
//    }
//});
//$('#desktop').on('focusout', function() {
//
//    var usertype = $('#desktop').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('desktop','show');
//    }else{
//        callToolTip15('desktop','hide');
//    }
//});
//$('#select1').on('focusout', function() {
//
//    var usertype = $('#select1').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('select1','show');
//    }else{
//        callToolTip15('select1','hide');
//    }
//});
//$('#select2').on('focusout', function() {
//
//    var usertype = $('#select2').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('select2','show');
//    }else{
//        callToolTip15('select2','hide');
//    }
//});
//$('#select3').on('focusout', function() {
//
//    var usertype = $('#select3').val();
//
//    if (usertype.trim() == "") {
//        callToolTip15('select3','show');
//    }else{
//        callToolTip15('select3','hide');
//    }
//});
//
//$('#branch_name').on('focus', function() {
//    callToolTip15('branch_name', 'destroy');
//});
//$('#device').on('focus', function() {
//    callToolTip15('device', 'destroy');
//});
//$('#critical').on('focus', function() {
//    callToolTip15('critical', 'destroy');
//});
//$('#sms').on('focus', function() {
//    callToolTip15('sms', 'destroy');
//});
//$('#downer').on('focus', function() {
//    callToolTip15('downer', 'destroy');
//});
//$('#mail1').on('focus', function() {
//    callToolTip15('mail1', 'destroy');
//});
//$('#contact1').on('focus', function() {
//    callToolTip15('contact1', 'destroy');
//});
//$('#time1').on('focus', function() {
//    callToolTip15('time1', 'destroy');
//});
//$('#escalator1').on('focus', function() {
//    callToolTip15('escalator1', 'destroy');
//});
//$('#mail2').on('focus', function() {
//    callToolTip15('mail2', 'destroy');
//});
//$('#contact2').on('focus', function() {
//    callToolTip15('contact2', 'destroy');
//});
//$('#time2').on('focus', function() {
//    callToolTip15('time2', 'destroy');
//});
//$('#desktop').on('focus', function() {
//    callToolTip15('desktop', 'destroy');
//});
//$('#select1').on('focus', function() {
//    callToolTip15('select1', 'destroy');
//});
//$('#select2').on('focus', function() {
//    callToolTip15('select2', 'destroy');
//});
//$('#select3').on('focus', function() {
//    callToolTip15('select3', 'destroy');
//});
//
//
//
//
//
//
//var addOwnerSave = function() {
//    alert("add Owner")
//    var serviceUrl ="addOwnerEscalation";
//
//    // alert(serviceUrl)
//    $.ajax({
//
//        type : 'POST',
//        url : serviceUrl,
//        data : "branch_name=" + $('#branch_name').val()
//        + "&device=" + $('#device').val()
//        + "&critical=" + $('#critical').val()
//        + "&sms=" + $('#sms').val()
//        + "&desktop=" + $('#desktop').val()
//        + "&downer=" + $('#downer').val()
//        + "&mail1=" + $('#mail1').val()
//        + "&contact1=" + $('#contact1').val()
//        + "&time1=" + $('#time1').val()
//        + "&escalator1=" + $('#escalator1').val()
//        + "&mail2=" + $('#mail2').val()
//        + "&contact2=" + $('#contact2').val()
//        + "&time2=" + $('#time2').val()
//        + "&escalator2=" + $('#escalator2').val()
//        + "&mail3=" + $('#mail3').val()
//        + "&contact3=" + $('#contact3').val()
//        + "&time3=" + $('#time3').val()
//        + "&select1=" + $('#select1').val()
//        + "&select2=" + $('#select2').val()
//     + "&select3=" + $('#select3').val()
//
//
//    }).done(function(msg){
//        //    {
//          
//        //        if (msg.status === 'success') {
//        //
//        //            window.location.href ="addBranch";
//        //        } else {
//        //            alert("Check Again");
//        //        //window.location.href = getBaseURL() + "register/show";
//        //        }
//        });
//}
//
//$("#submit_popup-btn").click(function() {
//    
//
//        addOwnerSave();
//    
//}).show();
