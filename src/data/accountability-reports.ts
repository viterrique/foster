export type AccountabilityReport = {
  year: number;
  semester: 1 | 2;
  file: `/documents/transparency/reports/${string}.pdf`;
};

export const accountabilityReports: readonly AccountabilityReport[] = [];
