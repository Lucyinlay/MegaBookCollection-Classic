/* The description text is present in the original HTML. The overlay only displays it. */
(function(){'use strict';function init(){
 var panel=document.createElement('div');panel.id='mbc-info-floating';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-label','Collection description');
 var heading=document.createElement('strong');heading.className='mbc-info-heading';var content=document.createElement('div');content.className='mbc-info-content';var close=document.createElement('button');close.type='button';close.className='mbc-info-close';close.textContent='×';close.setAttribute('aria-label','Close description');panel.append(heading,content,close);document.body.appendChild(panel);
 var active=null,cell=null,pinned=false,timer=null;var hover=window.matchMedia('(hover: hover) and (pointer: fine)');
 function cancel(){clearTimeout(timer);timer=null;}
 function hide(){cancel();if(active)active.setAttribute('aria-expanded','false');panel.hidden=true;active=null;cell=null;pinned=false;}
 function place(){if(!active||panel.hidden)return;var r=active.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth){r=cell.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth){hide();return;}}var pr=panel.getBoundingClientRect();var x=Math.min(Math.max(12,r.left-18),Math.max(12,innerWidth-pr.width-12));var y=r.bottom+8;if(y+pr.height>innerHeight-12)y=Math.max(12,r.top-pr.height-8);panel.style.left=x+'px';panel.style.top=y+'px';}
 function show(b,lock){cancel();if(active&&active!==b)active.setAttribute('aria-expanded','false');active=b;cell=b.closest('td,th');pinned=!!lock;var source=document.getElementById(b.getAttribute('aria-describedby'));heading.textContent=b.dataset.mbcTitle;content.textContent=source.textContent;panel.hidden=false;b.setAttribute('aria-expanded','true');place();}
 function later(){cancel();if(!pinned)timer=setTimeout(hide,180);}
 document.querySelectorAll('.mbc-info-trigger').forEach(function(b){var c=b.closest('td,th');
 c.addEventListener('pointerenter',function(e){if(hover.matches&&e.pointerType!=='touch'&&!pinned)show(b,false);});
 c.addEventListener('pointerleave',later);c.addEventListener('click',function(e){if(!hover.matches&&!e.target.closest('a,button')){if(active===b&&pinned)hide();else show(b,true);}});
 b.addEventListener('focus',function(){if(!pinned)show(b,false);});b.addEventListener('blur',function(e){if(!panel.contains(e.relatedTarget))later();});
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(active===b&&pinned)hide();else show(b,true);});
 });
 panel.addEventListener('pointerenter',cancel);panel.addEventListener('pointerleave',later);close.addEventListener('click',function(){var b=active;hide();if(b&&document.activeElement===close){b.focus();hide();}});
 document.addEventListener('pointerdown',function(e){if(active&&!panel.contains(e.target)&&!cell.contains(e.target))hide();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&active){var b=active;hide();if(panel.contains(document.activeElement)){b.focus();hide();}}});
 window.addEventListener('resize',place);window.addEventListener('scroll',place,{passive:true,capture:true});
 }if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();