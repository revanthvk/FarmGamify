import React, { useEffect, useState } from "react";

const Subsidies = () => {
  const [subsidies, setSubsidies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/subsidies")
      .then((res) => res.json())
      .then((data) => {
        setSubsidies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching subsidies:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center">Loading subsidies...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Government Subsidies</h1>
      <ul className="space-y-4">
        {subsidies.map((subsidy) => (
          <li
            key={subsidy.id}
            className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow"
          >
            <h2 className="text-xl font-semibold">{subsidy.name}</h2>
            <p className="text-gray-600 dark:text-gray-300">{subsidy.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Subsidies;
