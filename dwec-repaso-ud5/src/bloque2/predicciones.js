// 🔮 PREDICCIONES · Cambia cada undefined por lo que crees que da (un número, un texto entre comillas, true/false, null, [..]…).
// Cada línea se puede ejecutar tal cual en la consola del navegador (F12) o con «Probar» en la página del kit.
export const predicciones = {
  p1: null, // const p = document.createElement("p"); p.innerHTML = "<b>Ana</b>"; p.textContent = p.innerHTML; p.querySelector("b")
  p2: [2,0], // const ul = document.createElement("ul"); const f = document.createDocumentFragment(); f.append(document.createElement("li"), document.createElement("li")); ul.append(f); [ul.children.length, f.childNodes.length]
  p3:0 , // let n = 0; const div = document.createElement("div"); div.innerHTML = "<button>x</button>"; div.querySelector("button").addEventListener("click", () => n++); div.innerHTML += ""; div.querySelector("button").click(); n
  p4: 1, // const li = document.createElement("li"); li.innerHTML = "<img src=x onerror=console.log('¡XSS!')>"; li.children.length
};
