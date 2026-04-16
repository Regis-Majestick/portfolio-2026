// Fonction qui cache le preloader
function hidePreloader() {
  $("#status").fadeOut();
  $("#preloader").delay(350).fadeOut("slow");
  $("body").delay(350).css({ overflow: "visible" });
}

// Méthode principale : attend que tout soit chargé
$(window).on("load", function () {
  hidePreloader();
});

// Fallback de sécurité : force la disparition après 3 secondes max
setTimeout(hidePreloader, 3000);




//$(window).on("load", function () {  // makes sure the whole site is loaded
//  $("#status").fadeOut(); // will first fade out the loading animation
//  $("#preloader").delay(350).fadeOut("slow"); // will fade out the white DIV that covers the website.
//  $("body").delay(350).css({
//    overflow: "visible",
//  });
//});
