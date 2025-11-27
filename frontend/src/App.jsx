import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";

const QueryEditor = () => {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("sql");
  const [file, setFile] = useState(null);

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("query", query);
    formData.append("mode", mode);
    formData.append("dbFile", file);

    const res = await axios.post(
      "http://localhost:5000/api/query/submit",
      formData
    );
    console.log(res.data);
  };

  return (
    <div>
      <h2>Query Input Module</h2>

      <select onChange={(e) => setMode(e.target.value)} value={mode}>
        <option value="sql">SQL</option>
        <option value="mongo">MongoDB</option>
      </select>

      <Editor
        height="300px"
        defaultLanguage="sql"
        language={mode === "sql" ? "sql" : "json"}
        onChange={(value) => setQuery(value)}
      />

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button onClick={handleSubmit}>Submit Query</button>
    </div>
  );
};

export default QueryEditor;
