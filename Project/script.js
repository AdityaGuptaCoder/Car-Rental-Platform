document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("customerName").value;//Add $15 if insurance is checked, otherwise $0
    const pricePerDay = parseInt(document.getElementById("carType").value);
    const pickup = new Date(document.getElementById("pickupDate").value);
    const returned = new Date(document.getElementById("returnDate").value);
    const insuranceCost = document.getElementById("insurance").checked ? 15 : 0;//Add $15 if insurance is checked, otherwise $0
    const days = Math.ceil((returned - pickup) / (1000 * 60 * 60 * 24));//Calculate total days
    if (days <= 0) return alert("Return date must be after pickup date."); // Stop if dates are invalid
    const totalCost = (pricePerDay + insuranceCost) * days;//Calculate total cost
    const result = document.getElementById("result");//Display results
    result.innerHTML = `<b>Confirmed!</b><br>Name: ${name} <br>Days: ${days} <br>Total: $${totalCost}`;
    result.style.display = "block";
});