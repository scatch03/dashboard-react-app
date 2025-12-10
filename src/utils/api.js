export function fetchAnalyticsData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.15) {
        reject({ error: "Помилка завантаження аналітики" });
      } else {
        resolve({
          topRegion: "Europe",
          conversionRate: 3.7,
          churn: 1.2,
          timestamp: new Date().toISOString(),
        });
      }
    }, 1000);
  });
}
