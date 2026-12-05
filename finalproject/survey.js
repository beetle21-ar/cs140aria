// AI-generated JavaScript (Gemini): handles the Javanese Culture Survey form submission on page5.html

const form = document.getElementById("interest-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const questions = ["language", "clothing", "food", "culture", "visit_java"];
    let total = 0;

    for (let i = 0; i < questions.length; i++) {
        const selected = form.querySelector('input[name="' + questions[i] + '"]:checked');
        if (!selected) {
            message.textContent = "Please answer all 5 questions before submitting.";
            message.style.color = "#a3261b";
            message.style.display = "block";
            return;
        }
        total += Number(selected.value);
    }

    const average = (total / questions.length).toFixed(1);
    message.textContent = "Thank you for your feedback! Your average interest score is " + average + " / 5.";
    message.style.color = "#2e6b34";
    message.style.display = "block";
    form.reset();
});
