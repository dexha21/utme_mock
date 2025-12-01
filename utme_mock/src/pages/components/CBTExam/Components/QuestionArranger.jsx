import { ArrowLeft, ArrowRight } from "react-bootstrap-icons"
import SetInnerHTML from "../../Public/SetInnerHTML"

const QuestionArranger = (props) => {
    const changeQuestion = (val) => {
        props.setCurrentQuestion(val)
    }
    console.log(props);
    

    const changeClassName = (className, id) => {
        
        Array.from(document.querySelectorAll("."+className)).forEach((el) => {
            el.classList.remove("answerOptions")
            el.classList.add("sel_ans_option")
        })
        document.getElementById(id).classList.remove("sel_ans_option")
        document.getElementById(id).classList.add("answerOptions")
    }

    return ( 
        <div className="questionArranger">
            {
                props.questions.length < 1
                ?
                "No question available"
                :
                <>
                    {
                        props.questions.filter((question) => question.subject.trim()===props.subject).map((question, key) => {
                            return (
                                props.currQuest===key
                                ?
                                <div key={key} className="question_holder">
                                    <span className="total_quest">{key+1}/{props.questions.filter((question) => question.subject===props.subject).length}</span>
                                    <div className="question_sec" style={{
                                        overflowY: "scroll",
                                        maxHeight: "200px"
                                    }}>
                                        
                                        {question.image==="" ? "" : <div className="question_image"><img src={props.api+question.image} alt={question.question_id} /></div>}
                                        <SetInnerHTML value={question.question} />
                                    </div>
                                    <div className="question_btngrp">
                                        <button type="button" onClick={() => changeQuestion("-")}>
                                            <ArrowLeft /> PREV
                                        </button>
                                        <button type="button" onClick={() => changeQuestion("+")}>
                                            NEXT <ArrowRight />
                                        </button>
                                    </div>
                                    {
                                        question.A.trim()!=="" || (question.img_a !=="" && question.img_a !==undefined)
                                        ?
                                        <button type="button" onClick={() => {
                                            props.optionSelected(question.question_id,"A",question.attempts_id)
                                            changeClassName(`_${question.question_id}`,`A_${key}_${question.subject}`)
                                        }} className={`_${question.question_id} ${question.user_ans==="A"?"answerOptions":"sel_ans_option"}`} style={{textAlign:"left"}} id={`A_${key}_${question.subject}`} value="A">                                            
                                            <SetInnerHTML value={question.A} /> <span> </span>
                                            {
                                                question.img_a !=="" && question.img_a !==undefined
                                                ?
                                                <div style={{
                                                    width: "90%",
                                                    height: "200px",
                                                    margin: "10px auto",
                                                    textAlign: "center"
                                                }}>
                                                    <img src={props.api+question.img_a} alt="" style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain"
                                                    }} />
                                                </div>
                                                :
                                                ""
                                            }
                                        </button>
                                        :
                                        ""
                                    }
                                    {
                                        question.B.trim()!=="" || (question.img_b !=="" && question.img_b !==undefined)
                                        ?
                                        <button type="button" onClick={() => {
                                            props.optionSelected(question.question_id,"B",question.attempts_id)
                                            changeClassName(`_${question.question_id}`,`B_${key}_${question.subject}`)
                                        }} className={`_${question.question_id} ${question.user_ans==="B"?"answerOptions":"sel_ans_option"}`} style={{textAlign:"left"}} id={`B_${key}_${question.subject}`} value="B">
                                            <SetInnerHTML value={question.B} /> <span> </span>
                                            {
                                                question.img_b !=="" && question.img_b !==undefined
                                                ?
                                                <div style={{
                                                    width: "90%",
                                                    height: "200px",
                                                    margin: "10px auto",
                                                    textAlign: "center"
                                                }}>
                                                    <img src={props.api+question.img_b} alt="" style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain"
                                                    }} />
                                                </div>
                                                :
                                                ""
                                            }
                                        </button>
                                        :
                                        ""
                                    }
                                    {
                                        question.C.trim()!=="" || (question.img_c !=="" && question.img_c !==undefined)
                                        ?
                                        <button type="button" onClick={() => {
                                            props.optionSelected(question.question_id,"C",question.attempts_id)
                                            changeClassName(`_${question.question_id}`,`C_${key}_${question.subject}`)
                                        }} className={`_${question.question_id} ${question.user_ans==="C"?"answerOptions":"sel_ans_option"}`} style={{textAlign:"left"}} id={`C_${key}_${question.subject}`} value="C">
                                            <SetInnerHTML value={question.C} /> <span> </span>
                                            {
                                                question.img_c !=="" && question.img_c !==undefined
                                                ?
                                                <div style={{
                                                    width: "90%",
                                                    height: "200px",
                                                    margin: "10px auto",
                                                    textAlign: "center"
                                                }}>
                                                    <img src={props.api+question.img_c} alt="" style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain"
                                                    }} />
                                                </div>
                                                :
                                                ""
                                            }
                                        </button>
                                        :
                                        ""
                                    }
                                    {
                                        question.D.trim()!=="" || (question.img_d !=="" && question.img_d !==undefined)
                                        ?
                                        <button type="button" onClick={() => {
                                            props.optionSelected(question.question_id,"D",question.attempts_id)
                                            changeClassName(`_${question.question_id}`,`D_${key}_${question.subject}`)
                                        }} className={`_${question.question_id} ${question.user_ans==="D"?"answerOptions":"sel_ans_option"}`} style={{textAlign:"left"}} id={`D_${key}_${question.subject}`} value="D">
                                            <SetInnerHTML value={question.D} /> <span> </span>
                                            {
                                                question.img_d !=="" && question.img_d !==undefined
                                                ?
                                                <div style={{
                                                    width: "90%",
                                                    height: "200px",
                                                    margin: "10px auto",
                                                    textAlign: "center"
                                                }}>
                                                    <img src={props.api+question.img_d} alt="" style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain"
                                                    }} />
                                                </div>
                                                :
                                                ""
                                            }
                                        </button>
                                        :
                                        ""
                                    }
                                    {
                                        question.E.trim()!=="" || (question.img_e !=="" && question.img_e !==undefined)
                                        ?
                                        <button type="button" onClick={() => {
                                            props.optionSelected(question.question_id,"E",question.attempts_id)
                                            changeClassName(`_${question.question_id}`,`E_${key}_${question.subject}`)
                                        }} className={`_${question.question_id} ${question.user_ans==="E"?"answerOptions":"sel_ans_option"}`} style={{textAlign:"left"}} id={`E_${key}_${question.subject}`} value="E">
                                            <SetInnerHTML value={question.E} /> <span> </span>
                                            {
                                                question.img_e !=="" && question.img_e !==undefined
                                                ?
                                                <div style={{
                                                    width: "90%",
                                                    height: "200px",
                                                    margin: "10px auto",
                                                    textAlign: "center"
                                                }}>
                                                    <img src={props.api+question.img_e} alt="" style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "contain"
                                                    }} />
                                                </div>
                                                :
                                                ""
                                            }
                                        </button>
                                        :
                                        ""
                                    }
                                    
                                </div>
                                :
                                ""
                                
                            )
                        })
                    }
                </>
            }
        </div>
     );
}
 
export default QuestionArranger;