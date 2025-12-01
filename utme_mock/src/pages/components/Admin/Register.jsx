import { useState } from "react"
import Button from "../Public/Button"
import InputMethod from "../Public/InputMethod"
import axios from "axios"
import ServerLoading from "../Public/ServerLoading"
import RegisterPdf from "./components/RegisterPdf"

const Register = (props) => {
    const [disabled, setDisabled] = useState(false)
    const [user_d, setUser_d] = useState({})
    const [reg_pdf, setReg_pdf] = useState(false)
    const [img, setImg] = useState("")

    
    
    const img_set = (event) => {
        if (event.target.files && event.target.files[0]) {
            var reader = new FileReader()
            reader.onload = function (e) {
                setImg(e.target.result)
            }
            reader.readAsDataURL(event.target.files[0])
        }

    }

    const register = (e) => {
        e.preventDefault()
        const firstname = String(e.target.firstname.value).trim()
        const surname = String(e.target.surname.value).trim()
        const othername = String(e.target.othername.value).trim()
        const phone = String(e.target.phone.value).trim()
        const reg_no = String(e.target.reg_no.value).trim()

        let e_firstname = firstname.replaceAll(" ","")
        let e_surname = surname.replaceAll(" ","")
        // let e_othername = othername.replaceAll(" ","")
        let e_phone = phone.replaceAll(" ","")
        let e_reg_no = reg_no.replaceAll(" ","")

        if (e_firstname===""||e_surname===""||e_phone===""||e_reg_no==="") {
            alert("Fill all requirred field!")
            return
        }

        let count = 0
        let arr_subject = ""

        for (let i = 0; i < e.target.subjects.length; i++) {
            const element = e.target.subjects[i];
            if (element.checked) {
                count += 1
                arr_subject += ","+element.value
            }
        }

        arr_subject = arr_subject.replace(",","")

        if (count < 4) {
            alert("Number of subject must be 4")
            return
        }

        setDisabled(true)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","register_mock")
        formData.append("firstname",firstname)
        formData.append("surname",surname)
        formData.append("othername",othername)
        formData.append("phone",phone)
        formData.append("reg_no",reg_no)
        formData.append("subjects", arr_subject)
        formData.append("admin",props.username)
        formData.append("img", e.target.passport.files[0])

        axios.post(props.api,formData).then((response) => {
            if (!response.data.error) {
                setUser_d({
                    firstname: firstname,
                    surname: surname,
                    othername: othername,
                    phone: phone,
                    reg_no: reg_no,
                    subject_combination: arr_subject,
                    exam_date: response.data.sel_date
                })
                setReg_pdf(true)
                // console.log(response.data)
            } else {
                setUser_d({})
                alert(response.data.message)
            }
            // console.log(response.data)
            setDisabled(false)
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        })

    }
    return (
        <>
            <ServerLoading display={disabled} />
            <div className="container basic_container">
                <h2>Mock Registration</h2>
                {
                    reg_pdf
                    ?
                    <RegisterPdf data={user_d} setReg_pdf={setReg_pdf} setUser_d={setUser_d} img={img} />
                    :
                    <form onSubmit={register}>
                        <b>Personal Data</b>
                        <div className="ele_grid">
                            <InputMethod label="First Name: *" name="firstname" required/>
                            <InputMethod label="Surname: *" name="surname" required/>
                            <InputMethod label="Other Name:" name="othername"/>
                            <InputMethod label="Phone Number: *" name="phone" required/>
                        </div>
                        <div className="form-group" style={{
                            marginBottom: "20px"
                        }}>
                            <label htmlFor="passport" className="form-label">
                                Select Passport
                            </label>
                            <input onChange={img_set} type="file" accept="image/*" id="passport" name="passport" className="form-control" />
                        </div>
                        <b>Examination Details</b>
                        <InputMethod label="Registration Number: *" name="reg_no" required/>
                        <br/>
                        <b>UTME Subjects: </b>
                        <div className="ele_grid">
                            <InputMethod label="Use of English" name="subjects" value="English" title={"Use of English is compulsory"} checked checklist disabled/>
                            <InputMethod label="Mathematics" name="subjects" value="Mathematics" checklist/>
                            <InputMethod label="Biology" name="subjects" value="Biology" checklist/>
                            <InputMethod label="Chemistry" name="subjects" value="Chemistry" checklist/>
                            <InputMethod label="Physics" name="subjects" value="Physics" checklist/>
                            <InputMethod label="Literature" name="subjects" value="Literature in English" checklist/>
                            <InputMethod label="Government" name="subjects" value="Government" checklist/>
                            <InputMethod label="C.R.K." name="subjects" value="Christian Religious Knowledge" checklist/>
                            <InputMethod label="Economics" name="subjects" value="Economics" checklist/>
                        </div> 
                        <Button name="Submit" form styles={{marginTop: "12px", width: "100%"}} />
                    </form>
                }
                
            </div>
        </>
    )
}

export default Register