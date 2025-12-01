import { useEffect, useState } from "react"
import axios from "axios"

const UserSheet = (props) => {
    const [question2, setQuestion2] = useState([])
    
    const arr_subject = props.user.subject_combination.split(",")
    useEffect(() => {
        
        let formData = new FormData()
        formData.append("authorization", "2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type", "fetch_user_questions_2")
        formData.append("reg_no", props.user.reg_no)

        axios.post(props.api,formData).then((response) => {
            try {
                setQuestion2(response.data)
            } catch (error) {
                
            }
        }).catch((err) => {
            if (err) {
                alert("Network Error, please refresh and try again")
            }
        })
    }, [props.api])    
    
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
            arr_score += temp_holder
        }
        return Math.floor(arr_score)
    }

    return (
        <>
            <td><span style={{textTransform: "capitalize", display: "block"}}>{/*<img src={props.api+props.user.passport} alt="" style={{width: "50px", height: "50px", marginRight: "10px"}}/>*/}<span >{props.user.firstname+" "+props.user.surname+" "+props.user.othername}</span></span></td> 
            <td>
                {props.user.reg_no}
            </td>
            <td>
                {arr_subject.map((subject, key) => {
                    return(
                        <table key={key}>
                            <tbody>
                                <tr>
                                    <td>
                                        {subject}
                                    </td>
                                    <td style={{textAlign: "right", padding: "2px 8px"}}>
                                        {isNaN(Math.floor(((subjectAns(subject))*100)/question2.filter((question) => question.subject.trim()===subject).length)) ?"absent":<>{Math.floor(((subjectAns(subject))*100)/question2.filter((question) => question.subject.trim()===subject).length)}/100</>}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    )
                })}    
            </td>  
            <td>
                {
                    isNaN(allScore())
                    ?
                    "Absent"
                    :
                    <>
                        {allScore()}/400
                    </>
                }
            </td>
        </>
    )
}

export default UserSheet