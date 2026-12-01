(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const questionBank = {
    METAR: [
      {report:"METAR LEMD 011000Z 24012KT 9999 SCT030 BKN050 14/08 Q1018=",q:"¿Qué representa el grupo SCT030?",a:["Nubes dispersas con base a 3.000 ft","Cielo cubierto a 300 ft","Visibilidad de 3.000 metros","Viento de 30 kt"],c:0,e:"SCT indica 3 a 4 octas de nubosidad. 030 expresa una base de 3.000 ft sobre el aeródromo."},
      {report:"METAR LEBL 011130Z 31018G28KT 6000 -RA BKN020 12/09 Q1009=",q:"¿Qué indica 31018G28KT?",a:["Viento de 310° a 18 kt con rachas de 28 kt","Viento de 310° a 28 kt constante","Viento variable de 18 a 28 kt","Viento de 31 kt con rachas de 18 kt"],c:0,e:"Dirección de procedencia 310°, velocidad media 18 kt y rachas de 28 kt."},
      {report:"METAR LEMG 011200Z 00000KT 0800 FG VV002 08/08 Q1012=",q:"¿Qué significa VV002?",a:["Visibilidad vertical de 200 ft","Nubes dispersas a 2.000 ft","Visibilidad horizontal de 2 km","Viento variable a 2 kt"],c:0,e:"VV indica visibilidad vertical; 002 representa 200 ft."}
    ],
    TAF: [
      {report:"TAF LEMD 011000Z 0112/0218 24010KT 9999 SCT030 TEMPO 0115/0118 4000 RA BKN015=",q:"¿Qué significa TEMPO 0115/0118?",a:["Cambios temporales entre los días 1 a las 15Z y 18Z","Cambio permanente desde las 15Z","Previsión válida únicamente el día 18","Probabilidad del 15 al 18 por ciento"],c:0,e:"TEMPO introduce fluctuaciones temporales previstas durante el intervalo indicado."},
      {report:"TAF LEBL 011100Z 0112/0212 18008KT 9999 SCT025 BECMG 0118/0120 30015KT=",q:"¿Qué indica BECMG?",a:["Cambio gradual o evolución hacia nuevas condiciones","Cambio temporal de corta duración","Cancelación del pronóstico","Probabilidad del 30 %"],c:0,e:"BECMG indica una transición prevista hacia las condiciones posteriores durante el periodo indicado."},
      {report:"TAF LEPA 011100Z 0112/0212 22010KT 9999 FEW030 PROB30 TEMPO 0116/0120 3000 TSRA=",q:"¿Qué expresa PROB30?",a:["Probabilidad del 30 %","Viento de 30 kt","Visibilidad de 300 m","Duración de 30 minutos"],c:0,e:"PROB30 expresa una probabilidad del 30 % para el fenómeno o grupo que introduce."}
    ],
    SIGMET: [
      {report:"LECM SIGMET 2 VALID 011200/011600 LEMD- LECM MADRID FIR EMBD TS OBS WI N4000 W00400 - N4200 W00300 TOP FL350 MOV NE 15KT=",q:"¿Qué significa EMBD TS OBS?",a:["Tormentas embebidas observadas","Tormentas aisladas previstas","Turbulencia moderada observada","Engelamiento severo previsto"],c:0,e:"EMBD TS OBS indica tormentas embebidas observadas. OBS significa observado; EMBD, embebido."},
      {report:"LECM SIGMET 3 VALID 011400/011800 LECM MADRID FIR SEV TURB FCST FL180/390 MOV E 20KT=",q:"¿Qué indica FL180/390?",a:["Capa afectada entre FL180 y FL390","Nivel de vuelo fijo FL390","Altitud de transición 18.000 ft","Validez entre las 18Z y las 39Z"],c:0,e:"El fenómeno se prevé entre los niveles de vuelo FL180 y FL390."},
      {report:"LECM SIGMET 4 VALID 011000/011400 LECM MADRID FIR SEV ICE FCST WI N4100 W00500 - N4300 W00300 STNR=",q:"¿Qué significa STNR?",a:["Fenómeno estacionario","Fenómeno intensificándose","Fenómeno desplazándose al norte","Fenómeno disipándose"],c:0,e:"STNR significa estacionario: el fenómeno no presenta desplazamiento significativo."}
    ]
  };
  const glossary = {
    "METAR":"Informe rutinario de las condiciones meteorológicas observadas en un aeródromo.",
    "TAF":"Pronóstico meteorológico para un aeródromo durante un periodo de validez.",
    "SIGMET":"Aviso de fenómenos meteorológicos en ruta que pueden afectar a la seguridad de las aeronaves.",
    "FEW":"De 1 a 2 octas de nubosidad.","SCT":"De 3 a 4 octas de nubosidad.",
    "BKN":"De 5 a 7 octas de nubosidad; se considera techo.","OVC":"8 octas: cielo cubierto.",
    "VV":"Visibilidad vertical cuando el cielo está oscurecido y no puede determinarse la nubosidad.",
    "CAVOK":"Visibilidad, tiempo significativo y nubosidad cumplen los criterios CAVOK.",
    "NSC":"Sin nubes significativas.","TEMPO":"Fluctuaciones temporales de las condiciones previstas en un TAF.",
    "BECMG":"Cambio gradual hacia nuevas condiciones previstas.","FM":"Desde; introduce un cambio significativo a partir de la hora indicada.",
    "PROB30":"Probabilidad del 30 %.","RA":"Lluvia.","SN":"Nieve.","FG":"Niebla.","TS":"Tormenta.",
    "TSGR":"Tormenta con granizo.","EMBD TS":"Tormentas embebidas.","SEV TURB":"Turbulencia severa.",
    "SEV ICE":"Engelamiento severo.","MTW":"Ondas de montaña.","VA":"Cenizas volcánicas.",
    "TC":"Ciclón tropical.","OBS":"Observado.","FCST":"Previsto.","TOP FL350":"Tope del fenómeno en nivel de vuelo 350.",
    "MOV NE":"Movimiento hacia el nordeste.","STNR":"Estacionario.","INTSF":"Intensificándose.",
    "NC":"Sin cambios significativos.","QNH":"Ajuste altimétrico para indicar altitud sobre el nivel medio del mar."
  };
  let mode="METAR", index=0, score=0, correct=0, streak=0, answered=false;
  const modeNames={METAR:"METAR",TAF:"TAF",SIGMET:"SIGMET",MIXTO:"Modo mixto"};
  function getCurrent(){
    const selected=mode==="MIXTO"?["METAR","TAF","SIGMET"][index%3]:mode;
    const bank=questionBank[selected];
    return {type:selected,...bank[Math.floor(index/(mode==="MIXTO"?3:1))%bank.length]};
  }
  function renderQuestion(){
    answered=false;
    const q=getCurrent();
    $("#question-type").textContent=q.type+" · "+["Básico","Intermedio","Avanzado"][Number($("#level").value)];
    $("#question-number").textContent="Pregunta "+(index+1);
    $("#report").textContent=q.report;
    $("#question").textContent=q.q;
    $("#feedback").replaceChildren();
    const answers=$("#answers"); answers.replaceChildren();
    q.a.forEach((answer,i)=>{
      const button=document.createElement("button");
      button.type="button"; button.textContent=String.fromCharCode(65+i)+". "+answer;
      button.addEventListener("click",()=>chooseAnswer(i,q));
      answers.append(button);
    });
    updateStats();
  }
  function updateStats(){
    $("#score").textContent=score; $("#correct").textContent=correct; $("#streak").textContent=streak;
  }
  function chooseAnswer(choice,q){
    if(answered)return; answered=true;
    const isCorrect=choice===q.c;
    if(isCorrect){score+=10;correct++;streak++;}else{streak=0;}
    [...$("#answers").children].forEach((button,i)=>{
      button.disabled=true;
      if(i===q.c)button.classList.add("correct");
      if(i===choice&&!isCorrect)button.classList.add("wrong");
    });
    const box=document.createElement("div");box.className="feedback";
    const title=document.createElement("b");title.textContent=isCorrect?"¡Correcto! +10 puntos":"Respuesta incorrecta";
    const explanation=document.createElement("p");explanation.textContent=q.e;
    box.append(title,explanation);$("#feedback").append(box);updateStats();
  }
  function showTerms(filter=""){
    const container=$("#terms");container.replaceChildren();
    Object.entries(glossary).filter(([term,description])=>(term+" "+description).toLowerCase().includes(filter.toLowerCase())).forEach(([term,description])=>{
      const button=document.createElement("button");button.className="term";button.type="button";button.textContent=term;
      button.addEventListener("click",()=>{$("#definition").textContent=term+": "+description;});
      container.append(button);
    });
  }
  document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>{
    document.querySelectorAll(".tab").forEach(tab=>tab.classList.toggle("active",tab===button));
    document.querySelectorAll(".view").forEach(view=>view.classList.toggle("hidden",view.id!==button.dataset.tab));
  }));
  document.querySelectorAll(".mode").forEach(button=>button.addEventListener("click",()=>{
    mode=button.dataset.mode;index=0;
    document.querySelectorAll(".mode").forEach(item=>item.classList.toggle("active",item===button));
    renderQuestion();
  }));
  $("#next-question").addEventListener("click",()=>{index++;renderQuestion();});
  $("#reset-score").addEventListener("click",()=>{score=0;correct=0;streak=0;index=0;renderQuestion();});
  $("#glossary-search").addEventListener("input",event=>showTerms(event.target.value));
  showTerms();renderQuestion();
})();