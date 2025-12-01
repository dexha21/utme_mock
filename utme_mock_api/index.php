<?php 
    //cors and authorization
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Headers: *");

    $jsonData = file_get_contents('php://input');

    $data = json_decode($jsonData, true);


    $authorization_exist = false;

    $authorization = "";

    if (isset($_POST['authorization'])) {
        $authorization_exist = true;
    }

    if (isset($data['authorization'])) {
        $authorization_exist = true;
    }

    if (!$authorization_exist) {
        exit();
    }

    if (isset($_POST['authorization'])) {
        $authorization = $_POST['authorization'];
    }

    if (isset($data['authorization'])) {
        $authorization = $data['authorization'];
    }


    if ($authorization !== "2dkn3KN38JJ*d!den_-dkDN") {
        exit();
    }

    $response = array();
    $run_type = "";

    if (isset($_POST['run_type'])) {
        $run_type = $_POST['run_type'];
    }

    if (isset($data['run_type'])) {
        $run_type = $data['run_type'];
    }
    
    if ($run_type==="") {
        exit();
    }

    if ($run_type==="admin_signin") {
        admin_signin();
    }

    if ($run_type==="register_mock") {
        register_mock();
    }

    if ($run_type==="signin") {
        signin();
    }

    if ($run_type==="dashboard") {
        dashboard();
    }

    if ($run_type==="start_mock") {
        start_mock();
    }

    if ($run_type==="check_if_exam_runnin") {
        check_if_exam_runnin();
    }

    if ($run_type==="fetch_user_questions") {
        fetch_user_questions();
    }

    if ($run_type==="fetch_user_time") {
        fetch_user_time();
    }

    if ($run_type==="optionSelected") {
        optionSelected();
    }

    if ($run_type==="end_exam") {
        end_exam();
    }

    if ($run_type==="fetch_user_questions_2") {
        fetch_user_questions_2();
    }
    
    if ($run_type==="fetch_all_distinct_subject") {
        fetch_all_distinct_subject();
    }

    if ($run_type==="fetch_subject_year") {
        fetch_subject_year();
    }

    if ($run_type==="fetch_subject_question") {
        fetch_subject_question();
    }

    if ($run_type==="update_subject_question") {
        update_subject_question();
    }

    if ($run_type==="upload_quest_img") {
        upload_quest_img();
    }

    if ($run_type==="remove_quest_img") {
        remove_quest_img();
    }

    if ($run_type==="remove_quest") {
        remove_quest();
    }

    if ($run_type==="upload_option_img") {
        upload_option_img();
    }

    if ($run_type==="remove_option_img") {
        remove_option_img();
    }

    if ($run_type==="print_mock_slip") {
        print_mock_slip();
    }

    if ($run_type==="fetch_all_user") {
        fetch_all_user();
    }

    if ($run_type==="update_user") {
        update_user();
    }

    if ($run_type==="upload_user") {
        upload_user();
    }

    if ($run_type==="fetch_b_subject_question") {
        fetch_b_subject_question();
    }

    if ($run_type==="upload_new_question_image") {
        upload_new_question_image();
    }

    if ($run_type==="upload_new_question") {
        upload_new_question($data);
    }

    
        
    //inside functions
    function str_replace_once($search, $replace, $subject) {
        $search = '/'.preg_quote($search, '/').'/';
        return preg_replace($search, $replace, $subject, 1);
    }

    //database interaction functions
    function start_db() {
        $serverName = 'localhost';
        $dBUsername = 'root';
        $dBPassword = '';
        $dBName = 'jamb_mock';
        
        $conn = mysqli_connect($serverName, $dBUsername, $dBPassword, $dBName);


        if (!$conn) {
            return true;
        } else {
            return $conn;
        }
        
    }    

    if (start_db()) {
        exit();
    }

    function admin_signin() {
        $response = array();
        $error = true;

        $password = isset($_POST['password'])?$_POST['password']:"";
        $username = isset($_POST['username'])?$_POST['username']:"";

        
        $e_username = mysqli_real_escape_string(start_db(),$username);
        $e_password = mysqli_real_escape_string(start_db(),$password);
        

        $trim_username = str_replace(" ","",$username);

        if (empty($username)) {
            $message = "username can't be empty";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        if (empty($password)) {
            $message = "Password can't be empty";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        $sql = "SELECT * FROM admin WHERE `username` = '$e_username' AND `password` = '$e_password'";
        $query = mysqli_query(start_db(),$sql);

        if (mysqli_num_rows($query)>0) {
            $row = mysqli_fetch_assoc($query);

            $error = false;
            $message = "Logged in Successfully";
            
            $response['error'] = $error;
            $response['message'] = $message;
            $response['role'] = $row['role'];

            echo json_encode($response);
            exit();

        } else {
            
            $message = "Wrong credentials";
            
            $response['error'] = $error;
            $response['message'] = $message;

            echo json_encode($response);
            exit();

        }
    }

    function register_mock() {
        $response = array();
        $error = true;

        $firstname = isset($_POST['firstname'])?$_POST['firstname']:"";
        $surname = isset($_POST['surname'])?$_POST['surname']:"";
        $othername = isset($_POST['othername'])?$_POST['othername']:"";
        $phone = isset($_POST['phone'])?$_POST['phone']:"";
        $reg_no = isset($_POST['reg_no'])?$_POST['reg_no']:"";
        $subjects = isset($_POST['subjects'])?$_POST['subjects']:"";
        $admin = isset($_POST['admin'])?$_POST['admin']:"";

        $trim_firstname = str_replace(" ","",$firstname);
        $trim_surname = str_replace(" ","",$surname);

        if (strlen($trim_firstname)<3 || strlen($trim_surname)<3) {
            $message = "First Name and Surname are required";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        if (empty($subjects)) {
            $message = "Subject can't be empty";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }
        
        $arr_subjects = explode(",",$subjects);

        if (count($arr_subjects)<4) {
            $message = "Selected subject cannot be less than 4";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        if (empty($admin)) {
            $message = "No admin";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        $e_firstname = mysqli_real_escape_string(start_db(),$firstname);
        $e_surname = mysqli_real_escape_string(start_db(),$surname);
        $e_othername = mysqli_real_escape_string(start_db(),$othername);
        $e_phone = mysqli_real_escape_string(start_db(),$phone);
        $e_reg_no = mysqli_real_escape_string(start_db(),$reg_no);
        $e_subjects = mysqli_real_escape_string(start_db(),$subjects);
        $e_admin = mysqli_real_escape_string(start_db(),$admin);
        
        $sql = "SELECT * FROM users WHERE reg_no ='$e_reg_no'";
        $query = mysqli_query(start_db(), $sql);
        if (mysqli_num_rows($query)>0) {
            $message = "Registration Number already exists.";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        $target_dir = "images/";
        if (!file_exists($target_dir)) {
            mkdir($target_dir,0777,true);
        }
        if (file_exists($_FILES['img']['tmp_name'])) {
            $filename = 'img';
            if ((mime_content_type($_FILES[$filename]['tmp_name'])=='image/webp')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpeg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/png')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/gif')) {
                if ($_FILES['img']['size']>20000000) {
                    $error = true;
                    $message = "Image size should be less than 20MB";
                } else {
                    $nfilename = $e_reg_no.'.png';

                    $originalsrc = $_FILES[$filename]['tmp_name'];
                    $destination = $target_dir.$nfilename;   
                    function per() {
                        $date_arr = array(
                            "2025-04-10 8:30",
                            "2025-04-10 10:45",
                            "2025-04-10 13:00",
                            "2025-04-10 15:15",
                            "2025-04-11 8:30",
                            "2025-04-11 10:45",
                            "2025-04-11 13:00",
                            "2025-04-11 15:15",
                        );

                        function chck_date ($str_time) {

                            $year = date("Y", $str_time);
                            $month = date("m", $str_time);
                            $day = date("d", $str_time);

                            $hour = date("H", $str_time);
                            
                            $cur_year = date("Y");
                            $cur_month = date("m");
                            $cur_day = date("d");

                            $cur_hour = date("H");

                            // echo " ".$hour."  ".$day."/".$month."/".$year;

                            if ($cur_year<$year) {
                                return true;
                            } elseif ($cur_year===$year) {
                                if ($cur_month<$month) {
                                    return true;
                                } elseif ($cur_month===$month) {
                                    if ($cur_day<$day) {
                                        return true;
                                    } elseif ($cur_day===$day) {
                                        if (($cur_hour>=$hour)||($cur_hour>=$hour)&&($cur_hour<=($hour+2))) {
                                            return false;
                                        } else {
                                            return true;
                                        }
                                    } else {
                                        return false;
                                    }
                                } else {
                                    return false;
                                }
                            } else {
                                return false;
                            }

                            // if ($cur_year>=$year) {
                            //     if ($cur_month>=$month) {
                            //         if ($cur_day>=$day) {
                            //             if (($cur_hour>=$hour)||($cur_hour>=$hour)&&($cur_hour<=($hour+2))) {
                            //                 return false;
                            //             } else {
                            //                 return true;
                            //             }
                            //         } else {
                            //             return true;
                            //         }
                            //     } else {
                            //         return true;
                            //     }
                            // } else {
                            //     return true;
                            // }
                            
                        }                        
                        for ($i=0; $i < count($date_arr); $i++) { 
                            $per = $date_arr[$i];
                            $str_time = strtotime($per);
                            
                            $sql333 = "SELECT * FROM users WHERE exam_date ='$per'";
                            $query333 = mysqli_query(start_db(), $sql333);
                            if ((mysqli_num_rows($query333)<15)&&(chck_date($str_time))) {
                                return $date_arr[$i];
                            }
                        }
                    }  
                    $sel_period = per();   
                    
                    


                    if (move_uploaded_file($originalsrc, $destination)) {
                        $sql = "INSERT INTO users (firstname, surname, othername, passport, phone, reg_no, exam_date, subject_combination, attempts, user_admin) VALUE('$e_firstname', '$e_surname', '$e_othername', '$destination', '$e_phone', '$e_reg_no', '$sel_period', '$e_subjects', '1', '$e_admin' )";

                        if (!mysqli_query(start_db(),$sql)) {
                            $message = "Server error. Try again later";

                            $response['error'] = $error;
                            $response['message'] = $message;
                            echo json_encode($response);
                            exit();
                        }

                        $h_str_time = strtotime($sel_period);

                        $h_time = date("h:ia l, d/m/Y", $h_str_time);

                        $error = false;
                        $message = "You have successfully registered";

                        $response['error'] = $error;
                        $response['sel_date'] = $h_time;
                        $response['message'] = $message;

                        echo json_encode($response);
                        exit();
                    } else {
                        $error = true;
                        $message .= "> Failed to upload image";
                        $response['error'] = $error;
                        $response['message'] = $message;

                        echo json_encode($response);
                        exit();
                    }             


                }  
            } else {
                $error = true;
                $message = "Not an Image";
                $response['error'] = $error;
                $response['message'] = $message;

                echo json_encode($response);
                exit();
            }
        }

        
        
    }

    function signin() {
        $response = array();
        $error = true;

        $reg_no = isset($_POST['reg_no'])?$_POST['reg_no']:"";

        
        $e_reg_no = mysqli_real_escape_string(start_db(),$reg_no);
        

        if (empty($reg_no)) {
            $message = "reg_no can't be empty";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        $sql = "SELECT * FROM users WHERE `reg_no` = '$e_reg_no'";
        $query = mysqli_query(start_db(),$sql);

        if (mysqli_num_rows($query)>0) {
            $row = mysqli_fetch_assoc($query);

            $error = false;
            $message = "Logged in Successfully";
            
            $response['error'] = $error;
            $response['message'] = $message;
            $response['firstname'] = $row["firstname"];
            $response['surname'] = $row["surname"];
            $response['othername'] = $row["othername"];
            $response['passport'] = $row["passport"];
            $response['subject_combination'] = $row["subject_combination"];
            
            echo json_encode($response);
            exit();

        } else {
            
            $message = "Registration Number is not registered here. Contact admin";
            
            $response['error'] = $error;
            $response['message'] = $message;

            echo json_encode($response);
            exit();

        }
    }

    function dashboard() {
        $response = array();

        $reg_no = isset($_POST['reg_no'])?$_POST['reg_no']:"";

        
        $e_reg_no = mysqli_real_escape_string(start_db(),$reg_no);
        
        
        $sql = "SELECT * FROM users WHERE `reg_no` = '$e_reg_no'";
        $query = mysqli_query(start_db(),$sql);

        while ($row = mysqli_fetch_assoc($query)) {
            $response = $row;
        } 

        echo json_encode($response);
        exit();
    }

    function start_mock() {
        $response = array();
        $error = true;

        $reg_no = isset($_POST['reg_no'])?$_POST['reg_no']:"";
        
        $e_reg_no = mysqli_real_escape_string(start_db(),$reg_no);
        $rand = str_shuffle((64 * time())."0123456789");
        $rand_letters = str_shuffle($rand."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ");
        $attempts_id = substr($rand_letters, 0, 20)."_".$e_reg_no;

        $time = time();
        $end_time = $time+7200;


        //fetch subject each subject upload question

        $sql = "SELECT * FROM users WHERE `reg_no` = '$e_reg_no'";
        $query = mysqli_query(start_db(),$sql);

        $row = mysqli_fetch_assoc($query);
        $subjects = $row["subject_combination"];
        $attempts = $row["attempts"];
        $n_attempts = $attempts - 1;
        
        if ($attempts<1) {          
            $message = "No more attempts";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

        $arr_subjects = explode(",", $subjects);   
        $upload = false;
        
        foreach ($arr_subjects as $subjects => $subject) {
            if (strtolower($subject)==="english") {
                $sql2 = "SELECT * FROM mock_questions WHERE subject = '$subject' ORDER BY rand() LIMIT 50";
                if($query2 = mysqli_query(start_db(), $sql2)) {
                    while ($row2 = mysqli_fetch_assoc($query2)) {
                        $question_id = $row2['id'];
                        $__subject = $row2['subject'];
                        $sql11 = "INSERT INTO user_questions (attempts_id, question_id, subject, reg_no) VALUE ('$attempts_id', '$question_id', '$__subject', '$e_reg_no')";
                        if (mysqli_query(start_db(),$sql11)) {
                            $upload = true;
                        }
                    }
                }
                
                $sql3 = "SELECT * FROM mock_questions WHERE subject = 'The Lekki Headmaster' ORDER BY rand() LIMIT 10";
                if($query3 = mysqli_query(start_db(), $sql3)) {
                    while ($row3 = mysqli_fetch_assoc($query3)) {
                        $question_id = $row3['id'];
                        $__subject = "English";
                        $sql11 = "INSERT INTO user_questions (attempts_id, question_id, subject, reg_no) VALUE ('$attempts_id', '$question_id', '$__subject', '$e_reg_no')";
                        if (mysqli_query(start_db(),$sql11)) {
                            $upload = true;
                        }
                    }
                }
            } else {
                $sql2 = "SELECT * FROM mock_questions WHERE subject = '$subject' ORDER BY rand() LIMIT 40";
                if($query2 = mysqli_query(start_db(), $sql2)) {
                    while ($row2 = mysqli_fetch_assoc($query2)) {
                        $question_id = $row2['id'];
                        $__subject = $row2['subject'];
                        $sql11 = "INSERT INTO user_questions (attempts_id, question_id, subject, reg_no) VALUE ('$attempts_id', '$question_id', '$__subject', '$e_reg_no')";
                        if (mysqli_query(start_db(),$sql11)) {
                            $upload = true;
                        }
                    }
                }
            }
            
        }

        if ($upload) {
            $sql5 = "UPDATE users SET attempts = '$n_attempts', last_attempts_id = '$attempts_id', time_started = '$time', time_ended = '$end_time', submitted = '0' WHERE reg_no = '$e_reg_no'";
            mysqli_query(start_db(),$sql5);
            $message = "Successfull";
            $error = false;

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        } else {
            $message = "An error occurred";

            $response['error'] = $error;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }

    }    

    function check_if_exam_runnin() {
        $response = array();
        
        $ongoing_exam = false;
        
        $reg_no = mysqli_real_escape_string(start_db(),$_POST['reg_no']);

        $sql = "SELECT * FROM users WHERE `reg_no` = '$reg_no'";
        $query = mysqli_query(start_db(),$sql);

        $row = mysqli_fetch_assoc($query);
        
        $time_end = $row['time_ended'];
        $submitted = $row['submitted'];
        $time = time();

        if ((!($time>=$time_end)) && ($submitted!="1")) {
            $ongoing_exam = true;
        }
        
        $response['ongoing_exam'] = $ongoing_exam;
        
        echo json_encode($response);
    }

    function fetch_user_questions() {
        $reg_no = mysqli_real_escape_string(start_db(),$_POST['reg_no']);
        $sql = "SELECT * FROM users WHERE `reg_no` = '$reg_no'";
        $query = mysqli_query(start_db(),$sql);

        $row = mysqli_fetch_assoc($query);
        
        $attempts_id = $row['last_attempts_id'];

        $sql2 = "SELECT attempts_id, question_id, user_questions.subject, question_year, instruction, image, question, A, B, C, D, E, user_ans, img_a, img_b, img_c, img_d, img_e  FROM mock_questions, user_questions WHERE (mock_questions.id = user_questions.question_id AND user_questions.attempts_id = '$attempts_id')";
        $query2 = mysqli_query(start_db(),$sql2);
        while ($row2 = mysqli_fetch_assoc($query2)) {
            $response[] = $row2;
        }
        
        echo json_encode($response);
    }

    function fetch_user_questions_2() {
        $response = array();
        $reg_no = mysqli_real_escape_string(start_db(),$_POST['reg_no']);
        $sql = "SELECT * FROM users WHERE `reg_no` = '$reg_no'";
        $query = mysqli_query(start_db(),$sql);

        $row = mysqli_fetch_assoc($query);
        
        $attempts_id = $row['last_attempts_id'];

        $sql2 = "SELECT attempts_id, question_id, user_questions.subject, question_year, instruction, image, question, A, B, C, D, E, answer, user_ans, img_a, img_b, img_c, img_d, img_e  FROM mock_questions, user_questions WHERE (mock_questions.id = user_questions.question_id AND user_questions.attempts_id = '$attempts_id')";
        $query2 = mysqli_query(start_db(),$sql2);
        while ($row2 = mysqli_fetch_assoc($query2)) {
            $response[] = $row2;
        }
        
        echo json_encode($response);
    }

    function fetch_user_time() {
        $response = array();
        $reg_no = mysqli_real_escape_string(start_db(),$_POST['reg_no']);
        $sql = "SELECT * FROM users WHERE `reg_no` = '$reg_no'";
        $query = mysqli_query(start_db(),$sql);

        $row = mysqli_fetch_assoc($query);

        $time = time();
        $time_end = $row['time_ended'];
        $calc_time = $time_end-$time;
        $time_started = $row['time_started'];

        $response['time_end'] = $time_end;
        $response['calc_time'] = $calc_time;
        $response['time_started'] = $time_started;

        echo json_encode($response);
    }

    function optionSelected() {
        $reg_no = mysqli_real_escape_string(start_db(),$_POST['reg_no']);
        $attempts_id = mysqli_real_escape_string(start_db(),$_POST['attempts_id']);
        $question_id = mysqli_real_escape_string(start_db(),$_POST['question_id']);
        $user_ans = mysqli_real_escape_string(start_db(),$_POST['user_ans']);
        $sql = "SELECT * FROM users WHERE `reg_no` = '$reg_no'";
        $query = mysqli_query(start_db(),$sql);

        $row = mysqli_fetch_assoc($query);

        $time = time()-200;
        $time_end = $row['time_ended'];
        if (!($time>$time_end)) {
            $sql = "UPDATE user_questions SET user_ans = '$user_ans' WHERE reg_no = '$reg_no' AND question_id = '$question_id' AND attempts_id = '$attempts_id'";
            mysqli_query(start_db(),$sql);
        }
    }

    function end_exam() {
        $response = array();
        $reg_no = mysqli_real_escape_string(start_db(),$_POST['reg_no']);
        $sql = "SELECT * FROM users WHERE `reg_no` = '$reg_no'";
        $query = mysqli_query(start_db(),$sql);

        $row = mysqli_fetch_assoc($query);

        $attempts_id = $row['last_attempts_id'];

        $time = time()-500;
        $time_end = $row['time_ended'];
        $submitted = $row['submitted'];
        if ((!($time>$time_end)) && ($submitted!="1")) {
            $sql3 = "UPDATE users SET submitted = '1' WHERE reg_no = '$reg_no'";
            mysqli_query(start_db(),$sql3);

            $sql2 = "SELECT attempts_id, question_id, user_questions.subject, instruction, image, question, A, B, C, D, E, answer, user_ans, explanation  FROM mock_questions, user_questions WHERE (mock_questions.id = user_questions.question_id AND user_questions.attempts_id = '$attempts_id')";
            $query2 = mysqli_query(start_db(),$sql2);
            while ($row2 = mysqli_fetch_assoc($query2)) {
                $response[] = $row2;
            }
        }
        echo json_encode($response);
    }


    
    function fetch_all_distinct_subject() {
        $response = array();
        $sql = "SELECT DISTINCT subject FROM mock_questions ORDER BY subject ASC";
        $query = mysqli_query(start_db(),$sql);
        
        while ($row = mysqli_fetch_assoc($query)) {
            $response[] = $row;
        } 
        echo json_encode($response);
    }

    function fetch_subject_year() {
        $response = array();
        $subject = mysqli_real_escape_string(start_db(),$_POST['subject']);

        $sql = "SELECT DISTINCT question_year FROM mock_questions WHERE `subject` = '$subject' ORDER BY question_year DESC";
        $query = mysqli_query(start_db(),$sql);
        
        while ($row = mysqli_fetch_assoc($query)) {
            $response[] = $row;
        } 
        echo json_encode($response);
    }

    function fetch_subject_question() {
        $subject = mysqli_real_escape_string(start_db(),$_POST['subject']);
        $year = mysqli_real_escape_string(start_db(),$_POST['year']);

        $sql = "SELECT * FROM mock_questions WHERE (subject = '$subject' AND question_year = '$year') ORDER BY flagged DESC";

        $query = mysqli_query(start_db(),$sql);
        
        while ($row = mysqli_fetch_assoc($query)) {
            $response[] = $row;
        } 
        echo json_encode($response);
    }

    function fetch_b_subject_question() {
        $subject = mysqli_real_escape_string(start_db(),$_POST['subject']);

        $sql = "SELECT * FROM mock_questions WHERE (subject = '$subject')";

        $query = mysqli_query(start_db(),$sql);
        
        while ($row = mysqli_fetch_assoc($query)) {
            $response[] = $row;
        } 
        echo json_encode($response);
    }

    

    function update_subject_question() {
        $column = mysqli_real_escape_string(start_db(),$_POST['column']);
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);
        $value = mysqli_real_escape_string(start_db(),$_POST['value']);

        $sql3 = "UPDATE mock_questions SET `$column` = '$value' WHERE id = '$id'";
        mysqli_query(start_db(),$sql3);
        
    }
    
    function upload_quest_img() {
        $response = array();

        $error = false;
        $message = "";

        $image = "";
        
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);

        $target_dir = "quest/image/".$id."/";
        if (!file_exists($target_dir)) {
            mkdir($target_dir,0777,true);
        }
        if (file_exists($_FILES['image']['tmp_name'])) {
            $filename = 'image';
            if ((mime_content_type($_FILES[$filename]['tmp_name'])=='image/webp')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpeg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/png')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/gif')) {
                if ($_FILES['image']['size']>20000000) {
                    $error = true;
                    $message = "image size should be less than 20MB";
                } else {
                    $randNumb = rand(10,90)*time();
                    $randomStrings = str_shuffle($randNumb."ThiSisAnImAGeFilesFroMA2z");
                    $nfilename = $randomStrings.'.png';

                    $originalsrc = $_FILES[$filename]['tmp_name'];
                    $destination = $target_dir.$nfilename;            


                    if (move_uploaded_file($originalsrc, $destination)) {
                        $imageSql = "UPDATE mock_questions SET `image` = '$destination' WHERE id = '$id'";
                        if (!mysqli_query(start_db(), $imageSql)===true) {
                            $error = true;
                            $message .= "> Failed to update image (Server error)";
                        } else {
                            $image = $destination;
                        }
                    } else {
                        $error = true;
                        $message .= "> Failed to upload image";
                    }             


                }  
            } else {
                $error = true;
                $message = "Not an Image";
            }
        }

        $response['error'] = $error;
        $response['message'] = $error ? $message : "Uploaded";
        $response['image'] = $image;

        echo json_encode($response);

    }

    function upload_new_question_image() {
        $response = array();

        $error = false;
        $message = "";

        $image = "";
        
        $id = uniqid("image",true);

        $target_dir = "quest/image/new/".$id."/";
        if (!file_exists($target_dir)) {
            mkdir($target_dir,0777,true);
        }
        if (file_exists($_FILES['image']['tmp_name'])) {
            $filename = 'image';
            if ((mime_content_type($_FILES[$filename]['tmp_name'])=='image/webp')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpeg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/png')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/gif')) {
                if ($_FILES['image']['size']>20000000) {
                    $error = true;
                    $message = "image size should be less than 20MB";
                } else {
                    $randNumb = rand(10,90)*time();
                    $randomStrings = str_shuffle($randNumb."ThiSisAnImAGeFilesFroMA2z");
                    $nfilename = $randomStrings.'.png';

                    $originalsrc = $_FILES[$filename]['tmp_name'];
                    $destination = $target_dir.$nfilename;            

                    if (move_uploaded_file($originalsrc, $destination)) {
                        $image = $destination;
                    } else {
                        $error = true;
                        $message .= "> Failed to upload image";
                    }             


                }  
            } else {
                $error = true;
                $message = "Not an Image";
            }
        }

        $response['error'] = $error;
        $response['message'] = $error ? $message : "Uploaded";
        $response['image'] = $image;

        echo json_encode($response);

    }

    function upload_new_question($data) {
        $response = array();

        $error = false;
        $message = "";

        $questions = isset($data['questions']) ? $data['questions'] : "";

        if (!empty($questions)) {
            foreach ($questions as $question) {
                $subject = mysqli_real_escape_string(start_db(),$question['subject']);
                $question_year = mysqli_real_escape_string(start_db(),$question['question_year']);
                $instruction = mysqli_real_escape_string(start_db(),$question['instruction']);
                $image = mysqli_real_escape_string(start_db(),$question['image']);
                $question_text = mysqli_real_escape_string(start_db(),$question['question']);
                $_A = mysqli_real_escape_string(start_db(),$question['A']);
                $_B = mysqli_real_escape_string(start_db(),$question['B']);
                $_C = mysqli_real_escape_string(start_db(),$question['C']);
                $_D = mysqli_real_escape_string(start_db(),$question['D']);
                $_E = mysqli_real_escape_string(start_db(),$question['E']);
                $answer = mysqli_real_escape_string(start_db(),$question['answer']);
                $explanation = mysqli_real_escape_string(start_db(),$question['explanation']);
                $topic = mysqli_real_escape_string(start_db(),$question['topic']);
                $img_a = mysqli_real_escape_string(start_db(),$question['img_a']);
                $img_b = mysqli_real_escape_string(start_db(),$question['img_b']);
                $img_c = mysqli_real_escape_string(start_db(),$question['img_c']);
                $img_d = mysqli_real_escape_string(start_db(),$question['img_d']);
                $img_e = mysqli_real_escape_string(start_db(),$question['img_e']);
                $img_explain = mysqli_real_escape_string(start_db(),$question['img_explain']);

                $sql = "INSERT INTO mock_questions (subject, question_year, instruction, image, question, A, B, C, D, E, answer, explanation, topic, img_a, img_b, img_c, img_d, img_e, img_explain) VALUES ('$subject', '$question_year', '$instruction', '$image', '$question_text', '$_A', '$_B', '$_C', '$_D', '$_E', '$answer', '$explanation', '$topic', '$img_a', '$img_b', '$img_c', '$img_d', '$img_e', '$img_explain')";
                if (!mysqli_query(start_db(), $sql)===true) {
                    $error = true;
                    $message .= "> Failed to update image (Server error)";
                }
            }
        } else {
            $error = true;
            $message = "Insert question(s)";
        }
        
        $response['error'] = $error;
        $response['message'] = $error ? $message : "Uploaded";

        echo json_encode($response);

    }

    function upload_option_img() {
        
        $response = array();

        $error = false;
        $message = "";

        $image = "";
        
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);
        $img_opt = mysqli_real_escape_string(start_db(),$_POST['option']);
        $img_option = "img_".$img_opt;

        $target_dir = "quest/image/".$id."/";
        if (!file_exists($target_dir)) {
            mkdir($target_dir,0777,true);
        }
        if (file_exists($_FILES['image']['tmp_name'])) {
            $filename = 'image';
            if ((mime_content_type($_FILES[$filename]['tmp_name'])=='image/webp')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpeg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/png')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/gif')) {
                if ($_FILES['image']['size']>20000000) {
                    $error = true;
                    $message = "image size should be less than 20MB";
                } else {
                    $randNumb = rand(10,90)*time();
                    $randomStrings = str_shuffle($randNumb."ThiSisAnImAGeFilesFroMA2z");
                    $nfilename = $randomStrings."_".$img_opt.'.png';

                    $originalsrc = $_FILES[$filename]['tmp_name'];
                    $destination = $target_dir.$nfilename;            


                    if (move_uploaded_file($originalsrc, $destination)) {
                        $imageSql = "UPDATE mock_questions SET `$img_option` = '$destination' WHERE id = '$id'";
                        if (!mysqli_query(start_db(), $imageSql)===true) {
                            $error = true;
                            $message .= "> Failed to update image (Server error)";
                        } else {
                            $image = $destination;
                        }
                    } else {
                        $error = true;
                        $message .= "> Failed to upload image";
                    }             


                }  
            } else {
                $error = true;
                $message = "Not an Image";
            }
        }

        $response['error'] = $error;
        $response['message'] = $error ? $message : "Uploaded";
        $response['image'] = $image;

        echo json_encode($response);
    }

    function remove_quest_img() {
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);

        $imageSql = "UPDATE mock_questions SET `image` = '' WHERE id = '$id'";
        mysqli_query(start_db(), $imageSql);
    }

    function remove_quest() {
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);

        $imageSql = "DELETE FROM `mock_questions` WHERE id = $id";
        mysqli_query(start_db(), $imageSql);
    }

    function remove_option_img() {
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);
        $img_opt = mysqli_real_escape_string(start_db(),$_POST['option']);
        $img_option = "img_".$img_opt;

        $imageSql = "UPDATE mock_questions SET `$img_option` = '' WHERE id = '$id'";
        mysqli_query(start_db(), $imageSql);
    }

    function print_mock_slip() {
        $response = array();
        $reg_no = mysqli_real_escape_string(start_db(),$_POST['reg_no']);
        $sql = "SELECT * FROM users WHERE reg_no ='$reg_no'";
        $query = mysqli_query(start_db(), $sql);
        if (mysqli_num_rows($query)>0) {

            $row = mysqli_fetch_assoc($query);

            echo json_encode($row);
            exit();
        } else {
            
            $message = "Incorrect registration number";

            $response['error'] = true;
            $response['message'] = $message;
            echo json_encode($response);
            exit();
        }
        
    }

    function fetch_all_user() {
        $response = array();
        $sql = "SELECT * FROM users ORDER BY id ASC";
        $query = mysqli_query(start_db(), $sql);
        
        while ($row = mysqli_fetch_assoc($query)) {
            $response[] = $row;
        } 
        echo json_encode($response);
        
    }

    function update_user() {
        $column = mysqli_real_escape_string(start_db(),$_POST['column']);
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);
        $value = mysqli_real_escape_string(start_db(),$_POST['value']);

        $sql3 = "UPDATE users SET `$column` = '$value' WHERE id = '$id'";
        mysqli_query(start_db(),$sql3);
    }

    function upload_user() {
        $response = array();

        $error = false;
        $message = "";

        $image = "";
        
        $id = mysqli_real_escape_string(start_db(),$_POST['id']);

        $target_dir = "images/";
        if (!file_exists($target_dir)) {
            mkdir($target_dir,0777,true);
        }
        if (file_exists($_FILES['image']['tmp_name'])) {
            $filename = 'image';
            if ((mime_content_type($_FILES[$filename]['tmp_name'])=='image/webp')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpeg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/jpg')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/png')||(mime_content_type($_FILES[$filename]['tmp_name'])=='image/gif')) {
                if ($_FILES['image']['size']>20000000) {
                    $error = true;
                    $message = "image size should be less than 20MB";
                } else {
                    $randNumb = rand(10,90)*time();
                    $randomStrings = str_shuffle($randNumb."ThiSisAnImAGeFilesFroMA2z");
                    $nfilename = $randomStrings.'.png';

                    $originalsrc = $_FILES[$filename]['tmp_name'];
                    $destination = $target_dir.$nfilename;            


                    if (move_uploaded_file($originalsrc, $destination)) {
                        $imageSql = "UPDATE users SET `passport` = '$destination' WHERE id = '$id'";
                        if (!mysqli_query(start_db(), $imageSql)===true) {
                            $error = true;
                            $message .= "> Failed to update image (Server error)";
                        } else {
                            $image = $destination;
                        }
                    } else {
                        $error = true;
                        $message .= "> Failed to upload image";
                    }             


                }  
            } else {
                $error = true;
                $message = "Not an Image";
            }
        }

        $response['error'] = $error;
        $response['message'] = $error ? $message : "Uploaded";
        $response['image'] = $image;

        echo json_encode($response);

    }
    
    
    exit();

