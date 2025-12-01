const TotalQuestionNumber = (props) => {
    return ( 
        <div className="Total_number_question">
            <div className="total_numb_quest_holder">
                {/*   */}
                {
                    props.questions.filter((question) => question.subject.trim()===props.currSub).map((question, key) => {
                        return (
                            <div key={key} onClick={() => {
                                props.setCurrentSubject(props.currSub, key)
                            }} className={`${(props.currQuest === (key)) ? "curQuest":""} ${question.user_ans!==""?"ansQuest":""}`} >
                                {key+1}  
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
}
 
export default TotalQuestionNumber;