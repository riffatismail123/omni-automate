"use client";
import WorkflowCard from "@/app/components/WorkflowCard";

const cards = [
 
    { title: "Active AI Agents", value: "12", color: "bg-cyan-400" },
  { title: "Pending Tasks", value: "34", color: "bg-pink-400" },
  { title: "Success Rate", value: "97%", color: "bg-yellow-400" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen px-8 py-12">
      <h1 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-linear-to-r from-cyan-300 to-pink-300">
        Automation Dashboard
      </h1>
      <div className="grid md:grid-cols-3 gap-6 ">
        {cards.map((card) => (
          <WorkflowCard key={card.title} {...card} />
        ))}
      </div>
    </div>
  );
}
