// --- LOGIQUE DE NAVIGATION DES COLLECTIONS (Onglets) ---
function openCollection(collectionId) {
    // Cache tous les contenus
    const contents = document.querySelectorAll('.collection-content');
    contents.forEach(content => content.classList.add('hidden-content'));

    // Désactive tous les boutons
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => button.classList.remove('active'));

    // Affiche le contenu sélectionné
    document.getElementById(collectionId).classList.remove('hidden-content');

    // Active le bouton cliqué (on trouve le bouton par l'ID de la collection)
    const activeBtn = document.querySelector(`.tab-button[onclick*="${collectionId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// Initialisation de l'onglet par défaut (au chargement de la page)
document.addEventListener('DOMContentLoaded', () => {
    openCollection('automne'); // Affiche la première collection par défaut
});


// --- LOGIQUE DE RÉSERVATION EN 2 ÉTAPES ---
function goToStep(stepNumber) {
    const step1 = document.querySelector('.step-1');
    const step2 = document.querySelector('.step-2');
    
    if (stepNumber === 1) {
        step1.classList.remove('hidden');
        step2.classList.add('hidden');
    } else if (stepNumber === 2) {
        // Validation stricte des champs de l'étape 1 (Date, Convives)
        const dateInput = document.getElementById('date');
        const guestsInput = document.getElementById('guests');

        if (dateInput.value && guestsInput.value) {
            step1.classList.add('hidden');
            step2.classList.remove('hidden');
        } else {
            alert('Veuillez s.v.p. remplir la date et le nombre de convives pour continuer.');
        }
    }
}

// Gestion de l'envoi du formulaire via Formspree
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reservationForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    const formSteps = document.querySelectorAll('.form-step');

    form.addEventListener('submit', async (event) => {
        event.preventDefault(); 
        const submitButton = document.getElementById('submitButton');
        
        submitButton.disabled = true;
        submitButton.textContent = 'Requête en cours...';

        const formData = new FormData(form);
        
        try {
            // Envoi à Formspree
            const response = await fetch(form.action, {
                method: form.method,
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            // Affichage du message de confirmation
            if (response.ok) {
                formSteps.forEach(step => step.classList.add('hidden'));

                confirmationMessage.innerHTML = 
                    "**✅ DEMANDE REÇUE !**<br><br>" +
                    "Votre requête a été transmise à notre Maître d'Hôtel. " +
                    "Vous recevrez un **E-MAIL DE CONFIRMATION FINALE** avec tous les détails sous 12 heures.";
                confirmationMessage.classList.remove('hidden');
                
                form.reset();
            } else {
                // Gestion des erreurs
                confirmationMessage.textContent = "❌ Erreur de transmission. Veuillez nous contacter directement au téléphone indiqué.";
                confirmationMessage.classList.remove('hidden');
                submitButton.disabled = false;
                submitButton.textContent = 'Envoyer la Demande';
            }
        } catch (error) {
            confirmationMessage.textContent = "❌ Erreur réseau. Veuillez réessayer.";
            confirmationMessage.classList.remove('hidden');
            submitButton.disabled = false;
            submitButton.textContent = 'Envoyer la Demande';
        }
    });
});