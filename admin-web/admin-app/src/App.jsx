import { useEffect, useState } from "react";

function App() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetch("http://192.168.31.254:5000/api/attendance/all")
      .then(res => res.json())
      .then(data => setRecords(data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin – Attendance Dashboard</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Punch In</th>
            <th>Punch Out</th>
            <th>Total Hours</th>
          </tr>
        </thead>
        <tbody>
          {records.map(r => (
            <tr key={r._id}>
              <td>{r.employeeId}</td>
              <td>{new Date(r.punchIn).toLocaleString()}</td>
              <td>
                {r.punchOut
                  ? new Date(r.punchOut).toLocaleString()
                  : "—"}
              </td>
              <td>{r.totalHours || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
