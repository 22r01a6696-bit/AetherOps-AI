import { useEffect, useState } from "react";

function NotificationBell() {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    const fetchStatus = async () => {

      try {

        const res = await fetch("http://127.0.0.1:5000/api/status");
        const data = await res.json();

        const time = new Date().toLocaleTimeString();

        const gpu = data.hottest_gpu;
        const temp = data.gpu_temp;

        let level = "";
        let action = "";

        if (temp >= 90) {
          level = "Critical";
          action = "Move Workload";
        }
        else if (temp >= 80) {
          level = "Warning";
          action = "Increase Cooling";
        }
        else {
          return;
        }

        const message = `${gpu} Temperature ${level} (${temp}°C)`;

        setNotifications((prev) => {

          if (
            prev.length > 0 &&
            prev[0].message === message &&
            prev[0].action === action
          ) {
            return prev;
          }

          return [
            {
              id: Date.now(),
              gpu,
              temp,
              level,
              action,
              message,
              time,
            },
            ...prev,
          ].slice(0, 6);

        });

      } catch (err) {
        console.log(err);
      }

    };

    fetchStatus();

    const interval = setInterval(fetchStatus, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="bg-slate-800 rounded-3xl p-6 shadow-xl mt-10">

      <h2 className="text-3xl font-bold text-cyan-400 mb-6">
        🔔 Notification Center
      </h2>

      {notifications.length === 0 ? (

        <p className="text-gray-400">
          No notifications.
        </p>

      ) : (

        <div className="space-y-4">

          {notifications.map((item) => (

            <div
              key={item.id}
              className={`rounded-xl p-4 border-l-4 ${
                item.level === "Critical"
                  ? "bg-red-900/20 border-red-500"
                  : "bg-yellow-900/20 border-yellow-500"
              }`}
            >

              <h3 className="text-white font-bold text-lg">
                {item.gpu}
              </h3>

              <p className="text-white mt-1">
                🌡 Temperature : <b>{item.temp}°C</b>
              </p>

              <p
                className={`font-bold mt-1 ${
                  item.level === "Critical"
                    ? "text-red-400"
                    : "text-yellow-400"
                }`}
              >
                {item.level}
              </p>

              <p className="text-cyan-300 mt-1">
                🤖 AI Action : {item.action}
              </p>

              <p className="text-gray-400 text-sm mt-2">
                {item.time}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default NotificationBell;