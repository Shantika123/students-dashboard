import React from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function StudentTable({ students, setEditStudent, deleteStudent }) {

  const exportExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const data = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    saveAs(data, "students.xlsx");
  };

  return (
    <div className="bg-white p-6 rounded shadow">

      <button
        onClick={exportExcel}
        className="mb-4 bg-green-500 text-white px-4 py-2 rounded"
      >
        Download Excel
      </button>

      <table className="w-full border">

        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Name</th>
            <th className="p-2">Email</th>
            <th className="p-2">Age</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="text-center">

              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.age}</td>

              <td className="space-x-2">

                <button
                  onClick={() => setEditStudent(s)}
                  className="bg-yellow-400 px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(s.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;