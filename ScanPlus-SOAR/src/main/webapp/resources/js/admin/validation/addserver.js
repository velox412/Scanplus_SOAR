var callToolTip9 = function(fieldName, status) {
   
    if (fieldName == "branch") {
        //$("#email").tooltip('destroy');
        var errorMessage = "<span>Please Select Branch Name<span>";
    }else if (fieldName == "customer") {
        var errorMessage = "<span>Please Enter Customer Name<span>";
    }
    else if (fieldName == "ipadd") {
        var errorMessage = "<span>Please Enter Ipaddress<span>";
    }else if (fieldName == "server") {
        var errorMessage = "<span>Please Enter Server Name<span>";
    }
    else if (fieldName == "monitor") {
        var errorMessage = "<span>Please Select Monitor<span>";
    }
    else if (fieldName == "group") {
        var errorMessage = "<span>Please Enter Group Name<span>";
    }
    else if (fieldName == "user") {
        var errorMessage = "<span>Please Enter User Name<span>";
    }
    else if (fieldName == "password") {
        var errorMessage = "<span>Please Enter Password<span>";
    }
    else if (fieldName == "alert") {
        var errorMessage = "<span>Please Select Alert<span>";
    }
    else if (fieldName == "snmpversion") {
        var errorMessage = "<span>Please Select Snmpversion<span>";
    }
    else if (fieldName == "port") {
        var errorMessage = "<span>Please Enter Port<span>";
    }
    else if (fieldName == "contextN") {
        var errorMessage = "<span>Please Enter Context Name<span>";
    }
    else if (fieldName == "contextE") {
        var errorMessage = "<span>Please Enter Context Engine<span>";
    }
    else if (fieldName == "username") {
        var errorMessage = "<span>Please Enter Username<span>";
    }
    else if (fieldName == "authentication") {
        var errorMessage = "<span>Please Select Authentication<span>";
    }
    else if (fieldName == "privacy") {
        var errorMessage = "<span>Please Select Privacy<span>";
    }
    else if (fieldName == "privacyP") {
        var errorMessage = "<span>Please Enter Privacy Password<span>";
    }
    else if (fieldName == "community") {
        var errorMessage = "<span>Please Enter Community<span>";
    }
    else if (fieldName == "authP") {
        var errorMessage = "<span>Please Enter Authentication Password<span>";
    }

    $("#" + fieldName).tooltip({
        trigger : 'manual',
        placement : 'top',
        title : errorMessage,
        animation : true,
        delay : 1000,
        html : true
    });

    if (status == "show") {

        $("#" + fieldName).tooltip('show');

    } else {
        $("#" + fieldName).tooltip('hide');
    }



}


//focus out
$('#branch').on('focusout', function() {
    var usertype = $('#branch').val();

    if (usertype.trim() == "") {
        callToolTip9('branch', 'show');
    }
    else{
        callToolTip9('branch', 'hide');
    }
});
$('#customer').on('focusout', function() {

    var usertype = $('#customer').val();

    if (usertype.trim() == "") {
        callToolTip9('customer','show');
    }else{
        callToolTip9('customer','hide');
    }
});
$('#ipadd').on('focusout', function() {
    var usertype = $('#ipadd').val();

    if (usertype.trim() == "") {
        callToolTip9('ipadd', 'show');
    }
    else{
        callToolTip9('ipadd', 'hide');
    }
});
$('#server').on('focusout', function() {
    var usertype = $('#server').val();

    if (usertype.trim() == "") {
        callToolTip9('server', 'show');
    }
    else{
        callToolTip9('server', 'hide');
    }
});
$('#monitor').on('focusout', function() {
    var usertype = $('#monitor').val();

    if (usertype.trim() == "") {
        callToolTip9('monitor', 'show');
    }
    else{
        callToolTip9('monitor', 'hide');
    }
});
$('#group').on('focusout', function() {
    var usertype = $('#group').val();

    if (usertype.trim() == "") {
        callToolTip9('group', 'show');
    }
    else{
        callToolTip9('group', 'hide');
    }
});
$('#user').on('focusout', function() {
    var usertype = $('#user').val();

    if (usertype.trim() == "") {
        callToolTip9('user', 'show');
    }
    else{
        callToolTip9('user', 'hide');
    }
});
$('#password').on('focusout', function() {
    var usertype = $('#password').val();

    if (usertype.trim() == "") {
        callToolTip9('password', 'show');
    }
    else{
        callToolTip9('password', 'hide');
    }
});
$('#alert').on('focusout', function() {
    var usertype = $('#alert').val();

    if (usertype.trim() == "") {
        callToolTip9('alert', 'show');
    }
    else{
        callToolTip9('alert', 'hide');
    }
});
$('#snmpversion').on('focusout', function() {
    var usertype = $('#snmpversion').val();

    if (usertype.trim() == "") {
        callToolTip9('snmpversion', 'show');
    }
    else{
        callToolTip9('snmpversion', 'hide');
    }
});
$('#port').on('focusout', function() {
    var usertype = $('#port').val();

    if (usertype.trim() == "") {
        callToolTip9('port', 'show');
    }
    else{
        callToolTip9('port', 'hide');
    }
});
$('#contextN').on('focusout', function() {
    var usertype = $('#contextN').val();

    if (usertype.trim() == "") {
        callToolTip9('contextN', 'show');
    }
    else{
        callToolTip9('contextN', 'hide');
    }
});
$('#contextE').on('focusout', function() {
    var usertype = $('#contextE').val();

    if (usertype.trim() == "") {
        callToolTip9('contextE', 'show');
    }
    else{
        callToolTip9('contextE', 'hide');
    }
});
$('#username').on('focusout', function() {
    var usertype = $('#username').val();

    if (usertype.trim() == "") {
        callToolTip9('username', 'show');
    }
    else{
        callToolTip9('username', 'hide');
    }
});
$('#authentication').on('focusout', function() {
    var usertype = $('#authentication').val();

    if (usertype.trim() == "") {
        callToolTip9('authentication', 'show');
    }
    else{
        callToolTip9('authentication', 'hide');
    }
});
$('#privacy').on('focusout', function() {
    var usertype = $('#privacy').val();

    if (usertype.trim() == "") {
        callToolTip9('privacy', 'show');
    }
    else{
        callToolTip9('privacy', 'hide');
    }
});
$('#privacyP').on('focusout', function() {
    var usertype = $('#privacyP').val();

    if (usertype.trim() == "") {
        callToolTip9('privacyP', 'show');
    }
    else{
        callToolTip9('privacyP', 'hide');
    }
});
$('#community').on('focusout', function() {
    var usertype = $('#community').val();

    if (usertype.trim() == "") {
        callToolTip9('community', 'show');
    }
    else{
        callToolTip9('community', 'hide');
    }
});
$('#authP').on('focusout', function() {
    var usertype = $('#authP').val();

    if (usertype.trim() == "") {
        callToolTip9('authP', 'show');
    }
    else{
        callToolTip9('authP', 'hide');
    }
});




$('#branch').on('focus', function() {
    callToolTip9('branch', 'destroy');
});
$('#customer').on('focus', function() {
    callToolTip9('customer', 'destroy');
});
$('#ipadd').on('focus', function() {
    callToolTip9('ipadd', 'destroy');
});
$('#server').on('focus', function() {
    callToolTip9('server', 'destroy');
});
$('#monitor').on('focus', function() {
    callToolTip9('monitor', 'destroy');
});
$('#group').on('focus', function() {
    callToolTip9('group', 'destroy');
});
$('#branch').on('focus', function() {
    callToolTip9('branch', 'destroy');
});
$('#user').on('focus', function() {
    callToolTip9('user', 'destroy');
});
$('#password').on('focus', function() {
    callToolTip9('password', 'destroy');
});
$('#alert').on('focus', function() {
    callToolTip9('alert', 'destroy');
});
$('#snmpversion').on('focus', function() {
    callToolTip9('snmpversion', 'destroy');
});
$('#port').on('focus', function() {
    callToolTip9('port', 'destroy');
});
$('#branch').on('focus', function() {
    callToolTip9('branch', 'destroy');
});
$('#contextN').on('focus', function() {
    callToolTip9('contextN', 'destroy');
});
$('#contextE').on('focus', function() {
    callToolTip9('contextE', 'destroy');
});
$('#username').on('focus', function() {
    callToolTip9('username', 'destroy');
});
$('#authentication').on('focus', function() {
    callToolTip9('authentication', 'destroy');
});
$('#privacy').on('focus', function() {
    callToolTip9('privacy', 'destroy');
});
$('#privacyP').on('focus', function() {
    callToolTip9('privacyP', 'destroy');
});
$('#community').on('focus', function() {
    callToolTip9('community', 'destroy');
});
$('#authP').on('focus', function() {
    callToolTip9('authP', 'destroy');
});






var addServerCheck = function() {
  //  alert("server check ")
    
    indexError = 0;

    
    if ($('#branch').val().trim() === '') {
        callToolTip9('branch', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    
    if ($('#customer').val().trim() === '') {
        callToolTip9('customer', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if ($('#ipadd').val().trim() === '') {
        callToolTip9('ipadd', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if ($('#server').val().trim() === '') {
        callToolTip9('server', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#monitor').val().trim() === '') {
        callToolTip9('monitor', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#group').val().trim() === '') {
        callToolTip9('group', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#user').val().trim() === '') {
        callToolTip9('user', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#password').val().trim() === '') {
        callToolTip9('password', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#alert').val().trim() === '') {
        callToolTip9('alert', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#branch').val().trim() === '') {
        callToolTip9('branch', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#snmpversion').val().trim() === '') {
        callToolTip9('snmpversion', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#port').val().trim() === '') {
        callToolTip9('port', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#contextN').val().trim() === '') {
        callToolTip9('contextN', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#contextE').val().trim() === '') {
        callToolTip9('contextE', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#username').val().trim() === '') {
        callToolTip9('username', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#authentication').val().trim() === '') {
        callToolTip9('authentication', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#privacy').val().trim() === '') {
        callToolTip9('privacy', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#privacyP').val().trim() === '') {
        callToolTip9('privacyP', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#community').val().trim() === '') {
        callToolTip9('community', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }
    if ($('#authP').val().trim() === '') {
        callToolTip9('authP', 'show');
        if (indexError == 0) {

        }
        indexError = indexError + 1;
    }
    else {

        indexError = 0;
    }

    if (indexError > 0) {
        return false;

    } else {
        return true;
    }
}



var addServerSave = function() {
  
    var serviceUrl ="addServer";

    // alert(serviceUrl)
    $.ajax({

        type : 'POST',
        url : serviceUrl,
        data : "branch=" + $('#branch').val()
        + "&customer=" + $('#customer').val()
        + "&ipadd=" + $('#ipadd').val()
        + "&server=" + $('#server').val()
        + "&monitor=" + $('#monitor').val()
        + "&group=" + $('#group').val()
        + "&user=" + $('#user').val()
        + "&password=" + $('#password').val()
        + "&alert=" + $('#alert').val()
        + "&snmpversion=" + $('#snmpversion').val()
        + "&port=" + $('#port').val()
        + "&contextN=" + $('#contextN').val()
        + "&contextE=" + $('#contextE').val()
        + "&username=" + $('#username').val()
        + "&authentication=" + $('#authentication').val()
        + "&privacy=" + $('#privacy').val()
        + "&privacyP=" + $('#privacyP').val()
        + "&community=" + $('#community').val()
        + "&authP=" + $('#authP').val()
      
    }).done(function(msg){

        });
}

$("#submit-btn").click(function() {
//    if(addServerCheck())
//    {
//
//        addServerSave();
//    }
if(!addServerCheck())
    {
        event.preventDefault();

    }else if(addServerCheck())
    {
        addServerSave();
    }
}).show();


$("#resetbtn").click(function() {
   
  
    callToolTip9('branch', 'destroy');

    callToolTip9('customer', 'destroy');

    callToolTip9('ipadd', 'destroy');

    callToolTip9('server', 'destroy');

    callToolTip9('monitor', 'destroy');

    callToolTip9('group', 'destroy');

    callToolTip9('branch', 'destroy');

    callToolTip9('user', 'destroy');

    callToolTip9('password', 'destroy');

    callToolTip9('alert', 'destroy');

    callToolTip9('snmpversion', 'destroy');

    callToolTip9('port', 'destroy');

    callToolTip9('branch', 'destroy');

    callToolTip9('contextN', 'destroy');

    callToolTip9('contextE', 'destroy');

    callToolTip9('username', 'destroy');

    callToolTip9('authentication', 'destroy');

    callToolTip9('privacy', 'destroy');

    callToolTip9('privacyP', 'destroy');

    callToolTip9('community', 'destroy');

    callToolTip9('authP', 'destroy');


}).show();