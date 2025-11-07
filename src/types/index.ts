export interface Technique {
  techniqueId: string;
  techniqueName: string;
  ownsTechnique: boolean;
  startDate?: string;
  finishDate?: string;
  techniqueTrainingId?: string;
}


export interface Master {
  id: string;
  number: number;
  fullName: string;
  oneAndHalfHour: boolean;
  hardMaterials: boolean;
  pedicureExamDate?: string;
  studyComment?: string;
  photo?: string;
  techniques: Technique[];
}

export interface MasteryCategoryReport {
  id: string;
  name: string;
  percent: number;
  masters: Master[];
}

export interface MasteryCategoryReportResponse {
  categories: MasteryCategoryReport[];
  totalMasters: number;
}

export type DropdownOption = {
  name: string;
  id: string;
};

