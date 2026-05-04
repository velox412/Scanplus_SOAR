$(function() {
// alert($('#ipaddress').val()); 
//alert("movementassetdetails....");
    $.ajax({
        url: 'movementassetdetails',
        type: 'post',
        dataType: 'json',
//        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            alert("Movement...." + JSON.stringify(myBooks));

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {              
                    html += "<tr>"
                    html += "<td >" + myBooks[i].computerip1 + "</td>"
                    html += "<td >" + myBooks[i].computermac1 + "</td>"
                    html += "<td >" + myBooks[i].sourcenetworkip1 + "</td>"
                    html += "<td >" + myBooks[i].sourcenetworkbranch1 + "</td>"
                    html += "<td >" + myBooks[i].destinationnetworkip1 + "</td>"
                    html += "<td >" + myBooks[i].destinationnetworkbranch1 + "</td>"
                    html += "<td >" + myBooks[i].date + "</td>"
                   

                    html += "</tr>";

            }
            html = html + "</tbody>"
            $('.movementasset').append(html);

        }
    });
});

$(function() {
// alert($('#ipaddress').val()); 

    $.ajax({
        url: 'addassetdetails',
        type: 'post',
        dataType: 'json',
//        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            alert("Add...." + JSON.stringify(myBooks));

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {              
                    html += "<tr>"
                    html += "<td >" + myBooks[i].computerip2 + "</td>"
                    html += "<td >" + myBooks[i].computermac2 + "</td>"
                    html += "<td >" + myBooks[i].networkip2 + "</td>"
                    html += "<td >" + myBooks[i].networkbranch2 + "</td>"
                    html += "<td >" + myBooks[i].movementassettype2 + "</td>"
                    html += "<td >" + myBooks[i].date2 + "</td>"
                   

                    html += "</tr>";

            }
            html = html + "</tbody>"
            $('.addasset').append(html);

        }
    });
});


$(function() {
// alert($('#ipaddress').val()); 

    $.ajax({
        url: 'removeassetdetails',
        type: 'post',
        dataType: 'json',
//        data: 'ipaddress=' + $('#ipaddress').val(),
        success: function(myBooks) {
//            alert("Remove...." + JSON.stringify(myBooks));

            var html = "";
            html += "<tbody>";
            for (var i = 0; i < myBooks.length; i++) {              
                    html += "<tr>"
                     html += "<td >" + myBooks[i].computerip3 + "</td>"
                    html += "<td >" + myBooks[i].computermac3 + "</td>"
                    html += "<td >" + myBooks[i].networkip3 + "</td>"
                    html += "<td >" + myBooks[i].networkbranch3 + "</td>"
                    html += "<td >" + myBooks[i].movementassettype3 + "</td>"
                    html += "<td >" + myBooks[i].date3 + "</td>"

                    html += "</tr>";

            }
            html = html + "</tbody>"
            $('.removeasset').append(html);

        }
    });
});