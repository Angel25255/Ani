// Mostrar carta primero
setTimeout(() => {
  document.getElementById("carta").classList.remove("activa");
  document.getElementById("aniversario").classList.add("activa");
}, 5000); // 5 segundos para la carta

// Luego mostrar aniversario
setTimeout(() => {
  document.getElementById("aniversario").classList.remove("activa");
  document.getElementById("rosa-final").classList.add("activa");

  // Hacer que los pétalos aparezcan uno por uno
  const petalos = document.querySelectorAll(".petalo");
  petalos.forEach((p, i) => {
    p.style.animationDelay = `${i * 0.5}s`;
  });

}, 10000); // después de 10 segundos
