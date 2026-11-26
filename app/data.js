// America by the Numbers — seed data. Every figure is real and labelled with
// its source and year. Population: U.S. Census Bureau, Vintage 2025 estimates
// (July 1). GDP: Bureau of Economic Analysis, NIPA Table 1.1.5, 2026 annual
// update. Incomes: Census Bureau QuickFacts, 2020-2024 (2024 dollars).
// States: Census Vintage 2024 population estimates + QuickFacts incomes.

export const META = {
  country: 'United States',
  year: 2024,
  updated: 'November 2026',
};

export const HEADLINE = [
  { label: 'Population', value: '340.0m', note: 'July 1, 2024, Census Vintage 2025' },
  { label: 'GDP (nominal)', value: '$29.4T', note: '2024, BEA NIPA Table 1.1.5' },
  { label: 'GDP per capita', value: '$86,417', note: '2024, BEA' },
  { label: 'Real GDP growth', value: '+3.0%', note: '2024, BEA (2026 annual update)' },
  { label: 'Unemployment rate', value: '4.1%', note: '2024, BLS' },
  { label: 'Median household income', value: '$80,734', note: '2024 dollars, Census QuickFacts' },
];

// Nominal GDP, billions of current dollars (BEA NIPA Table 1.1.5).
export const GDP_SERIES = [
  { year: 2020, gdp: 21375, realGrowth: -2.1 },
  { year: 2021, gdp: 23746, realGrowth: 6.3 },
  { year: 2022, gdp: 26060, realGrowth: 2.4 },
  { year: 2023, gdp: 27826, realGrowth: 2.9 },
  { year: 2024, gdp: 29381, realGrowth: 3.0 },
];

// Resident population, millions (Census Vintage 2025, July 1).
export const POP_SERIES = [
  { year: 2020, pop: 331.6 },
  { year: 2021, pop: 332.1 },
  { year: 2022, pop: 334.0 },
  { year: 2023, pop: 336.8 },
  { year: 2024, pop: 340.0 },
];

export const ECONOMY = {
  gdp: '$29.4 trillion',
  gdpNote: 'Nominal GDP, 2024, BEA NIPA Table 1.1.5 (2026 annual update)',
  realGrowth: '+3.0%',
  perCapita: '$86,417',
  exports: '10.9% of GDP',
  imports: '14.0% of GDP',
  tradeNote: 'Goods and services trade shares, 2024, UNECE',
};

export const PEOPLE = [
  { label: 'Median age', value: '38.9 years', note: '2024, DataUSA' },
  { label: 'Households', value: '129.2m', note: '2024, Census' },
  { label: 'Persons per household', value: '2.53', note: '2024, Census' },
  { label: 'U.S. citizens', value: '93.2%', note: '2024, Census' },
  { label: 'Born abroad', value: '14% (~47m)', note: '2024, Census' },
  { label: 'Labour-force participation', value: '63.0%', note: '2020–2024, Census' },
];

// Five largest states, July 1 2024 (Census Vintage 2024). Incomes are median
// household income in 2024 dollars, Census QuickFacts 2020–2024. Share is of
// the 340.0m national population.
export const STATES = [
  { state: 'California', pop: 39431263, income: 99122, share: 11.6 },
  { state: 'Texas', pop: 31290831, income: 78476, share: 9.2 },
  { state: 'Florida', pop: 23372215, income: 74568, share: 6.9 },
  { state: 'New York', pop: 19867248, income: 85974, share: 5.8 },
  { state: 'Pennsylvania', pop: 13078751, income: 77971, share: 3.8 },
];

export const WORK = [
  { label: 'Labour force', value: '174.2m', note: '2024 estimate, BLS / Census' },
  { label: 'Employed', value: '~155m', note: '2024, BLS' },
  { label: 'Unemployment rate', value: '4.1%', note: '2024, BLS' },
  { label: 'Median household income', value: '$80,734', note: '2024 dollars, Census QuickFacts' },
  { label: 'Per-capita income', value: '$44,673', note: '2024 dollars, Census' },
  { label: 'Labour-force participation', value: '63.0%', note: '2020–2024, Census' },
];

export const SOURCES = [
  'U.S. Census Bureau — Vintage 2025 population estimates (July 1) and Vintage 2024 state estimates',
  'U.S. Census Bureau — QuickFacts, median household income in 2024 dollars, 2020–2024',
  'Bureau of Economic Analysis — NIPA Table 1.1.5, nominal GDP, 2026 annual update',
  'Bureau of Labor Statistics — unemployment and labour force, 2024',
  'UNECE — goods and services trade shares of GDP, 2024',
  'DataUSA — median age, 2024',
];
