import InputMethod from "../Public/InputMethod"
import Button from "../Public/Button"
import { useState } from "react"
import ServerLoading from "../Public/ServerLoading"
import axios from "axios"
import Cookies from "js-cookie"
import Header from "../Public/Header"

const Signin = (props) => {
    const [disabled, setDisabled] = useState(false)
    const signin = (e) => {
        e.preventDefault()
        setDisabled(true)


        let reg_no = e.target.reg_no.value

        let string_reg_no = String(reg_no)
        let trim_reg_no = string_reg_no.replace(/ /g,'')
        if (trim_reg_no.length===0) {
            alert("reg_no can't be empty")
            setDisabled(false)
            return
        }

        
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","signin")
        formData.append("reg_no",string_reg_no)
        

        axios.post(props.api,formData).then((response) => {
            setDisabled(false)
            console.log(response.data)
            if (!response.data.error) {
                Cookies.set("doejndsdrfe",string_reg_no,{path: '/', expires: new Date(Date.now()+((3 * 60 * 60 * 1000) + (30 * 60 * 1000)))})
                Cookies.set("firstname", response.data.firstname,{path: '/', expires: new Date(Date.now()+((3 * 60 * 60 * 1000) + (30 * 60 * 1000)))})
                Cookies.set("surname", response.data.surname,{path: '/', expires: new Date(Date.now()+((3 * 60 * 60 * 1000) + (30 * 60 * 1000)))})
                Cookies.set("othername",response.data.othername,{path: '/', expires: new Date(Date.now()+((3 * 60 * 60 * 1000) + (30 * 60 * 1000)))})
                Cookies.set("passport",response.data.passport,{path: '/', expires: new Date(Date.now()+((3 * 60 * 60 * 1000) + (30 * 60 * 1000)))})
                Cookies.set("subject_combination",response.data.subject_combination,{path: '/', expires: new Date(Date.now()+((3 * 60 * 60 * 1000) + (30 * 60 * 1000)))})

                window.location.reload()
            } else {
                alert(response.data.message)
                return
            }
            
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        })
    }
    return (
        <>
            <Header noBtns/>
            <ServerLoading display={disabled} />
            <div id="myModal" className="mymodal highlight_background">
                <div className="modal-content bg_container">
                    <form onSubmit={signin}>
                        <div className="main">
                            <div className="modal-header primary_bg text_color">
                                Welcome
                            </div>
                            <div className="modal-body">
                                <InputMethod label="Jamb Registration Number:" name="reg_no" />
                            </div>

                        </div>
                        <div className="modal-footer">
                            <Button name="Continue" form />
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Signin