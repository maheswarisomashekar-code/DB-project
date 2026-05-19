import AsyncStorage from "@react-native-async-storage/async-storage";

import React,{
useEffect,
useState
} from "react";

import {
View,
Text,
StyleSheet,
TextInput,
TouchableOpacity,
Alert
} from "react-native";

import axios from "axios";

import {
useLocalSearchParams
} from "expo-router";

export default function PracticeScreen(){

const [note,setNote]=useState("");

const {
questionId,
topicId,
topicName
}=useLocalSearchParams();

const [questions,setQuestions]=useState<any[]>([]);
const [currentQuestion,setCurrentQuestion]=useState(0);
const [options,setOptions]=useState<any[]>([]);
const [result,setResult]=useState("");
const [showExplanation,setShowExplanation]=useState(false);
const [explanation,setExplanation]=useState("");
const [score,setScore]=useState(0);
const [answered,setAnswered]=useState(false);
const [selectedOption,setSelectedOption]=useState("");

useEffect(()=>{

fetchQuestions();

},[]);

useEffect(()=>{

if(questions.length>0){

fetchOptions(
questions[currentQuestion].question_id
);

}

},[
questions,
currentQuestion
]);

const fetchQuestions=async()=>{

try{

const response=
await axios.get(
"http://localhost:5000/questions"
);

if(questionId){

setQuestions(

response.data.filter(
(q:any)=>
q.question_id==questionId
)

);

}

else{

setQuestions(

response.data.filter(
(q:any)=>
q.topic_id==topicId
)

);

}

}
catch(error){

console.log(error);

}

};

const fetchOptions=
async(questionId:number)=>{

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

const fetchExplanation=
async(questionId:number)=>{

try{

const response=
await axios.get(

`http://localhost:5000/explanation/${questionId}`

);

if(
response.data.length>0
){

setExplanation(
response.data[0].text
);

}
else{

setExplanation(
"No explanation available"
);

}

}
catch(error){

console.log(error);

setExplanation(
"No explanation available"
);

}

};

if(
questions.length===0
){

return(

<View style={styles.container}>
<Text style={styles.question}>
No questions available
</Text>
</View>

);

}

const current=
questions[currentQuestion];

const saveQuestion=
async()=>{

try{

const studentData=
await AsyncStorage.getItem(
"student"
);

const student=
JSON.parse(
studentData || "{}"
);

await axios.post(

"http://localhost:5000/save-review",

{
student_id:
student.student_id,

question_id:
current.question_id,

note:
note.trim()
}

);

Alert.alert(
"Question saved"
);

setNote("");

}
catch(error){

console.log(error);

Alert.alert(
"Error saving question"
);

}

};

return(

<View style={styles.container}>

<Text style={styles.topic}>
{topicName}
</Text>

<Text style={styles.counter}>
Question {currentQuestion+1}
{" / "}
{questions.length}
</Text>

<Text style={styles.scoreText}>
Score: {score}
</Text>

<Text style={styles.question}>
{current.text}
</Text>

<TextInput
style={styles.noteInput}
placeholder="Add a note..."
placeholderTextColor="#CBD5E1"
value={note}
onChangeText={setNote}
/>

<TouchableOpacity
style={styles.saveButton}
onPress={saveQuestion}
>
<Text style={styles.saveText}>
Save Question
</Text>
</TouchableOpacity>

{
options.map((option,index)=>(

<TouchableOpacity

key={index}

style={[

styles.option,

answered &&
option.is_correct && {
backgroundColor:"#166534"
},

selectedOption===
option.text &&
!option.is_correct && {
backgroundColor:"#991B1B"
}

]}

onPress={()=>{

if(answered)
return;

setAnswered(true);

setSelectedOption(
option.text
);

if(
option.is_correct
){

setResult("correct");
setScore(score+1);

}
else{

setResult("wrong");

}

fetchExplanation(
current.question_id
);

setShowExplanation(
true
);

}}

>

<Text style={styles.optionText}>
{option.text}
</Text>

</TouchableOpacity>

))
}

{
result==="correct" &&
<Text style={styles.correctText}>
Correct Answer!
</Text>
}

{
result==="wrong" &&
<Text style={styles.wrongText}>
Wrong Answer!
</Text>
}

{
showExplanation &&

<View style={styles.resultBox}>

<Text style={{
color:"#A78BFA"
}}>
Explanation:
</Text>

<Text style={{
color:"white"
}}>
{explanation}
</Text>

</View>
}

<TouchableOpacity

style={styles.nextButton}

onPress={()=>{

setResult("");
setShowExplanation(false);
setExplanation("");
setAnswered(false);
setSelectedOption("");
setNote("");

if(
currentQuestion<
questions.length-1
){

setCurrentQuestion(
currentQuestion+1
);

}
else{

Alert.alert(
"Completed",
"You have solved all questions under this topic"
);

}

}}

>

<Text style={styles.nextText}>
Next Question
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

topic:{
color:"#A78BFA",
fontSize:18,
marginTop:50,
marginBottom:20,
fontWeight:"600"
},

counter:{
color:"#CBD5E1",
fontSize:16,
marginBottom:15
},

scoreText:{
color:"#22C55E",
fontSize:16,
marginBottom:20,
fontWeight:"600"
},

question:{
color:"white",
fontSize:28,
fontWeight:"bold",
marginBottom:35
},

noteInput:{
backgroundColor:"#1F2937",
color:"white",
padding:15,
borderRadius:12,
marginBottom:20
},

saveButton:{
backgroundColor:"#F59E0B",
padding:12,
borderRadius:12,
alignItems:"center",
marginBottom:20
},

saveText:{
color:"white",
fontWeight:"bold"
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

resultBox:{
marginBottom:20
},

correctText:{
color:"#22C55E",
fontSize:18,
fontWeight:"bold"
},

wrongText:{
color:"#EF4444",
fontSize:18,
fontWeight:"bold"
},

nextButton:{
backgroundColor:"#8B5CF6",
padding:18,
borderRadius:14,
alignItems:"center"
},

nextText:{
color:"white",
fontSize:18,
fontWeight:"bold"
}

});