/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


function patchmanage()
    {
        var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/PatchTemplate.jsp";

        
    }
    
    function swdeploy()
    {
         var l = window.location;
                var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                window.location.href =base_url+"/patch2.jsp";

        
    }
    







