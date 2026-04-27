function saveBooking() {

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;

  if (!name || !phone) {
    alert("Заповни всі поля");
    return;
  }

  let token = "8705015670:AAE5u_CCebPAsXeYgpV_aC1J4TaKv5pGHLQ";
  let chat_id = "1659082661";

  let text =
`🔥 НОВА ЗАЯВКА
🏍 Moto Rent
👤 ${name}
📞 ${phone}`;

  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chat_id,
      text: text
    })
  })
  .then(() => {
    alert("Заявка відправлена 🚀");
  })
  .catch(() => {
    alert("Помилка ❌");
  });

}