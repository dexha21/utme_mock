const SetInnerHTML = (props) => {
    return ( 
        <div style={{ }} id={props.id} dangerouslySetInnerHTML={{__html: String(props.value).replaceAll("\n", "<br/>").replaceAll("?nl>","&#92;n")}}>

        </div>
    );
}
 
export default SetInnerHTML;