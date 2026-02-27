const button = document.querySelector("#paypal-submit");
const messageDiv = document.querySelector("#payment-message");

button.addEventListener("click", async () => {
  try {
    messageDiv.textContent = "Creating PayPal order...";
    button.disabled = true;

    // Apnar ager token-ti ekhane bebohar kora hoyeche
    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InVzZXJAZ21haWwuY29tIiwic3ViIjoiY21rcnQzdG1kMDAwc2U0bTBjbmd5ZXl0MSIsImlhdCI6MTc3MTkyMTI1OCwiZXhwIjoxNzcxOTI0ODU4fQ.7XuqwrUCrpzQo_OwDcSlFihBUSCfQtcAza575vi3q9Y";

    const response = await fetch(
      "http://localhost:4008/api/coin/paypal/checkout/order",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sugo_id: "SUGO123",
          items: [{ bundle_id: "cmlsvqlr2000000m06m7o1jct", coin_amount: 751 }],
        }),
      },
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      messageDiv.textContent = `Error: ${data.message || "Failed to create PayPal order."}`;
      button.disabled = false;
      return;
    }

    const approvalUrl = data.data.approval_url;
    messageDiv.textContent = "Redirecting to PayPal...";

    // User-ke PayPal-er payment page-e niye jabe
    if (approvalUrl) {
      window.location.href = approvalUrl;
    } else {
      messageDiv.textContent = "Error: Approval URL not found.";
    }
  } catch (err) {
    messageDiv.textContent = "A network error occurred.";
    console.error("Fetch Error:", err);
  } finally {
    button.disabled = false;
  }
});
