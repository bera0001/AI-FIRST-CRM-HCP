import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function History() {

  const [interactions, setInteractions] = useState([]);

  useEffect(() => {
    fetchInteractions();
  }, []);

  const fetchInteractions = async () => {
    try {
      const response = await API.get("/interactions");
      setInteractions(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const editInteraction = async (item) => {

    const doctor_name = prompt("Doctor Name", item.doctor_name);
    if (doctor_name === null) return;

    const hospital = prompt("Hospital", item.hospital);
    if (hospital === null) return;

    const product = prompt("Product", item.product);
    if (product === null) return;

    const discussion = prompt("Discussion", item.discussion);
    if (discussion === null) return;

    const follow_up = prompt("Follow Up", item.follow_up);
    if (follow_up === null) return;

    try {

      await API.put(`/interactions/${item.id}`, {
        doctor_name,
        hospital,
        product,
        discussion,
        follow_up
      });

      alert("Interaction Updated Successfully");

      fetchInteractions();

    } catch (error) {

      console.log(error);

      alert("Update Failed");

    }

  };

  const sentimentColor = (sentiment) => {

    if (sentiment === "Positive")
      return "bg-green-100 text-green-700";

    if (sentiment === "Negative")
      return "bg-red-100 text-red-700";

    return "bg-yellow-100 text-yellow-700";
  };

  return (

    <div className="min-h-screen bg-gray-100">

      <div className="bg-indigo-700 text-white p-5">

        <h1 className="text-3xl font-bold">
          Interaction History
        </h1>

      </div>

      <div className="max-w-6xl mx-auto p-8">

        {interactions.length === 0 ? (

          <div className="bg-white p-6 rounded-xl shadow">
            No interactions found
          </div>

        ) : (

          <div className="grid gap-6">

            {interactions.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-xl shadow-lg p-6"
              >

                <h2 className="text-2xl font-bold text-indigo-700 mb-4">
                  {item.doctor_name}
                </h2>

                <div className="space-y-3">

                  <p>
                    <b>🏥 Hospital:</b> {item.hospital}
                  </p>

                  <p>
                    <b>💊 Product:</b> {item.product}
                  </p>

                  <p>
                    <b>📝 Discussion:</b><br />
                    {item.discussion}
                  </p>

                  <p>
                    <b>📅 Follow Up:</b> {item.follow_up}
                  </p>

                  <div className="bg-blue-50 p-4 rounded-lg">

                    <b>🤖 AI Summary</b>

                    <p className="mt-2">
                      {item.summary}
                    </p>

                  </div>

                  <div>

                    <b>😊 Sentiment:</b>

                    <span
                      className={`ml-3 px-3 py-1 rounded-full font-semibold ${sentimentColor(item.sentiment)}`}
                    >
                      {item.sentiment}
                    </span>

                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">

                    <b>🎯 Next Best Action</b>

                    <p className="mt-2">
                      {item.next_action}
                    </p>

                  </div>

                  <button
                    onClick={() => editInteraction(item)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg mt-4"
                  >
                    ✏️ Edit Interaction
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

        <Link to="/">
          <button className="mt-8 text-indigo-700 font-semibold">
            ← Back Dashboard
          </button>
        </Link>

      </div>

    </div>

  );
}