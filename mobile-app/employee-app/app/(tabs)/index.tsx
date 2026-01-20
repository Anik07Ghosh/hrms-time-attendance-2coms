import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";

export default function HomeScreen() {
  const [employeeId, setEmployeeId] = useState("");
  const [status, setStatus] = useState("Not Marked");

  const punchIn = async () => {
  try {
    console.log("Punch In clicked");

    const res = await fetch("http://192.168.31.254:5000/api/attendance/punch-in", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employeeId,
        locationType: "Office"
      })
    });

    const data = await res.json();
    console.log(data);

    setStatus("Punched In");
    Alert.alert("Success", "Punch In Successful");
  } catch (error) {
    console.log(error);
    Alert.alert("Error", "Network error");
  }
};


  const punchOut = async () => {
  try {
    console.log("Punch Out clicked");

    const res = await fetch(
      "http://192.168.31.254:5000/api/attendance/punch-out",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employeeId })
      }
    );

    const data = await res.json();
    console.log("Punch Out Response:", data);

    setStatus("Punched Out");
    Alert.alert(
      "Success",
      `Punch Out Successful\nHours: ${data.totalHours}`
    );
  } catch (error) {
    console.log(error);
    Alert.alert("Error", "Punch Out failed");
  }
};




  return (
    <View style={{ padding: 30 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Employee Attendance
      </Text>

      <TextInput
        placeholder="Enter Employee ID"
        value={employeeId}
        onChangeText={setEmployeeId}
        style={{
          borderWidth: 1,
          padding: 10,
          marginBottom: 20
        }}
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
