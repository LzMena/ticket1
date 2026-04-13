function calcularEnvio() {
    let orderTotal = parseFloat(document.getElementById("orderTotal").value);
    let isPremium = document.getElementById("isPremium").checked;

    let shippingCost = 0;

    if (isPremium) {
        shippingCost = 0;
    } else if (orderTotal > 20) {
        shippingCost = 0;
    } else {
        shippingCost = 2;
    }

    document.getElementById("resultado").innerText =
        "Costo de envío: $" + shippingCost;
}