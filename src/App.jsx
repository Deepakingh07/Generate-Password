import React from "react";

const App = () => {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [word, setWord] = useState(false);
  const [Password,setPassword]=useState("")
  return (
    <div className="bg-black h-screen">
      <h1 className="text-3xl text-center text-white">Password Generater</h1>
    </div>
  );
};

export default App;
