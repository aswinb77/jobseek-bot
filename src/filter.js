const REQUIRED_KEYWORDS = ["flutter", "dart", "mobile"];
// Keywords that disqualify a listing
const EXCLUDE_KEYWORDS = ["senior", "lead", "5+ years", "8 years"];
// Locations we care about (Kerala cities)
const KERALA_LOCATIONS = [
  "kerala",
  "kochi",
  "ernakulam",
  "trivandrum",
  "thiruvananthapuram",
  "kozhikode",
  "calicut",
  "thrissur",
  "kollam",
  "kannur",
  "remote",
  "hybrid",
  "home",
];
const matchesKeyword = (text, keywords) => {
  const lower = text.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
};
const fs = require('fs');
const path = require('path');

const SEEN_JOBS_FILE = path.join(__dirname, 'seen_jobs.json');

const filterJobs = (jobs) => {
  return jobs.filter((job) => {
    const searchable = `${job.title} ${job.company}`.toLowerCase();
    const location = job.location.toLowerCase();
    const hasKeyword = matchesKeyword(searchable, REQUIRED_KEYWORDS);
    const notExcluded = !matchesKeyword(searchable, EXCLUDE_KEYWORDS);
    const isKerala = matchesKeyword(location, KERALA_LOCATIONS);
    return hasKeyword && notExcluded && isKerala;
  });
};

const deduplicateJobs = (jobs) => {
  let seen = new Set();
  try {
    if (fs.existsSync(SEEN_JOBS_FILE)) {
      const data = fs.readFileSync(SEEN_JOBS_FILE, 'utf8');
      seen = new Set(JSON.parse(data));
    }
  } catch (err) {
    console.error("Error reading seen jobs:", err.message);
  }

  const freshJobs = jobs.filter((job) => {
    const id = `${job.title}-${job.company}`.toLowerCase();
    if (seen.has(id)) {
      return false;
    } else {
      seen.add(id);
      return true;
    }
  });

  try {
    fs.writeFileSync(SEEN_JOBS_FILE, JSON.stringify(Array.from(seen), null, 2));
  } catch (err) {
    console.error("Error writing seen jobs:", err.message);
  }

  return freshJobs;
};

module.exports = { filterJobs, deduplicateJobs };
