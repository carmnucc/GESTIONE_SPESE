/**
 * @file Gestore Spese Personali
 * @description Applicazione CLI per il monitoraggio delle uscite finanziarie.
 */

const input = require("prompt-sync")();

/**
 * Aggiunge una nuova spesa all'array fornito.
 * @param {Array<string>} arr - L'array contenente le stringhe delle spese.
 */
function aggiungiSpesa(arr) {
    const descrizione = input("Descrizione: ");
    const importo = parseFloat(input("Importo: "));
    if (isNaN(importo)) {
        console.log("Importo non valido!");
        return;
    }
    const categoria = input("Categoria: ");
    const data = input("Data (YYYY-MM-DD): ");
    arr.push(`${descrizione}-${importo}-${categoria}-${data}`);
}

/**
 * Visualizza l'elenco completo delle spese registrate.
 * @param {Array<string>} arr - L'array delle spese.
 */
function elencoSpese(arr) {
    console.log("\n--- ELENCO SPESE ---");
    if (arr.length === 0) {
        console.log("Nessuna spesa presente");
        return;
    }
    arr.forEach((x, i) => {
        const p = x.split("-");
        console.log(`${i + 1}) ${p[0]} | €${p[1]} | ${p[2]} | ${p[3]}`);
    });
}

/**
 * Permette di eliminare una spesa tramite il suo indice numerico.
 * @param {Array<string>} arr - L'array delle spese.
 */
function eliminaSpesa(arr) {
    elencoSpese(arr);
    const index = input("Numero spesa da eliminare: ");
    if (index > 0 && index <= arr.length) {
        arr.splice(index - 1, 1);
        console.log("Spesa eliminata!");
    } else {
        console.log("Indice non valido!");
    }
}

/**
 * Modifica i dettagli (importo o categoria) di una spesa esistente.
 * @param {Array<string>} arr - L'array delle spese.
 */
function modificaSpesa(arr) {
    elencoSpese(arr);
    const index = input("Numero spesa da modificare: ");
    if (index > 0 && index <= arr.length) {
        const parti = arr[index - 1].split("-");
        const nuovoImporto = input("Nuovo importo (lascia vuoto per non modificare): ");
        if (nuovoImporto !== "") {
            if (isNaN(parseFloat(nuovoImporto))) {
                console.log("Importo non valido!");
                return;
            }
            parti[1] = nuovoImporto;
        }
        const nuovaCategoria = input("Nuova categoria (lascia vuoto per non modificare): ");
        if (nuovaCategoria !== "") {
            parti[2] = nuovaCategoria;
        }
        arr[index - 1] = parti.join("-");
        console.log("Spesa modificata!");
    } else {
        console.log("Indice non valido!");
    }
}

/**
 * Calcola e stampa la somma totale di tutte le spese.
 * @param {Array<string>} arr - L'array delle spese.
 */
function totaleSpese(arr) {
    let sum = 0;
    arr.forEach(x => {
        sum += parseFloat(x.split("-")[1]);
    });
    console.log("\nTotale spese: €" + sum);
}

/**
 * Raggruppa le spese per categoria e ne mostra i totali parziali.
 * @param {Array<string>} arr - L'array delle spese.
 */
function totalePerCategoria(arr) {
    const categorie = {};
    arr.forEach(x => {
        const p = x.split("-");
        const cat = p[2];
        const imp = parseFloat(p[1]);
        if (!categorie[cat]) categorie[cat] = 0;
        categorie[cat] += imp;
    });
    console.log("\nTotale per categoria:");
    console.log(categorie);
}

/**
 * Filtra le spese per un determinato mese e anno.
 * @param {Array<string>} arr - L'array delle spese.
 */
function reportMensile(arr) {
    const mese = parseInt(input("Mese (1-12): ")) - 1;
    const anno = parseInt(input("Anno: "));
    const risultato = arr.filter(x => {
        const data = new Date(x.split("-")[3]);
        return data.getMonth() === mese && data.getFullYear() === anno;
    });
    console.log("\n--- REPORT MENSILE ---");
    if (risultato.length === 0) {
        console.log("Nessuna spesa trovata");
    } else {
        risultato.forEach(x => console.log(x));
    }
}

/**
 * Trova e visualizza la spesa con l'importo più elevato.
 * @param {Array<string>} arr - L'array delle spese.
 */
function spesaMaggiore(arr) {
    if (arr.length === 0) {
        console.log("Nessuna spesa");
        return;
    }
    let max = arr[0];
    arr.forEach(x => {
        if (parseFloat(x.split("-")[1]) > parseFloat(max.split("-")[1])) {
            max = x;
        }
    });
    const p = max.split("-");
    console.log("\nSpesa maggiore:");
    console.log(`${p[0]} | €${p[1]} | ${p[2]} | ${p[3]}`);
}

/**
 * Funzione principale che gestisce il ciclo di vita dell'applicazione.
 */
function menu() {
    const spese = [];
    let scelta;
    do {
        console.log("\n--- MENU ---");
        console.log("1. Aggiungi");
        console.log("2. Elenco");
        console.log("3. Modifica");
        console.log("4. Elimina");
        console.log("5. Totale");
        console.log("6. Per categoria");
        console.log("7. Report mensile");
        console.log("8. Spesa maggiore");
        console.log("0. Esci");
        scelta = input("Scelta: ");
        switch (scelta) {
            case "1": aggiungiSpesa(spese); break;
            case "2": elencoSpese(spese); break;
            case "3": modificaSpesa(spese); break;
            case "4": eliminaSpesa(spese); break;
            case "5": totaleSpese(spese); break;
            case "6": totalePerCategoria(spese); break;
            case "7": reportMensile(spese); break;
            case "8": spesaMaggiore(spese); break;
        }
    } while (scelta != "0");
}

menu();