var movies = [];
var url = "https://japceibal.github.io/japflix_api/movies-data.json";

window.addEventListener("DOMContentLoaded", function () {
  fetch(url)
    .then(function (r) { return r.json(); })
    .then(function (data) { movies = data; })
    .catch(function (e) { console.error(e); });

  var boton = document.getElementById("btnBuscar");
  if (boton) boton.addEventListener("click", buscar);
});

function buscar() {
  var input = document.getElementById("inputBuscar");
  var lista = document.getElementById("lista");
  if (!input || !lista) return;

  var q = (input.value || "").trim().toLowerCase();
  lista.innerHTML = "";
  if (q === "") return;


  var encontrados = [];
  for (var i = 0; i < movies.length; i++) {
    var m = movies[i];
    var title = (m.title || "").toLowerCase();
    var tagline = (m.tagline || "").toLowerCase();
    var overview = (m.overview || "").toLowerCase();
    var genresStr = Array.isArray(m.genres) ? m.genres.join(" ").toLowerCase() : (m.genres || "").toLowerCase();

    if (title.indexOf(q) !== -1 || tagline.indexOf(q) !== -1 || overview.indexOf(q) !== -1 || genresStr.indexOf(q) !== -1) {
      encontrados.push(m);
    }
  }

  if (encontrados.length === 0) {
    var liVacio = document.createElement("li");
    liVacio.className = "list-group-item list-group-item-dark";
    liVacio.textContent = "Sin resultados para: " + q;
    lista.appendChild(liVacio);
    return;
  }

  
  for (var j = 0; j < encontrados.length; j++) {
    var mov = encontrados[j];
    var li = document.createElement("li");
    li.className = "list-group-item list-group-item-action bg-dark text-light d-flex justify-content-between align-items-center";

    li.innerHTML =
      '<div>' +
        '<strong class="d-block">' + (mov.title || "") + '</strong>' +
        '<em class="text-muted">' + (mov.tagline || "") + '</em>' +
      '</div>' +
      '<div>' + estrellas(mov.vote_average) + '</div>';

    (function(mm){
      li.addEventListener("click", function(){ mostrarDetalle(mm); });
    })(mov);

    lista.appendChild(li);
  }
}

function mostrarDetalle(m) {
  var top = document.getElementById("topInfo");
  if (!top) return;

  var generos = Array.isArray(m.genres) ? m.genres.join(" - ") : (m.genres || "");
  var year = m.release_date ? String(m.release_date).slice(0, 4) : "-";
  var runtime = m.runtime ? (m.runtime + " mins") : "-";

  function money(n){
    if (n === null || typeof n === "undefined") return "-";
    var s = String(n), rgx = /(\d+)(\d{3})/;
    while (rgx.test(s)) s = s.replace(rgx, "$1,$2");
    return "$" + s;
  }

  top.innerHTML =
    '<div class="d-flex align-items-start">' +
      '<div class="flex-grow-1 pe-3">' +
        '<h2 class="h3 mb-2">' + (m.title || "") + '</h2>' +
        '<p class="mb-2">' + (m.overview || "") + '</p>' +
        '<div class="text-muted mb-3">' + generos + '</div>' +
      '</div>' +
      '<div class="dropdown ms-auto">' +
        '<button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">More</button>' +
        '<ul class="dropdown-menu dropdown-menu-end">' +
          '<li class="dropdown-item d-flex justify-content-between"><span>Year:</span><span>' + year + '</span></li>' +
          '<li class="dropdown-item d-flex justify-content-between"><span>Runtime:</span><span>' + runtime + '</span></li>' +
          '<li class="dropdown-item d-flex justify-content-between"><span>Budget:</span><span>' + money(m.budget) + '</span></li>' +
          '<li class="dropdown-item d-flex justify-content-between"><span>Revenue:</span><span>' + money(m.revenue) + '</span></li>' +
        '</ul>' +
      '</div>' +
    '</div>';

  top.classList.remove("d-none");
  window.scrollTo(0, 0);
}

function estrellas(v) {
  var n = parseInt((v || 0) / 2 + 0.5, 10); 
  if (n < 0) n = 0; if (n > 5) n = 5;
  var html = "", i;
  for (i = 1; i <= 5; i++) {
    html += '<i class="fa ' + (i <= n ? 'fa-star' : 'fa-star-o') + '"></i>';
  }
  return html;
}
