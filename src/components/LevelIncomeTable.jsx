import React from 'react'

export default function LevelIncomeTable({ data }) {
  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <h2 className="font-semibold mb-4">Level Income</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Level</th>
            <th className="border p-2">Income</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.level}>
              <td className="border p-2 text-center">{item.level}</td>
              <td className="border p-2 text-center">₹{item.income}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
