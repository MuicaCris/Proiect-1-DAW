document.addEventListener('DOMContentLoaded', function() {
    var container = document.getElementById('container-tabel');
    if (container) {
        genereazaTabelServicii();
    }
});

function genereazaTabelServicii() {
    var servicii = [
        { tip: "Dezvoltare Frontend", nivel: "Senior", tarif: "45 EUR/ora" },
        { tip: "Dezvoltare Backend", nivel: "Senior", tarif: "50 EUR/ora" },
        { tip: "Testare Manuala (QA)", nivel: "Mid", tarif: "25 EUR/ora" },
        { tip: "Project Management", nivel: "Senior", tarif: "55 EUR/ora" },
        { tip: "DevOps & Cloud", nivel: "Expert", tarif: "70 EUR/ora" }
    ];

    var table = document.createElement('table');
    table.style.width = "100%";

    var thead = document.createElement('thead');
    thead.innerHTML = "<tr><th>Tip Serviciu</th><th>Nivel Experienta</th><th>Tarif Standard</th></tr>";
    table.appendChild(thead);

    var tbody = document.createElement('tbody');
    
    for (var i = 0; i < servicii.length; i++) {
        var row = document.createElement('tr');
        row.innerHTML = "<td>" + servicii[i].tip + "</td>" +
                        "<td>" + servicii[i].nivel + "</td>" +
                        "<td>" + servicii[i].tarif + "</td>";
        tbody.appendChild(row);
    }
    
    table.appendChild(tbody);
    container.appendChild(table);
}

function calculeazaCost() {
    var ore = document.getElementById('nr-ore').value;
    var tarifOrar = document.getElementById('tip-specialist').value;
    
    if (ore < 1) {
        alert("Te rugam sa introduci minim o ora.");
        return;
    }

    var total = ore * tarifOrar;
    
    document.getElementById('rezultat').innerText = total;
}