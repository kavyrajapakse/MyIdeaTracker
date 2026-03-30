import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  StyleSheet,
  ScrollView,
  Modal,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function Home() {
  const [ideas, setIdeas] = useState([
    {
      id: 1,
      title: "hello",
      content: "Sample idea description...",
      rating: 3,
      image: "https://placehold.co/300x200",
      createdAt: new Date().toISOString(),
    },
  ]);

  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [selectedIdea, setSelectedIdea] = useState<any | null>(null);

  // Filter ideas
  const filteredIdeas = ideas.filter((idea) => {
    const matchesSearch =
      idea.title.toLowerCase().includes(search.toLowerCase()) ||
      idea.content.toLowerCase().includes(search.toLowerCase());

    const matchesDate = filterDate
      ? new Date(idea.createdAt).toDateString() === filterDate.toDateString()
      : true;

    return matchesSearch && matchesDate;
  });

  // Save edited idea
  const saveIdea = () => {
    setIdeas((prev) =>
      prev.map((i) => (i.id === selectedIdea.id ? { ...selectedIdea } : i))
    );
    setSelectedIdea(null);
  };

  // Confirm before delete
  const confirmDelete = (id: number) => {
    Alert.alert("Confirm Delete", "Are you sure you want to delete this idea?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          setIdeas((prev) => prev.filter((i) => i.id !== id));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Idea Tracker</Text>
      <Text style={styles.subheader}>Capture and rate your ideas</Text>

      {/* Search + Filter */}
      <View style={styles.searchContainer}>
        {/* <TextInput
          style={styles.search}
          placeholder="Search ideas by title or content..."
          value={search}
          onChangeText={setSearch}
        /> */}

        <Pressable
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={{ color: "#6B7280" }}>
            {filterDate ? filterDate.toLocaleDateString() : "dd/mm/yyyy"}
          </Text>
        </Pressable>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={filterDate || new Date()}
          mode="date"
          display="default"
          onChange={(event, selected) => {
            setShowDatePicker(false);
            if (selected) setFilterDate(selected);
          }}
        />
      )}

      {/* Add New Idea button (only button, no modal) */}
      <Pressable style={styles.addButton} onPress={() => alert("New Idea button clicked!")}>
        <Text style={styles.addButtonText}>+ New Idea</Text>
      </Pressable>

      {/* Idea Cards */}
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {filteredIdeas.map((idea) => (
          <View key={idea.id} style={styles.card}>
            {idea.image && (
              <Image source={{ uri: idea.image }} style={styles.image} />
            )}
            <Text style={styles.title}>{idea.title}</Text>
            <Text style={styles.date}>
              {new Date(idea.createdAt).toDateString()}
            </Text>
            <View style={styles.row}>
              <Pressable
                style={[styles.button, { backgroundColor: "#10B981" }]}
                onPress={() => setSelectedIdea(idea)}
              >
                <Text style={styles.buttonText}>View</Text>
              </Pressable>
              <Pressable
                style={[styles.button, { backgroundColor: "#EF4444" }]}
                onPress={() => confirmDelete(idea.id)}
              >
                <Text style={styles.buttonText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Modal for Editing */}
      <Modal visible={!!selectedIdea} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalHeader}>Edit Idea</Text>

            <TextInput
              style={styles.input}
              placeholder="Idea Title"
              value={selectedIdea?.title}
              onChangeText={(text) =>
                setSelectedIdea({ ...selectedIdea, title: text })
              }
            />

            <TextInput
              style={[styles.input, { height: 100 }]}
              placeholder="Write your idea..."
              multiline
              value={selectedIdea?.content}
              onChangeText={(text) =>
                setSelectedIdea({ ...selectedIdea, content: text })
              }
            />

            {/* 👇 Add this block for showing image */}
      {selectedIdea?.image && (
        <Image
          source={{ uri: selectedIdea.image }}
          style={styles.preview} // you already defined this style
        />
      )}

            <Text style={styles.label}>Rating</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={selectedIdea?.rating}
                onValueChange={(val) =>
                  setSelectedIdea({ ...selectedIdea, rating: val })
                }
              >
                <Picker.Item label="★☆☆☆☆ (1)" value={1} />
                <Picker.Item label="★★☆☆☆ (2)" value={2} />
                <Picker.Item label="★★★☆☆ (3)" value={3} />
                <Picker.Item label="★★★★☆ (4)" value={4} />
                <Picker.Item label="★★★★★ (5)" value={5} />
              </Picker>
            </View>

            <View style={styles.row}>
              <Pressable
                style={[styles.button, { backgroundColor: "#6B7280" }]}
                onPress={() => setSelectedIdea(null)}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.button, { backgroundColor: "#10B981" }]}
                onPress={saveIdea}
              >
                <Text style={styles.buttonText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0FDF4" },
  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 60,
    color: "#065F46",
  },
  subheader: {
    textAlign: "center",
    marginBottom: 20,
    color: "#6B7280",
  },
  searchContainer: { paddingHorizontal: 16, marginBottom: 8 },
  search: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    backgroundColor: "#fff",
  },
  dateButton: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 12,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  preview: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: "#10B981",
    padding: 14,
    marginHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: { color: "#fff", fontWeight: "700" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  title: { fontWeight: "700", fontSize: 16 },
  date: { fontSize: 12, color: "#6B7280", marginBottom: 8 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  modalHeader: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  label: { fontWeight: "600", marginBottom: 6 },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: "#fff",
  },
});
