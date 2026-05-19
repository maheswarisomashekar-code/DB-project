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

import {
router
} from "expo-router";

export default function ProfileScreen(){

const [student,setStudent]=
useState<any>(null);

useEffect(()=>{

loadStudent();

},[]);

const loadStudent=
async()=>{

const data=

await AsyncStorage.getItem(
"student"
);

if(data){

setStudent(
JSON.parse(data)
);

}

};

const logout=
async()=>{

await AsyncStorage.removeItem(
"student"
);

router.replace("/");

};

return(

<View style={styles.container}>

<Text style={styles.title}>
Profile
</Text>

<View style={styles.profileSection}>

<Text style={styles.avatar}>
👤
</Text>

<Text style={styles.name}>

{student?.name ||
"Student"}

</Text>

<Text style={styles.examTag}>

🎯 {student?.target_exam}

</Text>

</View>

<View style={styles.card}>

<Text style={styles.label}>
📧 Email
</Text>

<Text style={styles.value}>
{student?.email}
</Text>

</View>

<View style={styles.card}>

<Text style={styles.label}>
🎯 Target Exam
</Text>

<Text style={styles.value}>
{student?.target_exam}
</Text>

</View>

<TouchableOpacity
style={styles.button}
onPress={logout}
>

<Text style={styles.buttonText}>
Logout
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
padding:25
},

title:{
color:"white",
fontSize:32,
fontWeight:"bold",
marginTop:50,
marginBottom:30
},

profileSection:{
alignItems:"center",
marginBottom:35
},

avatar:{
fontSize:90
},

name:{
color:"white",
fontSize:26,
fontWeight:"bold",
marginTop:10
},

examTag:{
color:"#A78BFA",
fontSize:16,
marginTop:8
},

card:{
backgroundColor:"#1F2937",
padding:22,
borderRadius:18,
marginBottom:20
},

label:{
color:"#CBD5E1",
fontSize:14,
marginBottom:8
},

value:{
color:"white",
fontSize:18,
fontWeight:"600"
},

button:{
backgroundColor:"#DC2626",
padding:18,
borderRadius:18,
alignItems:"center",
marginTop:30
},

buttonText:{
color:"white",
fontSize:18,
fontWeight:"bold"
}

});