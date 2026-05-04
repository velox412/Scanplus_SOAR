/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$('#show-add-company').click(function() {
  var getUrl = window.location;
var baseUrl = getUrl .protocol + "//" + getUrl.host + "/" + getUrl.pathname.split('/')[1];
//console.log(baseUrl);
 document.getElementById("loadadmin").innerHTML = "";
  $('#loadadmin').load(baseUrl+'//admin/AddCompany.jsp');
  // $('#includediv').load(baseUrl+'/whitelistform');
});


$('#view_Company_Details').click(function() {
   
  var getUrl = window.location;
var baseUrl = getUrl .protocol + "//" + getUrl.host + "/" + getUrl.pathname.split('/')[1];
//console.log(baseUrl);
 document.getElementById("showcompany").innerHTML = "";
  $('#showcompany').load(baseUrl+'//admin/CompanyDetails.jsp');
  // $('#includediv').load(baseUrl+'/whitelistform');
});

$('#show-add-branch').click(function() {
  var getUrl = window.location;
var baseUrl = getUrl .protocol + "//" + getUrl.host + "/" + getUrl.pathname.split('/')[1];
//console.log(baseUrl);
 document.getElementById("loadadmin").innerHTML = "";
  $('#loadadmin').load(baseUrl+'//admin/AddBranch.jsp');
  // $('#includediv').load(baseUrl+'/whitelistform');
});