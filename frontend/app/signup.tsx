import React,{useState} from "react";

import {
View,
Text,
StyleSheet,
TextInput,
TouchableOpacity,
Alert
} from "react-native";

import axios from "axios";

import { router }
from "expo-router";

export default function SignupScreen(){

const [name,setName]=
useState("");

const [email,setEmail]=
useState("");

const [password,setPassword]=
useState("");

const [confirmPassword,setConfirmPassword]=
useState("");

const [targetExam,setTargetExam]=
useState("JEE");

const handleSignup=
async()=>{

if(
password!==confirmPassword
){

Alert.alert(
"Passwords do not match"
);

return;

}

try{

const response=
await axios.post(

"http://localhost:5000/register",

{

name,
email,
password,

target_exam:
targetExam

}

);

Alert.alert(
response.data
);

router.push(
"/login"
);

}
catch(error:any){

console.log(
error
);

Alert.alert(
"Registration failed"
);

}

};

return(

<View style={styles.container}>

<Text style={styles.title}>
Create Account
</Text>

<TextInput
placeholder="Full Name"
placeholderTextColor="#CBD5E1"
style={styles.input}
value={name}
onChangeText={setName}
/>

<TextInput
placeholder="Email"
placeholderTextColor="#CBD5E1"
style={styles.input}
value={email}
onChangeText={setEmail}
/>

<TextInput
placeholder="Password"
placeholderTextColor="#CBD5E1"
secureTextEntry
style={styles.input}
value={password}
onChangeText={setPassword}
/>

<TextInput
placeholder="Confirm Password"
placeholderTextColor="#CBD5E1"
secureTextEntry
style={styles.input}
value={confirmPassword}
onChangeText={setConfirmPassword}
/>

<Text style={styles.examTitle}>
Choose Target Exam
</Text>

<View style={styles.examContainer}>

{
["JEE","NEET","CET"]

.map((exam)=>(

<TouchableOpacity

key={exam}

style={[

styles.examButton,

targetExam===exam && {

backgroundColor:
"#8B5CF6"

}

]}

onPress={()=>

setTargetExam(
exam
)

}

>

<Text
style={styles.examText}
>

{exam}

</Text>

</TouchableOpacity>

))

}

</View>

<TouchableOpacity

style={styles.button}

onPress={
handleSignup
}

>

<Text
style={styles.buttonText}
>

Create Account

</Text>

</TouchableOpacity>

</View>

);

}

const styles=
StyleSheet.create({

container:{
flex:1,
backgroundColor:"#111827",
justifyContent:"center",
padding:25
},

title:{
color:"white",
fontSize:32,
fontWeight:"bold",
marginBottom:40
},

input:{
backgroundColor:"#1F2937",
color:"white",
padding:16,
borderRadius:12,
marginBottom:20,
fontSize:16
},

examTitle:{
color:"white",
fontSize:18,
marginBottom:15
},

examContainer:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:25
},

examButton:{
backgroundColor:"#1F2937",
padding:15,
borderRadius:12,
width:"30%",
alignItems:"center"
},

examText:{
color:"white",
fontWeight:"bold"
},

button:{
backgroundColor:"#8B5CF6",
padding:16,
borderRadius:12,
alignItems:"center"
},

buttonText:{
color:"white",
fontSize:16,
fontWeight:"bold"
}

});