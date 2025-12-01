import { useRef } from "react";

const EQTextarea = (props) => {

    const textareaRef = useRef(null)

    const changeValue = (val) => {
        props.updateQuestion(props.id, props.type, val)
    }

    const changeimg = (e) => {
        props.changeOptionImg(props.id, props.type, e.target.files[0])
    }

    const removeImg = () => {
        props.removeOptImg(props.id, props.type)
    }

    const handleKeyDown = (event) => {
        if (event.ctrlKey && event.key === "i") {
            event.preventDefault()
            const textarea = textareaRef.current
            const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd)

            const modifiedText = `<i>${selectedText}</i>`
            const newText = textarea.value.substring(0, textarea.selectionStart) + modifiedText + textarea.value.substring(textarea.selectionEnd)
            props.updateQuestion(props.id, props.type, newText)
        }
        if (event.ctrlKey && event.key === "b") {
            event.preventDefault()
            const textarea = textareaRef.current
            const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd)

            const modifiedText = `<b>${selectedText}</b>`
            const newText = textarea.value.substring(0, textarea.selectionStart) + modifiedText + textarea.value.substring(textarea.selectionEnd)
            props.updateQuestion(props.id, props.type, newText)
        }
        if (event.ctrlKey && event.key === "u") {
            event.preventDefault()
            const textarea = textareaRef.current
            const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd)

            const modifiedText = `<ins>${selectedText}</ins>`
            const newText = textarea.value.substring(0, textarea.selectionStart) + modifiedText + textarea.value.substring(textarea.selectionEnd)
            props.updateQuestion(props.id, props.type, newText)
        }
        if (event.ctrlKey && event.key === "=") {
            event.preventDefault()
            const textarea = textareaRef.current
            const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd)

            const modifiedText = `<sub>${selectedText}</sub>`
            const newText = textarea.value.substring(0, textarea.selectionStart) + modifiedText + textarea.value.substring(textarea.selectionEnd)
            props.updateQuestion(props.id, props.type, newText)
        }
        if (event.ctrlKey && event.shiftKey && event.key === "+") {
            event.preventDefault()
            const textarea = textareaRef.current
            const selectedText = textarea.value.substring(textarea.selectionStart, textarea.selectionEnd)

            const modifiedText = `<sup>${selectedText}</sup>`
            const newText = textarea.value.substring(0, textarea.selectionStart) + modifiedText + textarea.value.substring(textarea.selectionEnd)
            props.updateQuestion(props.id, props.type, newText)
        }
    }

    return ( 
        <>
            <textarea className="form-control" onChange={(e) => {
                changeValue(e.target.value)
            }} ref={textareaRef} onKeyDown={handleKeyDown} value={props.typeValue}></textarea>
            {
                props.img
                ?
                <div style={{textAlign: "center"}}>
                    <div>
                        <label htmlFor={`image_${props.id}_${props.type}`} style={{
                            width: "100%",
                            height: props.img_val==="" || props.img_val===undefined ? "fit-content" :"100px",
                            cursor: "pointer",
                            textAlign: "center",
                            padding: "5px",
                            border: "2px solid #e2e2e2"
                        }}>
                            {
                                props.img_val==="" || props.img_val===undefined
                                ? 
                                "Select an Image"
                                : 
                                <img src={props.api+props.img_val} alt="" style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "contain"
                                }}/>
                            }
                            
                        </label>
                        <input type="file" style={{display:"none"}} className="form-control" id={`image_${props.id}_${props.type}`} onChange={(e) => changeimg(e)} />
                    </div>
                    {
                        props.img_val!=="" && props.img_val!==undefined
                        ?
                        <button className="btn_primary" onClick={() => removeImg()}> Remove Image </button>
                        :
                        ""
                    }
                </div>
                :
                ""
            }
        </>
     );
}
 
export default EQTextarea;