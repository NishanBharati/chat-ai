import { useState } from "react";
import axios from "axios";


function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  async function generateAnswer() {
    setAnswer("Generating answer...");
    const response = await axios({
      url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyA8fFruP3-Gr-r6ffZfUm-XWNma9LsA_Vg",
      method: "POST",
      data: {
        contents: [
          {
            parts: [
              {
                text: question,
              },
            ],
          },
        ],
      },
    });
   setAnswer(response['data']['candidates'][0]['content']['parts'][0]['text']);
  }
  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen space-y-6">
      <h1 className="text-6xl font-bold text-center">AI Chat</h1>
      <textarea 
        value={question} 
        onChange={(e)=>setQuestion(e.target.value)} 
        className="w-96 h-48 p-4 border-2 border-gray-300 rounded-lg "
        rows="10" columns='50'
      />
      <button 
        className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600" 
        onClick={generateAnswer}
      >
        Generate Answer
      </button>
      <pre className="mt-4 p-4 bg-gray-100 rounded-lg max-w-2xl">{answer}</pre> 
    </div>   
    </>
  );
}

export default App;
