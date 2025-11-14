<?php
header("Access-Control-Allow-Origin: *"); // Permettre les requêtes de votre page HTML
header("Content-Type: application/json");

// 1. Récupérer les données envoyées par JavaScript
$json_data = file_get_contents('php://input');
$data = json_decode($json_data);

// Vérification basique des données
if (empty($data->Nom) || empty($data->Email)) {
    http_response_code(400); // Bad Request
    echo json_encode(['success' => false, 'message' => 'Données manquantes.']);
    exit;
}

// 2. Préparer l'email
$to = $data->recipientEmail; // L'email de destination que vous avez défini dans le JS
$subject = "Nouvelle Réservation - Atlantic Peenc";
$client_email = filter_var($data->Email, FILTER_SANITIZE_EMAIL);

$message = "Vous avez reçu une nouvelle demande de réservation :\n\n";
$message .= "Nom et Prénom: " . $data->Nom . "\n";
$message .= "Email: " . $client_email . "\n";
$message .= "Date: " . $data->Date . "\n";
$message .= "Heure: " . $data->Heure . "\n";
$message .= "Nombre de personnes: " . $data->Personnes . "\n";

$headers = 'From: reservations@votre-domaine.com' . "\r\n" . // À remplacer
           'Reply-To: ' . $client_email . "\r\n" .
           'X-Mailer: PHP/' . phpversion();

// 3. Envoyer l'email
if (mail($to, $subject, $message, $headers)) {
    http_response_code(200); // OK
    echo json_encode(['success' => true, 'message' => 'Réservation envoyée!']);
} else {
    http_response_code(500); // Internal Server Error
    echo json_encode(['success' => false, 'message' => 'Erreur lors de l\'envoi de l\'email.']);
}
?>