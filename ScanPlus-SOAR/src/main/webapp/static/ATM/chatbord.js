/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
$('#sendChat').click(function()
{
   //alert($('#chatArea').val()) 
   if($('#chatArea').val()==null)
   {
       
   }
   else
   {
       
       var html="<div class='form-group pull-right pb-chat-labels-right' ><span class='label label-primary pb-chat-labels pb-chat-labels-primary' style='font-size:14px'>"+$('#chatArea').val()+"</span><span class='fa fa-lg fa-user pb-chat-fa-user'></span></div><div class='clearfix'></div><hr>";
       $('#chatBody').append(html);
        
        
        var objDiv = document.getElementById("chatBody");
       objDiv.scrollTop = objDiv.scrollHeight;
       
       $.ajax({
        type : 'POST',
        url : 'ChatStartWithSession',
        data : "chatArea="+$('#chatArea').val()
                +"&userNameSession="+$('#userNameSession').val()
   }).done(function(data) {
      
      $('#chatBody').append(data);
       var objDiv = document.getElementById("chatBody");
        objDiv.scrollTop = objDiv.scrollHeight;
        $('#chatArea').val('');

   });
   
       
      
    }
});

