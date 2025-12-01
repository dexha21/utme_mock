import { useEffect, useState } from "react"
import Signin from "./components/Admin/Signin"
import Home from "./components/Admin/Home"
import Register from "./components/Admin/Register"
import Button from "./components/Public/Button"
import EditQuestion from "./components/Admin/EditQuestion"
import PrintMockSlip from "./components/Admin/PrintMockSlip"
import EditUser from "./components/Admin/EditUser"
import CheckAllScore from "./components/Admin/CheckAllScore"
import DownloadQuestion from "./components/Admin/DownloadQuestion"
import QuestionImgUrl from "./components/Admin/QuestionImgUrl"
import InsertQuestions from "./components/Admin/InsertQuestions"
import InsertQuestionText from "./components/Admin/InsertQuestionText"
import ViewAllQuestions from "./components/Admin/ViewAllQuestions"

const Admin = (props) => {
    const [link, setLink] = useState("")
    const [admin, setAdmin] = useState({
        id: "",
        role: ""
    })

    useEffect(() => {
        if (admin.id.trim()==="") {
            setLink("signin")
        }
    }, [admin])

    const setUserLogin = (username, worked, role) => {
        if (worked && username!=="") {
            setAdmin({
                id: username,
                role: role === "0" ? "admin" : "mod"
            })
            setLink("home")
        }
    }

    const page = () => {
        if (link==="signin") {
            return <Signin setUserLogin={setUserLogin} api={props.api} />
        }
        if (link==="home") {
            return <Home username={admin.id} setLink={setLink} />
        }
        if (link==="register") {
            return <Register username={admin.id} api={props.api}/>
        }
        if (link==="edit_question") {
            return <EditQuestion username={admin.id} api={props.api}/>
        }
        if (link==="print_mock_slip") {
            return <PrintMockSlip username={admin.id} api={props.api}/>
        }
        if (link==="edit_user") {
            return <EditUser username={admin.id} api={props.api}/>
        }
        if (link==="check_result") {
            return <CheckAllScore username={admin.id} api={props.api}/>
        }
        if (link==="download_question") {
            return <DownloadQuestion username={admin.id} api={props.api}/>
        }
        if (link==="question_img_url") {
            return <QuestionImgUrl username={admin.id} api={props.api}/>
        }
        if (link==="insert_questions") {
            return <InsertQuestions username={admin.id} api={props.api}/>
        }
        if (link==="insert_questions_text") {
            return <InsertQuestionText username={admin.id} api={props.api}/>
        }
        if (link==="view_all_question") {
            return <ViewAllQuestions username={admin.id} api={props.api}/>
        }
        
    }

    return (
        <>
            {
                link !=="home" && link !== "signin"
                ?
                <div style={{
                    padding: "12px"
                }} className="btn-group hide_print">
                    <Button name="Home" onclick={() => {setLink("home")}} />
                    <Button name="Logout" onclick={() => {
                        var conf = window.confirm("Logout")
                        if (conf) {
                            window.location.reload()
                        }
                    }} styles={{
                        marginLeft: "5px"
                    }} error/>
                </div>
                :
                ""
            }
            {page()}
        </>
    )
}

export default Admin