/*
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$('#cpu-report').click(function() {
  var getUrl = window.location;
var baseUrl = getUrl .protocol + "//" + getUrl.host + "/" + getUrl.pathname.split('/')[1];
//console.log(baseUrl);
 document.getElementById("loadreport").innerHTML = "";
  $('#loadreport').load(baseUrl+'//reports/CPUReport.jsp');
  // $('#includediv').load(baseUrl+'/whitelistform');
});