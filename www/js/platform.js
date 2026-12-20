// Внутри Android-приложения кнопка «Скачать APK» не нужна — прячем её.
(function(){
  var C=window.Capacitor;
  if(C&&C.isNativePlatform&&C.isNativePlatform()){var a=document.getElementById('ash-apk');if(a)a.remove()}
})();
