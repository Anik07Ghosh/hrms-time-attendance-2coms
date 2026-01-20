import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";

export default function App() {
  const [employeeId, setEmployeeId] = useState("");
  const [status, setStatus] = useState("Not Marked");

  const punchIn = async () => {
    const res = await fetch("http://192.168.31.254/api/attendance/punch-in", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employeeId,
        locationType: "Office"
      })
    });

    if (res.ok) {
      setStatus("Punched In");
      Alert.alert("Success", "Punch In Successful");
    }
  };

  const punchOut = async () => {
    const res = await fetch("http://192.168.31.254/api/attendance/punch-out", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employeeId })
    });

    if (res.ok) {
      setStatus("Punched Out");
      Alert.alert("Success", "Punch Out Successful");
    }
  };

  return (
    <View style={{ padding: 40 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Employee Attendance
      </Text>

      <TextInput
        placeholder="Enter Employee ID"
        value={employeeId}
        onChangeText={setEmployeeId}
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <Button title="Punch In" onPress={punchIn} />
      <View style={{ height: 10 }} />
      <Button title="Punch Out" onPress={punchOut} />

      <Text style={{ marginTop: 20 }}>
        Status: {status}
      </Text>
    </View>
  );
}
