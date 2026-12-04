const L=(w,c)=>`<div class="ln ${c||''}" style="width:${w}%"></div>`;
const para=(ws)=>ws.map(w=>L(w)).join('');
const html={
doc:`<div class=fold></div><span class=lbl>Requirements.doc</span>
<div style="height:12px;background:#111827;width:78%;margin:4px 0 6px"></div><div class=ln style="width:46%"></div>
<div class=h>1. Scope</div>${para([100,94,98,62])}
<div class=h>2. Requirements</div>${para([96,100,90,100,58])}
<div class=h>3. Acceptance</div>${para([100,92,70])}
<div class=sig><svg width=110 height=30 viewBox="0 0 110 30"><path d="M2 22 C12 2 20 28 30 12 S46 24 56 10 S78 22 106 8" fill=none stroke="#111827" stroke-width=1.6 /></svg><span>signature</span></div>
<div class=stamp>APPROVED</div>`,
sheet:`<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><u class=xl>X</u><span class=lbl style="margin:0">Sheet1.xlsx</span></div><div class=sg><div class="c hd"></div><div class="c hd">A</div><div class="c hd">B</div><div class="c hd">C</div><div class="c hd">D</div><div class="c hd">E</div><div class="c hd">F</div><div class=rw style="display:contents"><div class="c hd">1</div><div class="c ">12</div><div class="c yl">48</div><div class="c ">7.5</div><div class="c ">230</div><div class="c ">16</div><div class="c ">9</div></div><div class=rw style="display:contents"><div class="c hd">2</div><div class="c ">31</div><div class="c ">5</div><div class="c ">64</div><div class="c ">18</div><div class="c ">2.4</div><div class="c ">77</div></div><div class=rw style="display:contents"><div class="c hd">3</div><div class="c ">8</div><div class="c ">90</div><div class="c ">23</div><div class="c ">41</div><div class="c ">15</div><div class="c ">6</div></div></div>`,
k1:`<span class=lbl>Tasks</span><div class=n>128</div><svg class=sp width=70 height=18><polyline class=dl points="0,14 14,10 28,12 42,6 56,8 70,2" fill=none stroke="#111827" stroke-width=1.5 pathLength=1 /></svg>`,
k2:`<span class=lbl>Completed</span><div class=n>94%</div><svg class=sp width=70 height=18><polyline class=dl points="0,4 14,8 28,5 42,11 56,9 70,14" fill=none stroke="#111827" stroke-width=1.5 pathLength=1 /></svg>`,
k3:`<span class=lbl>Change</span><div class=n>+12%</div><svg class=sp width=70 height=18><polyline class=dl points="0,10 14,12 28,6 42,9 56,4 70,6" fill=none stroke="#111827" stroke-width=1.5 pathLength=1 /></svg>`,
chart:`<span class=lbl>Statistics</span><div class=plot><div class=gl style="top:0"></div><div class=gl style="top:25%"></div><div class=gl style="top:50%"></div><div class=gl style="top:75%"></div>
<div class=bars><i style="height:30%"></i><i style="height:46%"></i><i class=y style="height:62%"><em>62%</em></i><i style="height:40%"></i><i style="height:74%"></i><i class=y style="height:88%"><em>88%</em></i><i style="height:58%"></i><i style="height:70%"></i></div>
<svg class=line viewBox="0 0 484 150" preserveAspectRatio=none><polyline class=dl points="30,0 90,24 150,50 210,20 270,78 330,114 390,60 450,90" fill=none stroke="#111827" stroke-width=2.2 stroke-linejoin=round pathLength=1 /><polyline class=dl points="30,60 90,70 150,52 210,80 270,66 330,40 390,54 450,30" fill=none stroke="#111827" stroke-width=1.6 stroke-dasharray="1" pathLength=1 /></svg>
<div class=yt><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0</span></div></div><div class=xt><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span></div>`,
calls:`<div class=chead style="margin-bottom:4px"><u class=ph><svg viewBox="0 0 24 24" width=16 height=16><path fill="#111827" d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg></u><span class=lbl style="margin:0">Calls</span></div>
<div class=cr><u class=av></u><div class=ln style="width:46%;margin:0"></div><span>&#8601; 02:41</span></div>
<div class=cr><u class=av></u><div class=ln style="width:38%;margin:0"></div><span>&#8599; 00:58</span></div>
<div class=cr><u class=av></u><div class=ln style="width:52%;margin:0"></div><span>&#10005; --</span></div>`,
msgs:`<div class=chead><u class=av></u><div><div class=ln style="width:70px;height:8px;background:#111827;margin:0 0 5px"></div><div class=ln style="width:38px;height:5px;margin:0"></div></div><i class=on></i></div>
<div class=chat>
<div class=m><u class=av></u><div class=bub>${L(80)}${L(52)}</div></div>
<div class="m r"><u class=av></u><div class="bub y">${L(66,'wh')}${L(34,'wh')}</div></div>
<div class=m><u class=av></u><div class=bub>${L(60)}${L(86)}${L(30)}</div></div>
<div class=m><u class=av></u><div class="bub typ"><i></i><i></i><i></i></div></div>
</div>
<div class=inp>${L(50)}<b>&#10148;</b></div>`};


export default html;
