import React, { useState ,useRef} from "react";
import "./Quiz.css";
import Questions from '../../assets/questions';
const Quiz = () => {
    const [index,setIndex]=useState(0);
    const [question,setQuestion]=useState(Questions[index]);
    const [lock,setLock]=useState(false);
    const [score ,setscore]=useState(0);
    const [result,setResult]=useState(false);
    const option1=useRef(null);
    const option2=useRef(null);
    const option3=useRef(null);
    const option4=useRef(null);
    const buttonRef=useRef(null);
const option_array=[option1,option2,option3,option4];
const next=()=>{
  if(lock===true){
         
          console.log(index)
          if(index===4){
            setResult(true);
            return 0;
            buttonRef.current.classList.add("disabled");
          }
          setIndex((prev)=>(prev+1))
        option_array.map((option)=>{
          option.current.classList.remove("correct");
          option.current.classList.remove("wrong");
return null;
        })
        setQuestion(Questions[index+1])

        setLock(false)
        }else{
          alert("Select atleast One of the four ")
        }
        


  
}
const checkAns=(e,ans)=>{
  if(lock===false){
    if(question.answer===ans){
      
      e.target.classList.add("correct");
      setLock(true)
      setscore(prev=>prev+1);
    }
    else{
      e.target.classList.add("wrong")
      setLock(true)
      option_array[question.answer-1].current.classList.add('correct');
}

        }
    }

    
  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {result?<>
      <h2>You Scored {score}</h2>
      <button onClick={()=>{setResult(false)
        setIndex(0)
setQuestion(Questions[0])
setLock(false)
setscore(0)
      }}>Reset</button>
      </>:<> <h2>{question.questionNo}. {question.question}</h2>
      <ul>
        <li ref={option1} onClick={(e)=>{checkAns(e,1)}}>{question.options[0]}</li>
        <li ref={option2} onClick={(e)=>{checkAns(e,2)}}>{question.options[1]}</li>
        <li ref={option3} onClick={(e)=>{checkAns(e,3)}}>{question.options[2]}</li>
        <li ref={option4} onClick={(e)=>{checkAns(e,4)}}>{question.options[3]}</li>
      </ul>
      <button onClick={()=>{
next()      
        }} ref={buttonRef}>Next</button>
      <div className="index">{index+1} of {Questions.length} questions</div></>}
     
    </div>
  );
};

export default Quiz;
