import Button from "../Public/Button"

const Home = (props) => {
    return (
        <div className="container basic_container">
            <h2>
                Welcome Admin {props.username}
            </h2>
            <b>Activities: </b>
            <div className="ele_grid">
                <Button name="Mock Registration" onclick={() => props.setLink("register")} />
                <Button name="Print Mock Slip" onclick={() => props.setLink("print_mock_slip")} />
                <Button name="Edit Question" onclick={() => props.setLink("edit_question")} />
                <Button name="Edit User" onclick={() => props.setLink("edit_user")} />
                <Button name="Check All Result" onclick={() => props.setLink("check_result")} />
                <Button name="Download Question" onclick={() => props.setLink("download_question")} />
                <Button name="Download Image URL" onclick={() => props.setLink("question_img_url")} />
                <Button name="Insert Questions" onclick={() => props.setLink("insert_questions")} />
                <Button name="Insert Questions Text" onclick={() => props.setLink("insert_questions_text")} />
                <Button name="View All Questions" onclick={() => props.setLink("view_all_question")} />
                <Button name="Logout"  onclick={() => {
                    var conf = window.confirm("Logout")
                    if (conf) {
                        window.location.reload()
                    }
                }} error />
            </div>
        </div>
    )
}

export default Home