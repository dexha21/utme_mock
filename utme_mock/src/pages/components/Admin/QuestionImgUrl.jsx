import { useEffect, useState } from "react";
import axios from "axios";
import ServerLoading from "../Public/ServerLoading";

const QuestionImgUrl = (props) => {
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
                                            question.image!==""||question.img_a!==""
                                            ?
                                            <div key={key}>
                                                {key+1}. 
                                                question: {question.question}
                                                <br />
                                                {question.image!==""?<>
                                                    question id: {question.id}
                                                    <br />
                                                </>:""} 
                                                <br />
                                                {question.img_a!==""?"A. ":""}
                                                {question.img_a!==""?<>{question.img_a}<br /></>:""} 
                                                {question.img_b!==""?"B. ":""}
                                                {question.img_b!==""?<>{question.img_b}<br /></>:""} 
                                                {question.img_c!==""?"C. ":""}
                                                {question.img_c!==""?<>{question.img_c}<br /></>:""} 
                                                {question.img_d!==""?"D. ":""}
                                                {question.img_d!==""?<>{question.img_d}<br /></>:""} 
                                                {question.img_e!==""?"E. ":""}
                                                {question.img_e!==""?<>{question.img_e}<br /></>:""} 
                                                
                                                {question.image!==""?<br />:""}
                                                            
                                            </div>
                                            :
                                            ""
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
 
export default QuestionImgUrl;