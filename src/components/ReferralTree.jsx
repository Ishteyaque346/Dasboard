import { useState } from "react";

function TreeNode({ node }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="ml-4">
      <div
        className="cursor-pointer font-medium"
        onClick={() => setOpen(!open)}
      >
        {node.children.length > 0 && (open ? "▼ " : "▶ ")}
        {node.name}
      </div>

      {open &&
        node.children.map((child, index) => (
          <TreeNode key={index} node={child} />
        ))}
    </div>
  );
}

export default function ReferralTree({ data }) {
  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <h2 className="font-semibold mb-4">Referral Tree</h2>
      <TreeNode node={data} />
    </div>
  );
}
