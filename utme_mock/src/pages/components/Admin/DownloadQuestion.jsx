import { useEffect, useState } from "react";
import axios from "axios";
import ServerLoading from "../Public/ServerLoading";
import SetInnerHTML from "../Public/SetInnerHTML"

const DownloadQuestion = (props) => {
    const [allSubject, setAllSubject] = useState([])
    const [questions, setQuestions] = useState([])
    const [subjectS, setSubjectS] = useState([])
    const [loading, setLoading] = useState(false)


    const fetchAllQuest = (selectedSubject) => {
        setLoading(true)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_b_subject_question")  
        formData.append("subject", selectedSubject)   

        axios.post(props.api,formData).then((response) => {
            setQuestions(response.data)
            setLoading(false)
            // console.log(response.data)
        }).catch((err) => {
            console.log(err)
            setLoading(false)
        })
        
    }


    useEffect(() => {
        setLoading(true)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_all_distinct_subject")   

        axios.post(props.api,formData).then((response) => {
            setAllSubject(response.data)
        }).catch((err) => {
            console.log(err)
        })
        setLoading(false)
    },[props.api])

 
    return (  
        <div className="edit_question container" style={{
            margin: "auto",
            marginTop: "40px",
            maxWidth: "1000px",
            background:"#fff"
        }}>
            <ServerLoading display={loading}/>
            <div className="edit_question_selection_panel">
                <select onChange={(e) => {
                    fetchAllQuest(e.target.value)
                    setQuestions([])
                    setSubjectS(e.target.value)
                    }}>
                    {
                        !allSubject.length>0
                        ?
                        <>
                            <option>
                                Network Error
                            </option>
                        </>
                        :
                        allSubject.map((subject, key) => {
                            return (
                                <option key={key}>
                                    {subject.subject}
                                </option>
                            )
                        })
                    }
                </select>
            </div>

            <div className="edit_question_question_panel ">
                {
                    !questions.length>0
                    ?
                    "Select Subject"
                    :
                    <>
                        <div>
                            {subjectS}
                        </div>
                        {
                            questions.map((question, key) => {
                                
                                return(
                                    <>
                                        {
                                            !question.image && !question.img_a && !question.img_b && !question.img_c && !question.img_d && !question.img_e && (
                                                <div key={key}>
                                                    
                                                    INSERT INTO post_utme_questions (subject, question, A, B, C, D, E, answer) VALUES ("<SetInnerHTML value={question.subject.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />", "<SetInnerHTML value={question.instruction.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')+"&lt;br/&gt;"+question.question.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />", "<SetInnerHTML value={question.A.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />", "<SetInnerHTML value={question.B.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />", "<SetInnerHTML value={question.C.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />", "<SetInnerHTML value={question.D.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />", "<SetInnerHTML value={question.E.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />", "<SetInnerHTML value={question.answer.replaceAll("'", "&#8726;'").replaceAll('"', '&#8726;"')} />" );             
                                                </div>
                                            )
                                        }
                                    </>
                                )
                            })
                        }
                    </>
                }
            </div>
            
        </div>
    );
}
 
export default DownloadQuestion;