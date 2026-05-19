import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { router } from "expo-router";

export default function SubjectsScreen() {

  const goToTopics = (subject: string) => {

    router.push({
      pathname: "/topics",
      params: { subject }
    });

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Subjects
      </Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => goToTopics("Physics")}
      >
        <Text style={styles.cardText}>
          Physics
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => goToTopics("Chemistry")}
      >
        <Text style={styles.cardText}>
          Chemistry
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => goToTopics("Maths")}
      >
        <Text style={styles.cardText}>
          Mathematics
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#111827",
    padding: 25,
  },

  title: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 35,
  },

  card: {
    backgroundColor: "#1F2937",
    padding: 24,
    borderRadius: 18,
    marginBottom: 20,
  },

  cardText: {
    color: "white",
    fontSize: 22,
    fontWeight: "600",
  },

});