/**
 * Formats an ISO date string into a clean, human-readable format.
 * @param {string} dateStr - The ISO date string from the API.
 * @returns {string} Formatted date string.
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return "Date unknown";
  const date = new Date(dateStr);
  return `Updated ${date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })}`;
};

/**
 * Static mapping of genre IDs to names based on the API framework context.
 * @param {number[]|string[]} genreIds - Array of genre IDs.
 * @returns {string[]} Array of matching genre titles.
 */
export const getGenreNames = (genreIds) => {
  if (!genreIds) return [];

  const ids = Array.isArray(genreIds) ? genreIds.map(Number) : genreIds.split(',').map(Number);

  const genreMap = {
    1: "Personal Growth",
    2: "True Crime and Investigative Journalism",
    3: "History",
    4: "Comedy",
    5: "Entertainment",
    6: "Business",
    7: "Fiction",
    8: "News",
    9: "Kids and Family",
  };

  return ids.map((id) => genreMap[id] || "Unknown");
};