import { createContext, useState } from "react";
import generateGeminiResponse from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const delayPara = (index, nextWord) => {
    setTimeout(function (){
      setResultData((prev) => prev + nextWord);
    },75*index)
  };

  const newChat=()=>{
    setLoading(false);// in case if user clicks new chat while loading 
    setShowResult(false);// because we want to hide the previous result
  }



  const onSent = async (prompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);
    let response;
    if(prompt!=undefined){// when user clicks on previous prompt 
      response = await generateGeminiResponse(prompt);
      setRecentPrompt(prompt);// in case user wants to send a prompt from previous prompts and not from input box
    }
    else{
      setPrevPrompts((prev) => [...prev, input]);// add the current prompt to previous prompts because user sent it from input box
      setRecentPrompt(input);// update recent prompt
      response = await generateGeminiResponse(input);
    }

    // Gemini API sends response in this format -> "This is **bold** text and this is *new line*"
    // So we need to convert it to HTML format
    let responseArray = response.split("**");
    let newResponse = "";
    for (let i = 0; i < responseArray.length; i++) {
      if (i === 0 || i % 2 !== 1) {
        newResponse += responseArray[i];
      } else {
        newResponse += "<b>" + responseArray[i] + "</b>";
      }
    }
    let newResponse2=newResponse.split("*").join("</br>");
    let newResponseArray=newResponse2.split(" ");
    for(let i=0;i<newResponseArray.length;i++){
      const nextWord=newResponseArray[i];
      delayPara(i,nextWord+" ");
    }
    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    recentPrompt,
    setRecentPrompt,
    input,
    setInput,
    showResult,
    setShowResult,
    loading,
    setLoading,
    resultData,
    setResultData,
    newChat
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
