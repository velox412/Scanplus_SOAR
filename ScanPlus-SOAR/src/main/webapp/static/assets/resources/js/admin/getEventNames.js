/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$(function()
{

    var html ="<select id='eventname' class='form-control' data-toogle='tooltip'  name='eventname' multiple='multiple'>";
       
    html += '<option value="DETAILS_ANTIVIRUS">Anti-Virus</option>';
    html += '<option value="APP_DETAILS">Application</option>';
    html += '<option value="CLIPBOARD">ClipBoard</option>';
    html += '<option value="CPU_DETAILS">CPU</option>';
    html += '<option value="EXTERNAL_DRIVE_DETAILS">External Drive</option>';
    html += '<option value="PD_CONTENT">External Drive Copy</option>';
    html += '<option value="INTERNET_CONNECTION">Internet Connection</option>';
    html += '<option value="LAN_PC_DETAILS">LAN Connection</option>';
    html += '<option value="RAM_DETAILS">RAM</option>';
    html += '<option value="UN_SHUTDOWN_DETAILS">Unexpected Shutdown</option>';
    html += '<option value="WEBAPP_DETAILS">Website</option>';
    html += '</select>';
   
    document.getElementById("Restricted").innerHTML=html;
  
})
