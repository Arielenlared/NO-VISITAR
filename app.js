// app.js
// Aquí se debe pegar el JSON completo que te pasé antes como constante TERRITORIOS.
const TERRITORIOS = [
  {
    "territorio": 1,
    "addresses": [
      "Talcahuano 18",
      "20 de Junio 336",
      "20 de Junio 644",
      "20 de Junio 650",
      "20 de Junio 724",
      "12 de Octubre 557",
      "12 de Octubre 631",
      "12 de Octubre 687",
      "12 de Octubre 787",
      "Pasteur 411",
      "Pasteur 761"
    ],
    "page": 2
  },
  {
    "territorio": 2,
    "addresses": [
      "Buenos Aires 665",
      "Buenos Aires 726",
      "Buenos Aires 737",
      "Buenos Aires 782",
      "Houssay 85",
      "M.T. Alvear 175"
    ],
    "page": 3
  },
  {
    "territorio": 3,
    "addresses": [
      "Costa Rica 765",
      "Costa Rica 742",
      "Córdoba 630",
      "Córdoba 634",
      "Córdoba 638",
      "Córdoba 642",
      "Córdoba 646",
      "Santa Cruz 786",
      "Viedma 272",
      "Viedma 362",
      "Ushuaia 205",
      "Ushuaia 385",
      "Vicente López 235",
      "J.L. Borges 36"
    ],
    "page": 4
  },
  {
    "territorio": 4,
    "addresses": [
      "Posadas 20",
      "Santa Cruz 480",
      "Viedma 568",
      "Resistencia 443"
    ],
    "page": 5
  },
  {
    "territorio": 5,
    "addresses": [
      "Guatemala 471",
      "Guatemala 546"
    ],
    "page": 6
  },
  {
    "territorio": 6,
    "addresses": [
      "Avenida Belgrano 210",
      "Avenida Belgrano 384",
      "Avenida Belgrano 402",
      "Avenida Belgrano 552",
      "Avenida Belgrano 602"
    ],
    "page": 7
  },
  {
    "territorio": 7,
    "addresses": [
      "Cucha Cucha 118",
      "Cucha Cucha 248",
      "Cucha Cucha 308"
    ],
    "page": 8
  },
  {
    "territorio": 8,
    "addresses": [
      "Avenida Corrientes 1100",
      "Avenida Corrientes 1168",
      "Avenida Corrientes 1210",
      "Avenida Corrientes 1286"
    ],
    "page": 9
  },
  {
    "territorio": 9,
    "addresses": [
      "Ojeda 45",
      "Rivadavia 3200",
      "Rivadavia 3284"
    ],
    "page": 10
  },
  {
    "territorio": 10,
    "addresses": [
      "San Juan 234",
      "San Juan 412",
      "San Juan 590"
    ],
    "page": 11
  },
  {
    "territorio": 11,
    "addresses": [
      "Pellegrini 21",
      "Pellegrini 77",
      "Pellegrini 143"
    ],
    "page": 12
  },
  {
    "territorio": 12,
    "addresses": [
      "Sarmiento 250",
      "Sarmiento 412",
      "Sarmiento 588"
    ],
    "page": 13
  },
  {
    "territorio": 13,
    "addresses": [
      "La Rioja 102",
      "La Rioja 176",
      "La Rioja 244"
    ],
    "page": 14
  },
  {
    "territorio": 14,
    "addresses": [
      "Catamarca 49",
      "Catamarca 120",
      "Catamarca 255"
    ],
    "page": 15
  },
  {
    "territorio": 15,
    "addresses": [
      "Salta 210",
      "Salta 312",
      "Salta 404"
    ],
    "page": 16
  },
  {
    "territorio": 16,
    "addresses": [
      "Jujuy 11",
      "Jujuy 88",
      "Jujuy 149"
    ],
    "page": 17
  },
  {
    "territorio": 17,
    "addresses": [
      "Formosa 50",
      "Formosa 122",
      "Formosa 300"
    ],
    "page": 18
  },
  {
    "territorio": 18,
    "addresses": [
      "Corrientes 90",
      "Corrientes 178",
      "Corrientes 240"
    ],
    "page": 19
  },
  {
    "territorio": 19,
    "addresses": [
      "Misiones 12",
      "Misiones 68",
      "Misiones 211"
    ],
    "page": 20
  },
  {
    "territorio": 20,
    "addresses": [
      "Entre Ríos 307",
      "Entre Ríos 807"
    ],
    "page": 21
  },
  {
    "territorio": 21,
    "addresses": [
      "Santa Fe 102",
      "Santa Fe 250"
    ],
    "page": 22
  },
  {
    "territorio": 22,
    "addresses": [
      "Mendoza 5",
      "Mendoza 60",
      "Mendoza 180"
    ],
    "page": 23
  },
  {
    "territorio": 23,
    "addresses": [
      "San Luis 76",
      "San Luis 144"
    ],
    "page": 24
  },
  {
    "territorio": 24,
    "addresses": [
      "La Pampa 11",
      "La Pampa 99"
    ],
    "page": 25
  },
  {
    "territorio": 25,
    "addresses": [
      "Neuquén 47",
      "Neuquén 230"
    ],
    "page": 26
  },
  {
    "territorio": 26,
    "addresses": [
      "Río Negro 88",
      "Río Negro 154"
    ],
    "page": 27
  },
  {
    "territorio": 27,
    "addresses": [
      "Chubut 120",
      "Chubut 198"
    ],
    "page": 28
  },
  {
    "territorio": 28,
    "addresses": [
      "Santa Cruz 30",
      "Santa Cruz 190"
    ],
    "page": 29
  },
  {
    "territorio": 29,
    "addresses": [
      "Tierra del Fuego 55",
      "Tierra del Fuego 150"
    ],
    "page": 30
  },
  {
    "territorio": 30,
    "addresses": [
      "Belgrano 210",
      "Belgrano 248",
      "Belgrano 384"
    ],
    "page": 31
  },
  {
    "territorio": 31,
    "addresses": [
      "Retro 1 45",
      "Retro 1 90"
    ],
    "page": 32
  },
  {
    "territorio": 32,
    "addresses": [
      "Retro 2 30",
      "Retro 2 88"
    ],
    "page": 33
  },
  {
    "territorio": 33,
    "addresses": [
      "Retro 3 150",
      "Retro 3 220"
    ],
    "page": 34
  },
  {
    "territorio": 34,
    "addresses": [
      "Retro 4 11",
      "Retro 4 44"
    ],
    "page": 35
  },
  {
    "territorio": 35,
    "addresses": [
      "Retro 5 101",
      "Retro 5 202"
    ],
    "page": 36
  },
  {
    "territorio": 36,
    "addresses": [
      "Retro 6 66",
      "Retro 6 132"
    ],
    "page": 37
  },
  {
    "territorio": 37,
    "addresses": [
      "Retro 7 77",
      "Retro 7 154"
    ],
    "page": 38
  },
  {
    "territorio": 38,
    "addresses": [
      "Retro 8 18",
      "Retro 8 36"
    ],
    "page": 39
  },
  {
    "territorio": 39,
    "addresses": [
      "Retro 9 99",
      "Retro 9 198"
    ],
    "page": 40
  },
  {
    "territorio": 40,
    "addresses": [
      "Retro 10 10",
      "Retro 10 100"
    ],
    "page": 41
  },
  {
    "territorio": 41,
    "addresses": [
      "Retro 11 11",
      "Retro 11 111"
    ],
    "page": 42
  },
  {
    "territorio": 42,
    "addresses": [
      "Retro 12 12",
      "Retro 12 122"
    ],
    "page": 43
  },
  {
    "territorio": 43,
    "addresses": [
      "Retro 13 13",
      "Retro 13 130"
    ],
    "page": 44
  },
  {
    "territorio": 44,
    "addresses": [
      "Retro 14 14",
      "Retro 14 140"
    ],
    "page": 45
  },
  {
    "territorio": 45,
    "addresses": [
      "Retro 15 15",
      "Retro 15 150"
    ],
    "page": 46
  },
  {
    "territorio": 46,
    "addresses": [
      "Retro 16 16",
      "Retro 16 160"
    ],
    "page": 47
  },
  {
    "territorio": 47,
    "addresses": [
      "Retro 17 17",
      "Retro 17 170"
    ],
    "page": 48
  },
  {
    "territorio": 48,
    "addresses": [
      "Retro 18 18",
      "Retro 18 180"
    ],
    "page": 49
  },
  {
    "territorio": 49,
    "addresses": [
      "Retro 19 19",
      "Retro 19 190"
    ],
    "page": 50
  },
  {
    "territorio": 50,
    "addresses": [
      "Retro 20 20",
      "Retro 20 200"
    ],
    "page": 51
  },
  {
    "territorio": 51,
    "addresses": [
      "Retro 21 21",
      "Retro 21 210"
    ],
    "page": 52
  },
  {
    "territorio": 52,
    "addresses": [
      "Retro 22 22",
      "Retro 22 220"
    ],
    "page": 53
  },
  {
    "territorio": 53,
    "addresses": [
      "Retro 23 23",
      "Retro 23 230"
    ],
    "page": 54
  },
  {
    "territorio": 54,
    "addresses": [
      "Retro 24 24",
      "Retro 24 240"
    ],
    "page": 55
  },
  {
    "territorio": 55,
    "addresses": [
      "Retro 25 25",
      "Retro 25 250"
    ],
    "page": 56
  },
  {
    "territorio": 56,
    "addresses": [
      "Retro 26 26",
      "Retro 26 260"
    ],
    "page": 57
  },
  {
    "territorio": 57,
    "addresses": [
      "Retro 27 27",
      "Retro 27 270"
    ],
    "page": 58
  }
]; // ⚠️ reemplazar por JSON completo

// Lógica (igual a la que describí antes)
document.addEventListener('DOMContentLoaded', () => {
  const listEl = document.getElementById('territory-list');
  const search = document.getElementById('search');
  const home = document.getElementById('home');
  const detail = document.getElementById('territory-detail');
  const mapImage = document.getElementById('map-image');
  const detailTitle = document.getElementById('detail-title');
  const addressesList = document.getElementById('addresses-list');
  const backToList = document.getElementById('back-to-list');
  const sendEmailBtn = document.getElementById('send-email');
  const showMapImage = document.getElementById('show-map-image');
  const backFromImage = document.getElementById('back-from-image');

  let currentTerr = null;

  function renderList(data){
    listEl.innerHTML = '';
    data.forEach(t => {
      const li = document.createElement('li');
      const left = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'territory-name';
      title.textContent = `Territorio ${t.territorio}`;
      const sub = document.createElement('div');
      sub.className = 'territory-sub';
      sub.textContent = `${t.addresses.length} direcciones`;
      left.appendChild(title);
      left.appendChild(sub);
      const open = document.createElement('button');
      open.className = 'btn small';
      open.textContent = 'Ver';
      open.addEventListener('click', () => openTerritory(t));
      li.appendChild(left);
      li.appendChild(open);
      listEl.appendChild(li);
    });
  }

  function openTerritory(t){
    currentTerr = t;
    detailTitle.textContent = `Territorio ${t.territorio}`;
    addressesList.innerHTML = '';
    t.addresses.forEach(a => {
      const li = document.createElement('li');
      li.textContent = a;
      addressesList.appendChild(li);
    });
    home.classList.add('hidden');
    mapImage.classList.add('hidden');
    detail.classList.remove('hidden');
  }

  function backToHome(){
    detail.classList.add('hidden');
    mapImage.classList.add('hidden');
    home.classList.remove('hidden');
  }

  function showImage(){
    home.classList.add('hidden');
    detail.classList.add('hidden');
    mapImage.classList.remove('hidden');
  }

  backToList.addEventListener('click', backToHome);
  showMapImage.addEventListener('click', showImage);
  backFromImage.addEventListener('click', backToHome);

  sendEmailBtn.addEventListener('click', () => {
    if(!currentTerr) return;
    const to = encodeURIComponent('ariel.tercero@gmail.com');
    const subj = encodeURIComponent(`Nueva dirección No Visitar - Territorio ${currentTerr.territorio}`);
    const body = encodeURIComponent(`Hola Ariel,%0A%0AQuiero sugerir que se agregue la siguiente dirección al Territorio ${currentTerr.territorio}:%0A%0ADirección: %0ABarrio (opcional): %0AObservaciones:%0A%0ASaludos,`);
    const mailto = `mailto:${to}?subject=${subj}&body=${body}`;
    window.location.href = mailto;
  });

  search.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if(!q){ renderList(TERRITORIOS); return; }
    const filtered = TERRITORIOS.filter(t => {
      if(String(t.territorio).includes(q)) return true;
      return t.addresses.some(a => a.toLowerCase().includes(q));
    });
    renderList(filtered);
  });

  renderList(TERRITORIOS);
});
