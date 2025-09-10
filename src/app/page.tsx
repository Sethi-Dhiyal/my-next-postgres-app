"use client";

import { useState } from "react";

export default function HomePage() {
  const [content, setContent] = useState("");
  type Message = {
    id: number;
    content: string;
    created_at: string;
  };
  const [messages, setMessages] = useState<Message[]>([]);
  const [showTable, setShowTable] = useState(false); // toggle state

  const handleSubmit = async () => {
    if (!content.trim()) {
      alert("Please enter a message");
      return;
    }

    const res = await fetch("/api/add-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    if (res.ok) {
      alert("Message saved!");
      setContent(""); // clear textarea
      setShowTable(false); // hide table after new submission
    } else {
      alert("Error saving message");
    }
  };

  const handleShowData = async () => {
    if (!showTable) {
      // fetch data only when showing
      const res = await fetch("/api/get-messages");
      const data = await res.json();
      console.log(data,"data:")
      setMessages(data.messages);
    }
    setShowTable(!showTable); // toggle state
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">PostgreSQL + Next.js Demo</h1>

      <textarea
        rows={4}
        className="border rounded w-full p-2 mb-4"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Type your message..."
      />

      <div className="mb-4">
        <button
          onClick={handleSubmit}
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2 hover:bg-blue-600"
        >
          Submit
        </button>
        <button
          onClick={handleShowData}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {showTable ? "Hide Data" : "Show Data"}
        </button>
      </div>

      {showTable && messages.length > 0 && (
        <table className="table-auto border-collapse border border-gray-400 w-full">
          <thead>
            <tr>
              <th className="border border-gray-400 px-4 py-2">ID</th>
              <th className="border border-gray-400 px-4 py-2">Content</th>
              <th className="border border-gray-400 px-4 py-2">Created At</th>
            </tr>
          </thead>
          <tbody>
            {messages.map((msg) => (
              <tr key={msg.id}>
                <td className="border border-gray-400 px-4 py-2">{msg.id}</td>
                <td className="border border-gray-400 px-4 py-2">
                  {msg.content}
                </td>
                <td className="border border-gray-400 px-4 py-2">
                  {new Date(msg.created_at).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
