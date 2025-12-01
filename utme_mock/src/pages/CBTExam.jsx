import Cookies from "js-cookie";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import ServerLoading from "./components/Public/ServerLoading";
import CountdownTimer from "./components/CBTExam/CountdownTimer";
import Header from "./components/Public/Header";
import Button from "./components/Public/Button";
import CBTinterface from "./components/CBTExam/CBTinterface";
import PreviewQuestion from "./components/CBTExam/PreviewQuestion";
import TotalQuestionNumber from "./components/CBTExam/TotalQuestionNumber";


const CBTExam = (props) => {
    const reg_no = Cookies.get("doejndsdrfe")
    const arr_subject = String(Cookies.get("subject_combination")).split(",")
    const firstname = Cookies.get("firstname")
    const surname = Cookies.get("surname")
    const othername = Cookies.get("othername")
    const passport = Cookies.get("passport")

    
    const [questions, setQuestions] = useState([])
    const [loading, setLoading] = useState(true)
    const [showQuestionArranger, setShowQuestionArranger] = useState(true)
    const [countdown, setCountdown] = useState({
        calc_time: "Loading Countdown...",
        time_end: "",
        time_started: ""
    })
    const [currSub, setCurrSub] = useState("")
    const [currQuest, setCurrQuest] = useState(0)
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [question2, setQuestion2] = useState([])
    const [quest_id, setQuest_id] = useState({
        id: "",
        attempts_id: ""
    })

    const finish_question = () => {
        setShowQuestionArranger(false)
    }

    const logout = () => {
        Cookies.remove("doejndsdrfe","",-1)
        Cookies.remove("firstname","",-1)
        Cookies.remove("surname","",-1)
        Cookies.remove("othername","",-1)
        Cookies.remove("passport","",-1)
        Cookies.remove("subject_combination","",-1)
        window.location.reload()
    }

    const submit_question = useCallback(() => {
        const uploadAns = questions.map((question) => {
            let done = false
            if (question.user_ans!=="") {
                let formData = new FormData()
                formData.append("authorization", "2dkn3KN38JJ*d!den_-dkDN")
                formData.append("run_type", "optionSelected")
                formData.append("reg_no", reg_no)         
                formData.append("attempts_id", question.attempts_id)   
                formData.append("question_id", question.question_id)   
                formData.append("user_ans", question.user_ans)   
                axios.post(props.api,formData).then(() => {
                    done = true
                }).catch((err) => {
                    console.log(err)
                })
                
            }
            return done
        })

        setIsSubmitted(true)
        setShowQuestionArranger(false)

        if (uploadAns) {
            let formData = new FormData()
            formData.append("authorization", "2dkn3KN38JJ*d!den_-dkDN")
            formData.append("run_type", "end_exam")
            formData.append("reg_no", reg_no)         
            axios.post(props.api,formData).then((response) => {
                setQuestion2(response.data)
                // console.log(response.data)
            }).catch((err) => {
                if (err) {
                    alert("An error occured, please refresh and try again... if submitted go to your dashboard to check score")
                    window.location.reload()
                }
            })
        } else {
            alert("You haven't answered any question")
        }
        

        
    },[props.api, questions, reg_no])
    
    const onTimerEnd = useCallback(() => {
        submit_question()
        setShowQuestionArranger(false)
    },[submit_question])


    useEffect(() => {
        if ((countdown.calc_time > 0) && (!isSubmitted) ) {
            const interval = setInterval(() => {
              setCountdown({
                  calc_time: countdown.time_end - Math.floor(Date.now() / 1000),
                  time_end: countdown.time_end,
                  time_started: countdown.time_started
              });
            }, 1000);
      
            return () => clearInterval(interval);
          } else {
            if (countdown.calc_time !== "Loading Countdown..." && !isSubmitted) {
              onTimerEnd()
            }
          }
    }, [countdown, onTimerEnd, isSubmitted]);
    
    useEffect(() => {
        if (reg_no===""||reg_no===undefined||reg_no===null) {
            window.location.reload()
        }
    },[reg_no])

    useEffect(()=> {
        // fetch user questions
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_user_questions")
        formData.append("reg_no",reg_no)       

        axios.post(props.api,formData).then((response) => {
            setQuestions(response.data)
            setLoading(false)
            setCurrSub(arr_subject[0])
            setCurrQuest(0)
            // console.log(response.data)
        }).catch((err) => {
            console.log(err)
            setLoading(false)
        })
    },[props.api, reg_no])

    useEffect(()=> {
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_user_time")
        formData.append("reg_no",reg_no)       

        axios.post(props.api,formData).then((response) => {
            setCountdown(response.data)
        }).catch((err) => {
            console.log(err)
        })
    },[props.api, reg_no])

    const optionSelected = (question_id, user_ans, attempts_id) => {
        const changeUserAns = questions.map((question) => {
            if (question.question_id===question_id) {
                question.user_ans=user_ans
                return question
            }
            return question
        })
        let formData = new FormData()
        formData.append("authorization", "2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type", "optionSelected")
        formData.append("reg_no", reg_no)         
        formData.append("attempts_id", attempts_id)   
        formData.append("question_id", question_id)   
        formData.append("user_ans", user_ans)   


        axios.post(props.api,formData).then((response) => {
            // console.log(response.data)
        }).catch((err) => {
            if (err) {
                alert("Network Error, please refresh and try again")
            }
        })
        setQuestions(changeUserAns)
    }

    
    const setCurrentSubject = (val,pos) => {
        setCurrSub(val)
        setCurrQuest(pos)
    }

    const setCurrentQuestion = useCallback((val) => {
        let sub_pos = arr_subject.indexOf(currSub)
        let total_num_sub = (questions.filter((question) => question.subject.trim()===currSub).length) - 1

        if (val==="+") {
            if (currQuest>=total_num_sub) {
                if (sub_pos>=(arr_subject.length-1)) {
                    setCurrentSubject(arr_subject[0], 0)
                } else {
                    setCurrentSubject(arr_subject[sub_pos+1],0)
                }
                
            } else {
                setCurrQuest(currQuest+1)
            }
            
        } else if (val ==="-") {
            if (currQuest<=0) {
                if (sub_pos<=0) {
                    setCurrentSubject(arr_subject[(arr_subject.length-1)], (questions.filter((question) => question.subject.trim()===arr_subject[(arr_subject.length-1)]).length) - 1)
                } else {
                    setCurrentSubject(arr_subject[sub_pos-1], (questions.filter((question) => question.subject.trim()===arr_subject[sub_pos-1]).length)-1)
                }
            } else {
                setCurrQuest(currQuest-1)
            }
        }
        return
    },[arr_subject, currQuest, currSub, questions])

    const subjectAns = (subject) => {
        let total_ans = 0
        const hQuest = question2.filter((question) => question.subject.trim()===subject)
        for (let i = 0; i < hQuest.length; i++) {
            const element = hQuest[i];
            const user_ans = element.user_ans.toLowerCase().trim()
            const answer = element.answer.toLowerCase().trim()
            if (user_ans === answer) {
                total_ans += 1
            }
        }
        return total_ans
    }

    const allScore = () => {
        let arr_score = 0
        for (let i = 0; i < arr_subject.length; i++) {
            const subject = arr_subject[i];
            let temp_holder = ((subjectAns(subject))*100)/question2.filter((question) => question.subject.trim()===subject).length
            // let temp_holder = subjectAns(subject)
            arr_score += temp_holder
        }
        // console.log(arr_score)
        return Math.floor(arr_score)
    }

      
    useEffect(() => {
        function handleKeyDown(e) {
            if (e.key==="s" || e.key==="S") {
                e.preventDefault()
                var confir = window.confirm("Are you sure you want to submit?")
                if (confir) {
                    submit_question()
                }
            }
            if (e.key==="p" || e.key==="P") {
                e.preventDefault()
                setCurrentQuestion("-")
            }
            if (e.key==="n" || e.key==="N") {
                e.preventDefault()
                setCurrentQuestion("+")
            }
            if (e.key==="ArrowLeft") {
                e.preventDefault()
                setCurrentQuestion("-")
            }
            if (e.key==="ArrowRight") {
                e.preventDefault()
                setCurrentQuestion("+")
            }
            if (e.key==="a" || e.key==="A") {
                e.preventDefault()
                try {
                    document.getElementById(`A_${currQuest}_${currSub}`).click()
                } catch (error) {
                    alert("option A doesn't exist")
                }
            }
            if (e.key==="b" || e.key==="B") {
                e.preventDefault()
                try {
                    document.getElementById(`B_${currQuest}_${currSub}`).click()
                } catch (error) {
                    alert("option B doesn't exist")
                }
            }
            if (e.key==="c" || e.key==="C") {
                e.preventDefault()
                try {
                    document.getElementById(`C_${currQuest}_${currSub}`).click()
                } catch (error) {
                    alert("option C doesn't exist")
                }
            }
            if (e.key==="d" || e.key==="D") {
                e.preventDefault()
                try {
                    document.getElementById(`D_${currQuest}_${currSub}`).click()
                } catch (error) {
                    alert("option D doesn't exist")
                }
            }
            if (e.key==="e" || e.key==="E") {
                e.preventDefault()
                try {
                    document.getElementById(`E_${currQuest}_${currSub}`).click()
                } catch (error) {
                    alert("option E doesn't exist")
                }
            }
        }
    
        document.addEventListener('keydown', handleKeyDown);
    
        // Don't forget to clean up
        return function cleanup() {
            document.removeEventListener('keydown', handleKeyDown);
        }
    }, [setCurrentQuestion, currQuest, currSub, submit_question]);

    return (
        <>
            <ServerLoading display={loading} />
            <Header noBtns calc/>
            <div className=" cbt_holder">
                <div className="side" style={{textAlign: "center"}} >
                    <img src={props.api+passport} alt="" className="passport" />
                    <div className="m_timer">
                        <div className="" style={{
                            textAlign: "center",
                            fontWeight: "bolder",
                            margin: "10px auto",
                            textTransform: "capitalize"
                        }}>
                            <span>
                                {firstname + " "}
                            </span>
                            <span>
                                {othername + " "}
                            </span>
                            <span>
                                {surname}
                            </span>
                        </div>
                        {
                            isSubmitted
                            ?
                            <div style={{textAlign: "center", margin: "3px 0px", fontWeight: "bolder"}}>
                                Your Score: {allScore()}/400
                                {/* Your result is being processed */}
                            </div>
                            :
                            quest_id.id+" "+quest_id.attempts_id
                        }
                        <CountdownTimer countdown={countdown.calc_time} time_end = {countdown.time_end} time_started = {countdown.time_started}/>
                        {
                            !isSubmitted
                            ?
                            <Button name={
                                showQuestionArranger
                                ?
                                "Finish"
                                :
                                "Submit"
                            } styles={{
                                width: "100%",
                                marginTop: "10px"
                            }} onclick={
                                showQuestionArranger ? finish_question : () => {   
                                    var confir = window.confirm("Are you sure you want to submit?")
                                    if (confir) {
                                        submit_question()
                                    }
                                }
                            }/>
                            :
                            <Button name="Logout" onclick={logout} styles={{
                                width: "100%",
                                marginTop: "10px"
                            }}/>
                        }
                        
                    </div>
                </div>
                <div className="main" style={{
                    height: "500px"
                }}>
                    <div className="cbt_main" >
                        {
                            isSubmitted
                            ?
                            <div>
                                <div>
                                    {
                                        arr_subject.map((subject, numb) => {
                                            return (
                                                <div key={numb}>
                                                    <b style={{
                                                        textTransform: "capitalize",
                                                        color: "#28a745"
                                                    }}>
                                                        {subject}: 
                                                        &nbsp;
                                                        {/* {Math.floor(((subjectAns(subject))*100)/question2.filter((question) => question.subject.trim()===subject).length)===isNaN?"Loading":Math.floor(((subjectAns(subject))*100)/question2.filter((question) => question.subject.trim()===subject).length)}/15 */}
                                                        {Math.floor(((subjectAns(subject))*100)/question2.filter((question) => question.subject.trim()===subject).length)}%
                                                        ({Math.floor(((subjectAns(subject))*100)/question2.filter((question) => question.subject.trim()===subject).length)===isNaN?"Loading":subjectAns(subject)}/{questions instanceof Array && questions.filter((question) => question.subject.trim()===subject).length})
                                                    </b>
                                                </div>
                                            )
                                        })
                                    }

                                </div>
                                <b style={{
                                    fontWeight: "bolder",
                                    color:"#28a745"
                                }}>
                                    TOTAL SCORE: &nbsp;
                                    {allScore()===isNaN ? "Loading" : allScore()}/400
                                    {/* Your result is being processed */}
                                </b>
                                <Button name="Logout" onclick={logout} styles={{
                                    width: "100%",
                                    marginTop: "10px"
                                }}/>
                            </div>
                            :
                            showQuestionArranger
                            ?
                            <CBTinterface optionSelected={optionSelected} api={props.api} currQuest={currQuest} arr_subject={arr_subject} questions={questions} setCurrentQuestion={setCurrentQuestion} currSub={currSub} setCurrentSubject={setCurrentSubject} setQuest_id={setQuest_id} />
                            :
                            <PreviewQuestion arr_subject={arr_subject} submit_question={submit_question} setCurrentSubject={setCurrentSubject} questions={questions} setShowQuestionArranger={setShowQuestionArranger} />
                        }
                    </div>
                    <div className="preview" style={{marginTop: "10px"}}>
                        {
                            showQuestionArranger
                            ?
                            <TotalQuestionNumber currQuest={currQuest} currSub={currSub} arr_subject={arr_subject} setCurrentSubject={setCurrentSubject} questions={questions} />
                            :
                            ""
                        }
                    </div>
                    <div className="msubmit">
                        {
                            !isSubmitted
                            ?
                            showQuestionArranger
                            ?
                            <Button name={
                                showQuestionArranger
                                ?
                                "Finish"
                                :
                                "Submit"
                            } styles={{
                                width: "100%",
                                marginTop: "10px"
                            }} onclick={
                                showQuestionArranger ? finish_question : () => {   
                                    var confir = window.confirm("Are you sure you want to submit?")
                                    if (confir) {
                                        submit_question()
                                    }
                                }
                            }/>
                            :
                            ""
                            :
                            ""
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default CBTExam;