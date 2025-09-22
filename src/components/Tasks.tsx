// Tasks.tsx
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Example task data
const tasksData = [
  {
    id: 1,
    title: "Plant Paddy",
    description: "Plant paddy in your field for this season.",
    image: "/assets/tasks/paddy.jpg",
    points: 50,
    badge: "Paddy Planter",
  },
  {
    id: 2,
    title: "Organic Fertilizer",
    description: "Use organic fertilizer for sustainable farming.",
    image: "/assets/tasks/fertilizer.jpg",
    points: 40,
    badge: "Eco-Friendly Farmer",
  },
];

interface TasksProps {
  userType: "farmer" | "officer";
}

const Tasks: React.FC<TasksProps> = ({ userType }) => {
  const [selectedTask, setSelectedTask] = useState<typeof tasksData[0] | null>(null);
  const [uploadedMedia, setUploadedMedia] = useState<File | null>(null);
  const [approved, setApproved] = useState(false);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setUploadedMedia(e.target.files[0]);
  };

  const handleApprove = () => setApproved(true);

  const handleSubmit = () => {
    alert(`Task completed! Points: ${selectedTask?.points}, Badge: ${selectedTask?.badge}`);
    setSelectedTask(null);
    setUploadedMedia(null);
    setApproved(false);
  };

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {tasksData.map((task) => (
        <Card key={task.id} className="hover:scale-105 transition-transform cursor-pointer" onClick={() => setSelectedTask(task)}>
          <img src={task.image} alt={task.title} className="h-40 w-full object-cover rounded-t-md" />
          <CardContent>
            <CardTitle>{task.title}</CardTitle>
            <CardDescription>{task.description}</CardDescription>
          </CardContent>
        </Card>
      ))}

      {/* Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative">
            <button className="absolute top-2 right-2 text-gray-500" onClick={() => setSelectedTask(null)}>X</button>
            <h2 className="text-2xl font-bold mb-4">{selectedTask.title}</h2>
            <img src={selectedTask.image} alt={selectedTask.title} className="w-full h-48 object-cover mb-4 rounded" />
            <p className="mb-4">{selectedTask.description}</p>

            {userType === "farmer" && (
              <div className="space-y-2">
                <label className="block text-sm font-medium">Upload Photo/Video</label>
                <input type="file" accept="image/*,video/*" onChange={handleUpload} className="block w-full" />
              </div>
            )}

            {userType === "officer" && uploadedMedia && (
              <div className="space-y-4">
                <p>Review uploaded media:</p>
                {uploadedMedia.type.startsWith("image") ? (
                  <img src={URL.createObjectURL(uploadedMedia)} alt="Uploaded" className="w-full h-48 object-cover rounded" />
                ) : (
                  <video controls className="w-full h-48 rounded">
                    <source src={URL.createObjectURL(uploadedMedia)} />
                  </video>
                )}
                <Button onClick={handleApprove} disabled={approved}>
                  {approved ? "Approved ✅" : "Approve"}
                </Button>
              </div>
            )}

            {(userType === "farmer" && uploadedMedia) || (userType === "officer" && approved) ? (
              <Button onClick={handleSubmit} className="mt-4 w-full">
                Submit Task
              </Button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
