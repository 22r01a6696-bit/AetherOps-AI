import { useEffect, useState } from "react";

function EventHistory({ status }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (!status) return;

    let gpuStatus = "Healthy";
    let action = "Continue Monitoring";

    if (status.gpu_temp >= 90) {
      gpuStatus = "Critical";
      action = "Move Workload";
    } else if (status.gpu_temp >= 80) {
      gpuStatus = "Warning";
      action = "Increase Cooling";
    }

    const newEvent = {
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      gpu: status.hottest_gpu,
      temp: status.gpu_temp,
      status: gpuStatus,
      action,
    };

    setEvents((prev) => {
      if (
        prev.length > 0 &&
        prev[0].gpu === newEvent.gpu &&
        prev[0].temp === newEvent.temp &&
        prev[0].status === newEvent.status
      ) {
        return prev;
      }

      return [newEvent, ...prev].slice(0, 10);
    });
  }, [status]);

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

                  <td>{event.temp}°C</td>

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