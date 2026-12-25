export type BlankCategoryGroupId =
  | 'mens-round-neck'
  | 'mens-oversized'
  | 'womens-round-neck'
  | 'kids-round-neck'
  | 'mens-polo'
  | 'unisex-hoodies';

export interface BlankColourOption {
  name: string;
  hex: string;
  stockType: 'Ready Stock' | 'Make on Order';
}

export interface BlankSizeRow {
  size: string;
  chestWidth: string;
  bodyLength: string;
  sleeveLength: string;
}

export interface BlankApparelProduct {
  id: string;
  categoryGroup: BlankCategoryGroupId;
  categoryLabel: string;
  name: string;
  fabric: string;
  construction: string;
  finish: string;
  gsm: string;
  sizeLabel: string;
  sizes: string[];
  moq: string;
  extraMoqNote?: string;
  availability: string;
  catalogueProperties?: string[];
  colourCountLabel: string;
  readyStockColours: BlankColourOption[];
  makeOnOrderColours: BlankColourOption[];
  catalogueNote?: string;
  sizeChart: BlankSizeRow[];
}

export const BLANK_CATEGORY_GROUPS: {
  id: BlankCategoryGroupId;
  name: string;
  shortLabel: string;
  image: string;
  description: string;
}[] = [
  {
    id: 'mens-round-neck',
    name: "Men's Round Neck T-Shirts",
    shortLabel: "Men's Round Neck",
    image: '/assets/images/blank-catalog/mens-round-neck.webp',
    description: '180 GSM, 200 GSM, 200 GSM Stretch half sleeve & 180 GSM full sleeve blanks.',
  },
  {
    id: 'mens-oversized',
    name: "Men's Oversized T-Shirts",
    shortLabel: "Men's Oversized",
    image: '/assets/images/blank-catalog/mens-oversized.webp',
    description: '200 GSM single jersey and 240–250 GSM French Terry drop-shoulder tees.',
  },
  {
    id: 'womens-round-neck',
    name: "Women's Round Neck T-Shirts",
    shortLabel: "Women's Round Neck",
    image: '/assets/images/blank-catalog/womens-round-neck.webp',
    description: '180 GSM compact cotton single jersey tees in 8 ready-stock colours.',
  },
  {
    id: 'kids-round-neck',
    name: "Kids' Round Neck T-Shirts",
    shortLabel: "Kids' Round Neck",
    image: '/assets/images/blank-catalog/kids-round-neck.webp',
    description: '180 GSM compact cotton half sleeve tees for ages 3–12 years.',
  },
  {
    id: 'mens-polo',
    name: "Men's Polo T-Shirts",
    shortLabel: "Men's Polo",
    image: '/assets/images/blank-catalog/mens-polo.webp',
    description: '240 GSM pique cotton, 230–240 GSM stretch pique & 200 GSM Mars micro poly.',
  },
  {
    id: 'unisex-hoodies',
    name: 'Unisex Hoodies',
    shortLabel: 'Unisex Hoodies',
    image: '/assets/images/blank-catalog/unisex-hoodies.webp',
    description: '325 GSM 100% combed cotton and 360–370 GSM brushed fleece hoodies.',
  },
];

// All 13 garments verified page-by-page against TEESZONE Blank Apparel.pdf (Pages 2–14)
export const BLANK_APPAREL_PRODUCTS: BlankApparelProduct[] = [
  {
    id: 'mens-rn-hs-180',
    categoryGroup: 'mens-round-neck',
    categoryLabel: "Men's Round Neck T-Shirts",
    name: "Men's Round Neck Half Sleeve — 180 GSM",
    fabric: '100% Compact Cotton',
    construction: 'Single Jersey',
    finish: 'Bio Washed + Silicon Washed',
    gsm: '180 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    availability: 'Ready Stock',
    colourCountLabel: '18 catalogue colours',
    readyStockColours: [
      { name: 'Olive Green', hex: '#525C36', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Air Force Navy', hex: '#233B6C', stockType: 'Ready Stock' },
      { name: 'Golden Yellow', hex: '#E3B92A', stockType: 'Ready Stock' },
      { name: 'Royal Blue', hex: '#235DA5', stockType: 'Ready Stock' },
      { name: 'Rust', hex: '#A94139', stockType: 'Ready Stock' },
      { name: 'Lavender', hex: '#A889B3', stockType: 'Ready Stock' },
      { name: 'Dark Pink', hex: '#F29BB2', stockType: 'Ready Stock' },
      { name: 'Grey Melange', hex: '#CBCED1', stockType: 'Ready Stock' },
      { name: 'White Melange', hex: '#E6E7E8', stockType: 'Ready Stock' },
      { name: 'Black Melange', hex: '#383A3E', stockType: 'Ready Stock' },
      { name: 'Sky Blue', hex: '#A4D4CD', stockType: 'Ready Stock' },
      { name: 'Khaki', hex: '#DBBE74', stockType: 'Ready Stock' },
      { name: 'Maroon', hex: '#711927', stockType: 'Ready Stock' },
      { name: 'Solid Grey', hex: '#A8B5AD', stockType: 'Ready Stock' },
      { name: 'Cream', hex: '#EFEBD5', stockType: 'Ready Stock' },
      { name: 'Forest Green', hex: '#2C3D1F', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    sizeChart: [
      { size: 'S', chestWidth: '19', bodyLength: '26', sleeveLength: '7' },
      { size: 'M', chestWidth: '20', bodyLength: '27', sleeveLength: '7.5' },
      { size: 'L', chestWidth: '21', bodyLength: '28', sleeveLength: '8' },
      { size: 'XL', chestWidth: '22', bodyLength: '29', sleeveLength: '8.5' },
      { size: 'XXL', chestWidth: '23', bodyLength: '30', sleeveLength: '9' },
    ],
  },
  {
    id: 'mens-rn-hs-200',
    categoryGroup: 'mens-round-neck',
    categoryLabel: "Men's Round Neck T-Shirts",
    name: "Men's Round Neck Half Sleeve — 200 GSM",
    fabric: '100% Compact Cotton',
    construction: 'Single Jersey',
    finish: 'Bio + Silicon Washed',
    gsm: '200 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: '100 Pieces per Colour',
    availability: 'Ready Stock (2 colours) & Make to Order (5 colours)',
    colourCountLabel: '7 catalogue colours',
    readyStockColours: [
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [
      { name: 'Royal Blue', hex: '#2965AD', stockType: 'Make on Order' },
      { name: 'Air Force Navy', hex: '#214578', stockType: 'Make on Order' },
      { name: 'Maroon', hex: '#76182F', stockType: 'Make on Order' },
      { name: 'Light Blue', hex: '#90BFC1', stockType: 'Make on Order' },
      { name: 'Aluminum', hex: '#A5A8AA', stockType: 'Make on Order' },
    ],
    sizeChart: [
      { size: 'S', chestWidth: '19', bodyLength: '26', sleeveLength: '7' },
      { size: 'M', chestWidth: '20', bodyLength: '27', sleeveLength: '7.5' },
      { size: 'L', chestWidth: '21', bodyLength: '28', sleeveLength: '8' },
      { size: 'XL', chestWidth: '22', bodyLength: '29', sleeveLength: '8.5' },
      { size: 'XXL', chestWidth: '23', bodyLength: '30', sleeveLength: '9' },
    ],
  },
  {
    id: 'mens-rn-hs-200-stretch',
    categoryGroup: 'mens-round-neck',
    categoryLabel: "Men's Round Neck T-Shirts",
    name: "Men's Round Neck Half Sleeve — 200 GSM Stretch",
    fabric: '95% Compact Cotton, 5% Spandex Lycra Jersey',
    construction: 'Lycra Jersey',
    finish: 'Bio + Silicon Washed',
    gsm: '200 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: '100 Pieces per Colour',
    availability: 'Ready Stock (White, Black) & Make on Order shades',
    colourCountLabel: '7 listed (8 swatches shown in catalogue)',
    readyStockColours: [
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [
      { name: 'Aluminum', hex: '#A5A8AA', stockType: 'Make on Order' },
      { name: 'Rama Blue', hex: '#14628E', stockType: 'Make on Order' },
      { name: 'Wine', hex: '#4C0D34', stockType: 'Make on Order' },
      { name: 'Navy', hex: '#1D3746', stockType: 'Make on Order' },
      { name: 'Light Blue', hex: '#90AEBA', stockType: 'Make on Order' },
      { name: 'Military Green', hex: '#4D5137', stockType: 'Make on Order' },
    ],
    catalogueNote:
      'Catalogue page notes 7 colours while illustrating 2 Ready Stock + 6 Make on Order swatches; confirm active dye-lot shades prior to ordering.',
    sizeChart: [
      { size: 'S', chestWidth: '19', bodyLength: '26', sleeveLength: '7' },
      { size: 'M', chestWidth: '20', bodyLength: '27', sleeveLength: '7.5' },
      { size: 'L', chestWidth: '21', bodyLength: '28', sleeveLength: '8' },
      { size: 'XL', chestWidth: '22', bodyLength: '29', sleeveLength: '8.5' },
      { size: 'XXL', chestWidth: '23', bodyLength: '30', sleeveLength: '9' },
    ],
  },
  {
    id: 'mens-rn-fs-180',
    categoryGroup: 'mens-round-neck',
    categoryLabel: "Men's Round Neck T-Shirts",
    name: "Men's Round Neck Full Sleeve — 180 GSM",
    fabric: '100% Compact Cotton',
    construction: 'Single Jersey',
    finish: 'Bio + Silicon Washed',
    gsm: '180 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    availability: 'Ready Stock',
    colourCountLabel: '4 catalogue colours',
    readyStockColours: [
      { name: 'Olive Green', hex: '#545B35', stockType: 'Ready Stock' },
      { name: 'Air Force Navy', hex: '#223A66', stockType: 'Ready Stock' },
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    sizeChart: [
      { size: 'S', chestWidth: '19', bodyLength: '26', sleeveLength: '23' },
      { size: 'M', chestWidth: '20', bodyLength: '27', sleeveLength: '23.5' },
      { size: 'L', chestWidth: '21', bodyLength: '28', sleeveLength: '24' },
      { size: 'XL', chestWidth: '22', bodyLength: '29', sleeveLength: '24.5' },
      { size: 'XXL', chestWidth: '23', bodyLength: '30', sleeveLength: '25' },
    ],
  },
  {
    id: 'womens-rn-hs-180',
    categoryGroup: 'womens-round-neck',
    categoryLabel: "Women's Round Neck T-Shirts",
    name: "Women's Round Neck Half Sleeve — 180 GSM",
    fabric: '100% Compact Cotton',
    construction: 'Single Jersey',
    finish: 'Bio + Silicon Washed',
    gsm: '180 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    availability: 'Ready Stock',
    colourCountLabel: '8 catalogue colours',
    readyStockColours: [
      { name: 'Olive Green', hex: '#525C36', stockType: 'Ready Stock' },
      { name: 'Lavender', hex: '#BA94C6', stockType: 'Ready Stock' },
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
      { name: 'Golden Yellow', hex: '#E4BD31', stockType: 'Ready Stock' },
      { name: 'Grey Melange', hex: '#B9BCBE', stockType: 'Ready Stock' },
      { name: 'Dark Pink', hex: '#EB97AE', stockType: 'Ready Stock' },
      { name: 'Sky Blue', hex: '#90CFC6', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    sizeChart: [
      { size: 'S', chestWidth: '18', bodyLength: '24', sleeveLength: '6' },
      { size: 'M', chestWidth: '19', bodyLength: '25', sleeveLength: '6.5' },
      { size: 'L', chestWidth: '20', bodyLength: '26', sleeveLength: '7' },
      { size: 'XL', chestWidth: '21', bodyLength: '27', sleeveLength: '7.5' },
      { size: 'XXL', chestWidth: '22', bodyLength: '28', sleeveLength: '8' },
    ],
  },
  {
    id: 'kids-rn-hs-180',
    categoryGroup: 'kids-round-neck',
    categoryLabel: "Kids' Round Neck T-Shirts",
    name: "Kids' Round Neck Half Sleeve — 180 GSM",
    fabric: '100% Compact Cotton',
    construction: 'Single Jersey',
    finish: 'Bio + Silicon Washed',
    gsm: '180 GSM',
    sizeLabel: 'Age Range',
    sizes: ['3–12 Years (S 3-4y, M 5-6y, L 7-8y, XL 9-10y, XXL 11-12y)'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    availability: 'Ready Stock',
    colourCountLabel: '8 catalogue colours',
    readyStockColours: [
      { name: 'Olive', hex: '#525C36', stockType: 'Ready Stock' },
      { name: 'Lavender', hex: '#BA94C6', stockType: 'Ready Stock' },
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
      { name: 'Golden Yellow', hex: '#E4BD31', stockType: 'Ready Stock' },
      { name: 'Grey Melange', hex: '#B9BCBE', stockType: 'Ready Stock' },
      { name: 'Dark Pink', hex: '#EB97AE', stockType: 'Ready Stock' },
      { name: 'Sky Blue', hex: '#9AD4CA', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    catalogueNote:
      'Catalogue Page 7 labels "Lavender" and "Golden Yellow" as clipped "-vender" / "Golden Yell"; full shade names verified against matching catalogue swatches.',
    sizeChart: [
      { size: 'S (3-4y)', chestWidth: '12.5', bodyLength: '17.5', sleeveLength: '4.75' },
      { size: 'M (5-6y)', chestWidth: '13.5', bodyLength: '18.5', sleeveLength: '5.25' },
      { size: 'L (7-8y)', chestWidth: '14.5', bodyLength: '19.5', sleeveLength: '5.75' },
      { size: 'XL (9-10y)', chestWidth: '15.5', bodyLength: '20.5', sleeveLength: '6.25' },
      { size: 'XXL (11-12y)', chestWidth: '16.5', bodyLength: '21.5', sleeveLength: '6.75' },
    ],
  },
  {
    id: 'mens-os-hs-200',
    categoryGroup: 'mens-oversized',
    categoryLabel: "Men's Oversized T-Shirts",
    name: "Men's Oversized Half Sleeve — 200 GSM",
    fabric: '100% Compact Cotton',
    construction: 'Single Jersey',
    finish: 'Bio + Silicon Washed',
    gsm: '200 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: '100 Pieces per Colour',
    availability: 'Ready Stock (White, Black) & Make on Order (5 colours)',
    colourCountLabel: '7 catalogue colours',
    readyStockColours: [
      { name: 'White', hex: '#F4F4EE', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [
      { name: 'Royal Blue', hex: '#2864AC', stockType: 'Make on Order' },
      { name: 'Air Force Navy', hex: '#214578', stockType: 'Make on Order' },
      { name: 'Maroon', hex: '#76182F', stockType: 'Make on Order' },
      { name: 'Light Blue', hex: '#90BFC1', stockType: 'Make on Order' },
      { name: 'Aluminum', hex: '#A5A8AA', stockType: 'Make on Order' },
    ],
    sizeChart: [
      { size: 'S', chestWidth: '21', bodyLength: '27', sleeveLength: '8' },
      { size: 'M', chestWidth: '22', bodyLength: '28', sleeveLength: '9' },
      { size: 'L', chestWidth: '23', bodyLength: '29', sleeveLength: '10' },
      { size: 'XL', chestWidth: '24', bodyLength: '30', sleeveLength: '11' },
      { size: 'XXL', chestWidth: '25', bodyLength: '31', sleeveLength: '12' },
    ],
  },
  {
    id: 'mens-os-hs-240',
    categoryGroup: 'mens-oversized',
    categoryLabel: "Men's Oversized T-Shirts",
    name: "Men's Oversized Half Sleeve — 240–250 GSM",
    fabric: '100% Compact Cotton',
    construction: 'French Terry',
    finish: 'Bio + Silicon Washed',
    gsm: '240–250 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    availability: 'Ready Stock',
    colourCountLabel: '6 catalogue colours',
    readyStockColours: [
      { name: 'Cream', hex: '#F3F2E2', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
      { name: 'Dark Navy', hex: '#25323E', stockType: 'Ready Stock' },
      { name: 'Sage Green', hex: '#A8D4CE', stockType: 'Ready Stock' },
      { name: 'Lavender', hex: '#D6D4E5', stockType: 'Ready Stock' },
      { name: 'Metallic Bronze', hex: '#DC853D', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    sizeChart: [
      { size: 'S', chestWidth: '21', bodyLength: '27', sleeveLength: '8' },
      { size: 'M', chestWidth: '22', bodyLength: '28', sleeveLength: '9' },
      { size: 'L', chestWidth: '23', bodyLength: '29', sleeveLength: '10' },
      { size: 'XL', chestWidth: '24', bodyLength: '30', sleeveLength: '11' },
      { size: 'XXL', chestWidth: '25', bodyLength: '31', sleeveLength: '12' },
    ],
  },
  {
    id: 'mens-polo-240',
    categoryGroup: 'mens-polo',
    categoryLabel: "Men's Polo T-Shirts",
    name: "Men's Polo Half Sleeve — 240 GSM",
    fabric: '100% Compact Cotton',
    construction: 'Pique Knit',
    finish: 'Bio Washed',
    gsm: '240 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    extraMoqNote: 'With Pocket: MOQ 50 Pcs / Colour',
    availability: 'Ready Stock',
    colourCountLabel: '9 catalogue colours',
    readyStockColours: [
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
      { name: 'Dark Navy', hex: '#24313D', stockType: 'Ready Stock' },
      { name: 'Grey Melange', hex: '#B9BCBE', stockType: 'Ready Stock' },
      { name: 'Khaki', hex: '#D7C4AD', stockType: 'Ready Stock' },
      { name: 'Metallic Bronze', hex: '#DD843C', stockType: 'Ready Stock' },
      { name: 'Forest Green', hex: '#283F22', stockType: 'Ready Stock' },
      { name: 'Maroon', hex: '#77092E', stockType: 'Ready Stock' },
      { name: 'Military Green', hex: '#5D5E4C', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    catalogueNote:
      'Catalogue Page 10 lists 240–250 GSM and leaves XL & XXL measurement columns blank; confirm XL/2XL measurements on enquiry.',
    sizeChart: [
      { size: 'S', chestWidth: '19', bodyLength: '26', sleeveLength: '7.25' },
      { size: 'M', chestWidth: '20', bodyLength: '27', sleeveLength: '7.75' },
      { size: 'L', chestWidth: '21', bodyLength: '28', sleeveLength: '8.25' },
      { size: 'XL', chestWidth: 'Confirm on enquiry', bodyLength: 'Confirm on enquiry', sleeveLength: 'Confirm on enquiry' },
      { size: '2XL', chestWidth: 'Confirm on enquiry', bodyLength: 'Confirm on enquiry', sleeveLength: 'Confirm on enquiry' },
    ],
  },
  {
    id: 'mens-polo-230-stretch',
    categoryGroup: 'mens-polo',
    categoryLabel: "Men's Polo T-Shirts",
    name: "Men's Polo Half Sleeve — 230–240 GSM",
    fabric: '95% Compact Cotton, 5% Spandex Lycra Pique',
    construction: 'Lycra Pique',
    finish: 'Bio Washed',
    gsm: '230–240 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: '100 Pieces per Colour',
    extraMoqNote: 'With Pocket: MOQ 50 Pcs / Colour',
    availability: 'Ready Stock (White, Black) & Make on Order (7 colours)',
    colourCountLabel: '9 catalogue colours',
    readyStockColours: [
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [
      { name: 'Aluminum', hex: '#A6A8AA', stockType: 'Make on Order' },
      { name: 'Rama Blue', hex: '#126492', stockType: 'Make on Order' },
      { name: 'Wine', hex: '#4B0C34', stockType: 'Make on Order' },
      { name: 'Dark Navy', hex: '#1D3846', stockType: 'Make on Order' },
      { name: 'Light Blue', hex: '#91B1BC', stockType: 'Make on Order' },
      { name: 'Mint', hex: '#CDE3DD', stockType: 'Make on Order' },
      { name: 'Peach', hex: '#F3B4A4', stockType: 'Make on Order' },
    ],
    sizeChart: [
      { size: 'S', chestWidth: '19', bodyLength: '26', sleeveLength: '7.25' },
      { size: 'M', chestWidth: '20', bodyLength: '27', sleeveLength: '7.75' },
      { size: 'L', chestWidth: '21', bodyLength: '28', sleeveLength: '8.25' },
      { size: 'XL', chestWidth: '22', bodyLength: '29', sleeveLength: '8.75' },
      { size: 'XXL', chestWidth: '23', bodyLength: '30', sleeveLength: '9.25' },
    ],
  },
  {
    id: 'mens-polo-200-mars',
    categoryGroup: 'mens-polo',
    categoryLabel: "Men's Polo T-Shirts",
    name: "Men's Polo Half Sleeve — 200 GSM Micro Polyester",
    fabric: '100% Micro Polyester',
    construction: 'Micro Polyester Knit (Mars)',
    finish: 'Antimicrobial, Superwick, UV Protected',
    gsm: '200 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    extraMoqNote: 'With Pocket: MOQ 50 Pcs / Colour',
    availability: 'Ready Stock',
    catalogueProperties: ['Antimicrobial', 'Superwick', 'UV Protected'],
    colourCountLabel: '10 listed (16 swatches shown on catalogue page)',
    readyStockColours: [
      { name: 'Olive Green', hex: '#4D5836', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
      { name: 'White', hex: '#F5F5EE', stockType: 'Ready Stock' },
      { name: 'Rama Blue', hex: '#116391', stockType: 'Ready Stock' },
      { name: 'Wine', hex: '#901841', stockType: 'Ready Stock' },
      { name: 'True Navy', hex: '#233151', stockType: 'Ready Stock' },
      { name: 'Woody Orange', hex: '#E48B36', stockType: 'Ready Stock' },
      { name: 'Aluminium', hex: '#B7B9BA', stockType: 'Ready Stock' },
      { name: 'Banana Yellow', hex: '#D9C54C', stockType: 'Ready Stock' },
      { name: 'Medium Grey', hex: '#7A8BA9', stockType: 'Ready Stock' },
      { name: 'Red', hex: '#AE1D24', stockType: 'Ready Stock' },
      { name: 'Bottle Green', hex: '#123A24', stockType: 'Ready Stock' },
      { name: 'Golden Yellow', hex: '#ECB544', stockType: 'Ready Stock' },
      { name: 'Petrol Blue', hex: '#124D4E', stockType: 'Ready Stock' },
      { name: 'Forest Green', hex: '#253D1E', stockType: 'Ready Stock' },
      { name: 'Asphalt', hex: '#575E61', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    catalogueNote:
      'Catalogue Page 12 notes "10" in the colour count field while displaying 16 Ready Stock swatches; confirm active ready shades during wholesale enquiry.',
    sizeChart: [
      { size: 'S', chestWidth: '19', bodyLength: '26', sleeveLength: '7.25' },
      { size: 'M', chestWidth: '20', bodyLength: '27', sleeveLength: '7.75' },
      { size: 'L', chestWidth: '21', bodyLength: '28', sleeveLength: '8.25' },
      { size: 'XL', chestWidth: '22', bodyLength: '29', sleeveLength: '8.75' },
      { size: 'XXL', chestWidth: '23', bodyLength: '30', sleeveLength: '9.25' },
    ],
  },
  {
    id: 'unisex-hoodie-325',
    categoryGroup: 'unisex-hoodies',
    categoryLabel: 'Unisex Hoodies',
    name: 'Unisex Hoodie — 325 GSM',
    fabric: '100% Combed Cotton',
    construction: 'Brushed Fleece',
    finish: 'Bio + Silicon Washed',
    gsm: '325 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    extraMoqNote: 'With Zipper: MOQ 50 Pcs / Colour',
    availability: 'Ready Stock',
    colourCountLabel: '9 catalogue colours',
    readyStockColours: [
      { name: 'Olive Green', hex: '#576238', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Lavender', hex: '#BA93C6', stockType: 'Ready Stock' },
      { name: 'Maroon', hex: '#79172E', stockType: 'Ready Stock' },
      { name: 'Grey Melange', hex: '#CBCECF', stockType: 'Ready Stock' },
      { name: 'Dark Navy', hex: '#1E3240', stockType: 'Ready Stock' },
      { name: 'Forest Green', hex: '#283F22', stockType: 'Ready Stock' },
      { name: 'Metallic Bronze', hex: '#BF784F', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    sizeChart: [
      { size: 'S', chestWidth: '20', bodyLength: '27', sleeveLength: '24.5' },
      { size: 'M', chestWidth: '21', bodyLength: '28', sleeveLength: '25' },
      { size: 'L', chestWidth: '22', bodyLength: '29', sleeveLength: '25.5' },
      { size: 'XL', chestWidth: '23', bodyLength: '30', sleeveLength: '26' },
      { size: 'XXL', chestWidth: '24', bodyLength: '31', sleeveLength: '26.5' },
    ],
  },
  {
    id: 'unisex-hoodie-360',
    categoryGroup: 'unisex-hoodies',
    categoryLabel: 'Unisex Hoodies',
    name: 'Unisex Hoodie — 360–370 GSM',
    fabric: '80% Cotton, 20% Polyester',
    construction: 'Premium Brushed Fleece',
    finish: 'Bio + Silicon Washed',
    gsm: '360–370 GSM',
    sizeLabel: 'Sizes',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    moq: 'Minimum 5 Pieces per Colour / Size',
    extraMoqNote: 'With Zipper: MOQ 50 Pcs / Colour',
    availability: 'Ready Stock',
    colourCountLabel: '2 catalogue colours',
    readyStockColours: [
      { name: 'White', hex: '#F6F6F4', stockType: 'Ready Stock' },
      { name: 'Black', hex: '#141517', stockType: 'Ready Stock' },
    ],
    makeOnOrderColours: [],
    sizeChart: [
      { size: 'S', chestWidth: '20', bodyLength: '27', sleeveLength: '24.5' },
      { size: 'M', chestWidth: '21', bodyLength: '28', sleeveLength: '25' },
      { size: 'L', chestWidth: '22', bodyLength: '29', sleeveLength: '25.5' },
      { size: 'XL', chestWidth: '23', bodyLength: '30', sleeveLength: '26' },
      { size: 'XXL', chestWidth: '24', bodyLength: '31', sleeveLength: '26.5' },
    ],
  },
];

export const BLANK_WHOLESALE_POLICIES = [
  {
    title: 'Packing',
    detail: 'Only size label and 5-piece packing are included as stated in the catalogue.',
  },
  {
    title: 'Customization',
    detail:
      'Screen Printing, Embroidery and DTF Printing are available on ready garments as stated in the catalogue. Suitability is confirmed per fabric and style.',
  },
  {
    title: 'Measurement Tolerance',
    detail: 'Measurement tolerance of ±0.5 inch is acceptable.',
  },
  {
    title: 'Payment',
    detail:
      'Payment is on order. Once payment is made, please share the remittance copy to your sales contact via email.',
  },
  {
    title: 'Production Timeline',
    detail:
      'For made-to-order products, the catalogue states a production line time of 7 working days from the date of advance payment (end-to-end delivery depends on dispatch & transit).',
  },
  {
    title: 'Ready Stock Dispatch',
    detail:
      'For ready-stock products, the catalogue states goods are dispatched on the next day after payment. Actual delivery timing depends on courier or transport schedules.',
  },
  {
    title: 'Transport',
    detail: 'Courier and transport charges are separate.',
  },
  {
    title: 'Colour Accuracy',
    detail:
      'Actual garment colours may vary slightly from catalogue photographs due to photographic lighting sources and display calibration.',
  },
] as const;

export const BLANK_APPAREL_FAQS = [
  {
    question: 'Are all blank apparel styles and colours always in Ready Stock?',
    answer:
      'No. While many core SKUs (such as 180 GSM round neck, 240–250 GSM oversized French Terry, 240 GSM cotton polo, 200 GSM Mars micro poly polo, and fleece hoodies) list Ready Stock colours, styles like 200 GSM Cotton Round Neck, 200 GSM Stretch, 200 GSM Oversized, and 230–240 GSM Stretch Polo combine Ready Stock (White, Black) with Make on Order shades. Stock is confirmed at the time of enquiry.',
  },
  {
    question: 'What are the MOQ rules across different blank apparel products?',
    answer:
      'MOQ varies by garment style: 5 pieces per colour/size applies to ready-stock 180 GSM round neck, 240–250 GSM French Terry oversized, 240 GSM pique polo, 200 GSM micro poly polo, and 325/360–370 GSM hoodies, whereas 100 pieces per colour applies to 200 GSM Cotton Round Neck, 200 GSM Stretch, 200 GSM Oversized, and 230–240 GSM Stretch Polo (with pocket/zipper variants noted at 50 pcs/colour where applicable).',
  },
  {
    question: 'What packing and labelling come standard with wholesale blank apparel?',
    answer:
      'As stated in the TeesZone Blank Apparel catalogue, standard wholesale garments include only a size label and 5-piece packing.',
  },
  {
    question: 'Can you print or embroider on ready blank apparel?',
    answer:
      'Yes, Screen Printing, Embroidery, and DTF Printing are available on ready garments. Method suitability is confirmed with our team based on the fabric composition and GSM of your chosen style.',
  },
  {
    question: 'How do Ready Stock dispatch and Make-to-Order production timelines work?',
    answer:
      'According to the catalogue, ready-stock goods are dispatched on the next day after full payment, and made-to-order products carry a 7 working day production line time from advance payment. Courier or transport charges are separate, and final delivery depends on transit.',
  },
] as const;
