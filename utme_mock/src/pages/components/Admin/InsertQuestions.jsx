import { useState } from "react"
import Button from "../Public/Button"
import EQTextarea from "./components/EQTextarea"
import axios from "axios"

const InsertQuestions = ({ api }) => {
 const [ panel, setPanel ] = useState(true)
 const [ newQuestions, setNewQuestions ] = useState([])
 const [ subject, setSubject ] = useState("")
 const [ year, setYear ] = useState("")
 const [ topic, setTopic ] = useState("")

 const insertImage = async ( tempId, name, e) => {
  editQuestion(tempId, name, "Loading Image")
  let formData = new FormData()
  formData.append("authorization", "2dkn3KN38JJ*d!den_-dkDN")
  formData.append("run_type", "upload_new_question_image")
  formData.append("image", e.target.files[0])
  try {
   const response = await axios.post(api, formData);   
   if (!response.data.error) {
    editQuestion(tempId, name, response.data.image)
   } else {
    alert("error uploading image")
   }
  } catch(err) {
   alert(err.message)
  }

  e.target.value = ""
  
 }

 const createQuestion = () => {
  if (!subject || !year || !topic) {
   alert("all field are required!")
   return
  }
  setNewQuestions([
   ...newQuestions,
   {
    tempId: newQuestions.length+1,
    subject: subject,
    question_year: year,
    instruction: "",
    image: "",
    question: "",
    A: "",
    B: "",
    C: "",
    D: "",
    E: "",
    answer: "",
    explanation: "",
    topic: topic,
    img_a: "",
    img_b: "",
    img_c: "",
    img_d: "",
    img_e: "",
    img_explain: ""
   }
  ])
  setPanel(false)
 }
 
 const editQuestion = (tempId, name, value) => {
  const changedValue = newQuestions.map((row) => {
   if (row.tempId === tempId) {
    row[name] = value
    return row
   }
   return row
  })
  setNewQuestions(changedValue)
 }

 const deleteQuestion = (tempId) => {
  setNewQuestions(newQuestions.filter((q) => q.tempId !== tempId))
 }

 const UploadQuestions = async (e) => {
  e.preventDefault()
  try {
   const response = await axios.post(api, {
    authorization: "2dkn3KN38JJ*d!den_-dkDN",
    run_type: "upload_new_question",
    questions: newQuestions
   });   
   if (!response.data.error) {
    alert("Uploaded!")
    setNewQuestions([])
    setPanel(true)
   } else {
    alert("error uploading questions")
   }
   console.log(response.data);
   
  } catch(err) {
   alert(err.message)
  }
 }

 return (
  <div className="container" style={{
   margin: "auto",
   marginTop: "40px",
   maxWidth: "1000px",
   background:"#fff",
   padding: "12px 18px"
  }}>
   {
    !panel && newQuestions instanceof Array && (
     newQuestions.length > 0 && (
      <form onSubmit={UploadQuestions}>
       {
        newQuestions.map((row, key) => {
         return (
          <div key={row.tempId} style={{ border: "1px solid #aaa", padding: "4px 6px", marginTop: "6px" }}>
           <div>
            Question {key+1}
           </div>
           <div className="ele_grid">
            <div className="form-group">
             <label>Subject:</label>
             <EQTextarea typeValue={row.subject} type={"subject"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label>Year:</label>
             <EQTextarea typeValue={row.question_year} type={"question_year"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label>Topic:</label>
             <EQTextarea typeValue={row.topic} type={"topic"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label>Instructions:</label>
             <EQTextarea typeValue={row.instruction} type={"instruction"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label>Question:</label>
             <EQTextarea typeValue={row.question} type={"question"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label htmlFor={"image"+key}>
              <span>
               {
                row.image !== "" && (
                 row.image === "Loading Image" ?
                 "Uploading Image" :
                 <img src={api+row.image} style={{ width: "100px", height: "100px" }} />
                )
               }
              </span>
              <br />
              <span>
               Select question image
              </span>
             </label>
             <input id={"image"+key} type="file" style={{ display: "none" }} onChange={(e) => insertImage(row.tempId, "image", e)} />
             {
              row.image !== "Loading Image" && row.image !== "" && (
               <Button onclick={() => editQuestion(row.tempId, "image", "")} name={"Delete Image"} error />
              )
             }  
            </div>
            <div className="form-group">
             <label>Option A:</label>
             <EQTextarea typeValue={row.A} type={"A"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label htmlFor={"img_a"+key}>
              <span>
               {
                row.img_a !== "" && (
                 row.img_a === "Loading Image" ?
                 "Uploading Image" :
                 <img src={api+row.img_a} style={{ width: "100px", height: "100px" }} />
                )
               }
              </span>
              <br />
              <span>
               Select option A image
              </span>
             </label>
             <input id={"img_a"+key} type="file" style={{ display: "none" }} onChange={(e) => insertImage(row.tempId, "img_a", e)} />
             {
              row.img_a !== "Loading Image" && row.img_a !== "" && (
               <Button onclick={() => editQuestion(row.tempId, "img_a", "")} name={"Delete Image"} error />
              )
             }  
            </div>
            <div className="form-group">
             <label>Option B:</label>
             <EQTextarea typeValue={row.B} type={"B"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label htmlFor={"img_b"+key}>
              <span>
               {
                row.img_b !== "" && (
                 row.img_b === "Loading Image" ?
                 "Uploading Image" :
                 <img src={api+row.img_b} style={{ width: "100px", height: "100px" }} />
                )
               }
              </span>
              <br />
              <span>
               Select option B image
              </span>
             </label>
             <input id={"img_b"+key} type="file" style={{ display: "none" }} onChange={(e) => insertImage(row.tempId, "img_b", e)} />
             {
              row.img_b !== "Loading Image" && row.img_b !== "" && (
               <Button onclick={() => editQuestion(row.tempId, "img_b", "")} name={"Delete Image"} error />
              )
             }  
            </div>
            <div className="form-group">
             <label>Option C:</label>
             <EQTextarea typeValue={row.C} type={"C"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label htmlFor={"img_c"+key}>
              <span>
               {
                row.img_c !== "" && (
                 row.img_c === "Loading Image" ?
                 "Uploading Image" :
                 <img src={api+row.img_c} style={{ width: "100px", height: "100px" }} />
                )
               }
              </span>
              <br />
              <span>
               Select option C image
              </span>
             </label>
             <input id={"img_c"+key} type="file" style={{ display: "none" }} onChange={(e) => insertImage(row.tempId, "img_c", e)} />
             {
              row.img_c !== "Loading Image" && row.img_c !== "" && (
               <Button onclick={() => editQuestion(row.tempId, "img_c", "")} name={"Delete Image"} error />
              )
             }  
            </div>
            <div className="form-group">
             <label>Option D:</label>
             <EQTextarea typeValue={row.D} type={"D"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label htmlFor={"img_d"+key}>
              <span>
               {
                row.img_d !== "" && (
                 row.img_d === "Loading Image" ?
                 "Uploading Image" :
                 <img src={api+row.img_d} style={{ width: "100px", height: "100px" }} />
                )
               }
              </span>
              <br />
              <span>
               Select option D image
              </span>
             </label>
             <input id={"img_d"+key} type="file" style={{ display: "none" }} onChange={(e) => insertImage(row.tempId, "img_d", e)} />
             {
              row.img_d !== "Loading Image" && row.img_d !== "" && (
               <Button onclick={() => editQuestion(row.tempId, "img_d", "")} name={"Delete Image"} error />
              )
             }  
            </div>
            <div className="form-group">
             <label>Option E:</label>
             <EQTextarea typeValue={row.E} type={"E"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label htmlFor={"img_e"+key}>
              <span>
               {
                row.img_e !== "" && (
                 row.img_e === "Loading Image" ?
                 "Uploading Image" :
                 <img src={api+row.img_e} style={{ width: "100px", height: "100px" }} />
                )
               }
              </span>
              <br />
              <span>
               Select option E image
              </span>
             </label>
             <input id={"img_e"+key} type="file" style={{ display: "none" }} onChange={(e) => insertImage(row.tempId, "img_e", e)} />
             {
              row.img_e !== "Loading Image" && row.img_e !== "" && (
               <Button onclick={() => editQuestion(row.tempId, "img_e", "")} name={"Delete Image"} error />
              )
             }  
            </div>
            <div className="form-group">
             <label>Answer:</label>
             <EQTextarea typeValue={row.answer} type={"answer"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
            <div className="form-group">
             <label>Explanation:</label>
             <EQTextarea typeValue={row.explanation} type={"explanation"} updateQuestion={editQuestion} id={row.tempId}/>
            </div>
           </div>
            <div className="form-group">
             <label htmlFor={"img_explain"+key}>
              <span>
               {
                row.img_explain !== "" && (
                 row.img_explain === "Loading Image" ?
                 "Uploading Image" :
                 <img src={api+row.img_explain} style={{ width: "100px", height: "100px" }} />
                )
               }
              </span>
              <br />
              <span>
               Select Explanation image
              </span>
             </label>
             <input id={"img_explain"+key} type="file" style={{ display: "none" }} onChange={(e) => insertImage(row.tempId, "img_explain", e)} />
             {
              row.img_explain !== "Loading Image" && row.img_explain !== "" && (
               <Button onclick={() => editQuestion(row.tempId, "img_explain", "")} name={"Delete Image"} error />
              )
             }  
            </div>
           <Button styles={{ margin: "4px auto" }} name={"Delete Question"} error onclick={() => deleteQuestion(row.tempId)} />
          </div>
         )
        })
       }
       <div style={{ marginTop: "12px" }}>
        <Button name="Add Question" onclick={createQuestion} />
        <Button name="Show Panel" onclick={() => setPanel(true)} styles={{ marginLeft: "4px" }} />
        <Button name="Upload" form styles={{ marginLeft: "4px" }} />
       </div>
      </form>
     )
    )
   }

   {
    ( panel || !(newQuestions instanceof Array) || newQuestions.length < 1 ) && (
     <div>
      <div className="form-group">
       <label htmlFor="subject">
        Subject
       </label>
       <input type="text" name="subject" id="subject" onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="form-control" />
      </div>
      <div className="form-group">
       <label htmlFor="year">
        Year
       </label>
       <input type="text" name="year" id="year" onChange={(e) => setYear(e.target.value)} placeholder="Year" className="form-control" />
      </div>
      <div className="form-group">
       <label htmlFor="topic">
        Topic
       </label>
       <input type="text" name="topic" id="topic" onChange={(e) => setTopic(e.target.value)} placeholder="Topic" className="form-control" />
      </div>
      <div style={{ display: "flex", flexDirection: "row-reverse", marginTop: "9px" }}>
       <Button name="Continue" styles={{ marginLeft: "5px" }} onclick={createQuestion} success />
       {
        newQuestions instanceof Array && (
         newQuestions.length > 0 && (
          <Button name="Cancel" error onclick={() => setPanel(false)} />
         )
        )
       }
      </div>
     </div>
    )
   }
  </div>
 )
}

export default InsertQuestions