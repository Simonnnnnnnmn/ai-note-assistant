import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function NoteCard({content}) {
  const [loading, setLoading] = useState(false);

  const [summary, updateSummary] = useState("");

  async function handleSumarize() {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/notes/summary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (!response.ok) throw new Error("Unable to summarize note");
      const data = await response.json();
      updateSummary(data.content);
    } catch {
      alert("Unable to summarize note");
    } finally {
      setLoading(false);
    }
  }

  
  return (
    <>
      <h1>{content}</h1>
      <button disabled={loading} onClick={handleSumarize}>{loading? "loading" : "summary"}</button>
      {summary && <h1>{summary}</h1>}

    </>

  );
}

export default NoteCard;