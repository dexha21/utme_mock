import { CalculatorFill, X } from "react-bootstrap-icons"
import Logo from "../../../assets/img/logo.png"
import Button from "./Button"
import Cookies from "js-cookie"
import { useState } from "react"
import Calculator from "../CBTExam/Components/Calculator"

const Header = (props) => {
    const [calc, setCalc] = useState(false)
    const logout = () => {
        var conf = window.confirm("Logout?")
        if (conf) {
            Cookies.remove("doejndsdrfe","",-1)
            Cookies.remove("firstname","",-1)
            Cookies.remove("surname","",-1)
            Cookies.remove("othername","",-1)
            Cookies.remove("passport","",-1)
            Cookies.remove("subject_combination","",-1)
            window.location.reload()
        }
    }

    return (
        <>
            <div 
                className="header"
                style={{
                    position: "relative",
                    display: "flex",
                    background: "#fff",
                    boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
                    padding: "6px 8px"
                }}>
                <div 
                    style={{
                        fontSize: "27px",
                        textAlign: "left"
                    }}
                    className="primary_text"
                >
                    <Button name="UTME MOCK" styles={{
                        padding: "0px 12px",
                        cursor: "default"
                    }} />
                </div>
                {
                    props.noBtns
                    ?
                    ""
                    :
                    <div style={{
                        position: "absolute",
                        right: "0px",
                        top: "0px",
                        padding: " 12px 8px"
                    }}>
                        <Button name="Logout" styles={{
                            padding: "3px 15px",
                            fontSize: "18px"
                        }} error onclick={logout} />
                        
                    </div>
                }
                {
                    props.calc
                    ?
                    <div style={{
                        position: "absolute",
                        right: "0px",
                        top: "0px",
                        padding: " 12px 8px",
                        zIndex: "99"
                    }}>
                        <Button name={<>{!calc?<CalculatorFill />:<X/>}</>} onclick={() => {
                            setCalc(!calc)
                        }} styles={{
                            padding: "3px 15px",
                            fontSize: "18px"
                        }}/>
                    </div>
                    :
                    ""
                }
                
            </div>

            {
                calc
                ?
                <Calculator />
                :
                ""
            }
            
        </>
    )
}

export default Header