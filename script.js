
function hitung(){
const tanaman=document.getElementById('tanaman').value;
const luas=parseFloat(document.getElementById('luas').value);

const data={
padi:{pupuk:'Urea + NPK',dosis:300,waktu:'7, 21, dan 35 HST'},
jagung:{pupuk:'Urea + Phonska',dosis:350,waktu:'10 dan 30 HST'},
kedelai:{pupuk:'SP-36 + KCl',dosis:200,waktu:'Saat tanam dan 20 HST'}
};

const d=data[tanaman];

document.getElementById('hasil').innerHTML=`
<h3>📋 Hasil Rekomendasi</h3><br>
<b>Jenis Pupuk:</b> ${d.pupuk}<br><br>
<b>Dosis:</b> ${d.dosis*luas} kg untuk ${luas} ha<br><br>
<b>Waktu Pemupukan:</b> ${d.waktu}`;
}
