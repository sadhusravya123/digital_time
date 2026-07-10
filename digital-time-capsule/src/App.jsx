import { useEffect, useState } from "react";
import axios from "axios";
import CreateCapsule from "./components/CreateCapsule";
import CapsuleCard from "./components/CapsuleCard";

function App() {

  const [capsules, setCapsules] = useState([]);

  const API = "http://localhost:5000/api/capsules";


  useEffect(() => {
    axios.get(API)
      .then(res => setCapsules(res.data))
      .catch(err => console.log(err));
  }, []);


  const addCapsule = async (capsule) => {

    const res = await axios.post(API, capsule);

    setCapsules([...capsules, res.data]);

  };


  const deleteCapsule = async(id)=>{

    await axios.delete(`${API}/${id}`);

    setCapsules(
      capsules.filter(c=>c.id!==id)
    );

  };


  return (
    <div className="app">

      <h1>⏳ Digital Time Capsule</h1>

      <p>
        Save memories today. Unlock them in the future.
      </p>


      <CreateCapsule add={addCapsule}/>


      <h2>Your Capsules</h2>


      {
        capsules.map(capsule=>(
          <CapsuleCard
            key={capsule.id}
            capsule={capsule}
            remove={deleteCapsule}
          />
        ))
      }


    </div>
  );
}

export default App;