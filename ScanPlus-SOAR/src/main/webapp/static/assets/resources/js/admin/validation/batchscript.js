
//function batchScript() {
//
//    var serviceUrl ="batchScript";
//
//    // alert(serviceUrl)
//    $.ajax({
//        type : 'POST',
//        url : serviceUrl,
//        data : "&bname=" + $('#bname').val()
//        + "&pcname=" + $('#pcname').val()
//        + "&file=" + $('#file').val()
//
//    }).done(function(data){
//        var l = window.location;
//        var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
//        window.location.href =base_url+"/admin/Parameters/BatchScript.jsp";
//    });
//}

$("#submit-btn").click(function() {

    batchScript();

}).show();

$("#resetbtn").click(function() {

    callToolTip18('dept', 'destroy');
    callToolTip18('uploadDoc', 'destroy');
 
}).show();
