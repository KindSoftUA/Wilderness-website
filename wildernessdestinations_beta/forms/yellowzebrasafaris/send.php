<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

  // Получаем все поля из POST и экранируем
  $firstName = htmlspecialchars(trim($_POST['firstName'] ?? ''));
  $lastName = htmlspecialchars(trim($_POST['lastName'] ?? ''));
  $email = htmlspecialchars(trim($_POST['email'] ?? ''));
  $phone = htmlspecialchars(trim($_POST['phone'] ?? ''));
  $country = htmlspecialchars(trim($_POST['country'] ?? ''));
  $hearAbout = htmlspecialchars(trim($_POST['hearAbout'] ?? ''));
  $additionalInfo = htmlspecialchars(trim($_POST['additionalInfo'] ?? ''));

  // Ответы квиза (добавьте сюда все поля, которые отправляете с формы)
  $travelDestination = htmlspecialchars(trim($_POST['travelDestination'] ?? ''));
  $safariType = htmlspecialchars(trim($_POST['safariType'] ?? ''));
  $travelTime = htmlspecialchars(trim($_POST['travelTime'] ?? ''));
  $travelMonth = htmlspecialchars(trim($_POST['travelMonth'] ?? ''));
  $travelWith = htmlspecialchars(trim($_POST['travelWith'] ?? ''));
  $numAdults = htmlspecialchars(trim($_POST['numAdults'] ?? ''));
  $numChildren = htmlspecialchars(trim($_POST['numChildren'] ?? ''));
  $childrenAges = $_POST['childrenAges'] ?? []; // массив
  $budget = htmlspecialchars(trim($_POST['budget'] ?? ''));
  $newsletter = isset($_POST['newsletter']) ? 'Yes' : 'No';

  // Формируем тело письма
  $message = "New Travel Quiz Submission:\n\n";
  $message .= "First Name: $firstName\n";
  $message .= "Last Name: $lastName\n";
  $message .= "Email: $email\n";
  $message .= "Phone: $phone\n";
  $message .= "Country: $country\n";
  $message .= "Heard About Us: $hearAbout\n\n";

  $message .= "Travel Destination: $travelDestination\n";
  $message .= "Safari Type: $safariType\n";
  $message .= "Travel Time: $travelTime\n";
  $message .= "Travel Month(s): $travelMonth\n";
  $message .= "Travelling With: $travelWith\n";
  $message .= "Number of Adults: $numAdults\n";
  $message .= "Number of Children: $numChildren\n";

  if (!empty($childrenAges) && is_array($childrenAges)) {
    $message .= "Children Ages: " . implode(", ", array_map('htmlspecialchars', $childrenAges)) . "\n";
  } else {
    $message .= "Children Ages: None\n";
  }

  $message .= "Budget: $budget\n";
  $message .= "Newsletter Subscription: $newsletter\n\n";

  $message .= "Additional Info:\n$additionalInfo\n";

//  $to = "client@example.com";  // Ваш email клиента
  $to = "pavandeep.brar11@gmail.com"
  $subject = "New Travel Quiz Submission from $firstName $lastName";

  $headers = "From: no-reply@yourdomain.com\r\n";
  $headers .= "Reply-To: $email\r\n";
  $headers .= "Content-Type: text/plain; charset=utf-8\r\n";

  if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["status" => "success", "message" => "Form sent!"]);
  } else {
    echo json_encode(["status" => "error", "message" => "Failed to send form."]);
  }

} else {
  http_response_code(405);
  echo json_encode(["status" => "error", "message" => "Method Not Allowed"]);
}
?>
