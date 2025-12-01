import SubjectHeader from "./Components/SubjectHeader";
import QuestionArranger from "./Components/QuestionArranger";

const CBTinterface = (props) => {

    return ( 
        <div>
            {
                props.arr_subject.length < 1
                ?
                ""
                :
                <SubjectHeader arr_subject={props.arr_subject} subject={props.currSub} setCurrentSubject={props.setCurrentSubject} />
            }
            <QuestionArranger questions={props.questions} subject={props.currSub} setCurrentQuestion={props.setCurrentQuestion} currQuest={props.currQuest} optionSelected = {props.optionSelected} setQuest_id={props.setQuest_id} api={props.api} />
        </div> 
    );
}
 
export default CBTinterface;