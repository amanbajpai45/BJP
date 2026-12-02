(function(){
var $=function(i){return document.getElementById(i)},Q=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var S={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}};
function J(k,d){try{return JSON.parse(S.get(k))||d}catch(e){return d}}
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}

/* router */
var pages=['home','news','neta','modi','yogi','progress','yojana','events','gallery','join','about','faq','contact'];
function route(){var h=(location.hash||'#home').slice(1);if(pages.indexOf(h)<0)h='home';
Q('.page').forEach(function(p){p.classList.toggle('on',p.id==='p-'+h)});
Q('#menu a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+h)});
$('menu').classList.remove('open');window.scrollTo(0,0)}
window.addEventListener('hashchange',route);

$('burger').onclick=function(){var opened=$('menu').classList.toggle('open');$('burger').setAttribute('aria-expanded',opened?'true':'false')};
$('menu').addEventListener('click',function(e){if(e.target.closest('a')){$('menu').classList.remove('open');$('burger').setAttribute('aria-expanded','false')}});
$('searchToggle').onclick=function(){$('siteSearch').hidden=!$('siteSearch').hidden;if(!$('siteSearch').hidden)$('siteSearchInput').focus()};
$('siteSearchClose').onclick=function(){$('siteSearch').hidden=true;$('siteSearchResults').innerHTML=''};
function runSiteSearch(){
 var q=$('siteSearchInput').value.trim().toLowerCase(),out='';
 if(q.length<2){$('siteSearchResults').textContent='कम से कम 2 अक्षर लिखें।';return}
 Q('main .page').forEach(function(p){
  var txt=(p.innerText||'').toLowerCase();
  if(txt.indexOf(q)>-1){var id=p.id.replace(/^p-/,'');var link=document.querySelector('#menu a[href="#'+id+'"]')||document.querySelector('.more-links a[href="#'+id+'"]');
   var label=link?link.textContent.trim():p.querySelector('h1,h2')?.textContent.trim()||id;
   out+='<a class="search-result" href="#'+id+'">'+esc(label)+'</a>';
  }
 });
 $('siteSearchResults').innerHTML=out||'इस शब्द से संबंधित पेज नहीं मिला।';
}
$('siteSearchGo').onclick=runSiteSearch;
$('siteSearchInput').addEventListener('keydown',function(e){if(e.key==='Enter')runSiteSearch();if(e.key==='Escape')$('siteSearch').hidden=true});
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('siteSearch').hidden=false;$('siteSearchInput').focus()}});
var baseFont=17;
$('fontUp').onclick=function(){baseFont=Math.min(22,baseFont+1);document.body.style.fontSize=baseFont+'px'};
$('fontDown').onclick=function(){baseFont=Math.max(14,baseFont-1);document.body.style.fontSize=baseFont+'px'};
$('printPage').onclick=function(){window.print()};
$('topBtn').onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
$('theme').onclick=function(){var r=document.documentElement,d=r.getAttribute('data-theme')==='dark'||(!r.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);r.setAttribute('data-theme',d?'light':'dark')};
$('theme').onclick=function(){var r=document.documentElement,d=r.getAttribute('data-theme')==='dark'||(!r.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);r.setAttribute('data-theme',d?'light':'dark')};
$('wa').href='https://wa.me/?text='+encodeURIComponent('भाजपा फैंस नेटवर्क से जुड़ें: दोस्तों का अपना नेटवर्क');


/* Bharat progress dashboard – 26 sourced indicator cards */
var indiaData = [["वास्तविक GDP वृद्धि", "FY25 अनुमान", "6.4%", [["FY25", 6.4], ["FY26 सीमा", 6.8]], "PIB / आर्थिक सर्वेक्षण 2024-25"], ["खुदरा महँगाई", "FY24 बनाम Apr–Dec FY25", "5.4% → 4.9%", [["FY24", 5.4], ["Apr–Dec", 4.9]], "PIB – सर्वेक्षण की मुख्य बातें"], ["बेरोज़गारी दर", "PLFS, 2017-18 बनाम 2023-24", "6.0% → 3.2%", [["2017-18", 6.0], ["2023-24", 3.2]], "PIB – सर्वेक्षण की मुख्य बातें"], ["सरकारी स्वास्थ्य खर्च का हिस्सा", "कुल स्वास्थ्य व्यय में", "29% → 48%", [["पहले", 29], ["बाद में", 48]], "PIB – सर्वेक्षण की मुख्य बातें"], ["लोगों का अपनी जेब से स्वास्थ्य खर्च", "कुल स्वास्थ्य व्यय में", "62.6% → 39.4%", [["पहले", 62.6], ["बाद में", 39.4]], "PIB – सर्वेक्षण की मुख्य बातें"], ["मुख्य इंफ्रा में पूँजीगत खर्च", "FY20 से FY24 वृद्धि दर", "+38.8%", [["वृद्धि", 38.8]], "PIB – आधारभूत ढाँचा"], ["रेलवे पूँजीगत खर्च", "FY20 से FY24 वृद्धि", "+77%", [["वृद्धि", 77]], "आर्थिक सर्वेक्षण 2024-25 इन्फोग्राफिक"], ["लॉजिस्टिक्स प्रदर्शन – अंतरराष्ट्रीय शिपमेंट रैंक", "2014 बनाम 2023", "44 → 22", [["2014", 44], ["2023", 22]], "आर्थिक सर्वेक्षण 2024-25 इन्फोग्राफिक"], ["नवीकरणीय ऊर्जा स्थापित क्षमता", "दिसंबर 2024", "209.4 GW", [["वर्ष-दर-वर्ष", 15.8], ["क्षमता GW", 209.4]], "PIB – आधारभूत ढाँचा"], ["कुल स्थापित क्षमता में नवीकरणीय ऊर्जा", "दिसंबर 2024", "47%", [["हिस्सा", 47]], "PIB – आधारभूत ढाँचा"], ["शहरी औसत बिजली आपूर्ति", "FY14 बनाम FY24, घंटे/दिन", "22.1 → 23.4", [["FY14", 22.1], ["FY24", 23.4]], "PIB – आधारभूत ढाँचा"], ["ग्रामीण औसत बिजली आपूर्ति", "FY14 बनाम FY24, घंटे/दिन", "12.5 → 21.9", [["FY14", 12.5], ["FY24", 21.9]], "PIB – आधारभूत ढाँचा"], ["जल जीवन मिशन – नल जल परिवार", "योजना शुरू होने से रिपोर्ट तक", "12 करोड़+", [["परिवार करोड़", 12]], "PIB – आधारभूत ढाँचा"], ["ODF Plus मॉडल गाँव", "रिपोर्टेड संख्या", "3.64 लाख", [["गाँव लाख", 3.64]], "PIB – आधारभूत ढाँचा"], ["PMAY-Urban पूर्ण घर", "रिपोर्टेड संख्या", "89 लाख", [["घर लाख", 89]], "PIB – आधारभूत ढाँचा"], ["राष्ट्रीय राजमार्ग निर्माण", "FY25, अप्रैल–दिसंबर", "5,853 km", [["किमी", 5853]], "PIB – सर्वेक्षण की मुख्य बातें"], ["रेल नेटवर्क कमीशन", "अप्रैल–नवंबर 2024", "2,031 km", [["किमी", 2031]], "PIB – सर्वेक्षण की मुख्य बातें"], ["दूरदराज़ गाँवों में 4G कवरेज", "दिसंबर 2024 तक", "10,700+", [["गाँव", 10700]], "PIB – सर्वेक्षण की मुख्य बातें"], ["हवाई अड्डों के नए टर्मिनल", "FY24", "21", [["टर्मिनल", 21]], "आर्थिक सर्वेक्षण 2024-25 इन्फोग्राफिक"], ["अतिरिक्त यात्री क्षमता", "नए टर्मिनल से प्रति वर्ष", "62 million", [["मिलियन", 62]], "आर्थिक सर्वेक्षण 2024-25 इन्फोग्राफिक"], ["बंदरगाह कंटेनर टर्नअराउंड समय", "FY24 बनाम FY25 Apr–Nov, घंटे", "48.1 → 30.4", [["FY24", 48.1], ["FY25", 30.4]], "PIB – सर्वेक्षण की मुख्य बातें"], ["बैंक GNPA", "अनुसूचित वाणिज्यिक बैंक", "2.6%", [["GNPA", 2.6]], "PIB – सर्वेक्षण की मुख्य बातें"], ["इक्विटी और ऋण से जुटाई पूँजी", "दिसंबर 2024 तक", "₹11.1 लाख करोड़", [["₹ लाख करोड़", 11.1]], "PIB – सर्वेक्षण की मुख्य बातें"], ["बिजली पहुँच – ग्रामीण गाँव", "DDUGJY / Saubhagya के तहत", "18,374", [["गाँव", 18374]], "PIB – आधारभूत ढाँचा"], ["बिजली पहुँच – घर", "Saubhagya के तहत", "2.9 करोड़", [["घर करोड़", 2.9]], "PIB – आधारभूत ढाँचा"], ["5G रोलआउट", "अक्टूबर 2024 तक सभी राज्य/केंद्रशासित प्रदेश", "सभी 36", [["कवरेज", 36]], "PIB – आधारभूत ढाँचा"]];
function renderIndiaCharts(){
 var host=$('indiaCharts'); if(!host)return;
 var out='';
 indiaData.forEach(function(c,i){
  var vals=c[3],max=Math.max.apply(null,vals.map(function(v){return v[1]}))||1;
  var bars='<div class="mini-bars" aria-label="आँकड़ों का बार चार्ट">';
  vals.forEach(function(v,j){
   var height=Math.max(4,(v[1]/max)*66);
   bars+='<div class="mini-bar-wrap"><div class="mini-bar '+(j%2?'alt':'')+'" style="height:'+height+'px" title="'+esc(v[0]+': '+v[1])+'"></div><small>'+esc(v[0])+'</small></div>';
  });
  bars+='</div>';
  out+='<article class="india-chart"><h3>'+esc(c[0])+'</h3><div class="detail">'+esc(c[1])+'</div><div class="metric">'+esc(c[2])+'</div>'+bars+'<div class="chart-source">स्रोत: '+esc(c[4])+'</div></article>';
 });
 host.innerHTML=out;
}
renderIndiaCharts();

/* charts */
function bars(t,s,rows,max){var h='<div class="chart"><h3>'+t+'</h3><small>'+s+'</small>';
rows.forEach(function(r){h+='<div class="row"><span>'+r[0]+'</span><div class="track"><div class="fill '+(r[2]||'')+'" data-w="'+(r[1]/max*100)+'" style="width:0"></div><span class="val">'+r[3]+'</span></div></div>'});return h+'</div>'}
var h=bars('1. राज्य की अर्थव्यवस्था (GSDP)','₹ लाख करोड़',[['2016-17',13.30,'','13.30'],['2024-25',30.25,'g','30.25'],['2025-26 (अनु.)',36,'p','36']],36);
h+=bars('2. प्रति व्यक्ति आय','₹ प्रति वर्ष',[['2016-17',54564,'','54,564'],['2024-25',109844,'g','1,09,844'],['2025-26 (लक्ष्य)',120000,'p','1,20,000']],120000);
h+='<div class="chart"><h3>3. क्षेत्रों का हिस्सा</h3><small>2024-25, GSDP का %</small><div class="donut" style="background:conic-gradient(#e8730c 0 25.8%,#146c3a 25.8% 53%,#1d3a6e 53% 100%)" role="img" aria-label="कृषि 25.8, उद्योग 27.2, सेवा 47 प्रतिशत"></div><div class="leg"><i style="background:#e8730c"></i>कृषि 25.8% <i style="background:#146c3a"></i>उद्योग 27.2% <i style="background:#1d3a6e"></i>सेवा 47%</div></div>';
h+=bars('4. राष्ट्रीय औसत के मुक़ाबले आय','राष्ट्रीय औसत = 100',[['आज़ादी के समय',100,'n','100'],['2014-15',50.2,'','50.2'],['2024-25',53.5,'g','53.5']],100);
h+=bars('5. एक्सप्रेसवे (कुल 22)','सर्वेक्षण की गिनती',[['चालू',7,'g','7'],['निर्माणाधीन',3,'','3'],['प्रस्तावित',12,'p','12']],12);
h+=bars('6. योजनाओं की पहुँच','करोड़ लोग / खाते',[['आयुष्मान',5.46,'','5.46'],['जन धन खाते',10.22,'g','10.22']],10.22);
$('charts').innerHTML=h;
requestAnimationFrame(function(){Q('.fill').forEach(function(e){e.style.width=e.dataset.w+'%'})});

/* images: saved in this browser */
function shrink(f,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,480/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.75))};im.src=r.result};r.readAsDataURL(f)}
function setImg(sl,src){sl.innerHTML='';var i=new Image();i.alt='फ़ोटो';i.src=src;sl.appendChild(i);sl.classList.add('has')}
var g='';for(var i=1;i<=6;i++)g+='<figure><div class="slot" data-key="img_g'+i+'"><svg class="av"><use href="#lotus"/></svg></div><label class="pick">फ़ोटो '+i+' चुनें<input type="file" accept="image/*"></label></figure>';
$('gal').innerHTML=g;
Q('.slot[data-key]').forEach(function(s){var v=S.get(s.dataset.key);if(v)setImg(s,v)});
document.addEventListener('change',function(e){var t=e.target;if(!t.closest||!t.closest('.pick')||!t.files[0])return;
var sl=t.closest('figure').querySelector('.slot');shrink(t.files[0],function(d){setImg(sl,d);S.set(sl.dataset.key,d)})});

/* schemes */
var SC=[['आयुष्मान भारत','स्वास्थ्य','पात्र परिवारों को प्रति वर्ष ₹5 लाख तक का स्वास्थ्य बीमा कवर।'],['जन धन योजना','बैंक खाता','ज़ीरो बैलेंस पर बैंक खाता, जिससे सीधे खाते में लाभ मिल सके।'],['उज्ज्वला योजना','रसोई गैस','गरीब परिवारों को मुफ़्त LPG कनेक्शन।'],['पीएम किसान','किसान','पात्र किसान परिवारों को साल में ₹6,000, तीन किस्तों में।'],['पीएम आवास योजना','घर','पात्र परिवारों को पक्का घर बनाने में सहायता।'],['स्वच्छ भारत मिशन','सफ़ाई शौचालय','शौचालय निर्माण और सफ़ाई को बढ़ावा।'],['डिजिटल इंडिया','डिजिटल UPI','डिजिटल भुगतान और ऑनलाइन सरकारी सेवाओं का विस्तार।']];
function sch(q){q=q.trim().toLowerCase();var o='';SC.forEach(function(s){if(!q||(s[0]+s[1]+s[2]).toLowerCase().indexOf(q)>-1)o+='<div class="box"><h3>'+s[0]+'</h3><p>'+s[2]+'</p></div>'});$('sch').innerHTML=o||'<p>कोई योजना नहीं मिली।</p>'}
sch('');$('q').oninput=function(){sch(this.value)};

/* events */
var EV=[['15 दिसं.','मोहल्ला बैठक: सदस्यों की पहली मुलाक़ात'],['22 दिसं.','रक्तदान शिविर'],['1 जन.','नववर्ष स्वच्छता अभियान']],going=J('going',{});
function evs(){var o='';EV.forEach(function(e,i){var on=going[i];o+='<div class="ev'+(on?' on':'')+'"><b>'+e[0]+'</b><span>'+e[1]+'</span><button class="btn" data-i="'+i+'">'+(on?'✓ आप आ रहे हैं':'मैं आऊँगा')+'</button></div>'});$('evs').innerHTML=o}
evs();$('evs').onclick=function(e){var i=e.target.dataset.i;if(i===undefined)return;going[i]=!going[i];S.set('going',JSON.stringify(going));evs()};

/* members + OTP (demo) */
var mem=J('members',[]);
function showMem(){$('cnt').textContent=mem.length;$('members').innerHTML=mem.length?mem.map(function(x){return '<li>'+esc(x.name)+' ('+esc(x.city)+') - '+esc(x.role)+' - XXXXXX'+x.mobile.slice(-4)+'</li>'}).join(''):'<li>अभी कोई नहीं, पहले आप बनें।</li>'}
showMem();
var cur=null,otp='',exp=0,tries=0,cd=null;
function say(t,bad){$('msg').className='msg'+(bad?' err':'');$('msg').textContent=t}
function sendOtp(){var a=new Uint32Array(1);crypto.getRandomValues(a);otp=String(100000+a[0]%900000);exp=Date.now()+120000;tries=0;
$('demo').innerHTML='<b>डेमो मोड:</b> असली SMS अभी जुड़ा नहीं है, इसलिए आपका OTP यहाँ दिख रहा है: <b>'+otp+'</b> (2 मिनट तक मान्य)';
$('f2').hidden=false;$('o').value='';$('o').focus();var s=30,b=$('rs');b.disabled=true;clearInterval(cd);
cd=setInterval(function(){s--;b.textContent=s>0?'दोबारा भेजें ('+s+')':'दोबारा भेजें';if(s<=0){b.disabled=false;clearInterval(cd)}},1000);b.textContent='दोबारा भेजें (30)'}
$('f1').onsubmit=function(e){e.preventDefault();
var n=$('n').value.trim(),m=$('m').value.trim(),c=$('c').value.trim();
if(n.length<2)return say('कृपया अपना पूरा नाम लिखें।',1);
if(!/^[6-9]\d{9}$/.test(m))return say('सही 10 अंकों का मोबाइल नंबर लिखें।',1);
if(c.length<2)return say('अपना शहर या गाँव लिखें।',1);
if(mem.some(function(x){return x.mobile===m}))return say('यह नंबर पहले से जुड़ा है।',1);
cur={name:n,mobile:m,city:c,role:$('r').value};say('');sendOtp()};
$('rs').onclick=function(){if(cur){sendOtp();say('नया OTP भेज दिया गया।')}};
$('f2').onsubmit=function(e){e.preventDefault();
if(!cur)return;
if(Date.now()>exp)return say('OTP की समय सीमा खत्म हो गई। दोबारा भेजें।',1);
if(tries>=3)return say('3 गलत कोशिशें हो चुकी हैं। नया OTP मँगाएँ।',1);
if($('o').value.trim()!==otp){tries++;return say('OTP गलत है। बची कोशिशें: '+(3-tries),1)}
cur.id='BFN-'+(1001+mem.length);cur.date=new Date().toLocaleDateString('hi-IN');mem.push(cur);S.set('members',JSON.stringify(mem));
say('बधाई '+cur.name+'! आपका नंबर सत्यापित हो गया।');
$('card').innerHTML='<div class="mcard"><svg><use href="#lotus"/></svg><div><b>'+esc(cur.name)+'</b><small>सदस्य ID: '+cur.id+'</small><small>'+esc(cur.role)+', '+esc(cur.city)+'</small><small>भाजपा फैंस नेटवर्क, '+cur.date+'</small></div></div><button class="btn alt" style="margin-top:12px" onclick="window.print()">कार्ड प्रिंट करें</button>';
$('f2').hidden=true;$('f1').reset();cur=null;otp='';showMem()};

/* neta */
var NT=`महात्मा गांधी|H|स्वतंत्रता सेनानी|1869-1948। सत्य और अहिंसा के रास्ते स्वतंत्रता आंदोलन का नेतृत्व किया और राष्ट्रपिता कहलाए। चंपारण, दांडी मार्च और भारत छोड़ो आंदोलन उनके प्रमुख अभियान रहे।
जवाहरलाल नेहरू|H|कांग्रेस · पहले प्रधानमंत्री|1889-1964। 1947 से 1964 तक प्रधानमंत्री रहे। बड़े बाँध, IIT और पंचवर्षीय योजनाएँ उनके दौर की पहचान हैं, जबकि 1962 के चीन युद्ध और कश्मीर नीति पर आलोचना भी होती है।
सरदार वल्लभभाई पटेल|H|कांग्रेस · पहले उप-प्रधानमंत्री|1875-1950। पहले गृह मंत्री के रूप में सैकड़ों रियासतों के भारत में विलय में अहम भूमिका निभाई और “लौह पुरुष” कहलाए।
डॉ. भीमराव आंबेडकर|H|संविधान निर्माता|1891-1956। संविधान की प्रारूप समिति के अध्यक्ष और स्वतंत्र भारत के पहले कानून मंत्री। छुआछूत के विरुद्ध और सामाजिक न्याय के लिए जीवन भर संघर्ष किया।
सुभाष चंद्र बोस|H|स्वतंत्रता सेनानी|जन्म 1897। कांग्रेस अध्यक्ष रहे, फिर आज़ाद हिंद फ़ौज बनाई। लोग उन्हें आदर से “नेताजी” कहते हैं।
डॉ. राजेंद्र प्रसाद|H|कांग्रेस · पहले राष्ट्रपति|1884-1963। संविधान सभा के अध्यक्ष रहे और 1950 से 1962 तक देश के पहले राष्ट्रपति रहे। बिहार से थे।
लाल बहादुर शास्त्री|H|कांग्रेस · प्रधानमंत्री|1904-1966। 1964 से 1966 तक प्रधानमंत्री। “जय जवान, जय किसान” का नारा दिया और 1965 के युद्ध में देश का नेतृत्व किया।
इंदिरा गांधी|H|कांग्रेस · प्रधानमंत्री|1917-1984। देश की पहली महिला प्रधानमंत्री। बैंकों का राष्ट्रीयकरण और 1971 की जीत उनके दौर में हुई। 1975-77 का आपातकाल आज भी कड़ी आलोचना का विषय है।
जयप्रकाश नारायण|H|समाजवादी · “लोकनायक”|1902-1979। 1970 के दशक में ‘संपूर्ण क्रांति’ आंदोलन चलाया और आपातकाल का विरोध किया, जिसके बाद 1977 में जनता पार्टी बनी।
पी.वी. नरसिम्हा राव|H|कांग्रेस · प्रधानमंत्री|1921-2004। 1991 से 1996 तक प्रधानमंत्री। वित्त मंत्री मनमोहन सिंह के साथ मिलकर 1991 में आर्थिक उदारीकरण की शुरुआत की।
डॉ. मनमोहन सिंह|H|कांग्रेस · प्रधानमंत्री|1932-2024। अर्थशास्त्री; वित्त मंत्री (1991-96) और फिर प्रधानमंत्री (2004-14) रहे। मनरेगा और सूचना का अधिकार उनके दौर के कानून हैं।
डॉ. ए.पी.जे. अब्दुल कलाम|H|पूर्व राष्ट्रपति|1931-2015। मिसाइल वैज्ञानिक और 11वें राष्ट्रपति (2002-07)। “मिसाइल मैन” कहलाए और विद्यार्थियों में बेहद लोकप्रिय थे।
चौधरी चरण सिंह|H|किसान नेता · पूर्व प्रधानमंत्री|1902-1987। UP के मुख्यमंत्री और 1979-80 में प्रधानमंत्री रहे। किसानों के हक़ की राजनीति के लिए जाने जाते हैं; 2024 में भारत रत्न मिला।
डॉ. श्यामा प्रसाद मुखर्जी|H|जनसंघ (भाजपा का पूर्वरूप)|1901-1953। 1951 में भारतीय जनसंघ की स्थापना की। जम्मू-कश्मीर में परमिट व्यवस्था के विरोध में आंदोलन के दौरान हिरासत में उनकी मृत्यु हुई।
पं. दीनदयाल उपाध्याय|H|जनसंघ (भाजपा का पूर्वरूप)|1916-1968। जनसंघ के अध्यक्ष रहे और ‘एकात्म मानववाद’ का दर्शन दिया, जो भाजपा की वैचारिक धारा का हिस्सा माना जाता है।
अटल बिहारी वाजपेयी|H|भाजपा · पूर्व प्रधानमंत्री|1924-2018। भाजपा के संस्थापक नेता, कवि और वक्ता। 1996, 1998-99 और 1999-2004 में प्रधानमंत्री रहे। पोखरण-2 परीक्षण और स्वर्णिम चतुर्भुज सड़क परियोजना उनके दौर में हुई।
लालकृष्ण आडवाणी|H|भाजपा · पूर्व उप-प्रधानमंत्री|जन्म 1927। भाजपा के संस्थापकों में से एक, लंबे समय तक पार्टी अध्यक्ष और वाजपेयी सरकार में गृह मंत्री व उप-प्रधानमंत्री। 1990 की रथ यात्रा के लिए जाने जाते हैं; 2024 में भारत रत्न।
डॉ. मुरली मनोहर जोशी|H|भाजपा · पूर्व अध्यक्ष|जन्म 1934। भौतिकी के प्रोफ़ेसर रहे, 1991-93 में भाजपा अध्यक्ष और वाजपेयी सरकार में शिक्षा मंत्री बने।
सुषमा स्वराज|H|भाजपा · पूर्व विदेश मंत्री|1952-2019। दिल्ली की मुख्यमंत्री और 2014-19 में विदेश मंत्री रहीं। विदेश में फँसे भारतीयों की मदद के लिए खूब सराही गईं।
अरुण जेटली|H|भाजपा · पूर्व वित्त मंत्री|1952-2019। सुप्रीम कोर्ट के वकील, वित्त और रक्षा मंत्री रहे। GST लागू करने (2017) में उनकी बड़ी भूमिका मानी जाती है।
मनोहर पर्रिकर|H|भाजपा · गोवा के पूर्व CM|1955-2019। IIT बॉम्बे से पढ़े, गोवा के मुख्यमंत्री और 2014-17 में रक्षा मंत्री रहे। सादगी के लिए जाने जाते थे।
नरेन्द्र मोदी|C|भाजपा · प्रधानमंत्री|जन्म 1950। 2001-14 गुजरात के मुख्यमंत्री, 2014 से प्रधानमंत्री; वाराणसी से सांसद। जन धन, उज्ज्वला, आयुष्मान भारत और डिजिटल इंडिया उनकी सरकार की पहचान हैं।
द्रौपदी मुर्मू|C|राष्ट्रपति|जन्म 1958। ओडिशा के संथाल आदिवासी समुदाय से। शिक्षिका और पार्षद से राजनीति शुरू की, झारखंड की राज्यपाल रहीं और जुलाई 2022 में 15वीं राष्ट्रपति बनीं।
अमित शाह|C|भाजपा · गृह मंत्री|जन्म 1964। 2014-20 भाजपा अध्यक्ष रहे और पार्टी के चुनावी रणनीतिकार माने जाते हैं। गांधीनगर से सांसद और केंद्रीय गृह मंत्री।
राजनाथ सिंह|C|भाजपा · रक्षा मंत्री|जन्म 1951। UP के पूर्व मुख्यमंत्री, दो बार भाजपा अध्यक्ष (2005-09, 2013-14) और गृह मंत्री रहे; लखनऊ से सांसद।
नितिन नबीन|C|भाजपा · राष्ट्रीय अध्यक्ष|जन्म 1980। बिहार से पाँच बार के विधायक। 20 जनवरी 2026 को निर्विरोध भाजपा के राष्ट्रीय अध्यक्ष बने और पार्टी के सबसे युवा अध्यक्ष हैं।
जे.पी. नड्डा|C|भाजपा · स्वास्थ्य मंत्री|हिमाचल प्रदेश से। 2020 से जनवरी 2026 तक भाजपा अध्यक्ष रहे और केंद्र में स्वास्थ्य मंत्री हैं।
नितिन गडकरी|C|भाजपा · सड़क परिवहन मंत्री|नागपुर से सांसद, पूर्व भाजपा अध्यक्ष (2010-13)। देश में राजमार्गों और एक्सप्रेसवे के विस्तार के लिए जाने जाते हैं।
निर्मला सीतारमण|C|भाजपा · वित्त मंत्री|2019 से केंद्रीय वित्त मंत्री; इससे पहले 2017-19 में रक्षा मंत्री रहीं। लगातार कई आम बजट पेश कर चुकी हैं।
एस. जयशंकर|C|भाजपा · विदेश मंत्री|पूर्व IFS अधिकारी; चीन और अमेरिका में राजदूत और फिर विदेश सचिव रहे। 2019 से विदेश मंत्री और राज्यसभा सांसद।
शिवराज सिंह चौहान|C|भाजपा · कृषि मंत्री|मध्य प्रदेश के सबसे लंबे समय तक मुख्यमंत्री रहे (2005-18, 2020-23)। अब केंद्रीय कृषि और ग्रामीण विकास मंत्री।
पीयूष गोयल|C|भाजपा · वाणिज्य मंत्री|चार्टर्ड अकाउंटेंट; मुंबई उत्तर से सांसद। वाणिज्य और उद्योग मंत्री, पहले रेल और ऊर्जा मंत्री रहे।
धर्मेंद्र प्रधान|C|भाजपा · शिक्षा मंत्री|ओडिशा से, केंद्रीय शिक्षा मंत्री। पहले पेट्रोलियम मंत्री रहे और उज्ज्वला योजना से जुड़े रहे।
नीतीश कुमार|C|JD(U) · राज्यसभा सांसद (NDA)|10 बार बिहार के मुख्यमंत्री बने। 2026 में राज्यसभा गए और 14 अप्रैल 2026 को CM पद छोड़ा।
योगी आदित्यनाथ|M|भाजपा · उत्तर प्रदेश CM|जन्म 1972। गोरखनाथ मठ के महंत, गोरखपुर से पाँच बार सांसद। मार्च 2017 से UP के मुख्यमंत्री; एक्सप्रेसवे और निवेश पर ज़ोर, जबकि पुलिस कार्रवाइयों पर आलोचक सवाल उठाते हैं।
देवेंद्र फडणवीस|M|भाजपा · महाराष्ट्र CM|नागपुर से। 2014-19 और फिर दिसंबर 2024 से मुख्यमंत्री; राज्य के सबसे युवा मुख्यमंत्रियों में गिने गए।
मोहन यादव|M|भाजपा · मध्य प्रदेश CM|दिसंबर 2023 से मुख्यमंत्री; उज्जैन दक्षिण से विधायक और पहले उच्च शिक्षा मंत्री रहे।
भजनलाल शर्मा|M|भाजपा · राजस्थान CM|दिसंबर 2023 से मुख्यमंत्री। पहली बार विधायक बनते ही मुख्यमंत्री चुने गए।
पुष्कर सिंह धामी|M|भाजपा · उत्तराखंड CM|2021 से मुख्यमंत्री; 2022 में भाजपा की वापसी के बाद दोबारा बने। राज्य में समान नागरिक संहिता लागू करने के लिए चर्चित।
विष्णुदेव साय|M|भाजपा · छत्तीसगढ़ CM|दिसंबर 2023 से मुख्यमंत्री। आदिवासी समुदाय से आते हैं और पहले केंद्रीय राज्य मंत्री रहे।
भूपेंद्र पटेल|M|भाजपा · गुजरात CM|सितंबर 2021 से मुख्यमंत्री। 2022 के चुनाव में भाजपा को 156 सीटों की रिकॉर्ड जीत दिलाई।
नायब सिंह सैनी|M|भाजपा · हरियाणा CM|मार्च 2024 से मुख्यमंत्री। 2024 के विधानसभा चुनाव में भाजपा को लगातार तीसरी जीत दिलाई।
हिमंता बिस्वा सरमा|M|भाजपा · असम CM|2021 से मुख्यमंत्री; पहले कांग्रेस में थे। 2026 के चुनाव में भाजपा को 126 में से 82 सीटें मिलीं और वे दोबारा मुख्यमंत्री बने।
मोहन चरण माझी|M|भाजपा · ओडिशा CM|जून 2024 से मुख्यमंत्री। ओडिशा में भाजपा की पहली सरकार का नेतृत्व कर रहे हैं।
रेखा गुप्ता|M|भाजपा · दिल्ली CM|फ़रवरी 2025 से दिल्ली की मुख्यमंत्री। पहले दिल्ली नगर निगम में पार्षद रहीं।
शुभेंदु अधिकारी|M|भाजपा · पश्चिम बंगाल CM|9 मई 2026 को शपथ ली और बंगाल के पहले भाजपा मुख्यमंत्री बने। पहले TMC में मंत्री थे और नंदीग्राम आंदोलन से चर्चा में आए।
सम्राट चौधरी|M|भाजपा · बिहार CM|15 अप्रैल 2026 को शपथ ली और बिहार के पहले भाजपा मुख्यमंत्री बने। इससे पहले उप-मुख्यमंत्री (गृह) थे।
चंद्रबाबू नायडू|M|TDP · आंध्र प्रदेश CM (NDA)|जून 2024 से मुख्यमंत्री और NDA के सहयोगी। पहले 1995-2004 और 2014-19 में भी CM रहे; अमरावती को राजधानी बनाने की योजना पर काम कर रहे हैं।
राहुल गांधी|O|कांग्रेस · लोकसभा में नेता प्रतिपक्ष|जन्म 1970। रायबरेली से सांसद। भारत जोड़ो यात्रा (2022-23) निकाली और 2024 से लोकसभा में नेता प्रतिपक्ष हैं।
मल्लिकार्जुन खड़गे|O|कांग्रेस · राष्ट्रीय अध्यक्ष|कर्नाटक से। अक्टूबर 2022 से कांग्रेस अध्यक्ष; राज्यसभा में नेता प्रतिपक्ष और पूर्व केंद्रीय मंत्री।
सोनिया गांधी|O|कांग्रेस · वरिष्ठ नेता|सबसे लंबे समय तक कांग्रेस अध्यक्ष रहीं (1998-2017 और 2019-22)। राज्यसभा सांसद हैं।
प्रियंका गांधी वाड्रा|O|कांग्रेस · सांसद|कांग्रेस महासचिव। 2024 के उपचुनाव में वायनाड से सांसद बनीं।
ममता बनर्जी|O|TMC · पूर्व मुख्यमंत्री|2011 से 2026 तक पश्चिम बंगाल की मुख्यमंत्री। 2026 के चुनाव में TMC भाजपा से हार गई; उन्होंने नतीजों को अदालत में चुनौती देने की बात कही।
अरविंद केजरीवाल|O|AAP · राष्ट्रीय संयोजक|पूर्व IRS अधिकारी, 2012 में AAP बनाई और दिल्ली के मुख्यमंत्री रहे। फ़रवरी 2025 में दिल्ली की सत्ता भाजपा के हाथ गई; पंजाब में AAP सरकार है।
अखिलेश यादव|O|सपा · अध्यक्ष|2012-17 में UP के मुख्यमंत्री; कन्नौज से सांसद। 2024 लोकसभा में सपा को UP में सबसे ज़्यादा 37 सीटें मिलीं।
एम.के. स्टालिन|O|DMK · अध्यक्ष|2021 से 2026 तक तमिलनाडु के मुख्यमंत्री। 2026 के चुनाव में DMK सत्ता से बाहर हुई।
पिनराई विजयन|O|CPI(M) · केरल में नेता प्रतिपक्ष|2016 से 2026 तक केरल के मुख्यमंत्री। 2026 में LDF हारा और अब वे विधानसभा में नेता प्रतिपक्ष हैं।
शरद पवार|O|NCP (शरदचंद्र पवार)|पूर्व केंद्रीय रक्षा और कृषि मंत्री, महाराष्ट्र के चार बार मुख्यमंत्री। छह दशक से ज़्यादा लंबा राजनीतिक करियर।
उद्धव ठाकरे|O|शिवसेना (UBT)|2019-22 में महाराष्ट्र के मुख्यमंत्री और बाल ठाकरे के पुत्र। 2022 में शिवसेना टूटी, जिसके बाद शिंदे सरकार बनी।
नवीन पटनायक|O|BJD · पूर्व मुख्यमंत्री|मार्च 2000 से जून 2024 तक ओडिशा के मुख्यमंत्री; उसके बाद भाजपा की सरकार बनी।
मायावती|O|BSP · अध्यक्ष|चार बार उत्तर प्रदेश की मुख्यमंत्री रहीं और दलित राजनीति की प्रमुख नेता मानी जाती हैं।
सी. जोसेफ विजय|O|TVK · तमिलनाडु CM|अभिनेता से नेता बने और TVK की स्थापना की। 10 मई 2026 को कांग्रेस के समर्थन वाली गठबंधन सरकार के मुख्यमंत्री बने।
वी.डी. सतीशन|O|कांग्रेस · केरल CM|18 मई 2026 को शपथ ली। 2001 से परवूर के विधायक, पेशे से वकील। UDF 10 साल बाद सत्ता में लौटा।
सिद्धारमैया|O|कांग्रेस · कर्नाटक CM|मई 2023 से मुख्यमंत्री (पहले 2013-18 भी)। समाजवादी पृष्ठभूमि के वरिष्ठ नेता।
ए. रेवंत रेड्डी|O|कांग्रेस · तेलंगाना CM|दिसंबर 2023 से मुख्यमंत्री; पहले TDP में थे।
उमर अब्दुल्ला|O|NC · जम्मू-कश्मीर CM|अक्टूबर 2024 से मुख्यमंत्री; पहले 2009-15 में भी CM रहे और पूर्व केंद्रीय मंत्री।
भगवंत मान|O|AAP · पंजाब CM|मार्च 2022 से मुख्यमंत्री। राजनीति में आने से पहले कॉमेडियन थे और सांसद रहे।`.trim().split('\n').map(function(l){return l.split('|')});
var grp='all',nq='';
var TB=[['all','सभी'],['bjp','भाजपा'],['H','ऐतिहासिक'],['C','केंद्र और NDA'],['M','भाजपा/NDA मुख्यमंत्री'],['O','विपक्ष और अन्य दल']];
function tabs(){$('tabs').innerHTML=TB.map(function(t){return '<button type="button" data-g="'+t[0]+'" class="'+(grp===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('')}
function ini(n){var w=n.split(' ').filter(function(s){return s.slice(-1)!=='.'})[0]||n;return w.charAt(0)}
function nl(){var q=nq.trim().toLowerCase(),o='',n=0;
NT.forEach(function(x,i){var okg=grp==='all'||(grp==='bjp'?x[2].indexOf('भाजपा')>-1:x[1]===grp);
if(!okg||(q&&(x[0]+x[2]).toLowerCase().indexOf(q)<0))return;n++;
o+='<figure class="nc '+x[1]+'"><div class="slot ph" data-key="nt_'+i+'" data-person="'+esc(x[0])+'">'+esc(ini(x[0]))+'</div><div><h3>'+esc(x[0])+'</h3><span class="tg">'+esc(x[2])+'</span><label class="pick">अपनी फ़ोटो चुनें<input type="file" accept="image/*"></label></div><p>'+esc(x[3])+'</p></figure>'});
$('ng').innerHTML=o||'<p>कोई नेता नहीं मिला।</p>';$('ncount').textContent=n+' नेता दिख रहे हैं';
Q('#ng .ph').forEach(function(s){var v=S.get(s.dataset.key);if(v)setImg(s,v)});
loadLeaderPhotos()}
$('tabs').onclick=function(e){var gg=e.target.dataset.g;if(!gg)return;grp=gg;tabs();nl()};
$('nq').oninput=function(){nq=this.value;nl()};
function qz(){var a=Math.floor(Math.random()*NT.length),o=[a];while(o.length<4){var k=Math.floor(Math.random()*NT.length);if(o.indexOf(k)<0)o.push(k)}
o.sort(function(){return Math.random()-.5});
$('quiz').innerHTML='<div class="q"><b>यह कौन हैं?</b><p>'+esc(NT[a][3])+'</p>'+o.map(function(k){return '<button type="button" class="btn alt" data-k="'+k+'" data-a="'+a+'">'+esc(NT[k][0])+'</button>'}).join('')+'<div class="msg" id="qm"></div></div>'}
$('quizb').onclick=qz;
$('quiz').onclick=function(e){var b=e.target;if(b.id==='qn')return qz();if(b.dataset.k===undefined)return;
var ok=b.dataset.k===b.dataset.a,m=$('qm');m.className='msg'+(ok?'':' err');m.textContent=ok?'सही जवाब!':'गलत। सही जवाब: '+NT[b.dataset.a][0];
if(!$('qn')){var nb=document.createElement('button');nb.id='qn';nb.type='button';nb.className='btn';nb.textContent='अगला सवाल';m.parentNode.appendChild(nb)}};

/* Online leader portraits: Hindi + English Wikipedia search fallback. Local uploads remain preferred. */
var leaderPhotoLookup={},leaderPhotoLoading=false,leaderPhotoReady=false;
function normWikiTitle(v){return String(v||'').replace(/_/g,' ').replace(/[()'’.,]/g,' ').replace(/\s+/g,' ').trim().toLocaleLowerCase('hi-IN')}
function leaderMatchScore(person,title){
 var p=normWikiTitle(person),t=normWikiTitle(title);if(!p||!t)return 0;if(p===t||t.indexOf(p)>=0||p.indexOf(t)>=0)return 10;
 var stop=['श्री','डॉ','भारत','उत्तर','प्रदेश','पूर्व','मुख्यमंत्री','प्रधानमंत्री'];
 var a=p.split(/\s+/).filter(x=>x.length>1&&!stop.includes(x)),b=t.split(/\s+/);
 var hits=a.filter(x=>b.some(y=>y===x||y.indexOf(x)>=0||x.indexOf(y)>=0)).length;
 return hits>=2?hits:0;
}
function fetchLeaderPhoto(person){
 var endpoints=['https://hi.wikipedia.org/w/api.php','https://en.wikipedia.org/w/api.php'];
 return endpoints.reduce(function(chain,api){return chain.then(function(found){if(found)return found;
 var url=api+'?action=query&format=json&origin=*&generator=search&gsrsearch='+encodeURIComponent(person)+'&gsrlimit=10&prop=pageimages&piprop=thumbnail&pithumbsize=360';
 return fetch(url).then(r=>r.ok?r.json():null).then(data=>{
  var pages=data&&data.query&&data.query.pages?Object.values(data.query.pages):[];
  pages.sort((a,b)=>leaderMatchScore(person,b.title)-leaderMatchScore(person,a.title));
  var page=pages.find(x=>x.thumbnail&&x.thumbnail.source&&leaderMatchScore(person,x.title)>=1);
  if(page)return {image:page.thumbnail.source,title:page.title,lang:api.indexOf('hi.wikipedia')>=0?'hi':'en'};
  return null;
 }).catch(()=>null);
 });},Promise.resolve(null));
}
function loadLeaderPhotos(){
 if(leaderPhotoLoading)return;
 var visible=Q('#ng .ph[data-person]');if(!visible.length)return;
 if(leaderPhotoReady){applyLeaderPhotos();return;}
 leaderPhotoLoading=true;
 var names=NT.map(x=>x[0]),index=0,workers=[];
 function worker(){return new Promise(function(resolve){function next(){if(index>=names.length){resolve();return;}var person=names[index++];fetchLeaderPhoto(person).then(function(entry){if(entry)leaderPhotoLookup[normWikiTitle(person)]=entry;next();});}next();});}
 for(var w=0;w<5;w++)workers.push(worker());
 Promise.all(workers).then(function(){leaderPhotoReady=true;leaderPhotoLoading=false;applyLeaderPhotos();}).catch(function(){leaderPhotoReady=true;leaderPhotoLoading=false;applyLeaderPhotos();});
}
function applyLeaderPhotos(){
 Q('#ng .ph[data-person]').forEach(function(slot){
  if(slot.querySelector('img')||slot.querySelector('.photo-credit-link'))return;
  var person=slot.getAttribute('data-person'),entry=leaderPhotoLookup[normWikiTitle(person)];if(!entry)return;
  var img=document.createElement('img');img.className='leader-online-photo';img.loading='lazy';img.alt=person+' की ऑनलाइन तस्वीर';img.referrerPolicy='no-referrer';
  img.onerror=function(){slot.textContent=ini(person);};img.src=entry.image;
  var link=document.createElement('a');link.className='photo-credit-link';link.href='https://'+entry.lang+'.wikipedia.org/wiki/'+encodeURIComponent(entry.title.replace(/ /g,'_'));link.target='_blank';link.rel='noopener';link.textContent='फोटो स्रोत';
  slot.textContent='';slot.appendChild(img);slot.appendChild(link);
 });
}

/* Hero carousel: auto-rotate every 5.5 seconds, with manual controls. */
(function(){var root=$('heroSlider');if(!root)return;var slides=Array.from(root.querySelectorAll('.hero-slide')),dots=$('heroDots'),idx=0,timer=null,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 slides.forEach(function(_,i){var b=document.createElement('button');b.type='button';b.className='hero-dot';b.setAttribute('aria-label','तस्वीर '+(i+1));b.onclick=function(){show(i);restart();};dots.appendChild(b);});
 function show(n){idx=(n+slides.length)%slides.length;slides.forEach(function(el,i){el.classList.toggle('is-active',i===idx);});Array.from(dots.children).forEach(function(el,i){el.setAttribute('aria-current',i===idx?'true':'false');});}
 function stop(){if(timer){clearInterval(timer);timer=null;}}
 function start(){stop();if(!paused)timer=setInterval(function(){show(idx+1);},5500);}
 function restart(){start();}
 $('heroPrev').onclick=function(){show(idx-1);restart();};$('heroNext').onclick=function(){show(idx+1);restart();};
 $('heroPause').onclick=function(){paused=!paused;$('heroPause').textContent=paused?'▶':'Ⅱ';$('heroPause').setAttribute('aria-label',paused?'स्लाइड चलाएँ':'स्लाइड रोकें');start();};
 root.addEventListener('mouseenter',stop);root.addEventListener('mouseleave',start);root.addEventListener('focusin',stop);root.addEventListener('focusout',start);show(0);start();
})();


/* Dainik Jagran RSS feed: display only feed-provided metadata and thumbnails, link back to publisher. */
(function(){
 var grid=$('newsGrid'),status=$('newsStatus'),refresh=$('newsRefresh');if(!grid||!status)return;
 var feed='https://rss.jagran.com/local/uttar-pradesh/lucknow-city.xml';
 function escNews(s){var d=document.createElement('div');d.textContent=String(s||'');return d.innerHTML;}
 function extractImage(item){if(item.thumbnail)return item.thumbnail;if(item.enclosure&&item.enclosure.link)return item.enclosure.link;var raw=item.description||item.content||'';var m=raw.match(/<img[^>]+src=["']([^"']+)["']/i);return m?m[1]:'';}
 function load(){status.textContent='दैनिक जागरण RSS फ़ीड से समाचार लोड हो रहे हैं…';grid.innerHTML='';
  var api='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(feed);
  fetch(api).then(function(r){if(!r.ok)throw new Error('feed');return r.json();}).then(function(data){
   var items=(data&&data.items)||[];if(!items.length)throw new Error('empty');
   items.slice(0,12).forEach(function(item){var card=document.createElement('article');card.className='news-card';var img=extractImage(item);if(img){var im=document.createElement('img');im.loading='lazy';im.alt='दैनिक जागरण समाचार थंबनेल';im.src=img;im.onerror=function(){im.remove();};card.appendChild(im);}var title=document.createElement('h3');title.textContent=item.title||'समाचार';card.appendChild(title);var desc=document.createElement('p');desc.textContent=String(item.description||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().slice(0,190);card.appendChild(desc);var a=document.createElement('a');a.href=item.link||'https://www.jagran.com/';a.target='_blank';a.rel='noopener';a.textContent='दैनिक जागरण पर पूरी खबर पढ़ें ↗';card.appendChild(a);var date=document.createElement('small');date.textContent=item.pubDate||'दैनिक जागरण RSS';card.appendChild(date);grid.appendChild(card);});
   status.textContent='RSS से '+items.length+' खबरें मिलीं · तस्वीरें तभी दिखेंगी जब फ़ीड में थंबनेल उपलब्ध हो।';
  }).catch(function(){status.textContent='लाइव RSS अभी उपलब्ध नहीं है। नीचे दिए दैनिक जागरण लिंक से ताज़ा खबरें खोलें।';grid.innerHTML='<article class="news-card"><h3>लाइव समाचार फ़ीड उपलब्ध नहीं</h3><p>फ़ीड या इंटरनेट सेवा अस्थायी रूप से काम नहीं कर रही है। दैनिक जागरण की वेबसाइट पर सीधे जाएँ।</p><a href="https://www.jagran.com/latest-news.html" target="_blank" rel="noopener">दैनिक जागरण – ताज़ा खबरें ↗</a></article>';});
 }
 refresh.addEventListener('click',load);load();
})();

tabs();nl();

/* feedback */
var fb=J('fb',[]);function showFb(){$('fb').innerHTML=fb.map(function(x){return '<li><b>'+esc(x[0])+':</b> '+esc(x[1])+'</li>'}).join('')}showFb();
$('ff').onsubmit=function(e){e.preventDefault();var n=$('fn').value.trim(),t=$('ft').value.trim();
if(!n||t.length<3){$('fm').className='msg err';$('fm').textContent='नाम और सुझाव दोनों लिखें।';return}
fb.push([n,t]);S.set('fb',JSON.stringify(fb));showFb();$('ff').reset();$('fm').className='msg';$('fm').textContent='धन्यवाद! सुझाव सेव हो गया।'};

route();
})();
