<?php
// send.php

header('Content-Type: application/json');

// Настройте здесь email получателя
$recipientEmail = "your-email@example.com"; // <-- поменяйте на нужный email

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Only POST requests allowed']);
    exit;
}

// Получаем JSON из тела запроса
$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['status' => 'error', 'message' => 'Invalid JSON input']);
    exit;
}

// Проверка обязательных полей контакта
$requiredFields = ['firstName', 'lastName', 'email'];
foreach ($requiredFields as $field) {
    if (empty($data[$field])) {
        http_response_code(400);
        echo json_encode(['status' => 'error', 'message' => "Field '$field' is required"]);
        exit;
    }
}

// Формируем тему письма
$subject = "Новая заявка с квиза Jacada Travel";

// Формируем тело письма с результатами квиза
$message = "Поступила новая заявка с квиза Jacada Travel:\n\n";
$message .= "Контактные данные:\n";
$message .= "Имя: " . htmlspecialchars($data['firstName']) . "\n";
$message .= "Фамилия: " . htmlspecialchars($data['lastName']) . "\n";
$message .= "Email: " . htmlspecialchars($data['email']) . "\n";
$message .= "Телефон: " . htmlspecialchars($data['phone'] ?? 'Не указан') . "\n\n";

if (!empty($data['quizResults']) && is_array($data['quizResults'])) {
    $message .= "Ответы на вопросы квиза:\n";
    foreach ($data['quizResults'] as $question => $answer) {
        if (is_array($answer)) {
            $answer = implode(', ', $answer);
        }
        $message .= ucfirst($question) . ": " . htmlspecialchars($answer) . "\n";
    }
} else {
    $message .= "Результаты квиза не предоставлены.\n";
}

// Заголовки для письма
$headers = "From: noreply@" . $_SERVER['SERVER_NAME'] . "\r\n";
$headers .= "Content-Type: text/plain; charset=utf-8\r\n";

// Отправка письма
if (mail($recipientEmail, $subject, $message, $headers)) {
    echo json_encode(['status' => 'success', 'message' => 'Заявка успешно отправлена']);
} else {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Ошибка при отправке письма']);
}
