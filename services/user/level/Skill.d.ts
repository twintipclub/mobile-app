export interface Skill {
  type: string;
  id: number;
  attributes: {
    name: string;
    progressPercentage: number;
  };
}
