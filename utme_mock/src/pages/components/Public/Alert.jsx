import { useState, useEffect } from "react"
import Button from "./Button"

const Alert = (props) => {
    const [time, setTimeout] = useState(30000)
    const [rF, setRF] = useState(false)
    
    const clearTime = () => {
        if (!rF) {
            setTimeout(0)
            if (!(props._true===undefined)) {
                props._true()
            }
            setRF(true)
        }
    }

    useEffect(() => {
        if (time > 0) {
            const interval = setInterval(() => {
                setTimeout(time-100);
            }, 100);

            return () => clearInterval(interval);
        } else {
            clearTime()
        }
        // eslint-disable-next-line
    }, [time]);


    return (
        <>
            {
                time>0
                ?
                <div style={{
                    position: "fixed",
                    width: "100%",

                }}>
                    <div style={{
                        width: "50%",
                        margin: "12px auto",
                        position: "relative",
                        boxShadow: "2px 2px 4px rgba(0, 0, 0, 0.2)",
                        height: "fit-content",
                        padding: "25px"
                    }}>
                        <div className="trns_primary_bg" style={{
                            width: "100%",
                            height: "fit-content",
                            borderRadius: "4px"
                        }}>
                            <div className="primary_bg" style={{
                                width: `${(time/30000)*100}%`,
                                height: "10px",
                                borderRadius: "4px",
                                transition: "all .3s"
                            }}>

                            </div>
                        </div>
                        <p>
                            Hiidiohdofiedfhhf dohfwpf dfp saoihfe edhpfwshe wf dlsaf
                            df hwefa
                            d fpio f
                        </p>
                        <Button name="OK" styles={{
                            position: "absolute",
                            right: "10px",
                            bottom: "10px"
                        }} onclick={clearTime} />
                    </div>
                </div>
                :
                ""
            }
        </>
    )
}

export default Alert