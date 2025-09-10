export const logger = async (req, res, next) => {
  const logPayload = {
    stack: "backend",
    packages: "express,crypto",
    level: "info",
    message: `${req.method} ${req.originalUrl} called`,
  };

  try {
    await fetch("http://20.244.56.144/evaluation-service/logs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(logPayload),
    });
  } catch (err) {
    console.error("Failed to send log:", err.message);
  }

  next();
};
