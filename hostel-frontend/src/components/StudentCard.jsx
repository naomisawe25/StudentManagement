function StudentCard({ student }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <h3 className="text-xl font-bold">{student.name}</h3>
      <p className="text-gray-600">ID: {student.id}</p>
      <p className="text-gray-600">Room: {student.room}</p>
    </div>
  );
}

export default StudentCard;