/**
 * AI Service for CampusConnect AI.
 * In production, requests are sent to a secure backend proxy (VITE_AI_PROXY_ENDPOINT)
 * so the Gemini API key is never exposed in frontend source code.
 * When no backend proxy is available, it falls back to a clearly labeled Demo Mode.
 */
export async function askCampusAI(prompt, context = {}) {
  const endpoint = import.meta.env.VITE_AI_PROXY_ENDPOINT;

  if (endpoint && endpoint.startsWith("http")) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, context }),
      });
      if (res.ok) {
        const data = await res.json();
        return { text: data.reply, mode: "live" };
      }
    } catch {
      // Fall through to Demo Mode if backend proxy is unreachable
    }
  }

  // Simulated intelligent response in Demo Mode
  await new Promise((r) => setTimeout(r, 650));
  const q = prompt.toLowerCase();

  if (q.includes("attendance")) {
    const low = (context.attendance || []).filter((a) => (a.attended / a.total) * 100 < 75);
    if (low.length > 0) {
      return {
        mode: "demo",
        text: `Based on your current records, your attendance in **${low[0].subject}** is **${Math.round(
          (low[0].attended / low[0].total) * 100
        )}%** (${low[0].attended}/${low[0].total}), which is below the 75% requirement. Attending the next 4 classes consecutively will bring it above 75%.`,
      };
    }
    return {
      mode: "demo",
      text: "Your overall attendance is healthy and above the 75% requirement across all tracked subjects.",
    };
  }

  if (q.includes("assignment") || q.includes("deadline")) {
    const pending = (context.assignments || []).filter((a) => a.status === "Pending");
    return {
      mode: "demo",
      text:
        pending.length > 0
          ? `You have **${pending.length} pending assignment(s)**: ${pending
              .map((p) => `${p.title} (Due: ${p.dueDate})`)
              .join(", ")}.`
          : "All your assignments are currently submitted!",
    };
  }

  if (q.includes("timetable") || q.includes("schedule") || q.includes("class")) {
    return {
      mode: "demo",
      text: "Your next scheduled classes include **Data Structures & Algorithms** (LH-201, 09:00–10:00) and **Operating Systems** (LH-104, 10:15–11:15). Check the Timetable page for the full weekly view.",
    };
  }

  if (q.includes("practice") || q.includes("question") || q.includes("quiz")) {
    return {
      mode: "demo",
      text: `Here are 3 practice questions based on your study materials:\n1. Explain why a Trie is preferred over a Hash Table for prefix-based autocomplete.\n2. What are the 4 Coffman conditions required for a deadlock to occur?\n3. How does TCP AIMD balance network throughput and congestion?`,
    };
  }

  if (q.includes("summarize") || q.includes("summary")) {
    return {
      mode: "demo",
      text: "Summary of recent notes: **Tries** enable O(L) prefix lookup, **Min-Heaps** efficiently rank top-K suggestions, and **Banker's Algorithm** prevents deadlocks by verifying safe resource allocation states.",
    };
  }

  return {
    mode: "demo",
    text: `I'm running in **Demo Mode** (no live Gemini backend proxy connected). I can still help you check **attendance**, **pending assignments**, **timetable**, **note summaries**, or **practice questions** using your workspace data!`,
  };
}
