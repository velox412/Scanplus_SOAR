/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */


$("#setInterval").click(function() {
   // alert("inside set Interval");

    var value = $("#timepicker").val();
   // alert(value);
    if (value.trim() === '' || value.trim === '0:00:00') {
        event.preventDefault();

    }
    else {
        //alert("inside else");


        var serviceurl = "addIntervalTime";

        $.ajax({
            type: 'post',
            url: serviceurl,
            data: "intervalTime=" + value

        }).done(function(data) {


           // alert("Data " + data);
            if (data === "success") {

                swal({
                    title: "Insert!",
                    text: "Record Inserted",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                })
                        .then(function(data) {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/admin/AddInterval.jsp";
                        });

            } else if (data === "update") {

                swal({
                    title: "Update!",
                    text: "Record Updated Succefully",
                    type: "success",
                    width: 300,
                    height: 200,
                    showCancelButton: !0,
                    confirmButtonClass: "btn btn-danger",
                    cancelButtonClass: "btn btn-danger m-l-10",
                    confirmButtonText: "OK",
                })
                        .then(function(data) {
                            var l = window.location;
                            var base_url = l.protocol + "//" + l.host + "/" + l.pathname.split('/')[1];
                            window.location.href = base_url + "/admin/AddInterval.jsp";
                        });

            }

        });
    }
});