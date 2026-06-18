// When the button is clicked
document.getElementById("calculateBtn").addEventListener("click", function () {

    // Get values from the input boxes
    let principal = Number(document.getElementById("principal").value);
    let rate = Number(document.getElementById("rate").value);
    let time = Number(document.getElementById("time").value);

    // Check if inputs are valid
    if (principal <= 0 || rate <= 0 || time <= 0) {
        alert("Please enter valid numbers.");
        return;
    }

    // Simple Interest Formula
    let interest = (principal * rate * time) / 100;

    // Total Amount
    let total = principal + interest;

    // Display results
    document.getElementById("interestResult").textContent =
        "₦" + interest.toFixed(2);

    document.getElementById("totalResult").textContent =
        "₦" + total.toFixed(2);

    // Show result box
    document.getElementById("result").style.display = "block";
});