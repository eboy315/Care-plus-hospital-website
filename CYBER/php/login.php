<?php
session_start();

$conn = new mysqli("localhost", "root", "", "web3x");

if ($conn->connect_error) {
    die("Database connection failed.");
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $email = $_POST["email"];
    $password = $_POST["password"];

    $sql = "SELECT * FROM users WHERE email='$email'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {

        $user = $result->fetch_assoc();

        if (password_verify($password, $user["password"])) {

            $_SESSION["user"] = $user["fullname"];

            header("Location: dashboard.php");
            exit();

        } else {

            echo "<script>alert('Wrong Password');window.location='login.html';</script>";

        }

    } else {

        echo "<script>alert('User not found');window.location='login.html';</script>";

    }

}

$conn->close();
?>