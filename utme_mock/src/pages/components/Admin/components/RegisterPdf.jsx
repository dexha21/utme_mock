import Logo from "../../../../assets/img/logo.png"

const RegisterPdf = (props) => {

    const arr_subject = props.data.subject_combination.split(',')

    const printN = () => {
        window.print()
    }

    return(
        <div style={{
            width: "100%",
            height:"100%",
            position:"fixed",
            top:"0px",
            left:"0px",
            zIndex: "99999",
            background: "#fff",
            overflow: "scroll",
        }}>
            <div className="hide_print" style={{
                background: "#000",
                color: "#fff",
                padding: "8px 10px",
                textAlign: "right"
            }}>
                {console.log(props.data)}
                <button className="btn btn-danger" onClick={() => {
                    props.setReg_pdf()
                    props.setUser_d({})
                }}>
                    Go back
                </button>
                <button style={{
                    marginLeft:"8px"
                }} className="btn btn-success" onClick={() => {
                    printN()
                }}>
                    Print
                </button>
            </div>
            <div style={{
                width: "620px",
                height:"fit-content",
                padding:"20px 15px",
                margin: "12px auto",
                fontSize:"13.5px",
                background: "#fff",
                textAlign: "left",
                lineHeight: "25px",
                position: "relative",
                fontFamily:"times-new-roman"
            }}>
                {/* header */}
                <div style={{
                    position: "relative"
                }}>
                    <div style={{
                        position: "absolute",
                        width: "70px",
                        height: "70px",
                        left: "0px",
                        top: "50px"
                    }}>
                        <img src={Logo} alt="" style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                        }} />
                    </div>

                    <div style={{
                        textAlign: "center",
                        borderBottom: "2px solid #f2f2f2"
                    }}>
                        <span style={{
                            color: "#28a745",
                            fontSize: "24px",
                            display: "block",
                            fontWeight: "bolder"
                        }}>
                            JOINT ADMISSION AND MATRICULATION BOARD
                        </span>
                        <span style={{
                            color: "#dc3545",
                            display: "block",
                            fontSize: "12.5px",
                            textAlign: "right"

                        }}>
                            ...enhancing academic excellence
                        </span>
                        <span style={{
                            background: "#28a745",
                            fontSize: "14px",
                            display: "block",
                            color: "#fff",
                            width: "fit-content",
                            margin: "-4px auto",
                            padding: "1px 7.5px",
                            borderRadius: "20px"
                        }}>
                            Unified Tertiary Matriculation Examination
                        </span>
                        <span style={{
                            color: "#28a745",
                            fontSize: "19px",
                            display: "block",
                            marginTop: "20px",
                            fontWeight: "bolder"
                        }}>
                            MOCK SLIP
                        </span>
                    </div>
                </div>
                {/* body */}
                <div style={{
                    position: "relative"
                }}>
                    <div style={{
                        marginTop: "15px"
                    }}>
                        <b style={{
                            fontSize: "15px"
                        }}>PERSONAL DETAILS:</b>
                        <br/>
                        <b>
                            Surname: 
                        </b>
                        &nbsp;
                        {props.data.surname}
                        <br/>
                        <b>
                            First Name: 
                        </b>
                        &nbsp;
                        {props.data.firstname}
                        <br/>
                        <b>
                            Other Name: 
                        </b>
                        &nbsp;
                        {props.data.othername}
                        <br/>
                        <b>
                            GSM Number: 
                        </b>
                        &nbsp;
                        {props.data.phone}
                    </div>
                    <div style={{
                        position: "absolute",
                        width: "105px",
                        height: "125px",
                        right: "0px",
                        top: "0px"
                    }}>
                        <img src={props.img} alt={props.data.firstname} style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover"
                        }} />
                    </div>
                    <div style={{
                        marginTop: "30px"
                    }}>
                        <b style={{
                            fontSize: "15px"
                        }}>EXAMINATION DETAILS:</b>
                        <br/>
                        <b>
                            Registration Number: 
                        </b>
                        &nbsp;
                        {props.data.reg_no}
                        <br/>
                        <b>
                            Examination Town: 
                        </b>
                        &nbsp;
                        Benin City, Edo State.
                        <br/>
                        <table>
                            <tbody>
                                <tr>
                                    <td>
                                        <b>
                                            Examination Centre Name: 
                                        </b>
                                    </td>
                                    <td>
                                        UNIBEN TUTORIALS, ICT Center, Down Basement, Beside Uniben Water Factory, Off Old Pharmacy, University of Benin, Ugbowo.
                                    </td>
                                </tr>
                                <tr>
                                    <td>
                                        <b>
                                            Examination Date and Time: 
                                        </b>
                                    </td>
                                    <td>
                                        {props.data.exam_date}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        
                        
                    </div>

                    <div style={{
                        marginTop: "30px"
                    }}>
                        <b style={{
                            marginRight:"5px",
                            fontSize: "15px"
                        }}>
                            UTME SUBJECTS:
                        </b>
                        {
                            arr_subject.map((subject, key) => {
                                return (
                                    <span key={key}>
                                        {subject} &nbsp;
                                    </span>
                                )
                            })
                        }
                    </div>
                </div>
                {/* footer */}
                <div style={{
                    textAlign: "left",
                    fontSize: "12px",
                    lineHeight: "17px",
                    color: "#28a745",
                    marginTop: "30px"
                }}>
                    <b>NOTE:</b>
                    <ul>
                        <li>DO NOT bring your Wrist Watch, Mobile Phone, Electronic Device, Pen/Biro or Bag to the Examination Centre.</li>
                        <li>You are advised to keep a copy of this SLIP for reference purposes.</li>
                        <li>You will be marked absent if you DO NOT sit for the exam as indicated above and will forfeit the RIGHT to
                        sit for the Examination.</li>
                        <li>There will be NO Change of Subject in the Examination Centre</li>
                        <li>Come as early as possible</li>
                    </ul>
                    
                    
                </div>
            </div>
        </div>
    )
}

export default RegisterPdf