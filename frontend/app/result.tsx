import {
View,
Text,
StyleSheet,
TouchableOpacity,
ScrollView
} from "react-native";

import {
router,
useLocalSearchParams
} from "expo-router";

export default function ResultScreen(){

const {
score,
total,
review
}=useLocalSearchParams();

const reviewData=
review
?
JSON.parse(
review as string
)
:
[];

return(

<View style={styles.container}>

<Text style={styles.title}>
Test Completed 🎉
</Text>

<Text style={styles.score}>
Your Score:
{" "}
{score}/100
</Text>

<ScrollView
style={styles.reviewBox}
>

<Text
style={styles.reviewTitle}
>

Review

</Text>

{

reviewData.map(

(item:any,index:number)=>(

<View
key={index}
style={styles.card}
>

<Text
style={styles.question}
>

Q:
{item.question}

</Text>

<Text
style={{

color:

item.correct

?

"#22C55E"

:

"#EF4444"

}}

>

{

item.correct

?

"Correct"

:

"Wrong"

}

</Text>

{

!item.correct && (

<Text
style={{
color:"white"
}}
>

Correct answer:

{" "}

{item.answer}

</Text>

)

}

</View>

)

)

}

</ScrollView>

<TouchableOpacity

style={styles.button}

onPress={()=>

router.push(
"/dashboard"
)

}

>

<Text
style={styles.buttonText}
>

Back to Dashboard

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
padding:20
},

title:{
color:"white",
fontSize:32,
fontWeight:"bold",
marginTop:40,
marginBottom:20
},

score:{
color:"#22C55E",
fontSize:24,
fontWeight:"bold",
marginBottom:20
},

reviewBox:{
marginBottom:20
},

reviewTitle:{
color:"white",
fontSize:22,
marginBottom:15
},

card:{
backgroundColor:"#1F2937",
padding:15,
borderRadius:12,
marginBottom:12
},

question:{
color:"white",
marginBottom:8
},

button:{
backgroundColor:"#8B5CF6",
padding:16,
borderRadius:12,
alignItems:"center"
},

buttonText:{
color:"white",
fontWeight:"bold"
}

});