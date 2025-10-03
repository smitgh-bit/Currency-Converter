 const fromCurrency = document.getElementById('fromCurrency');
    const toCurrency = document.getElementById('toCurrency');
    const amountInput = document.getElementById('amount');
    const result = document.getElementById('result');

    const currencies = ["USD", "EUR", "INR", "GBP", "JPY", "AUD", "CAD"];

    window.addEventListener("DOMContentLoaded", () => {
      currencies.forEach(curr => {
        const option1 = document.createElement("option");
        option1.value = option1.text = curr;
        fromCurrency.appendChild(option1);

        const option2 = document.createElement("option");
        option2.value = option2.text = curr;
        toCurrency.appendChild(option2);
      });

      fromCurrency.value = "USD";
      toCurrency.value = "INR";
    });

    async function convert() {
      const amount = parseFloat(amountInput.value);
      const from = fromCurrency.value;
      const to = toCurrency.value;

      if (isNaN(amount)) {
        result.innerText = "Please enter a valid amount.";
        return;
      }

      try {
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();

        const rate = data.rates[to];
        const converted = (amount * rate).toFixed(2);

        result.innerText = `${amount} ${from} = ${converted} ${to}`;
      } catch (error) {
        result.innerText = "Error fetching exchange rate.";
        console.error(error);
      }
    }