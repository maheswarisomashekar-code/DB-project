import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";

import axios from "axios";

import {
  router,
  useLocalSearchParams,
} from "expo-router";

export default function TopicsScreen() {

  const { subject } =
    useLocalSearchParams();

  const [topics, setTopics] =
    useState<any[]>([]);

  useEffect(() => {

    if(subject){

      fetchTopics();

    }

  }, [subject]);

  const fetchTopics =
  async()=>{

    try{

      const response=
      await axios.get(

      `http://localhost:5000/topics/${subject}`

      );

      setTopics(
        response.data
      );

    }

    catch(error:any){

      console.log(
        error.response?.data
      );

      console.log(
        error.message
      );

    }

  };

  return(

    <View style={styles.container}>

      <Text style={styles.title}>
        {subject} Topics
      </Text>

      {

      topics.length===0 ?

      (

      <Text style={styles.empty}>
        No topics available
      </Text>

      )

      :

      (

      <FlatList

      data={topics}

      keyExtractor={(item)=>

      item.topic_id.toString()

      }

      renderItem={({item})=>(

      <TouchableOpacity

      style={styles.card}

      onPress={()=>

      router.push({

      pathname:"/practice",

      params:{

      topicId:
      item.topic_id,

      topicName:
      item.name

      }

      })

      }

      >

      <Text style={styles.cardText}>
        {item.name}
      </Text>

      </TouchableOpacity>

      )}

      />

      )

      }

    </View>

  );

}

const styles =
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
fontSize:18,
textAlign:"center",
marginTop:50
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
}

});