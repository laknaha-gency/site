import Redis from "ioredis";

// Railway بيديك REDIS_URL تلقائياً لما تضيف Redis service
const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get("key");
    if (!key) return Response.json({ error: "missing key" }, { status: 400 });
    const value = await redis.get(key);
    return Response.json({ value: value ? JSON.parse(value) : null });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { key, value } = await request.json();
    if (!key) return Response.json({ error: "missing key" }, { status: 400 });
    await redis.set(key, JSON.stringify(value));
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: e.message }, { status: 500 });
  }
}
