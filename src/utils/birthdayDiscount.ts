/**
 * Checks if the user is having their birthday today.
 * Expects date format: 'YYYY-MM-DD'
 */
export const isBirthdayToday = (dobString: string): boolean => {
  if (!dobString) return false;
  
  const dobParts = dobString.split('-');
  if (dobParts.length !== 3) return false;
  
  const dobMonth = parseInt(dobParts[1], 10);
  const dobDay = parseInt(dobParts[2], 10);
  
  const today = new Date();
  const currentMonth = today.getMonth() + 1; // getMonth() returns 0-11
  const currentDay = today.getDate();
  
  return dobMonth === currentMonth && dobDay === currentDay;
};
