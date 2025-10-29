import React, { useState } from "react";

export default function SMEPlannerPrototype() {
  const [form, setForm] = useState({
    businessName: "",
    businessType: "Bakery",
    goal: "Increase sales",
    budget: "5000",
    channels: "Instagram",
    audience: "Local customers, ages 18–40",
  });

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function generateMockPlan(data) {
    const budgetNum = parseInt(data.budget || "0", 10);
    const frequency = budgetNum >= 5000 ? "3 posts per week" : "1-2 posts per week";
    const paidAd = budgetNum >= 3000;

    return {
      title: `${data.businessName || data.businessType} Marketing Plan`,
      summary: `Goal: ${data.goal}. Focus on ${data.channels} for ${data.audience}.`,
      recommendations: [
        `Post ${frequency} on ${data.channels} using high-quality photos or short videos.`,
        paidAd
          ? `Run a short ad campaign (Ksh ${Math.min(budgetNum, 4000)}) targeting local customers.`
          : `Use organic growth: hashtags, local partnerships, and customer referrals.`,
        `Ask for customer reviews and post them weekly.`,
      ],
      budgetSplit: {
        contentCreation: Math.round(budgetNum * 0.4),
        ads: paidAd ? Math.round(budgetNum * 0.5) : 0,
        buffer: Math.round(budgetNum * 0.1),
      },
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const generated = generateMockPlan(form);
      setPlan(generated);
      setLoading(false);
    }, 1000);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-6">
      <div className="bg-white shadow-md rounded-2xl p-8 w-full max-w-3xl">
        <h1 className="text-2xl font-bold mb-4">
          AI-Powered SME Marketing Planner
        </h1>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm">Business Name</label>
            <input
              name="businessName"
              value={form.businessName}
              onChange={handleChange}
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label className="text-sm">Business Type</label>
            <input
              name="businessType"
              value={form.businessType}
              onChange={handleChange}
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label className="text-sm">Goal</label>
            <input
              name="goal"
              value={form.goal}
              onChange={handleChange}
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label className="text-sm">Budget (Ksh)</label>
            <input
              name="budget"
              type="number"
              value={form.budget}
              onChange={handleChange}
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label className="text-sm">Channels</label>
            <input
              name="channels"
              value={form.channels}
              onChange={handleChange}
              className="border rounded-md w-full p-2"
            />
          </div>
          <div>
            <label className="text-sm">Target Audience</label>
            <input
              name="audience"
              value={form.audience}
              onChange={handleChange}
              className="border rounded-md w-full p-2"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="col-span-2 bg-indigo-600 text-white py-2 rounded-lg mt-2"
          >
            {loading ? "Generating..." : "Generate Plan"}
          </button>
        </form>

        {plan && (
          <div className="mt-6 border-t pt-4">
            <h2 className="text-xl font-semibold">{plan.title}</h2>
            <p className="text-gray-600 text-sm mb-3">{plan.summary}</p>
            <h3 className="font-medium">Recommendations:</h3>
            <ul className="list-disc ml-6 text-sm mb-3">
              {plan.recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
            <h3 className="font-medium">Budget Allocation:</h3>
            <pre className="bg-gray-50 p-2 rounded-md text-sm">
              {JSON.stringify(plan.budgetSplit, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
