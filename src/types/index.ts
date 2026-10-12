// Types used by the ORBITO landing page only.

export type UserRole = 'STUDENT' | 'FACULTY' | 'COORDINATOR' | 'ADMIN';

export interface CampusDirectoryEntry {
  id: string;
  name: string;
  type: string;
  category?: 'Academic' | 'Administration' | 'Examination' | 'Library' | 'Student Services' | 'Placement' | 'Facilities' | 'Medical';
  block: string;
  floor?: string;
  roomNo: string;
  school?: string;
  headTitle?: string; // e.g. "HOD: Dr. Nitin Rakesh", "Dean: Prof. Shyamal Majumdar"
  contactPerson: string;
  phone: string;
  email: string;
  workingHours: string;
  description?: string;
  services?: string[];
  directions?: string;
  facultyMembers?: { name: string; role: string; email: string; cabin?: string }[];
  isOpenNow?: boolean;
}
