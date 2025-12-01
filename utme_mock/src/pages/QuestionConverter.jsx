import { useState } from "react"
import Button from "./components/Public/Button"
import SetInnerHTML from "./components/Public/SetInnerHTML"

const QuestionConverter = () => {
    const [textarea, setTextarea] = useState("")
    const [output, setOutput] = useState("")

    const updateText = (e) => {
        setTextarea(e.target.value)
    }

    const qctmdb = () => {
        //trim and remove all extra spaces
        var removeSpace = textarea.replace(/ /g, " ").replace(/\n\s*\n/g, '\n')
        //sort subject
        let subject_arr = String(removeSpace).trim().split("?s>")
        const subjects = subject_arr.map((subject) => {
            const year_arr = subject.split("?y>")
            const years = year_arr.map((year)=> {
                const line_arr = year.split("\n")
                const lines = line_arr.map((line)=> {
                    if (line!=="" && line!==subject.split("\n")[0] && line!==year.split("\n")[0] ) {
                        line = "?q>"+line
                        line = line.replaceAll("(a)","?o>")
                        line = line.replaceAll("(b)","?o>")
                        line = line.replaceAll("(c)","?o>")
                        line = line.replaceAll("(d)","?o>")
                        line = line.replaceAll("(e)","?o>")
                        line = line.replaceAll("ANS","?a>")
                        const sql_start = `INSERT INTO past_questions(subject, question_year, question, A, B, C, D, E, answer) VALUES (`
                        const sql_end = `);`
                        let edited_question = subject.split("\n")[0]+"|"+year.split("\n")[0]+line.replaceAll("?q>","|").replaceAll("?o>","|").replaceAll("?a>","|")
                        const values = edited_question.split("|")
                        let store = ""
                        var redefinedVal = ""
                        if (values.length === 8) {
                            for (let i = 0; i < values.length; i++) {
                                if (i === 6) {
                                    redefinedVal = values[i].replaceAll("'","&#92;'").replaceAll('"','&#92;"')
                                    store += ',"'+redefinedVal+'"'+',"'+'"'
                                    
                                } else {
                                    redefinedVal = values[i].replaceAll("'","&#92;'").replaceAll('"','&#92;"')
                                    store += ',"'+redefinedVal+'"'
                                }
                                
                            }
                        } else if (values.length === 9) {
                            for (let i = 0; i < values.length; i++) {
                                redefinedVal = values[i].replaceAll("'","&apos;").replaceAll('"','&quot;')
                                store += ',"'+redefinedVal+'"'   
                            }
                        }
                        store = store.replace(",","")
                        if (store.trim()==="") {
                            store=""
                        } else {
                            store = sql_start + store + sql_end
                        }
                        
                        return store
                    }
                    return ""
                }).join("\n")
                return lines
            }).join("")
            return years
        }).join("")


        setOutput(subjects.trim())
    }

    const copyToClipboard = () => {
        var range = document.createRange();
        range.selectNode(document.getElementById("outputText"));
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        document.execCommand("copy");
        window.getSelection().removeAllRanges();
    }

    return (
        <div style={{
            width: "100%",
            height: "100%",
            position: "fixed",
            top: "0px",
            left: "0px",
            background: "#fff",
            padding: "10px 12px",
            overflow: "scroll"
        }}>
            {/* 
                rules: 
                    subject should be in a special line and should starts with ?s>
                    years should be in a single line and should starts with ?y>
                    each questions and answers should be on its on line and question doesn't needs to be numbered while answer options needs to be in (), e.g. (a)
            */}
            <div className="form-group">
                <textarea onChange={updateText} className="form-control" style={{height: "250px"}}></textarea>
            </div>
            <div className="ele_grid">
                <Button onclick={qctmdb} name="Quick convert Past Questions to mock db" styles={{width: "100%", display: "block"}} />
            </div>
            <div style={{
                overflowY: "scroll",
                overflowX: "hidden",
                height: "250px"
            }}>
                <SetInnerHTML value={output} id="outputText" />
            </div>
            <Button name="Copy to Clipboard" onclick={copyToClipboard} styles={{width: "100%", display: "block", marginTop: "8px"}} />
        </div>
    )
}

export default QuestionConverter