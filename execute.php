<?php

require_once('DatabaseConnect.php');
require_once('FormCheck.php');

try {
    $db = new DatabaseConnect("MySQL-8.0", "root", "", "testov");
    $formCheck = new FormCheck($db);

    $email = $_POST["email"] ?? '';
    $telephone = $_POST["telephone"] ?? '';
    $name = $_POST["name"] ?? '';


    if ($formCheck->checkForm($name, $email, $telephone)) {
        echo json_encode([
            'success' => true,
            'message' => 'Данные успешно сохранены'
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'errors' => $formCheck->getErrors()
        ], JSON_UNESCAPED_UNICODE);
    }

    $db->closeConnection();
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'errors' => ['Ошибка сервера: ' . $e->getMessage()]
    ], JSON_UNESCAPED_UNICODE);
}