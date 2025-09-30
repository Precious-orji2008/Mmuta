import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
} from "react-native";
import colors from "../../components/colors";
import { MainLayout } from "../../components/MainLayout";
import Icon from "react-native-vector-icons/Feather";

export const Home = ({ navigation }) => {
return (
    <MainLayout>
      <ScrollView style={styles.container}>
        {/* Top Navbar */}
        <View style={styles.navbar}>
          <View>
            <Text style={styles.name}>Katharin</Text>
            <Text style={styles.subText}>8th Std</Text>
          </View>
          <View style={styles.rightSide}>
            <View style={styles.notif}>
              <Text style={styles.bell}>🔔</Text>
              <Text style={styles.count}>3</Text>
            </View>
            <Image
              // source={require("../../assests/Images/avatar.png")}
              style={styles.avatar}
            />
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Hinted Search Text"
            placeholderTextColor="#9ca3af"
            style={styles.input}
          />
        </View>

        {/* Banner */}
        <View style={styles.bannerWrapper}>
          <Image
            source={require("../../assests/Images/Banner.png")}
            style={styles.banner}
          />
        </View>

        {/* Grid Menu */}
        <View style={styles.grid}>
          <TouchableOpacity style={styles.card}>
            <Icon name="file-text" size={24} color="#1f3b67" />
            <Text style={styles.cardText}>Exam</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="calendar" size={24} color="#1f3b67" />
            <Text style={styles.cardText}>Calendar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="book" size={24} color="#1f3b67" />
            <Text style={styles.cardText}>Classroom</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="users" size={24} color="#1f3b67" />
            <Text style={styles.cardText}>Parental Desk</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="credit-card" size={24} color="#1f3b67" />
            <Text style={styles.cardText}>Payment</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>
            <Icon name="truck" size={24} color="#1f3b67" />
            <Text style={styles.cardText}>Bus</Text>
          </TouchableOpacity>
        </View>

        {/* Updates */}
        <View style={styles.updateBox}>
          <Text style={styles.updateText}>
            Last Date To Pay Fees Online{" "}
            <Text style={{ fontWeight: "bold" }}>23/02/24</Text>
          </Text>
        </View>
      </ScrollView>
    </MainLayout>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundColor,
  },
  navbar: {
    backgroundColor: "#1f3b67",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    paddingTop: 40,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "600",
  },
  subText: {
    color: colors.text,
    fontSize: 13,
  },
  rightSide: {
    flexDirection: "row",
    alignItems: "center",
  },
  notif: {
    position: "relative",
    marginRight: 12,
  },
  bell: {
    fontSize: 22,
    // color: "#fff",
  },
  count: {
    position: "absolute",
    top: -4,
    right: -8,
    backgroundColor: "red",
    color: colors.text,
    fontSize: 10,
    paddingHorizontal: 4,
    borderRadius: 10,
    overflow: "hidden",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.backgroundColor,
  },
  searchBox: {
    padding: 12,
  },
  input: {
    backgroundColor: colors.backgroundColor,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.textSecondary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  bannerWrapper: {
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  banner: {
    width: "100%",
    height: 140,
    resizeMode: "cover",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 10,
  },
  card: {
    width: "30%",
    backgroundColor: "#007AFF",
    paddingVertical: 25,
    gap: 8,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
    elevation: 2,
  },
  cardText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
  },
  updateBox: {
    marginHorizontal: 16,
    marginVertical: 20,
    backgroundColor: "#fee2e2",
    padding: 12,
    borderRadius: 8,
  },
  updateText: {
    color: "#b91c1c",
    fontSize: 14,
  },
});