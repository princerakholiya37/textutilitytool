import React, { useState } from "react";

export default function TextForm() {
  const [text, setText] = useState("");
  const [octal, setOctal] = useState("");

  const handleOnchange = (event) => {
    setText(event.target.value);
  };

  const handleUpClick = () => {
    let newtext = text.toUpperCase();
    setText(newtext);
  };

  const handleLoclick = () => {
    let newtext = text.toLowerCase();
    setText(newtext);
  };

  const handleClearclick = () => {
    let newtext = "";
    setText(newtext);
    setOctal("");
  };

  const handleRevclick = () => {
    let newtext = text.split("").reverse().join("");
    setText(newtext);
  };

  const handleOctclick = () => {
    const octal = (text || "")
      .split("")
      .map((ch) => ch.charCodeAt(0).toString(8))
      .join(" ");
    setOctal(octal);
  };

  return (
    <>
      <div class="main-inner bg-slate-100 h-[100vh] p-3">
        <div class="container">
          <h1 className="bg-sky-200 text-slate-800 font-semibold text-center p-3 text-2xl md:text-4xl rounded-md">
            Enter The Text To Analyze Below
          </h1>
          <div class="mb-3">
            <textarea
              class="form-control"
              id="exampleFormControlTextarea1"
              rows="8"
              value={text}
              onChange={handleOnchange}
              placeholder="Enter Your Text.."
            ></textarea>
          </div>
          {octal && (
            <p className="bg-sky-200 p-2 rounded-md">
              <strong>Octal Value: </strong>
              {octal}
            </p>
          )}
          <div class="second-main">
            <div class="text-button flex flex-col md:flex-row justify-center">
              <button
                className="bg-fuchsia-200 p-2 md:mx-1 mb-2 rounded-md border-fuchsia-800 border-2"
                onClick={handleUpClick}
              >
                Convert To Uppercase
              </button>
              <button
                className="bg-fuchsia-200 p-2 md:mx-1 mb-2 rounded-md border-fuchsia-800 border-2"
                onClick={handleLoclick}
              >
                Convert To Lowercase
              </button>
              <button
                className="bg-fuchsia-200 p-2 md:mx-1 mb-2 rounded-md border-fuchsia-800 border-2"
                onClick={handleRevclick}
              >
                Reverse String
              </button>
              <button
                className="bg-fuchsia-200 p-2 md:mx-1 mb-2 rounded-md border-fuchsia-800 border-2"
                onClick={handleOctclick}
              >
                Show Octal
              </button>
              <button
                className="bg-fuchsia-200 p-2 md:mx-1 mb-2 rounded-md border-fuchsia-800 border-2"
                onClick={handleClearclick}
              >
                Clear Text
              </button>
            </div>
            <div class="inner-second md:border-2 md:border-slate-300 border-b-2 border-slate-300 my-2 bg-sky-100 flex flex-col items-center pt-3 shadow-md">
              <div class="second flex flex-col items-center md:block md:w-50">
                <h2 className="font-bold text-sky-800">
                  Your Text Summary
                </h2>
                <p className="text-center">
                  {text.split(/\s+/).filter(Boolean).length} Words and{" "}
                  {text.length} Characters
                </p>
                <p className="text-center">{0.008 * text.split("").length} Minutes Read</p>
              </div>
              <div class="border-b-2 border-slate-400 w-full"></div>
              <div class="third md:w-50">
                <h2 className="font-bold text-sky-800 text-center pt-3">Preview</h2>
                <p className="px-4">{text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
