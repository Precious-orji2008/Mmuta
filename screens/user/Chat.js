import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  FlatList
} from "react-native";
import { MainLayout } from "../../components/MainLayout";
import Icon from "react-native-vector-icons/Feather"; // 👈 Feather icons
import colors from "../../components/colors";

const chats = [
  { id: "1", name: "Jane", msg: "Hey! How are you? 😊", time: "10:15 AM", avatar: "https://randomuser.me/api/portraits/women/1.jpg", unread: 1 },
  { id: "2", name: "Mark", msg: "Yes, that’s a good idea!", time: "09:45 AM", avatar: "https://randomuser.me/api/portraits/men/2.jpg", unread: 1 },
  { id: "3", name: "Emily", msg: "Sounds good to me 👍", time: "Yesterday", avatar: "https://randomuser.me/api/portraits/women/3.jpg", unread: 2 },
  { id: "4", name: "Noah", msg: "Can we reschedule our meeting? 😓", time: "Yesterday", avatar: "https://randomuser.me/api/portraits/men/4.jpg", unread: 5 },
];

export const Chat = () => {
  return (
    <MainLayout>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Chats</Text>
          <Icon name="plus-circle" size={28} color="#fff" /> 
        </View>

        {/* Search bar */}
        <View style={styles.searchBar}>
          <Icon name="search" size={20} color="#aaa" />
          <TextInput
            placeholder="Search"
            placeholderTextColor="#aaa"
            style={styles.searchInput}
          />
        </View>

        {/* Chat list */}
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.chatItem}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={{ flex: 1 }}>
                <View style={styles.chatHeader}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.time}>{item.time}</Text>
                </View>
                <View style={styles.chatFooter}>
                  <Text style={styles.msg} numberOfLines={1}>
                    {item.msg}
                  </Text>
                  {item.unread > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.unread}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* Input */}
        <View style={styles.inputBar}>
          <Icon name="smile" size={26} color="#aaa" />
          <TextInput
            placeholder="Message..."
            placeholderTextColor="#aaa"
            style={styles.input}
          />
          <Icon name="paperclip" size={26} color="#aaa" />
          <Icon name="mic" size={26} color="#0af" />
        </View>
      </View>
    </MainLayout>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#111", 
    padding: 10 
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
  },
  title: { color: "#fff", fontSize: 26, fontWeight: "bold" },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#222",
    borderRadius: 10,
    padding: 8,
    marginBottom: 10,
  },
  searchInput: { color: "#fff", marginLeft: 8, flex: 1 },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#333",
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  chatHeader: { flexDirection: "row", justifyContent: "space-between" },
  chatFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  time: { color: "#aaa", fontSize: 12 },
  msg: { color: "#aaa", flex: 1, marginRight: 5 },
  badge: {
    backgroundColor: "#0af",
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#222",
    borderRadius: 25,
    paddingHorizontal: 12,
    marginVertical: 10,
  },
  input: { flex: 1, color: "#fff", paddingHorizontal: 10 },
});
