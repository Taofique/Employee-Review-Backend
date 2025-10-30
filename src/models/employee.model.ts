import { DataTypes, Model } from "sequelize";
import { sequelize } from "../database/db";
import type {
  TEmployeeAttributes,
  TEmployeeCreateInput,
} from "../types/employee.types";

export const Employee = sequelize.define<
  Model<TEmployeeAttributes, TEmployeeCreateInput>
>(
  "Employee",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      allowNull: false,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    position: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    department: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    salary: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "employee",
    timestamps: true,
    underscored: true,
  }
);
