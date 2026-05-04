/* 
 * To change this template, choose Tools | Templates
 * and open the template in the editor.
 */


//-------------------Basic Information------------------------



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'pageInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('tp').innerHTML="NA";
                document.getElementById('dbp').innerHTML="NA";
                document.getElementById('bwp').innerHTML="NA";
                document.getElementById('ple').innerHTML="NA";
                document.getElementById('plu').innerHTML="NA";
                document.getElementById('pr').innerHTML="NA";
                document.getElementById('pw').innerHTML="NA";
                document.getElementById('rap').innerHTML="NA";
                document.getElementById('ip_address5').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('tp').innerHTML= myBooks[i].tp;
                    document.getElementById('dbp').innerHTML= myBooks[i].dbp;
                    document.getElementById('bwp').innerHTML=myBooks[i].bwp;
                    document.getElementById('ple').innerHTML=myBooks[i].ple;
                    document.getElementById('plu').innerHTML=myBooks[i].plu;
                    document.getElementById('pr').innerHTML=myBooks[i].pr;
                    document.getElementById('pw').innerHTML=myBooks[i].pw;
                    document.getElementById('rap').innerHTML=myBooks[i].rap;
                    document.getElementById('ip_address5').innerHTML=myBooks[i].ip_address5;

                }
            }


        }
    });



});


//-------------------Connection Details------------------------



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'connInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('cr').innerHTML="NA";
                document.getElementById('lc').innerHTML="NA";
                document.getElementById('li').innerHTML="NA";
                document.getElementById('lo').innerHTML="NA";
                document.getElementById('md').innerHTML="NA";
                document.getElementById('uc').innerHTML="NA";
                document.getElementById('ip_address6').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('cr').innerHTML= myBooks[i].cr;
                    document.getElementById('lc').innerHTML= myBooks[i].lc;
                    document.getElementById('li').innerHTML=myBooks[i].li;
                    document.getElementById('lo').innerHTML=myBooks[i].lo;
                    document.getElementById('md').innerHTML=myBooks[i].md;
                    document.getElementById('uc').innerHTML=myBooks[i].uc;
                    document.getElementById('ip_address6').innerHTML=myBooks[i].ip_address6;

                }
            }


        }
    });



});


//-------------------Latch Details------------------------



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'latchInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('alwt').innerHTML="NA";
                document.getElementById('lw').innerHTML="NA";
                document.getElementById('nosl').innerHTML="NA";
                document.getElementById('tlwt').innerHTML="NA";
                document.getElementById('lr').innerHTML="NA";
                document.getElementById('lt').innerHTML="NA";
                document.getElementById('low').innerHTML="NA";
                document.getElementById('lwt').innerHTML="NA";
                document.getElementById('nod').innerHTML="NA";
                document.getElementById('ip_address7').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('alwt').innerHTML= myBooks[i].alwt;
                    document.getElementById('lw').innerHTML= myBooks[i].lw;
                    document.getElementById('nosl').innerHTML=myBooks[i].nosl;
                    document.getElementById('tlwt').innerHTML=myBooks[i].tlwt;
                    document.getElementById('lr').innerHTML=myBooks[i].lr;
                    document.getElementById('lt').innerHTML=myBooks[i].lt;
                    document.getElementById('low').innerHTML=myBooks[i].low;
                    document.getElementById('lwt').innerHTML=myBooks[i].lwt;
                    document.getElementById('nod').innerHTML=myBooks[i].nod;
                    document.getElementById('ip_address7').innerHTML=myBooks[i].ip_address7;

                }
            }


        }
    });



});


//-------------------Cache Details------------------------



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'cacheInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('chr').innerHTML="NA";
                document.getElementById('coc').innerHTML="NA";
                document.getElementById('coiu').innerHTML="NA";
                document.getElementById('cp').innerHTML="NA";

                document.getElementById('ip_address8').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('chr').innerHTML= myBooks[i].chr;
                    document.getElementById('coc').innerHTML= myBooks[i].coc;
                    document.getElementById('coiu').innerHTML=myBooks[i].coiu;
                    document.getElementById('cp').innerHTML=myBooks[i].cp;

                    document.getElementById('ip_address8').innerHTML=myBooks[i].ip_address8;

                }
            }


        }
    });



});


//-------------------SQl Server Info------------------------



$(function () {
    $('#ipaddress').val()

    $.ajax({
        url:'sqlInfo',
        type:'post',
        dataType:'json',
        data: 'ipaddress='+$('#ipaddress').val(),
        success: function(myBooks) {


            if(myBooks.length==0)
            {

                document.getElementById('apa').innerHTML="NA";
                document.getElementById('br').innerHTML="NA";
                document.getElementById('fap').innerHTML="NA";
                document.getElementById('sc').innerHTML="NA";
                 document.getElementById('trt').innerHTML="NA";
                  document.getElementById('ts').innerHTML="NA";

                document.getElementById('ip_address9').innerHTML="NA";
            }else
            {
                for (var i = 0; i < myBooks.length; i++) {

                    document.getElementById('apa').innerHTML= myBooks[i].apa;
                    document.getElementById('br').innerHTML= myBooks[i].br;
                    document.getElementById('fap').innerHTML=myBooks[i].fap;
                    document.getElementById('sc').innerHTML=myBooks[i].sc;
                    document.getElementById('trt').innerHTML=myBooks[i].trt;
                    document.getElementById('ts').innerHTML=myBooks[i].ts;

                    document.getElementById('ip_address9').innerHTML=myBooks[i].ip_address9;

                }
            }


        }
    });



});

