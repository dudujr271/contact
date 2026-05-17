const prenom = document.getElementById("prenom");
const nom = document.querySelector("#nom");
const tel = document.getElementById("tel");
const btn = document.getElementById("btn-add");
const tbody = document.getElementById("liste_contact");
const indice_modifier = document.getElementById("indice");
const recherche = document.getElementById("recherche");
const btn_precedent = document.getElementById("btn-precedent");
const btn_suivant = document.getElementById("btn-suivant");
const info_page = document.getElementById("info-page");

let tab_contact = [];
let page_courante = 1;
const contacts_par_page = 5;
btn.onclick = function () {
  if (prenom.value.trim() == "" || nom.value.trim() == "" || tel.value.trim() == "") {
    alert("Tous les champs sont obligatoires");
  } else {
    let c = {
      prenom: prenom.value.trim(),
      nom: nom.value.trim(),
      tel: tel.value.trim(),
    };
    if (indice_modifier.value == "") {
      tab_contact.push(c);
      page_courante = Math.ceil(tab_contact.length / contacts_par_page);
    } else {
      tab_contact[indice_modifier.value] = c;
      btn.innerText = "Ajouter";
      indice_modifier.value = "";
      btn.classList.remove("btn-warning");
      btn.classList.add("btn-success");
    }
    prenom.value = "";
    nom.value = "";
    tel.value = "";
    remplir_table();
  }
};

recherche.oninput = function () {
  page_courante = 1;
  remplir_table();
};

function get_contacts_filtres() {
  const texte = recherche.value.trim().toLowerCase();
  if (texte === "") return tab_contact;
  return tab_contact.filter(
    (c) =>
      c.prenom.toLowerCase().includes(texte) ||
      c.nom.toLowerCase().includes(texte) ||
      c.tel.includes(texte)
  );
}

function remplir_table() {
  const contacts_filtres = get_contacts_filtres();
  const total_pages = Math.ceil(contacts_filtres.length / contacts_par_page) || 1;

  if (page_courante > total_pages) page_courante = total_pages;

  const debut = (page_courante - 1) * contacts_par_page;
  const fin = debut + contacts_par_page;
  const contacts_page = contacts_filtres.slice(debut, fin);

  tbody.innerHTML = "";

  if (contacts_filtres.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Aucun contact trouvé.</td></tr>`;
  } else {
    contacts_page.forEach((contact, i) => {
      const indice_reel = tab_contact.indexOf(contact);
      tbody.innerHTML += `<tr>
        <td>${debut + i + 1}</td>
        <td>${contact.prenom}</td>
        <td>${contact.nom}</td>
        <td>${contact.tel}</td>
        <td>
          <button class="btn btn-sm btn-outline-warning" onclick="modifier_contact(${indice_reel})">✏️</button>
          <button class="btn btn-sm btn-outline-danger" onclick="supprimer_contact(${indice_reel})">❌</button>
        </td>
      </tr>`;
    });
  }

  info_page.textContent = `Page ${page_courante} / ${total_pages}`;
  btn_precedent.disabled = page_courante === 1;
  btn_suivant.disabled = page_courante === total_pages;
}
btn_precedent.onclick = function () {
  if (page_courante > 1) {
    page_courante--;
    remplir_table();
  }
};

btn_suivant.onclick = function () {
  const total_pages = Math.ceil(get_contacts_filtres().length / contacts_par_page) || 1;
  if (page_courante <= total_pages) {
    page_courante++;
    remplir_table();
  }
};
function supprimer_contact(position) {
  if (confirm("Voulez-vous supprimer ce contact ?")) {
    tab_contact.splice(position, 1);
    const total_pages = Math.ceil(get_contacts_filtres().length / contacts_par_page) || 1;
    if (page_courante > total_pages) page_courante = total_pages;
    remplir_table();
  }
}
function modifier_contact(position) {
  indice_modifier.value = position;
  prenom.value = tab_contact[position].prenom;
  nom.value = tab_contact[position].nom;
  tel.value = tab_contact[position].tel;
  btn.innerText = "Mettre à jour";
  btn.classList.remove("btn-success");
  btn.classList.add("btn-warning");
}
