import { useState } from "react"
import Button from "../Public/Button"
import InputMethod from "../Public/InputMethod"
import ServerLoading from "../Public/ServerLoading"
import axios from "axios"
import RegisterPdf from "./components/RegisterPdf"

const PrintMockSlip = (props) => {
    const [disabled, setDisabled] = useState(false)
    const [user_d, setUser_d] = useState({})
    const [reg_pdf, setReg_pdf] = useState(false)
    const [img, setImg] = useState("")
    const printMockSlip = (e) => {
        e.preventDefault()
        const reg_no = String(e.target.reg_no.value).trim()
        setDisabled(true)

        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","print_mock_slip")
        formData.append("reg_no",reg_no)
        axios.post(props.api,formData).then((response) => {
            console.log(response.data)
            if (response.data.error===undefined) {
                setUser_d(response.data)
                setImg(props.api+response.data.passport)
                setReg_pdf(true)
            } else {
                alert("Registration Number is not correct, Ozwor")
            }
            setDisabled(false)
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        })

    }

    return (
        <>
            <ServerLoading display={disabled} />
            {
                reg_pdf
                ?
                <RegisterPdf data={user_d} setReg_pdf={setReg_pdf} setUser_d={setUser_d} img={img} />
                :
                <div id="myModal" className="mymodal highlight_background">
                    <div className="modal-content bg_container">
                        <form onSubmit={printMockSlip}>
                            <div className="main">
                                <div className="modal-header primary_bg text_color">
                                    Print Mock Slip
                                </div>
                                <div className="modal-body">
                                    <InputMethod label="Enter Jamb Registration Number:" name="reg_no" />
                                </div>

                            </div>
                            <div className="modal-footer">
                                <Button name="Continue" form />
                            </div>
                        </form>
                    </div>
                </div>
            }
            
        </>
    )
}

export default PrintMockSlip