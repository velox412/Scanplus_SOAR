$(function () {
    /* jQueryKnob */

    //INITIALIZE SPARKLINE CHARTS
    $(".sparkline").each(function () {
      var $this = $(this);
      $this.sparkline('html', $this.data());
    });

    /* SPARKLINE DOCUMENTATION EXAMPLES http://omnipotent.net/jquery.sparkline/#s-about */
    drawDocSparklines();


  });
  function drawDocSparklines() {


    // Pie charts
    $('.sparkpie').sparkline('html', {type: 'pie', height: '1.0em'});

   
  }
