<?php


class FormCheck
{
    private $errors = [];
    private $db;

    /**
     * Метод __construct
     *
     * @param DatabaseConnect $db [explicite description]
     *
     * @return void
     */
    public function __construct(DatabaseConnect $db)
    {
        $this->db = $db;
    }

    /**
     * Метод validateEmail
     *
     * @param $email 
     *
     * @return bool
     */
    public function validateEmail($email): bool
    {
        $pattern = "/^[_a-z0-9-]+(\.[_a-z0-9-]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,})$/i";
        if (!preg_match($pattern, $email)) {
            $this->errors[] = "Неверный формат почты";
            return false;
        }
        return true;
    }

    /**
     * Метод validatePhone
     *
     * @param $telephone 
     *
     * @return bool
     */
    public function validatePhone($telephone): bool
    {
        $pattern = '/^\s?(\+\s?7|8)([- ()]*\d){10}$/';
        if (!preg_match($pattern, $telephone)) {
            $this->errors[] = "Неверный формат номера телефона";
            return false;
        }
        return true;
    }

    /**
     * Метод validateSession
     *
     * @param $name 
     * @param $email 
     * @param $telephone
     *
     * @return bool
     */
    public function validateSession($name, $email, $telephone): bool
    {
        session_start();

        if (isset($_SESSION['time']) && time() - $_SESSION['time'] < 300 && $this->db->checkExistingUser($name, $email, $telephone)) {
            $this->errors[] = "Пподождите 5 минут перед повторной отправкой";
            return false;
        }

        $_SESSION['time'] = time();
        return true;
    }

    /**
     * Метод checkForm
     *
     * @param $name 
     * @param $email 
     * @param $telephone 
     *
     * @return bool
     */
    public function checkForm($name, $email, $telephone): bool
    {
        $isValid = true;

        if (!$this->validateEmail($email)) {
            $isValid = false;
        }

        if (!$this->validatePhone($telephone)) {
            $isValid = false;
        }

        if (!$this->validateSession($name, $email, $telephone)) {
            $isValid = false;
        }

        if ($isValid) {
            if ($this->db->insertUser($name, $email, $telephone)) {
                return true;
            } else {
                $dbErrors = $this->db->getErrors();
                foreach ($dbErrors as $error) {
                    $this->errors[] = $error;
                }
                return false;
            }
        }

        return false;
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
     * Метод hasErrors
     *
     * @return bool
     */
    public function hasErrors()
    {
        return !empty($this->errors);
    }
}