import {
View,
Text,
StyleSheet,
TouchableOpacity
} from "react-native";

import {
router
} from "expo-router";

export default function SplashScreen(){

return(

<View style={styles.container}>

<Text style={styles.icon}>
🎯
</Text>

<Text style={styles.logo}>
EXAM MASTER
</Text>

<Text style={styles.tagline}>

Smart preparation for{"\n"}

JEE • NEET • CET

</Text>

<View style={styles.card}>

<Text style={styles.cardText}>
Practice questions, attempt mock tests,
track your performance and improve
your rank.
</Text>

</View>

<TouchableOpacity

style={styles.button}

onPress={()=>

router.push(
"/login"
)

}

>

<Text style={styles.buttonText}>
Get Started →
</Text>

</TouchableOpacity>

</View>

);

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#111827",
justifyContent:"center",
alignItems:"center",
padding:25
},

icon:{
fontSize:80,
marginBottom:20
},

logo:{
color:"white",
fontSize:38,
fontWeight:"bold",
letterSpacing:2
},

tagline:{
color:"#CBD5E1",
fontSize:18,
textAlign:"center",
marginTop:15,
lineHeight:30,
marginBottom:40
},

card:{
backgroundColor:"#1F2937",
padding:22,
borderRadius:20,
width:"90%",
marginBottom:50
},

cardText:{
color:"#CBD5E1",
fontSize:16,
textAlign:"center",
lineHeight:25
},

button:{
backgroundColor:"#8B5CF6",
paddingVertical:16,
paddingHorizontal:50,
borderRadius:18,
elevation:5
},

buttonText:{
color:"white",
fontSize:18,
fontWeight:"bold"
}

});