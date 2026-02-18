function generatenumber() {

    const min = document.getElementById("input-min").value;
    const max = document.getElementById("input-max").value;

    const sorteio = Math.floor(Math.random() * (max - min + 1)) + parseInt(min);
    console.log(sorteio)
}