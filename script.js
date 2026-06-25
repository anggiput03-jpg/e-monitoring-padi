
setInterval(()=>{
soil.innerText=(70+Math.floor(Math.random()*20))+'%';
temp.innerText=(27+Math.floor(Math.random()*6))+'°C';
water.innerText=(15+Math.floor(Math.random()*10))+' cm';
},3000);

new Chart(document.getElementById('chart'),{
type:'line',
data:{
labels:['Sen','Sel','Rab','Kam','Jum','Sab','Min'],
datasets:[{label:'Kelembaban Tanah (%)',data:[72,78,80,76,81,79,84]}]
}
});
