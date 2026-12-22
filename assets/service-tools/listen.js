/* Listen to a script: one clip per spoken line, two voices, five speeds. Lines come from window.LISTEN (listen/gen.py). */
(function(){
var L=window.LISTEN,D=document,P=D.querySelectorAll('.docx-wrapper p'),A='../audio/scripts/',SP=[.75,1,1.25,1.5,2],i=0,on=false,tm=0,rate=1;
if(!L||!L.length)return;
try{var sv=+localStorage.getItem('ls-rate');if(SP.indexOf(sv)>-1)rate=sv}catch(e){}
function ic(d){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'}
var PLAY=ic('M8 5v14l11-7z'),PAUSE=ic('M6 5h4v14H6zM14 5h4v14h-4z'),
bar=D.createElement('div');bar.className='ls';bar.setAttribute('role','region');bar.setAttribute('aria-label','Listen to this script');
bar.innerHTML='<div class="ls-r"><div class="ls-c"><button type="button" data-a="prev" aria-label="Previous line">'+ic('M6 5h2.5v14H6zM20 5v14L9.5 12z')+'</button><button type="button" class="ls-p" data-a="play"></button><button type="button" data-a="next" aria-label="Next line">'+ic('M15.5 5H18v14h-2.5zM4 5v14l10.5-7z')+'</button></div><div class="ls-t"><b></b><span></span></div><div class="ls-n"></div><div class="ls-s" role="group" aria-label="Speed">'+SP.map(function(s){return '<button type="button" data-s="'+s+'" aria-label="Speed '+s+' times">'+s+'x</button>'}).join('')+'</div></div><div class="ls-g"><i></i></div><div class="ls-e">Names, dates, times and concerns in the audio are examples. Use the actual details from the script.</div>';
D.body.insertBefore(bar,D.body.firstChild);
var q=function(s){return bar.querySelector(s)},pb=q('.ls-p'),au=new Audio(),nx=new Audio(),tot=L.reduce(function(a,c){return a+c.d},0);au.preload='auto';nx.preload='auto';
function pad(){D.body.style.paddingTop=bar.offsetHeight+'px'}
function mm(t){t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+('0'+t%60).slice(-2)}
function done(){var t=0;for(var k=0;k<i;k++)t+=L[k].d;return t+Math.min(L[i].d,au.dataset&&au.dataset.f===L[i].f?au.currentTime||0:0)}
function tick(){var t=done();q('.ls-g i').style.width=100*t/tot+'%';q('.ls-n').textContent=mm(t/rate)+' / '+mm(tot/rate)}
function draw(){var c=L[i];pb.innerHTML=on?PAUSE:PLAY;pb.setAttribute('aria-label',on?'Pause':'Play');q('.ls-t b').textContent=c.r;q('.ls-t span').textContent=c.s+' · Line '+(i+1)+' of '+L.length;
 bar.querySelectorAll('[data-s]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.s===rate)});
 L.forEach(function(c,k){var x=on&&k===i;c.b.innerHTML=x?PAUSE:PLAY;c.b.setAttribute('aria-label',(x?'Pause: ':'Listen: ')+c.s)});
 P.forEach(function(p){p.classList.remove('ls-on')});if(c.seen)P[c.p].classList.add('ls-on');tick()}
function show(){var r=P[L[i].p].getBoundingClientRect(),h=bar.offsetHeight;if(r.top<h+20||r.bottom>innerHeight-30)scrollTo({top:Math.max(0,scrollY+r.top-h-Math.max(30,(innerHeight-h-r.height)/3)),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function load(){var f=L[i].f;if(au.dataset.f!==f){au.dataset.f=f;au.src=A+f+'.mp3'}au.defaultPlaybackRate=au.playbackRate=rate;if('preservesPitch' in au)au.preservesPitch=true;if(L[i+1])nx.src=A+L[i+1].f+'.mp3'}
function play(k,fresh){clearTimeout(tm);if(k!==undefined)i=k;on=true;L.forEach(function(c){c.seen=false});L[i].seen=true;load();if(fresh)try{au.currentTime=0}catch(e){}
 var r=au.play();if(r)r.catch(function(e){if(e.name==='AbortError')return;stop();if(e.name!=='NotAllowedError')bad()});draw();show()}
function stop(){clearTimeout(tm);on=false;au.pause();draw()}
function bad(){q('.ls-t span').textContent='The audio could not be loaded. Please check your connection and try again.';au.dataset.f=''}
function go(k){k=Math.max(0,Math.min(L.length-1,k));if(on)play(k,true);else{i=k;L.forEach(function(c){c.seen=false});L[i].seen=true;load();try{au.currentTime=0}catch(e){}draw();show()}}
au.addEventListener('timeupdate',tick);
au.addEventListener('error',function(){if(on){stop();bad()}});
au.addEventListener('ended',function(){if(!on)return;if(i+1>=L.length){on=false;i=0;L.forEach(function(c){c.seen=false});load();draw();return}
 /* a longer breath when a new part or a new speaker starts */
 var w=L[i+1].g!==L[i].g||L[i+1].r!==L[i].r?700:150;tm=setTimeout(function(){play(i+1,true)},w/rate)});
L.forEach(function(c,k){var b=c.b=D.createElement('button');b.type='button';b.className='ls-b';b.title='Listen';P[c.p].appendChild(b);b.addEventListener('click',function(){if(on&&i===k)stop();else play(k,i!==k||au.dataset.f!==c.f)})});
bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.s){rate=+b.dataset.s;au.defaultPlaybackRate=au.playbackRate=rate;try{localStorage.setItem('ls-rate',rate)}catch(x){}draw()}
 else if(b.dataset.a==='play'){on?stop():play()}else go(i+(b.dataset.a==='next'?1:-1))});
addEventListener('resize',pad);addEventListener('pagehide',function(){au.pause()});draw();pad();D.fonts&&D.fonts.ready.then(pad);
})();
