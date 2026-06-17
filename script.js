
function gtag_report_conversion(url){
  var callback=function(){ if(typeof(url)!=='undefined'){ window.location=url; } };
  if(typeof gtag==='function'){
    gtag('event','conversion',{'send_to':'AW-1028822557/KmQJCIuI17AcEJ2syuoD','event_callback':callback});
    setTimeout(callback,900); return false;
  }
  callback(); return false;
}
