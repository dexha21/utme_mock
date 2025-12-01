import { Routes, Route } from 'react-router-dom'
import { useEffect, useState } from "react"
import AppStyle from './AppStyle';
import Cookies from "js-cookie"
import axios from "axios"

import Admin from '../pages/Admin';
import Home from '../pages/Home';
import Signin from '../pages/components/Home/Signin';
import CBTExam from '../pages/CBTExam';
import QuestionConverter from '../pages/QuestionConverter';

const Appview = (props) => {
    const [ongoingCBT, setOngoingCBT] =  useState([])

    const reg_no = Cookies.get("doejndsdrfe")
    
    useEffect(()=> {
        // fetch user subject
        let formData = new FormData()
        formData.append("authorization","2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type","check_if_exam_runnin")
        formData.append("reg_no",reg_no)       

        axios.post(props.api,formData).then((response) => {
            setOngoingCBT(response.data)
        }).catch((err) => {
            console.log(err)
        })
    },[props.api, reg_no])

    const checkLogin = () => {
        if (reg_no!=="" && reg_no !== undefined && reg_no !== null) {
            if (ongoingCBT.ongoing_exam) {
                return <Route path="*" element={<CBTExam api={props.api} />} />
            } else {
                return (
                    <>
                        <Route path="/" element={<Home api={props.api} />} />
                    </>
                )
            }
        } else {
            return (
                <>
                    <Route path="*" element={<Signin api={props.api} />} />
                </>
            )
        }
    }

    return (
        <>
            <AppStyle api={props.api} />
            <Routes>
                {checkLogin()}
                <Route path="/users/admin/" element={<Admin api={props.api} />} />
                <Route path="/dxh/quest/" element={<QuestionConverter api={props.api} />} />
            </Routes>
        </>
    );
   }
   
export default Appview;