(function(){
  var d=document.querySelector('.drop__btn');
  if(d){var li=d.parentNode,set=function(o){li.classList.toggle('open',o);d.setAttribute('aria-expanded',o)};
    d.addEventListener('click',function(){set(!li.classList.contains('open'))});
    document.addEventListener('click',function(e){if(!li.contains(e.target))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});}
  var f=document.getElementById('resv');
  if(f){var t=new Date(),today=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10),err=f.querySelector('.form__err');
    f.masuk.min=f.keluar.min=today;
    f.addEventListener('submit',function(e){e.preventDefault();
      var m=f.masuk.value,k=f.keluar.value,n=+f.tamu.value;
      err.textContent=!f.nama.value.trim()?'Nama wajib diisi.':m<today?'Check-in tidak boleh tanggal yang sudah lewat.':k<=m?'Check-out harus setelah check-in.':!(Number.isInteger(n)&&n>0)?'Jumlah tamu minimal 1.':'';
      if(err.textContent)return;
      var p=['Halo, saya ingin menanyakan ketersediaan Villa Kirana Pacet.','Nama: '+f.nama.value.trim(),'Check-in: '+m,'Check-out: '+k,'Jumlah tamu: '+n,'Catatan: '+(f.catatan.value.trim()||'-')];
      location.href='https://wa.me/628123047825?text='+encodeURIComponent(p.join('\n'));});}
})();
