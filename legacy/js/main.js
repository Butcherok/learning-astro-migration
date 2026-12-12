$(document).ready(function(){
  // slider of customer quotes
  var i=0, $s=$('#slider .slide');
  if($s.length){ $s.eq(0).show(); setInterval(function(){ $s.eq(i).fadeOut(300,function(){ i=(i+1)%$s.length; $s.eq(i).fadeIn(300); }); },4000); }
  // contact form validation
  $('#contact-form').on('submit',function(e){
    e.preventDefault(); var ok=true; $('.err').remove();
    $(this).find('[required]').each(function(){ if(!$.trim($(this).val())){ ok=false; $(this).after('<div class="err">Required</div>'); } });
    if(ok){ $(this).replaceWith('<p class="lead">Thank you! (demo form, nothing was sent)</p>'); }
  });
});
