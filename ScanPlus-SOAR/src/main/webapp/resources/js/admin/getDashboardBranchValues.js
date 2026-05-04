/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


$(document).ready(function() {
                

                    var getBranch='getBranchValues';

                    $.ajax({

                        url :getBranch,
                        type : 'POST',
                        dataType:'json'

                    }).done(function(data) {
                      
                        var d = data;
                        //     alert(d);
                        var length=d.length;
                        var html =" <option value=''>--Select Branch--</option>";
                        for (var i = 0; i < length; i++) {
                            html += '<option value="' +d[i]+ '">' + d[i]
                                + '</option>';
                        }

                        document.getElementById("bname").innerHTML=html;
                         // document.getElementById("bname1").innerHTML=html;
                       

                    });
              });




