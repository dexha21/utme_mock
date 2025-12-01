import { useEffect, useState } from "react"
import axios from "axios"
import ServerLoading from "../Public/ServerLoading"
import InputMethod from "../Public/InputMethod"
import Button from "../Public/Button"

const EditUser = (props) => {
    const [disabled, setDisabled] = useState(false)
    const [users, setUsers] = useState([])

    useEffect(() => {
        setDisabled(true)
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","fetch_all_user")
        axios.post(props.api,formData).then((response) => {
            setUsers(response.data)
            setDisabled(false)
        }).catch((err) => {
            console.log(err)
            setDisabled(false)
        })
    },[props.api])

    const changeUserDetails = (e) => {
        const name = e.target.name
        const value = e.target.value
        const inputid = e.target.getAttribute("inputid")

        const update_users = users.map((user) => {
            if (user.id===inputid) {
                if (name==="firstname") {
                    user.firstname=value
                }
                if (name==="surname") {
                    user.surname=value
                }
                if (name==="othername") {
                    user.othername=value
                }
                if (name==="phone") {
                    user.phone=value
                }
                if (name==="reg_no") {
                    user.reg_no=value
                }
                return user
            }
            return user
        })

        setUsers(update_users)

        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","update_user")      
        formData.append("id",inputid)
        formData.append("column",name)
        formData.append("value",value)  
          

        axios.post(props.api,formData).then((response) => {
            // console.log(response.data)
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
            }
        })
    }

    const changeImage = (e) => {
        let file = e.target.files
        if (file==="") {
            return
        }
        let id = e.target.getAttribute("inputid")
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","upload_user") 
        formData.append("id",id)
        formData.append("image", file[0])
        axios.post(props.api,formData).then((response) => {
            if (!response.data.error) {
                const update_users = users.map((user) => {
                    if (user.id===id) {
                        user.passport=response.data.image
                        return user
                    }
                    return user
                })
                setUsers(update_users)
            } else {
                alert(response.data.message)
            }
        }).catch((err) => {
            if (err) {
                alert("An error occured, please refresh and try again")
            }
        })
        e.target.value=""
    }
    return (
        <>
            <ServerLoading display={disabled} />
            <div className="container basic_container">
                {
                    users.map((user, key) => {
                        return (
                            <div key={key} style={{margin: "15px 0px", border: "2px solid #ccc", padding: "0px 10px"}}>
                                <div className="ele_grid">
                                    <InputMethod onChange={changeUserDetails} inputid={user.id} label="First Name: *" name="firstname" required defaultValue={user.firstname}/>
                                    <InputMethod onChange={changeUserDetails} inputid={user.id} label="Surname: *" name="surname" defaultValue={user.surname} required/>
                                    <InputMethod onChange={changeUserDetails} inputid={user.id} label="Other Name:" name="othername" defaultValue={user.othername}/>
                                    <InputMethod onChange={changeUserDetails} inputid={user.id} label="Phone Number: *" name="phone" required defaultValue={user.phone}/>
                                    <InputMethod onChange={changeUserDetails} label="Registration Number: *" name="reg_no" defaultValue={user.reg_no} inputid={user.id} required/>
                                    <div>
                                        <label htmlFor={`image_${user.id}`} >
                                            <img src={props.api+user.passport} alt="" style={{
                                                width: "100px",
                                                height: "auto",
                                                margin: "2px auto",
                                                display: "block"
                                            }}/>
                                            <span style={{display: "block", background: "steelblue", color: "#fff", textAlign: "center", margin: "3px auto"}}> Change </span>
                                        </label>
                                        <input inputid={user.id} id={`image_${user.id}`} onChange={changeImage} type="file" style={{display:"none"}} className="form-control"/>
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </>
    )
}

export default EditUser