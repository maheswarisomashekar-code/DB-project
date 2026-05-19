import React,{
useEffect,
useState
} from "react";

import {
View,
Text,
StyleSheet,
TouchableOpacity,
Alert
} from "react-native";

import AsyncStorage from
"@react-native-async-storage/async-storage";

import axios from "axios";

import {
router
} from "expo-router";

export default function SavedScreen(){

const [saved,setSaved]=
useState<any[]>([]);

useEffect(()=>{

loadSaved();

},[]);

const loadSaved=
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

const response=

await axios.get(

`http://localhost:5000/review/${student.student_id}`

);

setSaved(
response.data
);

}
catch(error){

console.log(error);

}

};

const deleteQuestion=
async(
reviewId:number
)=>{

try{

await axios.delete(

`http://localhost:5000/review/${reviewId}`

);

Alert.alert(
"Deleted"
);

loadSaved();

}
catch(error){

console.log(error);

}

};

return(

<View style={styles.container}>

<Text style={styles.title}>
Saved Questions
</Text>

{

saved.length===0

?

<Text style={styles.empty}>
No saved questions
</Text>

:

saved.map(

(item,index)=>(

<View

key={index}

style={styles.card}

>

<TouchableOpacity

onPress={()=>

router.push({

pathname:
"/practice",

params:{

questionId:
item.question_id

}

})

}

>

<Text
style={styles.question}
>

{item.text}

</Text>

<Text
style={styles.note}
>

📝 {item.note}

</Text>

</TouchableOpacity>

<TouchableOpacity

style={
styles.deleteButton
}

onPress={()=>

deleteQuestion(

item.review_id

)

}

>

<Text
style={styles.deleteText}
>

Delete

</Text>

</TouchableOpacity>

</View>

))

}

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
marginBottom:35
},

empty:{
color:"#CBD5E1",
textAlign:"center"
},

card:{
backgroundColor:"#1F2937",
padding:20,
borderRadius:15,
marginBottom:15
},

question:{
color:"white",
fontSize:16
},

note:{
color:"#A78BFA",
marginTop:10
},

deleteButton:{
marginTop:15,
backgroundColor:"#DC2626",
padding:10,
borderRadius:10,
alignItems:"center"
},

deleteText:{
color:"white",
fontWeight:"bold"
}

});