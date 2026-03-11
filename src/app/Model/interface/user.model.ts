export interface User {
  id?: number;            // optional for update/delete
  first_Name: string;
  last_Name: string;
  email: string;
  phone_Number: string;
  password: string;
  createdAt: Date
  updatedAt: Date
  isActive: boolean;
  gender: string;
  role_Id: number;
}