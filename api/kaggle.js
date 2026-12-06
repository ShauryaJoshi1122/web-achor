const KAGGLE_MCP = "https://www.kaggle.com/mcp";

function send(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json").send(body);
}

function parseStream(text) {
  const lines = text.split(/\r?\n/).filter((line) => line.startsWith("data:"));
  const payloads = lines.map((line) => {
    try { return JSON.parse(line.slice(5).trim()); } catch { return null; }
  }).filter(Boolean);
  if (payloads.length) return payloads[payloads.length - 1];
  try { return JSON.parse(text); } catch { throw new Error("Kaggle returned an unreadable response."); }
}

async function kaggleTool(name, request) {
  const token = process.env.KAGGLE_API_TOKEN;
  if (!token) throw new Error("KAGGLE_API_TOKEN is not configured in Vercel.");
  const response = await fetch(KAGGLE_MCP, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream"
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: { request } }
    })
  });
  const raw = await response.text();
  if (!response.ok) throw new Error(`Kaggle MCP HTTP ${response.status}: ${raw.slice(0, 300)}`);
  const envelope = parseStream(raw);
  if (envelope.error) throw new Error(envelope.error.message || "Kaggle MCP request failed.");
  const result = envelope.result || envelope;
  if (result.isError) {
    const message = (result.content || []).map((part) => part.text || "").join(" ");
    throw new Error(message || "Kaggle rejected the request.");
  }
  const text = (result.content || []).map((part) => part.text || "").join("\n");
  if (text) {
    try { return JSON.parse(text); } catch { return { message: text, raw: result }; }
  }
  return result.structuredContent || result;
}

function findSessionId(value, seen = new Set()) {
  if (!value || typeof value !== "object" || seen.has(value)) return null;
  seen.add(value);
  for (const [key, item] of Object.entries(value)) {
    if (/^(kernel_session_id|kernelSessionId|session_id|sessionId)$/i.test(key)) {
      const n = Number(item);
      if (Number.isInteger(n) && n > 0) return n;
    }
  }
  for (const item of Object.values(value)) {
    const found = findSessionId(item, seen);
    if (found) return found;
  }
  return null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "Use POST." });

  const expected = process.env.EARTHIN_CONTROL_SECRET;
  const supplied = (req.headers.authorization || "").replace(/^Bearer\\s+/i, "");
  if (!expected || !supplied || supplied !== expected) {
    return send(res, 401, { error: "Earthin control password is missing or incorrect." });
  }

  const slug = process.env.KAGGLE_NOTEBOOK_SLUG || "";
  const [userName, ...slugParts] = slug.split("/");
  const kernelSlug = slugParts.join("/");
  const action = req.body && req.body.action;

  try {
    if (!process.env.KAGGLE_API_TOKEN) throw new Error("Add KAGGLE_API_TOKEN to Vercel environment variables.");
    if (!userName || !kernelSlug) throw new Error("Set KAGGLE_NOTEBOOK_SLUG as username/notebook-slug in Vercel.");
    
    if (action === "start") {
      const machineShape = process.env.KAGGLE_MACHINE_SHAPE;
      if (!machineShape) throw new Error("Set KAGGLE_MACHINE_SHAPE to a GPU machine shape supported by your Kaggle account.");
      const result = await kaggleTool("create_notebook_session", {
        slug,
        language: "python",
        kernelType: "notebook",
        dockerImage: process.env.KAGGLE_DOCKER_IMAGE || "",
        machineShape,
        enableInternet: true
      });
      return send(res, 200, {
        ok: true,
        action,
        sessionId: findSessionId(result),
        operation: result,
        message: "Kaggle accepted the notebook-session request. Check status while it provisions."
      });
    }

    if (action === "status") {
      const result = await kaggleTool("get_notebook_session_status", {
        userName,
        kernelSlug
      });
      return send(res, 200, { ok: true, action, status: result });
    }

    if (action === "stop") {
      const sessionId = Number(req.body.sessionId);
      if (!Number.isInteger(sessionId) || sessionId <= 0) {
        throw new Error("No valid Kaggle session ID is available. Start the session again or refresh its session details.");
      }
      const result = await kaggleTool("cancel_notebook_session", {
        kernelSessionId: sessionId
      });
      return send(res, 200, { ok: true, action, result, message: "Kaggle received the stop request." });
    }

    return send(res, 400, { error: "Unknown action. Use start, status, or stop." });
  } catch (error) {
    return send(res, 502, { error: error.message || "Kaggle request failed." });
  }
}
