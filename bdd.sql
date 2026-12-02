CREATE DATABASE camping_premium;

USE camping_premium;

CREATE TABLE utilisateurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    telephone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'client',
    double_auth_active BOOLEAN DEFAULT FALSE,
    date_inscription DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE hebergements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(150) NOT NULL,
    type VARCHAR(50) NOT NULL,
    description TEXT,
    capacite_max INT NOT NULL,
    prix_nuit_base DECIMAL(10, 2) NOT NULL,
    statut VARCHAR(30) DEFAULT 'disponible'
);

CREATE TABLE medias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hebergement_id INT NULL,
    titre VARCHAR(150),
    url_fichier VARCHAR(255) NOT NULL,
    type_media VARCHAR(20) NOT NULL,
    categorie VARCHAR(50) NOT NULL,
    FOREIGN KEY (hebergement_id) REFERENCES hebergements(id) ON DELETE SET NULL
);

CREATE TABLE tarifs_saisons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hebergement_id INT NOT NULL,
    nom_saison VARCHAR(100) NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE NOT NULL,
    prix_nuit DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (hebergement_id) REFERENCES hebergements(id) ON DELETE CASCADE
);

CREATE TABLE codes_promo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    reduction_pourcentage INT NOT NULL,
    date_fin_validite DATE NOT NULL,
    actif BOOLEAN DEFAULT TRUE
);

CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    hebergement_id INT NOT NULL,
    code_promo_id INT NULL,
    date_arrivee DATE NOT NULL,
    date_depart DATE NOT NULL,
    nombre_personnes INT NOT NULL,
    prix_total DECIMAL(10, 2) NOT NULL,
    statut VARCHAR(30) DEFAULT 'en_attente',
    date_reservation DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id),
    FOREIGN KEY (hebergement_id) REFERENCES hebergements(id),
    FOREIGN KEY (code_promo_id) REFERENCES codes_promo(id) ON DELETE SET NULL
);

CREATE TABLE options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prix DECIMAL(10, 2) NOT NULL,
    type_tarif VARCHAR(20) DEFAULT 'forfait'
);

CREATE TABLE reservation_options (
    reservation_id INT NOT NULL,
    option_id INT NOT NULL,
    quantite INT DEFAULT 1,
    PRIMARY KEY (reservation_id, option_id),
    FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE CASCADE,
    FOREIGN KEY (option_id) REFERENCES options(id) ON DELETE CASCADE
);

CREATE TABLE paiements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reservation_id INT NOT NULL,
    montant DECIMAL(10, 2) NOT NULL,
    methode VARCHAR(50) NOT NULL,
    statut VARCHAR(30) NOT NULL,
    reference_transaction VARCHAR(150),
    date_paiement DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reservation_id) REFERENCES reservations(id)
);

CREATE TABLE stocks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom_article VARCHAR(150) NOT NULL,
    categorie VARCHAR(50),
    quantite_actuelle INT NOT NULL DEFAULT 0,
    seuil_alerte INT NOT NULL DEFAULT 5
);

CREATE TABLE planning_employes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    date_travail DATE NOT NULL,
    heure_debut TIME NOT NULL,
    heure_fin TIME NOT NULL,
    poste VARCHAR(100) NOT NULL,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE
);

CREATE TABLE avis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    note INT NOT NULL,
    commentaire TEXT,
    valide_par_admin BOOLEAN DEFAULT FALSE,
    date_avis DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE
);

CREATE TABLE articles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(200) NOT NULL,
    contenu TEXT NOT NULL,
    image_url VARCHAR(255),
    categorie VARCHAR(30) NOT NULL,
    date_publication DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tickets_support (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    sujet VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    statut VARCHAR(30) DEFAULT 'ouvert',
    date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE
);