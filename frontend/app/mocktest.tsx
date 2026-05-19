import React,{
useEffect,
useState
} from "react";

import {
View,
Text,
StyleSheet,
TouchableOpacity
} from "react-native";

import AsyncStorage from
"@react-native-async-storage/async-storage";

import axios from "axios";

import { router }
from "expo-router";

export default function MockTestScreen(){

const [review,setReview]=useState<any[]>([]);
const [questions,setQuestions]=useState<any[]>([]);
const [currentQuestion,setCurrentQuestion]=useState(0);
const [options,setOptions]=useState<any[]>([]);
const [score,setScore]=useState(0);

const [selected,setSelected]=
useState<number | null>(null);

const [exam,setExam]=useState("");
const [timeLeft,setTimeLeft]=useState(300);
const [isFinishing,setIsFinishing]=
useState(false);

useEffect(()=>{

fetchQuestions();

},[]);

useEffect(()=>{

if(
questions.length>0 &&
questions[currentQuestion]
){

fetchOptions(
questions[currentQuestion].question_id
);

}

},[
questions,
currentQuestion
]);

useEffect(()=>{

const timer=setInterval(()=>{

setTimeLeft(prev=>{

if(prev<=1){

clearInterval(timer);

finishTest();

return 0;

}

return prev-1;

});

},1000);

return ()=>clearInterval(timer);

},[]);

const fetchQuestions=
async()=>{

try{

const studentData=
await AsyncStorage.getItem(
"student"
);

const student=
JSON.parse(
studentData||"{}"
);

setExam(
student.target_exam
);

const response=
await axios.get(
"http://localhost:5000/questions"
);

 const shuffled=[...response.data];

for(
let i=shuffled.length-1;
i>0;
i--
){

const j=
Math.floor(
Math.random()*(i+1)
);

[shuffled[i],shuffled[j]]
=
[shuffled[j],shuffled[i]];

}

setQuestions(
shuffled.slice(0,10)
);

}
catch(error){

console.log(error);

}

};

const fetchOptions=
async(
questionId:number
)=>{

try{

const response=
await axios.get(
`http://localhost:5000/options/${questionId}`
);

setOptions(
response.data
);

}
catch(error){

console.log(error);

}

};

const finishTest=
async()=>{

if(isFinishing)
return;

setIsFinishing(true);

const finalScore=score;
const finalReview=[...review];

try{

const studentData=
await AsyncStorage.getItem(
"student"
);

const student=
JSON.parse(
studentData||"{}"
);

let mockId=1;

if(exam==="NEET"){
mockId=2;
}
else if(exam==="CET"){
mockId=3;
}
console.log(
"Final score:",
score
);

try{

await axios.post(

"http://localhost:5000/leaderboard",

{
mock_test_id:mockId,
student_id:student.student_id,
score:finalScore
}

);

}
catch(err){

console.log(
"Leaderboard save failed:"
);

console.log(err);

}

router.replace({

pathname:"/result",

params:{

score:finalScore,
total:questions.length,
review:JSON.stringify(
finalReview
)

}

});

}
catch(error){

console.log(error);

}

};

if(
questions.length===0
){

return(

<View style={styles.container}>
<Text style={styles.question}>
Loading Mock Test...
</Text>
</View>

);

}

const current=
questions[currentQuestion];

const minutes=
Math.floor(timeLeft/60);

const seconds=
timeLeft%60;

return(

<View style={styles.container}>

<View style={styles.topBar}>

<Text style={styles.questionCount}>
Question {currentQuestion+1}/{questions.length}
</Text>

<Text style={styles.timer}>
{minutes}:
{seconds.toString().padStart(2,"0")}
</Text>

</View>

<Text style={styles.subject}>
{exam} Mock Test
</Text>

<Text style={styles.question}>
{current.text}
</Text>

{
options.map((option,index)=>(

<TouchableOpacity

key={index}

style={[

styles.option,

selected===
option.option_id && {

backgroundColor:"#8B5CF6"

}

]}

onPress={()=>{

if(selected!==null)
return;

setSelected(
option.option_id
);

const reviewItem={

question:current.text,
correct:option.is_correct,

answer:

options.find(
(op:any)=>
op.is_correct
)?.text

};

setReview(
prev=>[
...prev,
reviewItem
]
);

if(
option.is_correct
){

setScore(
prev=>prev+10
);

}

}}

>

<Text style={styles.optionText}>
{option.text}
</Text>

</TouchableOpacity>

))
}

<TouchableOpacity

style={styles.nextButton}

disabled={
selected===null
}

onPress={()=>{

if(
currentQuestion===
questions.length-1
){

finishTest();

return;

}

setSelected(null);

setCurrentQuestion(
prev=>prev+1
);

}}

>

<Text style={styles.nextText}>

{
currentQuestion===
questions.length-1

?

"Finish Test"

:

"Next Question"
}

</Text>

</TouchableOpacity>

</View>

);

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#111827",
padding:25
},

topBar:{
flexDirection:"row",
justifyContent:"space-between",
marginTop:50,
marginBottom:30
},

questionCount:{
color:"white",
fontSize:18,
fontWeight:"600"
},

timer:{
color:"#F87171",
fontSize:18,
fontWeight:"bold"
},

subject:{
color:"#A78BFA",
fontSize:18,
marginBottom:15,
fontWeight:"600"
},

question:{
color:"white",
fontSize:28,
fontWeight:"bold",
marginBottom:35
},

option:{
backgroundColor:"#1F2937",
padding:20,
borderRadius:14,
marginBottom:18
},

optionText:{
color:"white",
fontSize:18
},

nextButton:{
backgroundColor:"#8B5CF6",
padding:18,
borderRadius:14,
alignItems:"center",
marginTop:25
},

nextText:{
color:"white",
fontSize:18,
fontWeight:"bold"
}

});