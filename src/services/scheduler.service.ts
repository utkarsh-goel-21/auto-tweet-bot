export function generateRandomPostingTimes(postsPerDay: number): number[] {
  const hours: number[] = [];
  const availableHours = Array.from({ length: 24 }, (_, i) => i);

  // Randomly select unique hours
  for (let i = 0; i < postsPerDay; i++) {
    const randomIndex = Math.floor(Math.random() * availableHours.length);
    hours.push(availableHours[randomIndex]!);
    availableHours.splice(randomIndex, 1);
  }

  return hours.sort((a, b) => a - b);
}

export function shouldPostNow(scheduledHours: number[]): boolean {
  const currentHour = new Date().getHours();
  return scheduledHours.includes(currentHour);
}
