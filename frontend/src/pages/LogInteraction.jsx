import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function LogInteraction() {

  const [mode, setMode] = useState("form");

  const [doctorName, setDoctorName] = useState("");
  const [hospital, setHospital] = useState("");
  const [product, setProduct] = useState("");
  const [discussion, setDiscussion] = useState("");
  const [followUp, setFollowUp] = useState("");

  const [message, setMessage] = useState("");
  const [aiResponse, setAiResponse] = useState("");


  // SAVE MANUAL INTERACTION
  const saveInteraction = async () => {

    try {

      const res = await API.post("/interactions", {

        doctor_name: doctorName,
        hospital: hospital,
        product: product,
        discussion: discussion,
        follow_up: followUp

      });


      alert("Interaction Saved Successfully");

      console.log(res.data);


    } catch(error) {

      console.log(error);

      alert("Error Saving Interaction");

    }

  };



  // AI CHAT FUNCTION
  const sendMessage = async () => {

    try {

      const response = await API.post("/ai-chat", {

        message: message

      });


      setAiResponse(response.data.response);


    } catch(error) {

      console.log(error);

      alert("AI Error");

    }

  };



  return (

    <div className="min-h-screen bg-gray-100">


      <div className="bg-indigo-700 text-white p-5 shadow">

        <h1 className="text-3xl font-bold">
          Log HCP Interaction
        </h1>

      </div>



      <div className="max-w-5xl mx-auto mt-8">


        {/* MODE SWITCH */}

        <div className="flex gap-4 mb-8">


          <button

            onClick={() => setMode("form")}

            className={`px-6 py-3 rounded-lg ${
              mode === "form"
              ? "bg-indigo-600 text-white"
              : "bg-white"
            }`}

          >

            Manual Form

          </button>



          <button

            onClick={() => setMode("chat")}

            className={`px-6 py-3 rounded-lg ${
              mode === "chat"
              ? "bg-indigo-600 text-white"
              : "bg-white"
            }`}

          >

            AI Chat

          </button>


        </div>





        {
          mode === "form"

          ?


          <div className="bg-white rounded-xl shadow p-8">


            <h2 className="text-2xl font-bold mb-6">

              Manual Interaction Form

            </h2>




            <div className="grid grid-cols-2 gap-5">


              <input

                className="border p-3 rounded"

                placeholder="Doctor Name"

                value={doctorName}

                onChange={(e)=>setDoctorName(e.target.value)}

              />



              <input

                className="border p-3 rounded"

                placeholder="Hospital"

                value={hospital}

                onChange={(e)=>setHospital(e.target.value)}

              />



              <input

                className="border p-3 rounded"

                placeholder="Product"

                value={product}

                onChange={(e)=>setProduct(e.target.value)}

              />



              <input

                className="border p-3 rounded"

                placeholder="Follow Up"

                value={followUp}

                onChange={(e)=>setFollowUp(e.target.value)}

              />


            </div>




            <textarea

              className="border p-3 rounded w-full mt-5 h-36"

              placeholder="Discussion"

              value={discussion}

              onChange={(e)=>setDiscussion(e.target.value)}

            />





            <button

              onClick={saveInteraction}

              className="bg-indigo-600 text-white mt-5 px-6 py-3 rounded-lg"

            >

              Save Interaction

            </button>



          </div>



          :



          <div className="bg-white rounded-xl shadow p-8">



            <h2 className="text-2xl font-bold">

              AI Conversation

            </h2>




            <div className="border rounded-lg h-80 mt-5 p-5 overflow-y-auto">


              <p className="text-gray-600 mb-4">

                👋 Hello! Tell me about today's HCP visit.

              </p>




              {

                aiResponse &&

                (

                  <div className="bg-indigo-100 p-4 rounded-lg">


                    <b>AI:</b>


                    <p>

                      {aiResponse}

                    </p>


                  </div>

                )

              }



            </div>





            <input


              className="border p-3 rounded w-full mt-5"


              placeholder="Describe HCP interaction..."


              value={message}


              onChange={(e)=>setMessage(e.target.value)}


            />





            <button


              onClick={sendMessage}


              className="bg-green-600 text-white mt-5 px-6 py-3 rounded-lg"


            >

              Send

            </button>



          </div>


        }



        <Link to="/">

          <button className="mt-8 text-indigo-700">

            ← Back to Dashboard

          </button>


        </Link>



      </div>


    </div>

  );

}