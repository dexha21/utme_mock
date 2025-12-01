import InputMethod from "../Public/InputMethod"
import Button from "../Public/Button"
import { useState } from "react"
import ServerLoading from "../Public/ServerLoading"
import axios from "axios"

const Signin = (props) => {
    const [disabled, setDisabled] = useState(false)
    const signinAdmin = (e) => {
        e.preventDefault()
        setDisabled(true)

        let username = e.target.username.value

        let string_username = String(username)
        let trim_username = string_username.replace(/ /g,'')
        if (trim_username.length===0) {
            alert("username can't be empty")
            setDisabled(false)
            return
        }

        let password = e.target.password.value

        let string_password = String(password)
        let trim_password = string_password.replace(/ /g,'')
        if (trim_password.length===0) {
            alert("Password can't be empty")
            setDisabled(false)
            return
        }

        
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","admin_signin")
        formData.append("username",string_username)
        formData.append("password",string_password)

        axios.post(props.api,formData).then((response) => {
            setDisabled(false)
            // console.log(response.data)
            if (!response.data.error) {
                props.setUserLogin(string_username, !response.data.error, response.data.role)
            } else {
                alert(response.data.message)
            }
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        })
    }
    return (
        <>
            <ServerLoading display={disabled} />
            <div id="myModal" className="mymodal highlight_background">
                <div className="modal-content bg_container">
                    <form onSubmit={signinAdmin}>
                        <div className="main">
                            <div className="modal-header primary_bg text_color">
                                Welcome Admin, Sign In
                            </div>
                            <div className="modal-body">
                                <InputMethod label="Username:" name="username" />
                                <InputMethod label="Password:" name="password" password />
                            </div>

                        </div>
                        <div className="modal-footer">
                            <Button name="Submit" form />
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Signin