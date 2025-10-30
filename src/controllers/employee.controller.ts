import { Request, Response } from "express";
import * as EmployeeService from "../services/employee.service";
import { TEmployeeCreateInput } from "../types/employee.types";

export const getAllEmployees = async (_req: Request, res: Response) => {
  try {
    const employees = await EmployeeService.getAll();
    return res.json(employees);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to fetch employees" });
  }
};

export const getEmployeeById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const employee = await EmployeeService.getEmployeeById(Number(id));

    if (!employee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    return res.json(employee);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to fetch employee" });
  }
};

export const createEmployee = async (req: Request, res: Response) => {
  try {
    const data: TEmployeeCreateInput = req.body;
    const newEmployee = await EmployeeService.create(data);
    return res.status(201).json(newEmployee);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to create employee" });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const updatedEmployee = await EmployeeService.updateEmployee(
      Number(id),
      data
    );

    if (!updatedEmployee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    return res.json(updatedEmployee);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to update employee" });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deletedEmployee = await EmployeeService.deleteEmployee(Number(id));

    if (!deletedEmployee) {
      return res.status(404).json({ error: "Employee not found" });
    }

    return res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500);
  }
};
