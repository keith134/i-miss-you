<?php
header('Content-Type: application/json');

// Your email configuration
$your_email = 'keithcharlespacatangdandan@gmail.com';
$your_name = 'Keith'; // Change this to your name

// Get the message from the form
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $message = isset($_POST['sheMessage']) ? trim($_POST['sheMessage']) : '';
    $her_name = isset($_POST['herName']) ? trim($_POST['herName']) : 'She';
    
    // Validate the message
    if (empty($message)) {
        echo json_encode(['success' => false, 'message' => 'Message cannot be empty']);
        exit;
    }
    
    if (strlen($message) > 5000) {
        echo json_encode(['success' => false, 'message' => 'Message is too long']);
        exit;
    }
    
    // Create the email subject and body
    $subject = "💕 She sent you a message!";
    
    $body = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; background-color: #f5f5f5; }
            .container { max-width: 600px; margin: 0 auto; background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(255, 107, 157, 0.2); }
            .header { color: #ff6b9d; text-align: center; font-size: 24px; margin-bottom: 20px; }
            .message-box { background-color: #fff3f7; border-left: 5px solid #ff6b9d; padding: 20px; margin: 20px 0; }
            .footer { text-align: center; color: #999; font-size: 12px; margin-top: 30px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>💕 Message from {$her_name}</div>
            <div class='message-box'>
                <p>{$message}</p>
            </div>
            <p>Received on: " . date('F j, Y \a\t g:i A') . "</p>
            <div class='footer'>
                <p>This message was sent from your love website ❤️</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    // Set up email headers
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type: text/html; charset=UTF-8" . "\r\n";
    $headers .= "From: Your Love Website <noreply@lovemessage.local>" . "\r\n";
    
    // Send the email
    if (mail($your_email, $subject, $body, $headers)) {
        echo json_encode(['success' => true, 'message' => '💕 Message sent! Check your email!']);
    } else {
        // If mail() fails, provide instructions
        echo json_encode([
            'success' => false, 
            'message' => 'Email setup needed. See instructions below.'
        ]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
}
?>
