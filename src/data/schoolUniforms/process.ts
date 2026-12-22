export interface ProcessStep {
  stepNumber: number;
  label: string;
  iconName: 'clipboardList' | 'messageSquare' | 'fileText' | 'shirt' | 'truck';
}

export const processSteps: ProcessStep[] = [
  {
    stepNumber: 1,
    label: 'Share your requirements.',
    iconName: 'clipboardList',
  },
  {
    stepNumber: 2,
    label: 'Discuss designs, fabrics and quantities.',
    iconName: 'messageSquare',
  },
  {
    stepNumber: 3,
    label: 'Receive a customised quotation.',
    iconName: 'fileText',
  },
  {
    stepNumber: 4,
    label: 'Approve specifications and samples.',
    iconName: 'shirt',
  },
  {
    stepNumber: 5,
    label: 'Proceed with production and supply.',
    iconName: 'truck',
  },
];
