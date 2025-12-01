import Cookies from "js-cookie"
import Header from "./components/Public/Header"
import { useEffect, useState } from "react"
import Button from "./components/Public/Button"
import ServerLoading from "./components/Public/ServerLoading"
import axios from "axios"

const Home = (props) => {
    const [disabled, setDisabled] = useState(false)
    const [dashboard, setDashboard] = useState({})
    const [disableBtn, setDisableBtn] = useState(true)
    const [arr_subject, setArr_subject] = useState([])
    const [question2, setQuestions] = useState([])

    const reg_no = Cookies.get("doejndsdrfe")
    const firstname = Cookies.get("firstname")
    const surname = Cookies.get("surname")
    const othername = Cookies.get("othername")
    const passport = Cookies.get("passport")
    const subject_combination = Cookies.get("subject_combination")

    const start_mock = () => {
        setDisabled(true)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","start_mock")
        formData.append("reg_no",reg_no)

        axios.post(props.api,formData).then((response) => {
            setDisabled(false)
            if (!(response.data.error)) {
                window.location.reload()
            } else {
                alert(response.data.message)
            }
            // console.log(response.data)
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        }) 
    }

    useEffect(()=> {
        // fetch user questions
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_user_questions_2")
        formData.append("reg_no",reg_no)       

        axios.post(props.api,formData).then((response) => {
            setQuestions(response.data)
            // console.log(response.data)
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        })
    },[props.api, reg_no])
    
    useEffect(() => {
        if (reg_no===undefined || reg_no==="" || reg_no===null) {
            window.location.reload()
            return
        }
        if (subject_combination!=="") {
            setArr_subject(subject_combination.split(","))
        }
    }, [reg_no, subject_combination])



    useEffect(() => {
        setDisabled(true)
        
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","dashboard")
        formData.append("reg_no",reg_no)

        axios.post(props.api,formData).then((response) => {
            setDisabled(false)
            if (response.data.reg_no===undefined||response.data.reg_no===""||response.data.reg_no===null) {
                alert("an error occurred. Try again later")
                window.location.reload()
                return
            }
            setDashboard(response.data)
            if (response.data.attempts>0) {
                setDisableBtn(false)
            }
                        
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        }) 
    }, [reg_no, props.api])

    

    const subjectAns = (subject) => {
        let total_ans = 0
        const hQuest = question2.filter((question) => question.subject===subject)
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
            let temp_holder = ((subjectAns(subject))*100)/question2.filter((question) => question.subject===subject).length
            arr_score += temp_holder
        }
        return Math.floor(arr_score)
    }

    return (
        <>
            <ServerLoading display={disabled} />
            <Header />
            <div className="container basic_conthainer ele_grid" style={{cursor: "default", background: "#fff"}}>
                <div style={{
                    textAlign: "center",
                    overflow: "hidden"
                }}>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>
                                    Subject
                                </th>
                                <th>
                                    No. of Questions
                                </th>
                                <th>
                                    Score
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                arr_subject.length>0
                                ?
                                arr_subject.map((subject, key) => {
                                    return (
                                        <tr key={key}>
                                            <td>
                                                {subject}
                                            </td>
                                            <td>
                                                {
                                                    subject.toLowerCase()==="english"
                                                    ?
                                                    "60"
                                                    :
                                                    "40"
                                                }
                                            </td>
                                            <td>
                                                {
                                                    question2.length>0
                                                    ?
                                                    <>
                                                        {/* {Math.floor(((subjectAns(subject))*100)/question2.filter((question) => question.subject===subject).length)}/100 */}
                                                    </>
                                                    :
                                                    "-"
                                                }
                                            </td>
                                        </tr>
                                    )
                                })
                                :
                                <tr>
                                    <td colSpan={3}>
                                        "No subject select. Contact admin"
                                    </td>
                                </tr>
                            }
                            {
                                arr_subject.length>0
                                ?
                                <tr>
                                    <td>
                                        <b>Total</b>
                                    </td>
                                    <td>
                                        <b>180</b>
                                    </td>
                                    <td>
                                        {
                                            question2.length>0
                                            ?
                                            <>
                                                {/* {allScore()}/400 */}
                                            </>
                                            :
                                            "-"
                                        }
                                    </td>
                                </tr>
                                :
                                ""
                            }
                        </tbody>
                    </table>
                    
                </div>
                <div style={{
                    overflow: "hidden",
                    textAlign: "center"
                }}>
                    <div style={{
                        width: "210px",
                        height: "210px",
                        margin: "10px auto",
                        borderRadius: "150px",
                        overflow: "hidden"
                    }}>
                        <img src={props.api+passport} alt={firstname[0]+surname[0]} style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                        }}/>
                    </div>
                    <div className="" style={{
                        textAlign: "center",
                        fontSize: "23px",
                        fontWeight: "bolder",
                        marginTop: "5px",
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
                    <div style={{
                        fontWeight: "bold"
                    }}>
                        180 Questions
                    </div>
                    <div style={{
                        fontWeight: "bold"
                    }}>
                        Duration: 120 Minutes
                    </div>
                    <div style={{
                        fontWeight: "bold"
                    }}>
                        Attempts: {dashboard.attempts}
                    </div>
                    <Button name="Start" disabled={disableBtn} styles={{
                        width: "90%",
                        margin: "10px 4.5%",
                       
                    }} onclick={start_mock}/>
                </div>
            </div>
        </>
    );
   }
   
export default Home