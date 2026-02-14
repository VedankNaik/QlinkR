export interface VCardData {
  firstName: string;
  lastName: string;
  phone?: string;
  mobile?: string;
  email?: string;
  company?: string;
  title?: string;
  website?: string;
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
  note?: string;
  bloodGroup?: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}
