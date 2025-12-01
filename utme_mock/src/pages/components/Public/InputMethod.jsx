import { useEffect, useState } from "react"
import { Eye, EyeSlash } from "react-bootstrap-icons"

const InputMethod = (props) => {
    const [pwdExt, setPwdExt] = useState(false)
    const [pwd, setPwd] = useState(true)
    const [checklist, setChecklist] = useState(false)
    const [type, setType] = useState("text")

    useEffect(() => {
        if (props.password) {
            setPwdExt(true)
            setType("password")
        }
        if (props.checklist) {
            setChecklist(true)
            setType("checkbox")
        }
    },[props.password, props.checklist])

    const changeType = () => {
        setPwd(!pwd)
    }

    return (
        <>
                
            {
                pwdExt
                ?
                <div className="form-group">
                    <label title={props.title}>
                        {props.label}
                    </label>
                    <input 
                        type={pwd ? "password" : "text"} 
                        className="form-control pswd" 
                        disabled={props.disabled}
                        name={props.name} 
                        required={props.required}
                        style={{
                            
                        }}
                    />
                    <button className="toggle_btn" onClick={changeType} type="button">
                        {pwd ? <Eye /> : <EyeSlash />}
                    </button>
                </div>
                :
                checklist
                ?
                <div style={{
                    padding: "5px 8px",
                    background: "inherit",
                    textAlign: "left"
                }}>
                    <input 
                        type={type}  
                        name={props.name} 
                        value={props.value}
                        id={props.value}
                        disabled={props.disabled}
                        defaultChecked={props.checked}
                    />
                    <label 
                        htmlFor={props.value}
                        title={props.title}
                        style={{
                            marginLeft: "8px",
                            cursor: "pointer"
                        }}>
                        {props.label}
                    </label>
                </div>
                :
                <div className="form-group">
                    <label title={props.title}>
                        {props.label}
                    </label>
                    <input 
                        type={type} 
                        className="form-control" 
                        name={props.name} 
                        disabled={props.disabled}
                        required={props.required}
                        defaultValue={props.defaultValue}
                        onChange={props.onChange}
                        inputid={props.inputid}
                        style={{
                            
                        }}
                    />
                </div>
            }
        </>
    )
}
export default InputMethod