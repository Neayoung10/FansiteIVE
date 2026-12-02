const members=[
{name:'An Yujin',stage:'YUJIN',position:'Leader',date:'01 SEP 2003',file:'image/yujin.jpg',description:'Known for confident stage presence and expressive vocals.'},
{name:'Gaeul',stage:'GAEUL',position:'Member',date:'24 SEP 2002',file:'image/Gaeul.jpg',description:'The eldest member of IVE, bringing a composed energy to the group.'},
{name:'Rei',stage:'REI',position:'Member',date:'03 FEB 2004',file:'image/Rei.jpg',description:'A Japanese member of IVE, recognized for her playful personality and distinctive delivery.'},
{name:'Jang Wonyoung',stage:'WONYOUNG',position:'Member',date:'31 AUG 2004',file:'image/wonyoung.jpg',description:'Known for polished performance and a bright presence.'},
{name:'Liz',stage:'LIZ',position:'Member',date:'21 NOV 2004',file:'image/Liz.jpg',description:'Celebrated for her resonant, expressive vocal color.'},
{name:'Leeseo',stage:'LEESEO',position:'Member',date:'21 FEB 2007',file:'image/Leeseo.jpg',description:'The youngest member of IVE, bringing lively energy and assured performance.'}
];
const releases=[
{title:'IVE SECRET',date:'25 AUG 2025',type:'4TH EP',color:'#625b56',tracks:['XOXZ','Wild Bird','Dear, My Feelings','GOTCHA (Baddest Eros)','♥beats','Midnight Kiss']},
{title:'IVE EMPATHY',date:'03 FEB 2025',type:'3RD EP',color:'#b57272',tracks:['REBEL HEART','FLU','You Wanna Cry','Thank U','ATTITUDE','TKO']},
{title:'IVE SWITCH',date:'29 APR 2024',type:'2ND EP',color:'#506b78',tracks:['HEYA','Accendio','Blue Heart','Ice Queen','WOW','Reset']},
{title:"I'VE MINE",date:'13 OCT 2023',type:'1ST EP',color:'#6d6380',tracks:['Either Way','Off The Record','Baddie','Holy Moly','OTT','Payback']},
{title:"I'VE IVE",date:'10 APR 2023',type:'1ST ALBUM',color:'#857c70',tracks:['Blue Blood','I AM','Kitsch','Lips','Heroine','Mine','Hypnosis','NOT YOUR GIRL','Next Page','Cherish','Shine With Me']},
{title:'AFTER LIKE',date:'22 AUG 2022',type:'3RD SINGLE',color:'#9c7770',tracks:['After LIKE','My Satisfaction']},
{title:'LOVE DIVE',date:'05 APR 2022',type:'2ND SINGLE',color:'#887e91',tracks:['LOVE DIVE','Royal']},
{title:'ELEVEN',date:'01 DEC 2021',type:'1ST SINGLE',color:'#7d7972',tracks:['ELEVEN','Take It']}
];
const news=[
{date:'25 AUG 2025',title:'IVE release their fourth EP, IVE SECRET',excerpt:'The official IVE Japan site announces the EP release and “XOXZ” music video.',label:'RELEASE',url:'https://ive-official.jp/mob/news/newsShw.php?aff=ROBO009&cd=OF10310&ima=1906&site=DIVE'},
{date:'31 JUL 2025',title:'IVE SECRET — preorder notice',excerpt:'Starship Entertainment shares the preorder notice for IVE’s fourth EP.',label:'NOTICE',url:'https://www.starship-square.com/article/notice/1/634496/'},
{date:'03 FEB 2025',title:'IVE EMPATHY added to the official discography',excerpt:'The official Starship discography lists IVE EMPATHY among IVE’s releases.',label:'DISCOGRAPHY',url:'https://www.starship-ent.com/musician/ive?page=1&tab=2'}
];
const $=s=>document.querySelector(s), memberGrid=$('#memberGrid'), releaseGrid=$('#releaseGrid'), galleryGrid=$('#galleryGrid');
function renderMembers(q=''){
 const list=members.filter(m=>(m.name+' '+m.stage).toLowerCase().includes(q.toLowerCase()));
 memberGrid.innerHTML=list.length?list.map(m=>'<article class="member-card" tabindex="0" aria-label="'+m.name+' profile"><div class="member-photo"><img src="'+m.file+'" alt="'+m.name+'" loading="lazy"><span class="member-number">0'+(members.indexOf(m)+1)+' / 06</span><span class="member-arrow">↗</span></div><div class="member-meta"><span>'+m.position+'</span><span>'+m.date+'</span></div><h3 class="member-name">'+m.name+'</h3><p class="member-sub">'+m.description+'</p></article>').join(''):'<p class="empty-state">NO MEMBERS FOUND</p>';
}
function renderReleases(q=''){
 const list=releases.filter(a=>(a.title+' '+a.type+' '+a.date).toLowerCase().includes(q.toLowerCase()));
 releaseGrid.innerHTML=list.length?list.map(a=>'<article class="release-card"><div class="cover" style="--cover:'+a.color+'"><div class="cover-title">'+a.title+'</div><div class="cover-label"><span>IVE</span><span>VOL. 0'+(releases.indexOf(a)+1)+'</span></div></div><div class="release-meta"><span>'+a.type+'</span><time>'+a.date+'</time></div><h3 class="release-title">'+a.title+'</h3><details class="track-details"><summary>TRACKLIST · '+a.tracks.length+' TRACKS</summary><ol>'+a.tracks.map(t=>'<li>'+t+'</li>').join('')+'</ol></details><div class="release-links"><a href="https://open.spotify.com/search/'+encodeURIComponent('IVE '+a.title)+'" target="_blank" rel="noopener">SPOTIFY ↗</a><a href="https://www.youtube.com/results?search_query='+encodeURIComponent('IVE '+a.title+' official')+'" target="_blank" rel="noopener">YOUTUBE ↗</a></div></article>').join(''):'<p class="empty-state">NO RELEASES FOUND</p>';
}
const newsHTML=news.map(n=>'<article class="news-card"><div class="news-thumb"><img src="download.jpg" alt="" loading="lazy"><b>'+n.label+'</b></div><time class="news-date">'+n.date+'</time><h3 class="news-title">'+n.title+'</h3><p class="news-excerpt">'+n.excerpt+'</p><a class="news-more" href="'+n.url+'" target="_blank" rel="noopener"><span>READ SOURCE</span><span>↗</span></a></article>').join('');
$('#newsGrid').innerHTML=newsHTML;
$('#galleryFilters').innerHTML=['ALL',...members.map(m=>m.stage)].map((f,i)=>'<button type="button" class="'+(i===0?'active':'')+'" data-filter="'+f+'">'+f+'</button>').join('');
function renderGallery(filter='ALL'){
 let list=members.filter(m=>filter==='ALL'||m.stage===filter).map(m=>({name:m.name,stage:m.stage,file:m.file}));
 if(filter==='ALL')list.unshift({name:'IVE · GROUP',stage:'GROUP',file:'download.jpg'});
 galleryGrid.innerHTML=list.map(x=>'<button class="gallery-item" type="button" data-image="'+x.file+'" data-caption="'+x.name+' · '+x.stage+'"><img src="'+x.file+'" alt="'+x.name+'" loading="lazy"><span>'+x.stage+' ↗</span></button>').join('');
}
renderMembers();renderReleases();renderGallery();
$('#memberSearch').addEventListener('input',e=>renderMembers(e.target.value));
$('#albumSearch').addEventListener('input',e=>renderReleases(e.target.value));
$('#galleryFilters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;$('#galleryFilters .active')?.classList.remove('active');b.classList.add('active');renderGallery(b.dataset.filter)});
const lightbox=$('#lightbox');
galleryGrid.addEventListener('click',e=>{const item=e.target.closest('.gallery-item');if(!item)return;lightbox.querySelector('img').src=item.dataset.image;lightbox.querySelector('img').alt=item.dataset.caption;lightbox.querySelector('p').textContent=item.dataset.caption;lightbox.showModal()});
$('.lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
const nav=$('.main-nav'),toggle=$('.menu-toggle');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}});
document.addEventListener('scroll',()=>{const scrolled=window.scrollY>35;$('.site-header').classList.toggle('scrolled',scrolled);$('#backTop').classList.toggle('visible',window.scrollY>500)},{passive:true});
$('#backTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
$('.back-top').addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});
