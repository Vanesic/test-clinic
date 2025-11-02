<?php

require_once('FormCheck.php');

class DatabaseConnect
{
    private $conn;
    private $errors = [];

    /**
     * Method __construct
     *
     * @param $servername
     * @param $username
     * @param $password 
     * @param $dbname
     *
     * @return void
     */
    public function __construct($servername, $username, $password, $dbname)
    {
        try {
            $this->conn = new mysqli($servername, $username, $password, $dbname);
            if ($this->conn->connect_error) {
                throw new Exception("Connection failed: " . $this->conn->connect_error);
            }
        } catch (Exception $e) {
            throw new Exception("Ошибка подключения к бд");
        }
    }

    /**
     * Метод checkExistingUser
     *
     * @param $name
     * @param $email 
     * @param $telephone 
     *
     * @return void
     */
    public function checkExistingUser($name, $email, $telephone)
    {
        try {
            $sql = "SELECT id FROM users WHERE name = ? and email = ? and phone = ?";
            $stmt = $this->conn->prepare($sql);
            $stmt->bind_param("sss", $name, $email, $telephone);
            $stmt->execute();
            $result = $stmt->get_result();
            return $result->num_rows;
        } catch (Exception $e) {
            $this->errors[] = "Ошибка при проверке пользователя:";
            return false;
        }
    }

    /**
     * Method insertUser
     *
     * @param $name 
     * @param $email
     * @param $telephone
     *
     * @return bool
     */
    public function insertUser($name, $email, $telephone)
    {
        try {
            $stmt = $this->conn->prepare("INSERT INTO users (name, email, phone) VALUES (?, ?, ?)");
            $stmt->bind_param("sss", $name, $email, $telephone);

            if ($stmt->execute()) {
                return true;
            } else {
                $this->errors[] = "Ошибка бд";
                return false;
            }
        } catch (Exception $e) {
            $this->errors[] = "Ошибка при сохранении пользователя";
            return false;
        }
    }

    /**
     * Метод getErrors (Инкапсуляция)
     *
     * @return array
     */
    public function getErrors()
    {
        return $this->errors;
    }

    /**
     * Метод closeConnection
     *
     * @return void
     */
    public function closeConnection()
    {
        if ($this->conn) {
            $this->conn->close();
        }
    }
}