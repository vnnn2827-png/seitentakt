document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkForm");
  const status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const company = document.getElementById("company").value.trim();
    const website = document.getElementById("website").value.trim();
    const pkg = document.getElementById("package").value;

    if (!company || !website) {
      status.style.color = "#b91c1c";
      status.textContent = "Bitte geben Sie Ihren Betrieb und Ihre Website-URL an.";
      return;
    }

    const subject = encodeURIComponent("SeitenTakt Anfrage: " + pkg + " (" + company + ")");
    const body = encodeURIComponent(
      "Guten Tag,\n\n" +
      "ich interessiere mich für: " + pkg + "\n" +
      "Betrieb / Unternehmen: " + company + "\n" +
      "Website: " + website + "\n\n" +
      "Bitte melden Sie sich unverbindlich zurück.\n\n" +
      "Mit freundlichen Grüßen"
    );

    window.location.href = "mailto:jesothiel@gmail.com?subject=" + subject + "&body=" + body;
    status.style.color = "#15803d";
    status.textContent = "Ihr E-Mail-Programm öffnet sich jetzt. Alternativ schreiben Sie direkt an jesothiel@gmail.com.";
  });
});
