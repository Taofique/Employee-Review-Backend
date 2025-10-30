import { Employee } from "../models/employee.model";
import { TEmployeeCreateInput } from "../types/employee.types";

export const getAll = async () => {
  return await Employee.findAll();
};

export const getEmployeeById = async (id: number) => {
  const existingEmployee = await Employee.findByPk(id);
  if (!existingEmployee) return null;

  return existingEmployee;
};

export const create = async (data: TEmployeeCreateInput) => {
  return await Employee.create(data);
};

export const updateEmployee = async (
  id: number,
  data: Partial<TEmployeeCreateInput>
) => {
  const existingEmployee = await Employee.findByPk(id);
  if (!existingEmployee) return null;

  let updatedEmployee = await existingEmployee.update(data);
  return updatedEmployee;
};

export const deleteEmployee = async (id: number) => {
  const existingEmployee = await Employee.findByPk(id);
  if (!existingEmployee) return null;

  await existingEmployee.destroy();
  return existingEmployee;
};
