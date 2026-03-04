// app/index.tsx
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Home() {
  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.container}>

        {/* Header Section */}
        <View style={styles.header}>
          <Image
            source={require("../assets/images/profile.jpg")}
            style={styles.profileImage}
          />
          <Text style={styles.name}>Thea Denise S. Panday</Text>
          <Text style={styles.tagline}> Future Tech Innovator </Text>
        </View>

        {/* Bio Card */}
        <View style={styles.card}>
          <Text style={styles.bio}>
            BSIS student interested in tech, design, and innovation.
          </Text>
        </View>

        {/* About Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>👩‍💻 About Me</Text>
          <Text style={styles.cardText}>
            Passionate about learning new skills and improving every day.
          </Text>
        </View>

        {/* Interests Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎨 Interests</Text>
          <Text style={styles.cardText}>• Arts</Text>
          <Text style={styles.cardText}>• Editing</Text>
          <Text style={styles.cardText}>• Programming</Text>
          <Text style={styles.cardText}>• Entrepreneurship</Text>
        </View>

        {/* Courses Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📚 Courses</Text>

          <View style={styles.courseCard}>
            <Text style={styles.courseTitle}>📱 Mobile App Development</Text>
            <Text style={styles.courseText}>
              Building mobile apps using JavaScript.
            </Text>
          </View>

          <View style={styles.courseCard}>
            <Text style={styles.courseTitle}>📊 Data Structures</Text>
            <Text style={styles.courseText}>
              Introduction to data analysis and statistics.
            </Text>
          </View>

          <View style={styles.courseCard}>
            <Text style={styles.courseTitle}>🔐 Cybersecurity Basics</Text>
            <Text style={styles.courseText}>
              Understanding vulnerabilities and ethical hacking.
            </Text>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#f2f6ff",
  },

  container: {
    alignItems: "center",
    padding: 20,
  },

  header: {
    alignItems: "center",
    backgroundColor: "#3A3A3A",
    width: "100%",
    padding: 25,
    borderRadius: 20,
    marginBottom: 15,
  },

  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 10,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },

  tagline: {
    fontSize: 14,
    color: "#E0E0FF",
    marginTop: 5,
  },

  bio: {
    fontSize: 14,
    textAlign: "center",
    color: "#555",
  },

  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: 18,
    borderRadius: 15,
    marginTop: 15,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },

  cardText: {
    fontSize: 14,
    marginBottom: 4,
    color: "#2F2F2F",
  },

  courseCard: {
    backgroundColor: "#f7e7e7",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  courseTitle: {
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 4,
  },

  courseText: {
    fontSize: 13,
    color: "#555",
  },
});