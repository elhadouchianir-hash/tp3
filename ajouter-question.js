// Ajouter des propositions dynamiquement
document.getElementById('add-proposition').addEventListener('click', () => {

    // Créer un conteneur div
    const div = document.createElement('div');

    // Créer la checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // Créer le champ texte
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Entrer une proposition';

    // Ajouter checkbox et input dans le div
    div.appendChild(checkbox);
    div.appendChild(input);

    // Ajouter le div dans la zone propositions
    document.getElementById('propositions').appendChild(div);
});


// Ajouter la question dans l'examen
document.getElementById('form-question').addEventListener('submit', function(e) {

    e.preventDefault();

    // Lire les valeurs du formulaire
    const proprietaire = document.getElementById('proprietaire').value.trim();
    const nomExamen = document.getElementById('nom-examen').value.trim();
    const enonce = document.getElementById('enonce').value.trim();
    const duree = document.getElementById('duree').value;
    const points = document.getElementById('points').value;

    // Collecter les propositions
    const propositions = [];

    document.querySelectorAll('#propositions div').forEach(div => {

        const checkbox = div.querySelector('input[type="checkbox"]');
        const input = div.querySelector('input[type="text"]');

        if (input.value.trim() !== '') {
            propositions.push({
                texte: input.value.trim(),
                correcte: checkbox.checked
            });
        }
    });

    // Récupérer les examens depuis localStorage
    const key = 'examens_' + proprietaire;

    const exams = JSON.parse(localStorage.getItem(key)) || [];

    // Trouver l'examen
    const exam = exams.find(
        e => e.nom.toLowerCase() === nomExamen.toLowerCase()
    );

    // Vérifier si examen existe
    if (!exam) {
        alert('Examen introuvable');
        return;
    }

    // Construire la question
    const question = {
        enonce: enonce,
        duree: duree,
        points: points,
        propositions: propositions
    };

    // Ajouter la question
    exam.questions.push(question);

    // Sauvegarder
    localStorage.setItem(key, JSON.stringify(exams));

    alert('Question ajoutée avec succès !');

    // Réinitialiser le formulaire
    this.reset();

    // Vider les propositions
    document.getElementById('propositions').innerHTML = '';
});