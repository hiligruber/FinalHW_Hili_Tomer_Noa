<?php
/**
 * submit_post.php
 * Handles new post/recommendation form submission
 * Saves to posts table in database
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
    $restaurant_name = $_POST['restaurant_name'] ?? '';
    $city = $_POST['city'] ?? '';
    $review = $_POST['review'] ?? '';
    $rating = $_POST['rating'] ?? '';
    $price_range = $_POST['price_range'] ?? '';
    $feature_tag = $_POST['tags'] ?? '';  // Form uses 'tags', table uses 'feature_tag'
    $image_path = '';
    
    // Basic validation
    if (empty($restaurant_name) || empty($city) || empty($review)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please fill in all required fields'
        ]);
        exit();
    }
    
    // Handle image upload
    if (isset($_FILES['post_image']) && $_FILES['post_image']['error'] == 0) {
        $allowed = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
        $filename = $_FILES['post_image']['name'];
        $ext = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        
        if (in_array($ext, $allowed)) {
            // Check size - max 5MB
            if ($_FILES['post_image']['size'] <= 5 * 1024 * 1024) {
                $new_filename = 'post_' . time() . '_' . uniqid() . '.' . $ext;
                $upload_path = 'uploads/posts/' . $new_filename;
                
                // Create folder if not exists
                if (!is_dir('uploads/posts')) {
                    mkdir('uploads/posts', 0755, true);
                }
                
                if (move_uploaded_file($_FILES['post_image']['tmp_name'], $upload_path)) {
                    $image_path = $upload_path;
                }
            } else {
                echo json_encode([
                    'success' => false,
                    'message' => 'Image too large. Maximum 5MB'
                ]);
                exit();
            }
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'File type not supported. Please upload JPG, PNG, GIF or WEBP'
            ]);
            exit();
        }
    }
    
    // Insert into database (matches table structure without submitted_at)
    $sql = "INSERT INTO posts (restaurant_name, city, review, rating, price_range, feature_tag, image_path)
            VALUES (?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    
    // Check if prepare succeeded
    if (!$stmt) {
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $conn->error
        ]);
        exit();
    }
    
    $stmt->bind_param("sssssss",
        $restaurant_name,
        $city,
        $review,
        $rating,
        $price_range,
        $feature_tag,
        $image_path
    );
    
    if ($stmt->execute()) {
        $post_id = $conn->insert_id;
        echo json_encode([
            'success' => true,
            'message' => 'Post published successfully!',
            'post_id' => $post_id
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Error publishing post: ' . $stmt->error
        ]);
    }
    
    $stmt->close();
}

$conn->close();
?>
