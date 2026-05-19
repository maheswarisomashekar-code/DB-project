import React,{
useEffect,
useState
} from "react";

import AsyncStorage from
"@react-native-async-storage/async-storage";

import {
router
} from "expo-router";

import {
View,
Text,
StyleSheet,
TouchableOpacity,
ScrollView
} from "react-native";

export default function DashboardScreen(){

const [exam,setExam]=
useState("");

const [subjects,setSubjects]=
useState<string[]>([]);

useEffect(()=>{

loadStudent();

},[]);

const loadStudent=
async()=>{

const data=

await AsyncStorage.getItem(
"student"
);

const student=

JSON.parse(
data || "{}"
);

setExam(
student.target_exam
);

if(
student.target_exam==="JEE"
){

setSubjects([

"Physics",
"Chemistry",
"Maths"

]);

}

else if(
student.target_exam==="NEET"
){

setSubjects([

"Physics",
"Chemistry",
"Biology"

]);

}

else{

setSubjects([

"Physics",
"Chemistry",
"Mathematics"

]);

}

};

return(

<ScrollView
style={styles.container}
>

<Text style={styles.greeting}>
Hello Student 👋
</Text>

<Text style={styles.examText}>

Preparing for

{" "}

{exam}

</Text>

<Text style={styles.sectionTitle}>
Subjects
</Text>

{

subjects.map(

(subject,index)=>(

<TouchableOpacity

key={index}

style={styles.card}

onPress={()=>

router.push({

pathname:
"/topics",

params:{
subject
}

})

}

>

<Text
style={styles.cardText}
>

{subject}

</Text>

</TouchableOpacity>

))

}

<Text style={styles.sectionTitle}>
Quick Access
</Text>

<TouchableOpacity

style={styles.mockTestCard}

onPress={()=>

router.push(
"/mocktest"
)

}

>

<Text style={styles.mockTitle}>
Start Mock Test
</Text>

<Text style={styles.mockSubtitle}>
Timed full-length practice exam
</Text>

</TouchableOpacity>

<TouchableOpacity
style={styles.smallCard}
onPress={() =>
router.push(
"/leaderboard"
)
}
>

<Text style={styles.smallCardText}>
Leaderboard
</Text>

</TouchableOpacity>

 

<TouchableOpacity
style={styles.smallCard}
onPress={() =>
router.push(
"/profile"
)
}
>

<Text style={styles.smallCardText}>
Profile
</Text>

</TouchableOpacity>

<TouchableOpacity
style={styles.smallCard}
onPress={() =>
router.push(
"/saved"
)
}
>

<Text style={styles.smallCardText}>
Saved Questions
</Text>

</TouchableOpacity>

</ScrollView>

);

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#111827",
padding:20
},

greeting:{
color:"white",
fontSize:32,
fontWeight:"bold",
marginTop:50
},

examText:{
color:"#CBD5E1",
fontSize:16,
marginTop:8,
marginBottom:35
},

sectionTitle:{
color:"white",
fontSize:22,
fontWeight:"bold",
marginBottom:18,
marginTop:10
},

card:{
backgroundColor:"#1F2937",
padding:22,
borderRadius:16,
marginBottom:18
},

cardText:{
color:"white",
fontSize:20,
fontWeight:"600"
},

mockTestCard:{
backgroundColor:"#8B5CF6",
padding:24,
borderRadius:18,
marginBottom:20,
marginTop:10
},

mockTitle:{
color:"white",
fontSize:24,
fontWeight:"bold"
},

mockSubtitle:{
color:"#DBEAFE",
marginTop:8,
fontSize:15
},

smallCard:{
backgroundColor:"#1F2937",
padding:18,
borderRadius:14,
marginBottom:15
},

smallCardText:{
color:"white",
fontSize:17,
fontWeight:"600"
}

});