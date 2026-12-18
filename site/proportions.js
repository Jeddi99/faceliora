(function(){var f=document.getElementById('pf');if(!f)return;
var th=document.documentElement.lang==='th';
var T=th?{err:'กรอกตัวเลขให้ครบ เป็นเซนติเมตร',up:'ส่วนบน (ไรผม–หว่างคิ้ว)',mid:'ส่วนกลาง (หว่างคิ้ว–ใต้จมูก)',low:'ส่วนล่าง (ใต้จมูก–ปลายคาง)',ideal:'เป้าตามกฎสามส่วน 33.3%',ratio:'ยาว ÷ กว้าง',phi:'golden ratio 1.618',fifth:'ห้าส่วนแนวนอน: ตาแต่ละข้างเทียบกับระยะหว่างตา',eq:'ใกล้เคียงกัน',ne:'ต่างกัน'}:
{err:'Enter every value in centimetres.',up:'Upper third (hairline to brow)',mid:'Middle third (brow to base of nose)',low:'Lower third (base of nose to chin)',ideal:'rule-of-thirds target 33.3%',ratio:'length ÷ width',phi:'golden ratio 1.618',fifth:'Facial fifths: each eye width against the gap between the eyes',eq:'close',ne:'different'};
f.addEventListener('submit',function(e){e.preventDefault();
var g=function(id){var el=document.getElementById(id);return el?parseFloat((el.value||'').replace(',','.')):NaN};
var a=g('u'),b=g('m'),c=g('l'),W=g('w'),eL=g('el'),eR=g('er'),ic=g('ic'),o=document.getElementById('pout');o.textContent='';
if(![a,b,c].every(function(v){return v>0&&v<30})){o.textContent=T.err;return}
var s=a+b+c,add=function(t){var p=document.createElement('p');p.textContent=t;o.appendChild(p)};
[[T.up,a],[T.mid,b],[T.low,c]].forEach(function(r){add(r[0]+': '+(r[1]/s*100).toFixed(1)+'%')});add('('+T.ideal+')');
if(W>0&&W<40){add(T.ratio+' = '+(s/W).toFixed(2)+' ('+T.phi+')')}
if(eL>0&&eR>0&&ic>0){var m=(eL+eR)/2;add(T.fifth+': '+(ic/m).toFixed(2)+' ('+(Math.abs(ic-m)/m<0.1?T.eq:T.ne)+')')}
});})();
