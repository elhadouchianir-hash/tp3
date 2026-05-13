// Écouter la soumission du formulaire
document.getElementById('form-examen').addEventListener('submit', function(e) {

    // Empêcher le rechargement de la page
    e.preventDefault();

    // Lire les valeurs du formulaire
    const nom = document.getElementById('nom').value.trim();
    const duree = document.getElementById('duree').value;
    const description = document.getElementById('description').value.trim();
    const proprietaire = document.getElementById('proprietaire').value.trim();

    // Construire l'objet examen
    const examen = {
        nom: nom,
        duree: duree,
        description: description,
        proprietaire: proprietaire,
        questions: []
    };

    // Construire la clé de stockage basée sur le propriétaire
    const key = 'examens_' + proprietaire;

    // Lire les examens existants
    const examens = JSON.parse(localStorage.getItem(key)) || [];

    // Vérifier si l'examen existe déjà
    const existe = examens.find(e => e.nom.toLowerCase() === nom.toLowerCase());

    if (existe) {
        alert('Cet examen existe déjà !');
        return;
    }

    // Ajouter le nouvel examen
    examens.push(examen);

    // Sauvegarder dans localStorage
    localStorage.setItem(key, JSON.stringify(examens));

    alert('Examen ajouté avec succès !');

    // Réinitialiser le formulaire
    this.reset();
});