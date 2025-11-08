document.addEventListener("DOMContentLoaded", () => {
  const destino = document.getElementById("apre-sp3");
  const texto = "</ DESENVOLVEDOR WEB FRONT-END >";
  let i = 0;

  function escreverLetra() {
    if (i < texto.length) {
      destino.textContent += texto.charAt(i);
      i++;
      setTimeout(escreverLetra, 100); 
    }
  }


  destino.textContent = "";
  escreverLetra();
});



let trilho = document.getElementById('trilho')
let body = document.querySelector('body')

trilho.addEventListener('click', ()=> {
  trilho.classList.toggle('dark')
  body.classList.toggle('dark')
})






  const carrossel = document.querySelector('.carrossel');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  let index = 0;

  function showSlide(i) {
    if (i >= slides.length) index = 0;
    else if (i < 0) index = slides.length - 1;
    else index = i;

    carrossel.style.transform = `translateX(${-index * 100}%)`;
  }

  nextBtn.addEventListener('click', () => showSlide(index + 1));
  prevBtn.addEventListener('click', () => showSlide(index - 1));

  // Auto play opcional
  setInterval(() => showSlide(index + 1), 6000);


const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "f94df924-aa98-4d06-afdd-ba45b838dcb7");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});