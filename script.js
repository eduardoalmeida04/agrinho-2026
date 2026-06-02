// Animação dos números ao carregar a página
function animateValue(id, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      document.getElementById(id).textContent = value;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }
  
  // Inicia as animações quando a página carrega
  window.onload = () => {
    animateValue("stat1", 0, 230, 2000);
    animateValue("stat2", 0, 42, 2200);
    animateValue("stat3", 0, 185, 2500);
  };
  
  // Quiz interativo
  function iniciarQuiz() {
    const resposta = prompt("Qual é uma prática sustentável no agro?\n\nA) Desmatamento em grande escala\nB) Agricultura de Precisão\nC) Uso excessivo de agrotóxicos");
    
    if (resposta && resposta.toUpperCase() === "B") {
      alert("✅ Parabéns! Você acertou!\nA Agricultura de Precisão ajuda a produzir mais com menos impacto ambiental.");
    } else {
      alert("❌ A resposta correta é B) Agricultura de Precisão.\nEla usa tecnologia para otimizar o uso de recursos.");
    }
  }