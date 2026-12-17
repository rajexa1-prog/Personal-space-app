
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert
} from "react-native";

export default function App() {
  const [page, setPage] = useState("Home");
  const [language, setLanguage] = useState("English");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  const sections = [
    { name: "Photos", icon: "🖼️" },
    { name: "Videos", icon: "🎬" },
    { name: "Documents", icon: "📄" },
    { name: "Audio", icon: "🎵" },
    { name: "Private Vault", icon: "🔒" },
    { name: "Notes", icon: "📝" },
    { name: "Passwords", icon: "🔑" },
    { name: "Settings", icon: "⚙️" }
  ];

  const translations = {
    English: {
      home: "Dashboard",
      welcome: "Welcome to Personal Space",
      profile: "My Profile",
      notes: "My Notes",
      settings: "Settings",
      save: "Save Note",
      back: "Back to Home",
      enter: "Enter your note",
      name: "Enter your name",
      saved: "Saved Notes"
    },
    Marathi: {
      home: "मुख्य पान",
      welcome: "Personal Space मध्ये स्वागत",
      profile: "माझे प्रोफाइल",
      notes: "माझ्या नोंदी",
      settings: "सेटिंग्ज",
      save: "नोंद सेव्ह करा",
      back: "मुख्य पानावर जा",
      enter: "तुमची नोंद लिहा",
      name: "तुमचे नाव लिहा",
      saved: "सेव्ह केलेल्या नोंदी"
    }
  };

  const t = translations[language];

  function saveNote() {
    if (!note.trim()) {
      Alert.alert("Personal Space", "Please write a note first.");
      return;
    }

    setNotes(previous => [...previous, note.trim()]);
    setNote("");
    Alert.alert("Success", "Your note has been added.");
  }

  function openSection(item) {
    setPage(item);
  }

  function Button({ title, onPress }) {
    return (
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  }

  function Header() {
    return (
      <View style={styles.header}>
        <Text style={styles.logo}>PERSONAL SPACE</Text>
        <Text style={styles.tagline}>Your private digital world</Text>
      </View>
    );
  }

  function Card({ title, icon, onPress }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
      >
        <Text style={styles.cardIcon}>{icon}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#101827"
        barStyle="light-content"
      />

      <Header />

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {page === "Home" && (
          <View>
            <Text style={styles.heading}>{t.home}</Text>

            <Text style={styles.welcome}>
              {t.welcome}
            </Text>

            <TouchableOpacity
              style={styles.profileCard}
              onPress={() => setPage("Profile")}
            >
              <Text style={styles.profileIcon}>👤</Text>
              <View>
                <Text style={styles.profileName}>
                  {name || "My Profile"}
                </Text>
                <Text style={styles.profileSub}>
                  View your profile
                </Text>
              </View>
            </TouchableOpacity>

            <Text style={styles.sectionTitle}>
              My Applications
            </Text>

            {sections.map(item => (
              <Card
                key={item.name}
                title={item.name}
                icon={item.icon}
                onPress={() => openSection(item.name)}
              />
            ))}
          </View>
        )}

        {page === "Profile" && (
          <View>
            <Text style={styles.heading}>{t.profile}</Text>

            <View style={styles.bigIcon}>
              <Text style={{ fontSize: 60 }}>👤</Text>
            </View>

            <Text style={styles.label}>Your Name</Text>

            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder={t.name}
              placeholderTextColor="#888"
            />

            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                {name || "My Profile"}
              </Text>
            </View>
          </View>
        )}

        {page === "Notes" && (
          <View>
            <Text style={styles.heading}>{t.notes}</Text>

            <TextInput
              style={[styles.input, styles.noteInput]}
              value={note}
              onChangeText={setNote}
              placeholder={t.enter}
              placeholderTextColor="#888"
              multiline
            />

            <Button
              title={t.save}
              onPress={saveNote}
            />

            <Text style={styles.sectionTitle}>
              {t.saved}
            </Text>

            {notes.map((item, index) => (
              <View style={styles.noteCard} key={index}>
                <Text style={styles.noteText}>{item}</Text>
              </View>
            ))}

            {notes.length === 0 && (
              <Text style={styles.empty}>
                No notes yet.
              </Text>
            )}
          </View>
        )}

        {page === "Settings" && (
          <View>
            <Text style={styles.heading}>{t.settings}</Text>

            <Text style={styles.sectionTitle}>
              Language / भाषा
            </Text>

            <Button
              title="English"
              onPress={() => setLanguage("English")}
            />

            <Button
              title="मराठी"
              onPress={() => setLanguage("Marathi")}
            />

            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                PERSONAL SPACE
              </Text>
              <Text style={styles.description}>
                Version 1.0.0
              </Text>
            </View>
          </View>
        )}

        {page !== "Home" &&
         page !== "Profile" &&
         page !== "Notes" &&
         page !== "Settings" && (
          <View>
            <Text style={styles.heading}>{page}</Text>

            <View style={styles.emptyCard}>
              <Text style={styles.bigEmoji}>
                {sections.find(item => item.name === page)?.icon || "📁"}
              </Text>

              <Text style={styles.cardTitle}>
                {page}
              </Text>

              <Text style={styles.description}>
                This section is ready for its next feature.
              </Text>

              {page === "Private Vault" && (
                <Text style={styles.warning}>
                  Security lock and encrypted storage are not
                  implemented yet. Do not store private files here.
                </Text>
              )}

              {page === "Passwords" && (
                <Text style={styles.warning}>
                  Secure password storage is not implemented yet.
                  Do not enter real passwords.
                </Text>
              )}
            </View>
          </View>
        )}

      </ScrollView>

      {page !== "Home" && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setPage("Home")}
        >
          <Text style={styles.buttonText}>
            ← {t.back}
          </Text>
        </TouchableOpacity>
      )}

      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={() => setPage("Home")}
          style={styles.navItem}
        >
          <Text style={styles.navIcon}>⌂</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setPage("Notes")}
          style={styles.navItem}
        >
          <Text style={styles.navIcon}>📝</Text>
          <Text style={styles.navText}>Notes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setPage("Profile")}
          style={styles.navItem}
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setPage("Settings")}
          style={styles.navItem}
        >
          <Text style={styles.navIcon}>⚙️</Text>
          <Text style={styles.navText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101827"
  },
  header: {
    backgroundColor: "#18243a",
    padding: 22,
    paddingTop: 35
  },
  logo: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
    letterSpacing: 1
  },
  tagline: {
    color: "#9cacc6",
    marginTop: 5
  },
  content: {
    flex: 1,
    padding: 18
  },
  heading: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15
  },
  welcome: {
    color: "#b9c5d8",
    fontSize: 16,
    marginBottom: 20
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#202e45",
    padding: 18,
    borderRadius: 15,
    marginBottom: 25
  },
  profileIcon: {
    fontSize: 35,
    marginRight: 15
  },
  profileName: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold"
  },
  profileSub: {
    color: "#aab8d0",
    marginTop: 4
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "bold",
    marginVertical: 12
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#202e45",
    padding: 18,
    borderRadius: 13,
    marginBottom: 10
  },
  cardIcon: {
    fontSize: 25,
    marginRight: 15
  },
  cardTitle: {
    color: "#ffffff",
    fontSize: 17,
    fontWeight: "bold",
    flex: 1
  },
  arrow: {
    color: "#91a5c8",
    fontSize: 25
  },
  button: {
    backgroundColor: "#315bea",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 7
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold"
  },
  input: {
    backgroundColor: "#ffffff",
    color: "#111111",
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    marginVertical: 12
  },
  noteInput: {
    minHeight: 130,
    textAlignVertical: "top"
  },
  noteCard: {
    backgroundColor: "#202e45",
    padding: 17,
    borderRadius: 12,
    marginVertical: 7
  },
  noteText: {
    color: "#ffffff",
    fontSize: 16
  },
  empty: {
    color: "#9cacc6",
    textAlign: "center",
    marginTop: 20
  },
  bigIcon: {
    alignItems: "center",
    marginVertical: 20
  },
  label: {
    color: "#ffffff",
    fontSize: 16
  },
  description: {
    color: "#b9c5d8",
    marginTop: 8
  },
  emptyCard: {
    backgroundColor: "#202e45",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 15
  },
  bigEmoji: {
    fontSize: 55,
    marginBottom: 15
  },
  warning: {
    color: "#ffcc80",
    textAlign: "center",
    marginTop: 15,
    lineHeight: 22
  },
  backButton: {
    backgroundColor: "#315bea",
    padding: 14,
    alignItems: "center"
  },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#18243a",
    paddingVertical: 12
  },
  navItem: {
    alignItems: "center",
    padding: 5
  },
  navIcon: {
    color: "#ffffff",
    fontSize: 20
  },
  navText: {
    color: "#b9c5d8",
    fontSize: 11,
    marginTop: 4
  }
});
