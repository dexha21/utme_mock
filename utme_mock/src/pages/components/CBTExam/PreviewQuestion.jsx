import { X } from "react-bootstrap-icons";
import Button from "../Public/Button";

const PreviewQuestion = (props) => {
    return ( 
        <div className="preview_question" style={{
            marginTop: "5px"
        }}>
            <div style={{
                marginBottom: "12px"
            }}>
                <Button name={<X/>} onclick={() => props.setShowQuestionArranger(true)} error/>
                <b style={{
                    marginLeft: "20px",
                    fontSize: "20px",
                    fontWeight: "bolder",
                    color: "#28a745"
                }}>Preview</b>
            </div>
            <div>
                {
                    props.arr_subject.map((subject, numb) => {
                        return (
                            <div key={numb} >
                                <b style={{
                                    textTransform: "uppercase",
                                    color: "#28a745"
                                }}>
                                    {subject}:
                                </b>
                                <div>
                                    <div style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fit, minmax(40px, 1fr))",
                                        overflow: "hidden",
                                        gridGap: "5px",
                                        textAlign: "center",
                                        fontWeight: "bolder",
                                    }}>
                                        <span>
                                            Question No.
                                        </span>  
                                        <span>
                                            Answered
                                        </span> 
                                        <span>
                                            
                                        </span> 
                                    </div>
                                    {
                                        props.questions.filter((question) => question.subject===subject).map((question, key) => {
                                            return (
                                                <div key={key} onClick={() => {
                                                    props.setCurrentSubject(subject, key)
                                                    props.setShowQuestionArranger(true)
                                                }} style={{
                                                    display: "grid",
                                                    gridTemplateColumns: "repeat(auto-fit, minmax(40px, 1fr))",
                                                    overflow: "hidden",
                                                    gridGap: "5px",
                                                    textAlign: "center",
                                                    border: "1px solid #000",
                                                    marginTop: "3px",
                                                    borderRadius: "7px",
                                                    padding: "3px 4px"
                                                }}>
                                                    <span style={{
                                                        display: "block",
                                                        textAlign: "left",
                                                        padding: "5px"
                                                    }}>
                                                        {key+1}
                                                    </span>  
                                                    <span >
                                                        <span className={`btn ${question.user_ans!=="" ? "btn-success" : "btn-danger"} disabled `} >
                                                            {
                                                                question.user_ans!==""
                                                                ?
                                                                "Yes"
                                                                :
                                                                "No"
                                                            }
                                                        </span> 
                                                    </span>
                                                    <Button name="Go" />
                                                </div>
                                            )
                                        })
                                    }
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <Button onclick={
                () => {   
                    var confir = window.confirm("Are you sure you want to submit?")
                    if (confir) {
                        props.submit_question()
                    }
                }
            } styles={{
                marginTop: "4px",
                width: "100%",
                fontSize: "18px"
            }} name="Submit"/>
        </div>
    );
}
 
export default PreviewQuestion;