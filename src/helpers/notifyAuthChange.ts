export default function notifyAuthChange(type: "login" | "logout") {
  if (typeof BroadcastChannel === "undefined") return;
  const channel = new BroadcastChannel("auth");
  channel.postMessage(type);
  channel.close();
}