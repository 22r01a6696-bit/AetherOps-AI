import { useEffect, useState } from "react";

function EventHistory() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch("http://127.0.0.1:5000/api/status");
        const data = await res.json();

        const time = new Date().toLocaleTimeString();

        let status = "Healthy";
        let action = "Continue Monitoring";

        if (data.gpu_temp >= 90) {
          status = "Critical";
          action = "Move Workload";
        } else if (data.gpu_temp >= 80) {
          status = "Warning";
          action = "Increase Cooling";
        }

        const newEvent = {
          id: Date.now(),
          time,
          gpu: "GPU-07",
          temp: `${data.gpu_temp}°C`,
          status,
          action,
        };

        setEvents((prev) => [newEvent, ...prev].slice(0, 10));
      } catch (err) {
        console.log(err);
      }
    };

    fetchEvent();

    const interval = setInterval(fetchEvent, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto mt-16 px-8">

      <div className="bg-slate-800 rounded-3xl p-8 shadow-xl">

        <h2 className="text-3xl font-bold text-cyan-400 mb-8">
          📊 AI Event History
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead>

              <tr className="border-b border-slate-600">

                <th className="py-4">Time</th>
                <th>GPU</th>
                <th>Temperature</th>
                <th>Status</th>
                <th>AI Action</th>

              </tr>

            </thead>

            <tbody>

              {events.map((event) => (

                <tr
                  key={event.id}
                  className="border-b border-slate-700 hover:bg-slate-700"
                >

                  <td className="py-4">{event.time}</td>

                  <td>{event.gpu}</td>

                  <td>{event.temp}</td>

                  <td
                    className={
                      event.status === "Critical"
                        ? "text-red-400 font-bold"
                        : event.status === "Warning"
                        ? "text-yellow-400 font-bold"
                        : "text-green-400 font-bold"
                    }
                  >
                    {event.status}
                  </td>

                  <td>{event.action}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default EventHistory;