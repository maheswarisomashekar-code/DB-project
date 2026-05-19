import AsyncStorage from
"@react-native-async-storage/async-storage";

import React,{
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
router
} from "expo-router";

export default function LoginScreen(){

const [email,setEmail]=
useState("");

const [password,setPassword]=
useState("");

const handleLogin=
async()=>{

try{

const response=
await axios.post(

"http://localhost:5000/login",

{
email,
password
}

);

await AsyncStorage.setItem(

"student",

JSON.stringify(
response.data.student
)

);

Alert.alert(
response.data.message
);

router.push(
"/dashboard"
);

}

catch(error:any){

console.log(error);

Alert.alert(
"Invalid email or password"
);

}

};

return(

<View style={styles.container}>

<Text style={styles.icon}>
👋
</Text>

<Text style={styles.title}>
Welcome Back
</Text>

<Text style={styles.subtitle}>
Continue your preparation journey
</Text>

<View style={styles.inputContainer}>

<Text style={styles.label}>
📧 Email
</Text>

<TextInput
placeholder="Enter your email"
placeholderTextColor="#64748B"
style={styles.input}
value={email}
onChangeText={setEmail}
/>

<Text style={styles.label}>
🔒 Password
</Text>

<TextInput
placeholder="Enter your password"
placeholderTextColor="#64748B"
secureTextEntry
style={styles.input}
value={password}
onChangeText={setPassword}
/>

</View>

<TouchableOpacity
style={styles.loginButton}
onPress={handleLogin}
>

<Text style={styles.loginText}>
Login →
</Text>

</TouchableOpacity>

<TouchableOpacity
onPress={()=>
router.push(
"/signup"
)
}
>

<Text style={styles.signupText}>

Don't have an account?

<Text style={styles.signupLink}>
 Sign Up
</Text>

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
padding:25,
justifyContent:"center"
},

icon:{
fontSize:70,
textAlign:"center",
marginBottom:15
},

title:{
color:"white",
fontSize:36,
fontWeight:"bold",
textAlign:"center"
},

subtitle:{
color:"#CBD5E1",
fontSize:16,
textAlign:"center",
marginTop:10,
marginBottom:40
},

inputContainer:{
backgroundColor:"#1F2937",
padding:20,
borderRadius:20,
marginBottom:30
},

label:{
color:"#CBD5E1",
marginBottom:10,
fontSize:15,
fontWeight:"600"
},

input:{
backgroundColor:"#111827",
color:"white",
padding:16,
borderRadius:14,
marginBottom:20,
fontSize:16
},

loginButton:{
backgroundColor:"#8B5CF6",
padding:18,
borderRadius:18,
alignItems:"center"
},

loginText:{
color:"white",
fontSize:18,
fontWeight:"bold"
},

signupText:{
color:"#CBD5E1",
textAlign:"center",
marginTop:25,
fontSize:15
},

signupLink:{
color:"#A78BFA",
fontWeight:"bold"
}

});