import axios from "axios"
import { useState } from "react"
import Button from "../Public/Button"

const InsertQuestionText = ({ api }) => {
 const [ subject, setSubject ] = useState("")
 const [ year, setYear ] = useState("")
 const [ topic, setTopic ] = useState("")
 const [ newQuestions, setNewQuestions ] = useState([])

 
 
 const redefinedText = (e) => {
  let arrText = [];
  const text = e.target.value;
  const q = text.split(/\n\d+\./g).map((qq) => {
   let quest = "",
    answer = "",
    a = "",
    b = "",
    c = "",
    d = "",
    optE = "";
   qq.split(/\n/).forEach((line) => {
    if (line.trim()) {
     if (line.startsWith("Answer:")) {
      answer = line.replace("Answer:", "").trim();
     } else if (line.toLowerCase().startsWith("a.")) {
      a = line.replace(/^[aA]\./, "").trim();
     } else if (line.toLowerCase().startsWith("b.")) {
      b = line.replace(/^[bB]\./, "").trim();
     } else if (line.toLowerCase().startsWith("c.")) {
      c = line.replace(/^[cC]\./, "").trim();
     } else if (line.toLowerCase().startsWith("d.")) {
      d = line.replace(/^[dD]\./, "").trim();
     } else if (line.toLowerCase().startsWith("e.")) {
      optE = line.replace(/^[eE]\./, "").trim();
     } else {
      quest = line.trim();
     }
    }
   });
   return {
    subject: subject,
    question_year: year,
    topic: topic,
    question: quest,
    answer: answer,
    A: a,
    B: b,
    C: c,
    D: d,
    E: optE
   };
  });  
  setNewQuestions(q);
 };


 const UploadQuestions = async () => {
  try {
   const response = await axios.post(api, {
    authorization: "2dkn3KN38JJ*d!den_-dkDN",
    run_type: "upload_new_question",
    questions: newQuestions
   });   
   if (!response.data.error) {
    alert("Uploaded!")
    setNewQuestions([])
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
   <form >
    <div className="form-group">
     <label >Subject</label>
     <input type="text" onChange={(e) => setSubject(e.target.value)} value={subject} className="form-control" />
    </div>
    <div className="form-group">
     <label >Year</label>
     <input type="text" onChange={(e) => setYear(e.target.value)} value={year} className="form-control" />
    </div>
    <div className="form-group">
     <label >Topic</label>
     <input type="text" onChange={(e) => setTopic(e.target.value)} value={topic} className="form-control" />
    </div>
    <div className="form-group">
     <label >Questions</label>
     <textarea placeholder={`[question]
[option A]
[option B]
[option C]
[option D]
[answer]
[explanation]
`} onChange={redefinedText} rows={10} className="form-control"></textarea>
    </div>

    {
     newQuestions.length>0 && newQuestions[0]?.answer && (
      <Button onclick={UploadQuestions} name="submit"/>
     )
    }
   </form>
  </div>
 )
}

export default InsertQuestionText