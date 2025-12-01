const CountdownTimer = (props) => {

    return (
    <div style={{
      background: "rgba(40, 167, 69, .3)",
      position: "relative",
      borderRadius: "18px",
      fontSize: "14px",
      overflow: "hidden"
    }}>
      <div style={{
        width: props.countdown*100/(props.time_end-props.time_started)+"%",
        background: "rgb(40, 167, 69)",
        height: "20px",
        borderRadius: "18px",
          
      }}>
        
      </div>
      <div style={{
          color: "#fff",
          position: "absolute",
          top: "0px",
          left: "50%",
          transform: "translate(-50%)"
        }}>
        {props.countdown !=="Loading Countdown..." ? (Math.floor(props.countdown/3600) < 10 ? "0" + Math.floor(props.countdown/3600) : Math.floor(props.countdown/3600)) + ":" + (Math.floor((props.countdown%3600)/60) < 10 ? "0" + Math.floor((props.countdown%3600)/60) : Math.floor((props.countdown%3600)/60)) + ":" + (props.countdown%60 < 10 ? "0" + props.countdown%60 : props.countdown%60) : "Loading Countdown..."} Left
      </div>
    </div>
  );
};

export default CountdownTimer;
