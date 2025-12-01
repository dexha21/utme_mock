import { useEffect, useState } from "react"
import axios from "axios"
import UserSheet from "./components/UserSheet"
import ServerLoading from "../Public/ServerLoading"

const CheckAllScore = (props) => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let formData = new FormData()
        formData.append("authorization", "2dkn3KN38JJ*d!den_-dkDN")
        formData.append("run_type", "fetch_all_user")

        axios.post(props.api,formData).then((response) => {
            try {
                setUsers(response.data)
            } catch (error) {
                alert("Can't fetch Users. Please refresh")
            }
            setLoading(false)
            // console.log(response.data)
        }).catch((err) => {
            if (err) {
                alert("Network Error, please refresh and try again")
            }
            setLoading(false)
        })
    })
    return (
        <>
            <ServerLoading display={loading} />
            <div className="basic_container" style={{width: "98%", margin: "10px auto"}}>
                <h2 style={{textAlign: "center", fontSize: "32px", fontWeight: "bolder"}}>UNIVERSITY OF BENIN TUTORIALS</h2>
                <h3 style={{textAlign: "center", fontSize: "28px", fontWeight: "bolder"}}>UTME Mock</h3>
                <h3 style={{textAlign: "center"}}>Result Sheet</h3>
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>
                                S/N
                            </th>
                            <th>
                                Name
                            </th>
                            <th>
                                Registration Number
                            </th>
                            <th>
                                Score
                            </th>
                            <th>
                                Total Score
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            users.length<1
                            ?
                            "No registered candidate"
                            : 
                            users.map((user, key) => {
                                return (
                                    <tr key={key}>
                                        <td>
                                            {key+1}
                                        </td>
                                        <UserSheet api={props.api} user={user} />
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                
                </table>
            </div>
        </>
    )
}

export default CheckAllScore