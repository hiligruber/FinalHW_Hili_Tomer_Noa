<?php
/**
 * submit_collab.php
 * Handles collaboration request form submission
 * Saves to collaborations table in database
 */

header('Content-Type: application/json');

// Database connection
$servername = "localhost";
$username = "grooberhi_Foodie";
$password = "TomerHiliNoa";
$dbname = "grooberhi_FoodieFriends";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed: ' . $conn->connect_error
    ]);
    exit();
}

// Set charset for Hebrew support
$conn->set_charset("utf8");

// Check if POST request
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Get form data
    $full_name = $_POST['full_name'] ?? '';
    $email = $_POST['email'] ?? '';
    $request_type = $_POST['request_type'] ?? '';  // 'influencer' or 'business'
    $description = $_POST['description'] ?? '';
    
    // Get type-specific fields
    $followers = $_POST['followers'] ?? '';
    $instagram = $_POST['instagram'] ?? '';
    $business_name = $_POST['business_name'] ?? '';
    $location = $_POST['location'] ?? '';
    
    // Basic validation
    if (empty($full_name) || empty($email) || empty($request_type) || empty($description)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please fill in all required fields'
        ]);
        exit();
    }
    
    // Validate email format
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please enter a valid email address'
        ]);
        exit();
    }
    
    // Validate request type
    if (!in_array($request_type, ['influencer', 'business'])) {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid request type'
        ]);
        exit();
    }
    
    // Insert into database (matches table structure without submitted_at)
    $sql = "INSERT INTO collaborations (full_name, email, request_type, followers, instagram, business_name, location, description)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    
    // Check if prepare succeeded
    if (!$stmt) {
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $conn->error
        ]);
        exit();
    }
    
    $stmt->bind_param("ssssssss",
        $full_name,
        $email,
        $request_type,
        $followers,
        $instagram,
        $business_name,
        $location,
        $description
    );
    
    if ($stmt->execute()) {
        $collab_id = $conn->insert_id;
        echo json_encode([
            'success' => true,
            'message' => 'Request submitted successfully!',
            'collab_id' => $collab_id
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Error submitting request: ' . $stmt->error
        ]);
    }
    
    $stmt->close();
}

$conn->close();
?>
