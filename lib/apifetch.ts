const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://socialmediadashboard-btcsbchdbafje4e3.westus3-01.azurewebsites.net/";

export const getDashboardData = async () => {
  const res = await fetch(`${API_URL}/dashboard`);

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
};