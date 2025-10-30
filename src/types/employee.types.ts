export type TEmployeeAttributes = {
  id: number;
  name: string;
  position: string;
  department: string;
  salary: number;
  createdAt?: Date;
  updatedAt?: Date;
};

export type TEmployeeCreateInput = Omit<
  TEmployeeAttributes,
  "id" | "createdAt" | "updatedAt"
>;
