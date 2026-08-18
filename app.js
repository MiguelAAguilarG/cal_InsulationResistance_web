window.addEventListener("DOMContentLoaded", calc_main, false);
document.getElementById("form0").addEventListener("change", calc_main);
document.getElementById("formA").addEventListener("change", calc_main);

function calc_main() {
    /*data */
    /*form0 */
    let decimals = Number.parseInt(document.getElementById("decimals").value);
    /*formA */
    let voltage = Number.parseFloat(document.getElementById("voltage").value);
    let length = Number.parseFloat(document.getElementById("length").value);

    let InsulationResistance = (voltage/1000 + 1)*304.8/length;

    document.getElementById("InsulationResistance").value = InsulationResistance.toFixed(decimals);

}