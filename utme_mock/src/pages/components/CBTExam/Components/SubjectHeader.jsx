import { useCallback} from "react";
import Button from "../../Public/Button";

const SubjectHeader = (props) => {
    
    const inputSelectedSubject = useCallback( (subject) => {
        props.setCurrentSubject(subject,0)
        // eslint-disable-next-line
    },[])


    const subjectChanger = (subject) => {
        if (subject==="Accounts - Principles of Accounts") {
            return "Acct"
        }
        if (subject==="Agricultural Science") {
            return "Agric"
        }
        if (subject==="Animal Husbandry") {
            return "Animal Hus."
        }
        if (subject==="Biology") {
            return "Bio"
        }
        if (subject==="Book Keeping") {
            return "BK"
        }
        if (subject==="Christian Religious Knowledge") {
            return "CRK"
        }
        if (subject==="Chemistry") {
            return "Chem"
        }
        if (subject==="Civic Education") {
            return "Civic"
        }
        if (subject==="Computer Studies") {
            return "Comp. Stud."
        }
        if (subject==="Data Processing") {
            return "Data Proc."
        }
        if (subject==="Economics") {
            return "Econs"
        }
        if (subject==="Fine Arts") {
            return "F. Arts"
        }
        if (subject==="Further Mathematics") {
            return "F. Maths"
        }
        if (subject==="Geography") {
            return "Geo"
        }
        if (subject==="Literature in English") {
            return "Lit."
        }
        if (subject==="History") {
            return "Hist."
        }
        if (subject==="Home Economics") {
            return "Home Econs"
        }
        if (subject==="Islamic Religious Knowledge") {
            return "ISK"
        }
        if (subject==="Marketing") {
            return "Mark."
        }
        if (subject==="Mathematics") {
            return "Maths"
        }
        if (subject==="Physical Education") {
            return "Phys Edu."
        }
        if (subject==="Physics") {
            return "Phys"
        }
        if (subject==="Government") {
            return "Gov"
        }
        if (subject==="The Life Changer") {
            return "Life Changer"
        }
        
        

        return subject
    }

    return ( 
        <div className="subject_holder">
            {
                props.arr_subject.map((subject, key) => {
                    return (
                        <Button 
                            onclick={() => inputSelectedSubject(subject)}
                            key={key}
                            name={subjectChanger(subject)}
                            className={
                                props.subject=== subject
                                ?
                                "primary_text white_bg"
                                :
                                "primary_bg text_color"
                            }
                        />
                    )
                })
            }
        </div>
    );
}
 
export default SubjectHeader;