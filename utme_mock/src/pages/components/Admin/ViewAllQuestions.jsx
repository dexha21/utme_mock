import { useEffect, useState } from "react";
import axios from "axios";
import ServerLoading from "../Public/ServerLoading";
import SetInnerHTML from "../Public/SetInnerHTML"

const ViewAllQuestions = (props) => {
 const [allSubject, setAllSubject] = useState([])
 const [questions, setQuestions] = useState([])
 const [subjectS, setSubjectS] = useState([])
 const [loading, setLoading] = useState(false)


 const fetchAllQuest = (selectedSubject) => {
    if (!selectedSubject) {
        return
    }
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
            <>
                <option value="">
                    Select Subject
                </option>
                {
                    allSubject.map((subject, key) => {
                        return (
                            <option key={key}>
                                {subject.subject}
                            </option>
                        )
                    })
                }
            </>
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
                    <div key={key}>
                    <div>
                        { key+1 }. { <SetInnerHTML value={question.instruction} /> } { <SetInnerHTML value={question.question} /> }
                        <div>
                            {
                                question.image && (
                                    <div style={{ width: "200px", height: "200px" }}>
                                        <img src={props.api+question.image} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="" />
                                    </div>
                                )
                            }
                        </div>
                    </div>
                    {
                        question.A && (
                            <div>
                                A. { <SetInnerHTML value={question.A} /> }
                            </div>
                        )
                    }
                    {
                        question.img_a && (
                            <div style={{ width: "200px", height: "200px" }}>
                                <img src={props.api+question.img_a} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="" />
                            </div>
                        )
                    }
                    {
                        question.B && (
                            <div>
                                B. { <SetInnerHTML value={question.B} /> }
                            </div>
                        )
                    }
                    {
                        question.img_b && (
                            <div style={{ width: "200px", height: "200px" }}>
                                <img src={props.api+question.img_b} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="" />
                            </div>
                        )
                    }
                    {
                        question.C && (
                            <div>
                                C. { <SetInnerHTML value={question.C} /> }
                            </div>
                        )
                    }
                    {
                        question.img_c && (
                            <div style={{ width: "200px", height: "200px" }}>
                                <img src={props.api+question.img_c} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="" />
                            </div>
                        )
                    }
                    {
                        question.D && (
                            <div>
                                D. { <SetInnerHTML value={question.D} /> }
                            </div>
                        )
                    }
                    {
                        question.img_d && (
                            <div style={{ width: "200px", height: "200px" }}>
                                <img src={props.api+question.img_d} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="" />
                            </div>
                        )
                    }
                    {
                        question.E && (
                            <div>
                                E. { <SetInnerHTML value={question.E} /> }
                            </div>
                        )
                    }
                    {
                        question.img_e && (
                            <div style={{ width: "200px", height: "200px" }}>
                                <img src={props.api+question.img_e} style={{ width: "100%", height: "100%", objectFit: "contain" }} alt="" />
                            </div>
                        )
                    }
                    {
                        question.answer && (
                            <div>
                                Answer: { <SetInnerHTML value={question.answer} /> }
                            </div>
                        )
                    }           
                    </div>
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
 
export default ViewAllQuestions;