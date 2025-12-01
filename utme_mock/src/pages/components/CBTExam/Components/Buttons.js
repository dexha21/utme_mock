import React from "react";
import "./styles/Buttons.css";
import Button from "../../Public/Button";
// import CALCULATOR_BUTTONS from "./CalculatorButtons";

const Buttons = ({ inputHandler, clearInput, backspace, changePlusMinus, calculateAns }) => {
  document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("equalbtn").click();
    }
  });

  return (
    <div className="show-btn">
      <Button name={"AC"} className="btn_calc exp" onclick={clearInput} error/>
      <Button name={"⌫"} className="btn_calc exp" onclick={backspace} info/>
      <Button name={"^"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={<>x<sup>2</sup></>} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"("} className="btn_calc exp" onclick={inputHandler} />
      <Button name={")"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"√"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"÷"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"7"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"8"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"9"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"x"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"4"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"5"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"6"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"-"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"1"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"2"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"3"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"+"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"±"} className="btn_calc exp" onclick={changePlusMinus} />
      <Button name={"0"} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"."} className="btn_calc exp" onclick={inputHandler} />
      <Button name={"="} className="btn_calc exp" id="equalbtn" onclick={calculateAns} />
    </div>
  );
};

export default Buttons;
