function hitunglahluasPP(){
let p = parseFloat(document.getElementById("Panjang").value)
let l = parseFloat(document.getElementById("Lebar").value)
luasPP = parseFloat(p * l);
document.getElementById("hasil").innerHTML="hasil luas Persegi Panjang   " + luasPP;


}