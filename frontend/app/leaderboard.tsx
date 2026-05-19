import React,{
useEffect,
useState
} from "react";

import {
View,
Text,
StyleSheet,
FlatList
} from "react-native";

import axios from "axios";

export default function Leaderboard(){

const [data,setData]=
useState<any[]>([]);

useEffect(()=>{

fetchLeaderboard();

},[]);

const fetchLeaderboard=
async()=>{

try{

const response=

await axios.get(
"http://localhost:5000/leaderboard"
);

console.log(
response.data
);

setData(
response.data
);

}
catch(error){

console.log(error);

}

};

return(

<View style={styles.container}>

<Text style={styles.title}>
Leaderboard 🏆
</Text>

<FlatList

data={data}

keyExtractor={(item,index)=>

index.toString()

}

renderItem={({item,index})=>(

<View style={styles.card}>

<Text style={styles.rank}>
#{item.rank || index+1}
</Text>

<Text style={styles.name}>
{item.name}
</Text>

<Text style={styles.score}>
{item.score}
</Text>

</View>

)}

/>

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
fontSize:30,
fontWeight:"bold",
marginTop:50,
marginBottom:30
},

card:{
backgroundColor:"#1F2937",
padding:20,
borderRadius:14,
marginBottom:15,
flexDirection:"row",
justifyContent:"space-between"
},

rank:{
color:"#FACC15",
fontSize:18,
fontWeight:"bold"
},

name:{
color:"white",
fontSize:18
},

score:{
color:"#22C55E",
fontSize:18,
fontWeight:"bold"
}

});