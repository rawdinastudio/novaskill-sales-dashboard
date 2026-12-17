const el = id => document.getElementById(id)
const format = x => x.toLocaleString('ru-RU',{maximumFractionDigits:2})
function toggle(id,initial,render){
  const buttons = [...el(id).children]
  buttons.forEach((button,index)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',b===button))
    render(index)
  })
  buttons[initial].click()
}
const data=[[92,9],[127,14],[176,18]]
toggle('period',2,index=>{
  data[index].forEach((value,i)=>{
    el(i?'hot':'warm').textContent=value
    const diff=el(i?'dh':'dw')
    diff.className=index?'good':''
    diff.textContent=index?'↑ '+format(Math.round((value/data[0][i]-1)*1000)/10)+'% к июню':'База сравнения'
  })
  el('chart').innerHTML=[0,50,100,150,200].map(v=>`<div class="tick" style="bottom:${v/2}%"><span>${v}</span></div>`).join('')+
    data.map((pair,j)=>`<div class="group ${index===j?'active':''}">${pair.map(v=>`<div class="bar" style="height:${v/2}%"><strong>${v}</strong></div>`).join('')}<label>${el('period').children[j].textContent}</label></div>`).join('')
})
toggle('type',0,index=>{
  const values=index?[82,61,43]:[64,18,7]
  el('steps').innerHTML=values.map((v,i)=>`<div class="line">${['Начали диалог','Оформили заказ или внесли деньги','Полностью оплатили за 14 дней'][i]}<strong>${v}%</strong></div><meter min="0" max="100" value="${v}"></meter>`).join('')
})
const slider=el('count')
slider.oninput=()=>{
  const n=Number(slider.value), delta=n*7-48
  el('n').textContent=n
  el('result').innerHTML=`<div class="line">На человека<strong>${format(48/n)} ч</strong></div>
  <div class="line">Мощность смены<strong>${n*7} ч</strong></div>
  <div class="line ${delta<0?'bad':'good'}">${delta<0?'Дефицит':delta<7?'Баланс':'Резерв'}<strong>${delta>0?'+':''}${delta} ч</strong></div>`
}
slider.oninput()
el('openPlan').onclick=()=>document.querySelector('dialog').showModal()
