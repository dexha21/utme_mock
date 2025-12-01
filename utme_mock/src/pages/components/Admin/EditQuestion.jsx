import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import ServerLoading from "../Public/ServerLoading";
import EQTextarea from "./components/EQTextarea";
import Button from "../Public/Button";

const EditQuestion = (props) => {
    const [allSubject, setAllSubject] = useState([])
    const [allYear, setAllYear] = useState([])
    const [selectedSubject, setSelectedSubject] = useState("")
    const [questions, setQuestions] = useState([])
    const [currentQuest, setCurrentQuest] = useState(0)
    const [loading, setLoading] = useState(false)


    const fetchAllQuest = (year) => {
        if (year.trim()==="") {
            return
        }
        setLoading(true)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_subject_question")  
        formData.append("subject", selectedSubject)     
        formData.append("year", year)           

        axios.post(props.api,formData).then((response) => {
            setQuestions(response.data)
            setCurrentQuest(0)
            setLoading(false)
        }).catch((err) => {
            console.log(err)
            setLoading(false)
        })
        
    }
    
    const fetchYear = useCallback((subject) => {
        setSelectedSubject(subject)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_subject_year")  
        formData.append("subject", subject)           

        axios.post(props.api,formData).then((response) => {
            setAllYear(response.data)
        }).catch((err) => {
            console.log(err)
        })
    },[props.api])

    useEffect(() => {
        setLoading(true)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_all_distinct_subject")   

        axios.post(props.api,formData).then((response) => {
            setAllSubject(response.data)
            fetchYear(response.data[0].subject)
        }).catch((err) => {
            console.log(err)
        })
        setLoading(false)
    },[props.api,fetchYear])

    const updateQuestion = (question_id, question_selection, value) => {
        const update_quest = questions.map((question) => {
            if (question.id===question_id) {
                question[question_selection] = value
                return question
            }
            return question
        })

        setQuestions(update_quest)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","update_subject_question")      
        formData.append("id",question_id)
        formData.append("column",question_selection)
        formData.append("value",value)  
          

        axios.post(props.api,formData).then((response) => {
            let comment = `updated question ${question_selection} on id: ${question_id} with value: ${value}`
            let formData = new FormData()
            formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
            formData.append("run_type","admin_log")
            formData.append("admin_id",props.adminId)
            formData.append("comment",comment)
            axios.post(props.api,formData)
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
            }
        })
    }

    const questSelection = (val) => {
        if (val==="+") {
            if (currentQuest>=questions.length-1) {
                setCurrentQuest(0)
            } else {
                setCurrentQuest(currentQuest+1)
            }
        } else if (val==="-") {
            if (currentQuest<=0) {
                setCurrentQuest(questions.length-1)
            } else {
                setCurrentQuest(currentQuest-1)
            }
        }
        return
    }

    const changeImg = (e) => {
        let file = e.target.files
        if (file==="") {
            return
        }
        let id = e.target.getAttribute("imgid")
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","upload_quest_img") 
        formData.append("id",id)
        formData.append("image", file[0])
        axios.post(props.api,formData).then((response) => {
            if (!response.data.error) {
                const addImg = questions.map((question) => {
                    if (question.id===id) {
                        question.image=response.data.image
                        return question
                    }
                    return question
                })
                setQuestions(addImg)
            } else {
                alert(response.data.message)
            }
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
            }
        })
        e.target.value=""
    }

    const changeOptionImg = (question_id, option, img) => {
        if (img==="") {
            return
        }
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","upload_option_img") 
        formData.append("id",question_id)
        formData.append("option",option.toLowerCase())
        formData.append("image", img)
        axios.post(props.api,formData).then((response) => {
            if (!response.data.error) {
                const addImg = questions.map((question) => {
                    if (question.id===question_id) {
                        if (option==="A") {
                            question.img_a=response.data.image
                        }
                        if (option==="B") {
                            question.img_b=response.data.image
                        }
                        if (option==="C") {
                            question.img_c=response.data.image
                        }
                        if (option==="D") {
                            question.img_d=response.data.image
                        }
                        if (option==="E") {
                            question.img_e=response.data.image
                        }
                        return question
                    }
                    return question
                })
                setQuestions(addImg)
            } else {
                alert(response.data.message)
            }
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
            }
        })
    }

    const removeImg = (id) => {
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","remove_quest_img") 
        formData.append("id",id)
        axios.post(props.api,formData).then((response) => {
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
            }
        })
        const removeImg = questions.map((question) => {
            if (question.id===id) {
                question.image=""
                return question
            }
            return question
        })
        setQuestions(removeImg)
    }

    const deleteQuestion = (id) => {
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","remove_quest") 
        formData.append("id",id)
        axios.post(props.api,formData).then((response) => {
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
                return
            }
        })
        const removeQuest = questions.filter((q) => q.id !== id)
        setQuestions(removeQuest)
    }

    const removeOptImg = (id, option) => {
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","remove_option_img") 
        formData.append("id",id)
        formData.append("option",option)
        axios.post(props.api,formData).then((response) => {
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
            }
        })
        const removeImg = questions.map((question) => {
            if (question.id===id) {
                if (option==="A") {
                    question.img_a=""
                }
                if (option==="B") {
                    question.img_b=""
                }
                if (option==="C") {
                    question.img_c=""
                }
                if (option==="D") {
                    question.img_d=""
                }
                if (option==="E") {
                    question.img_e=""
                }
                return question
            }
            return question
        })
        setQuestions(removeImg)
    }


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
                    fetchYear(e.target.value)
                    setQuestions([])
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
                <select onChange={(e) => fetchAllQuest(e.target.value)}>
                    <option value="">
                        Select Year
                    </option>
                    {
                        !allSubject.length>0
                        ?
                        <>
                            <option>
                                No subject selected
                            </option>
                        </>
                        :
                        <>
                            {
                                allYear.map((subject, key) => {
                                    return (
                                        <option key={key}>
                                            {subject.question_year}
                                        </option>
                                    )
                                })
                            }
                        </>
                    }
                </select>
            </div>
            <div className="question_btngrp" >
                {
                    !questions.length>0
                    ?
                    ""
                    :
                    <>
                        <button onClick={() => {
                            questSelection("-")
                        }}>
                            Previous
                        </button>
                        <button onClick={() => {
                            questSelection("+")
                        }}>
                            Next
                        </button>
                    </>
                }
                
            </div>
            <div className="edit_question_question_panel ">
                {
                    !questions.length>0
                    ?
                    "Select Year"
                    :
                    questions.map((question, key) => {
                        return(
                            <div key={key} className="normal_color" style={{
                                display: key===currentQuest ? "block" : "none",
                                position: "relative"
                            }}>
                                <span style={{
                                    display: "block",
                                    position: "absolute",
                                    right: "5px",
                                    padding: "4px 8px",
                                    borderRadius: "5px"
                                }} className="primary_color">
                                    {key+1}
                                </span>
                                <div className="form-group" style={{
                                    marginTop: "45px"
                                }}>
                                    <label htmlFor={`image_${key}`} style={{
                                        width: "100%",
                                        height: "100px",
                                        cursor: "pointer",
                                        textAlign: "center",
                                        border: "2px solid #e2e2e2"
                                    }}>
                                        {
                                            question.image===""
                                            ? 
                                            "Select an Image"
                                            : 
                                            <img src={props.api+question.image} alt="an error occurred" style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "contain"
                                            }}/>
                                        }
                                        
                                    </label>
                                    <input type="file" style={{display:"none"}} className="form-control" id={`image_${key}`} onChange={(e) => changeImg(e)} imgid={question.id} />
                                    {
                                        question.image!==""
                                        ?
                                        <button className="btn_primary" onClick={() => removeImg(question.id)}> Remove Image </button>
                                        :
                                        ""
                                    }
                                </div>                                
                                <div className="form-group" style={{
                                    marginTop: "25px"
                                }}>
                                    <label>Instruction: </label>
                                    <EQTextarea typeValue={question.instruction} type={"instruction"} updateQuestion={updateQuestion} id={question.id}/>
                                </div>
                                <div className="form-group">
                                    <label>Question:</label>
                                    <EQTextarea typeValue={question.question} type={"question"} updateQuestion={updateQuestion} id={question.id}/>
                                </div>
                                <div className="form-group">
                                    <label >Option A:</label>
                                    <EQTextarea typeValue={question.A} api={props.api} type={"A"} changeOptionImg={changeOptionImg} img_val={question.img_a} updateQuestion={updateQuestion} id={question.id} removeOptImg={removeOptImg} img/>
                                </div>
                                <div className="form-group">
                                    <label >Option B: </label>
                                    <EQTextarea typeValue={question.B} api={props.api} type={"B"} changeOptionImg={changeOptionImg} img_val={question.img_b} updateQuestion={updateQuestion} id={question.id} removeOptImg={removeOptImg} img/>
                                </div>
                                <div className="form-group">
                                    <label >Option C:</label>
                                    <EQTextarea typeValue={question.C} api={props.api} type={"C"} changeOptionImg={changeOptionImg} img_val={question.img_c} updateQuestion={updateQuestion} id={question.id} removeOptImg={removeOptImg} img/>
                                </div>
                                <div className="form-group">
                                    <label >Option D:</label>
                                    <EQTextarea typeValue={question.D} api={props.api} type={"D"} changeOptionImg={changeOptionImg} img_val={question.img_d} updateQuestion={updateQuestion} id={question.id} removeOptImg={removeOptImg} img/>
                                </div>
                                <div className="form-group">
                                    <label >Option E:</label>
                                    <EQTextarea typeValue={question.E} api={props.api} type={"E"} changeOptionImg={changeOptionImg} img_val={question.img_e} updateQuestion={updateQuestion} id={question.id} removeOptImg={removeOptImg} img/>
                                </div>
                                <div className="form-group">
                                    <label >Answer</label>
                                    <EQTextarea typeValue={question.answer} api={props.api} type={"answer"} updateQuestion={updateQuestion} id={question.id}/>
                                </div>
                                <div className="form-group">
                                    <label >Explanation: </label>
                                    <EQTextarea typeValue={question.explanation} type={"explanation"} updateQuestion={updateQuestion} id={question.id}/>
                                </div>
                                <div className="form-group">
                                    <label > Topic: </label>
                                    <EQTextarea typeValue={question.topic} type={"topic"} updateQuestion={updateQuestion} id={question.id}/>
                                </div>  

                                <Button name="Delete" error onclick={() => deleteQuestion(question.id)} styles={{ marginTop: "4px" }} />                              
                            </div>
                        )
                    })
                }
            </div>
            <div className="question_btngrp">
                {
                    !questions.length>0
                    ?
                    ""
                    :
                    <>
                        <button onClick={() => {
                            questSelection("-")
                        }}>
                            Previous
                        </button>
                        <button onClick={() => {
                            questSelection("+")
                        }}>
                            Next
                        </button>
                    </>
                }
                
            </div>
            
        </div>
    );
}
 
export default EditQuestion;