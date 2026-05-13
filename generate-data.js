import fs from 'node:fs/promises';

const LAT = 51.49305;
const LNG = -0.14695;

// Start and end dates
const START_YEAR = 2020;
const START_MONTH = 1;

const END_YEAR = 2026;
const END_MONTH = 3;

// Generate all YYYY-MM dates
function generateMonths(startYear, startMonth, endYear, endMonth) {
  const months = [];

  let year = startYear;
  let month = startMonth;

  while (
    year < endYear ||
    (year === endYear && month <= endMonth)
  ) {
    months.push(
      `${year}-${String(month).padStart(2, '0')}`
    );

    month++;

    if (month > 12) {
      month = 1;
      year++;
    }
  }

  return months;
}

const months = generateMonths(
  START_YEAR,
  START_MONTH,
  END_YEAR,
  END_MONTH
);

await fs.mkdir('./data', { recursive: true });


for (const month of months) {
  const url =
    `https://data.police.uk/api/crimes-street/all-crime` +
    `?lat=${LAT}&lng=${LNG}&date=${month}`;

  console.log(`Downloading ${month}...`);

  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.log(`Failed ${month}: ${res.status}`);
      continue;
    }

    const json = await res.json();

    await fs.writeFile(
      `./data/${month}.json`,
      JSON.stringify(json, null, 2)
    );

    console.log(
      `Saved ./data/${month}.json (${json.length} records)`
    );
  } catch (err) {
    console.log(`Error ${month}:`, err.message);
  }
}


console.log('Done.');