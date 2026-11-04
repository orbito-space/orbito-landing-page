import {
  BookOpen,
  FileSpreadsheet,
  Activity,
  Award,
  Calendar,
  Clock,
  FileText,
  CheckCircle2,
  Users,
  Building,
  UserCheck,
  Globe,
  Layers,
  Shield,
  FileCheck2,
  HelpCircle,
  Briefcase,
  GraduationCap,
  Compass,
  ShieldCheck,
} from 'lucide-react';
import { UserRole } from '../types';

export const ROLES: {
  role: UserRole;
  title: string;
  loginRoute: string;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    role: 'STUDENT' as UserRole,
    title: 'Student',
    loginRoute: '/login/student',
    description: 'Courses, attendance, timetable, grades, assignments, events, and campus services.',
    icon: GraduationCap,
  },
  {
    role: 'FACULTY' as UserRole,
    title: 'Faculty',
    loginRoute: '/login/faculty',
    description: 'Teaching, attendance, course materials, assignments, grading, and mentoring.',
    icon: UserCheck,
  },
  {
    role: 'COORDINATOR' as UserRole,
    title: 'Coordinator',
    loginRoute: '/login/coordinator',
    description: 'Academic coordination, event operations, placements, timetables, and approvals.',
    icon: Compass,
  },
  {
    role: 'ADMIN' as UserRole,
    title: 'Admin',
    loginRoute: '/login/admin',
    description: 'User management, policies, permissions, reporting, and university configuration.',
    icon: ShieldCheck,
  },
];

export const academicModules = [
  { title: 'Courses and Materials', desc: 'Syllabus units, downloadable lecture notes, and question paper repository', icon: BookOpen },
  { title: 'Course Registration', desc: 'Semester credit selection, prerequisite validation, and elective allocation', icon: FileSpreadsheet },
  { title: 'Attendance', desc: 'Real-time percentage analytics, threshold warning radar, and simulator', icon: Activity },
  { title: 'Marks and Grades', desc: 'Continuous evaluation components, midterm reviews, and grade card summaries', icon: Award },
  { title: 'Timetable', desc: 'Slot-based schedule matrix with live classroom change notifications', icon: Calendar },
  { title: 'Academic Calendar', desc: 'Semester milestones, exam windows, convocation dates, and official holidays', icon: Clock },
  { title: 'Assignments', desc: 'Digital homework dropboxes, rubric reviews, and instant instructor feedback', icon: FileText },
  { title: 'Examination Information', desc: 'Hall tickets, invigilation plans, seat allocations, and COE grade releases', icon: CheckCircle2 },
];

export const campusModules = [
  { title: 'Events', desc: 'Flagship competitions, hackathons, live team formation, and QR admission badges', icon: Calendar },
  { title: 'Clubs and Societies', desc: 'Technical chapters, cultural guilds, leadership roles, and club budgets', icon: Users },
  { title: 'Campus Directory', desc: 'Searchable building maps, Dean offices, HOD cabins, and direct contact extensions', icon: Building },
  { title: 'Faculty Directory', desc: 'Faculty profiles, office consultation hours, and mentee progress oversight', icon: UserCheck },
  { title: 'Student Services', desc: 'Student welfare programs, concession vouchers, and council governance (DSW)', icon: Globe },
];

export const operationsModules = [
  { title: 'Requests and Workflows', desc: 'Track bonafide certificates, section changes, and corrections live', icon: Layers },
  { title: 'Grievances', desc: 'Ombudsman cell hearings, anonymous reporting, and SLA tracking', icon: Shield },
  { title: 'Documents', desc: 'Official digital transcripts for higher studies (WES) and migration certificates', icon: FileCheck2 },
  { title: 'University Guidelines', desc: 'Statutory policies, grading regulations, and academic conduct manual', icon: BookOpen },
  { title: 'FAQ', desc: 'Searchable knowledgebase for student procedures and IT setup', icon: HelpCircle },
  { title: 'Fees', desc: 'Tuition statements, online bank clearances, and caution money refunds', icon: Briefcase },
  { title: 'Placement', desc: 'Top tier campus drives, CTC stats, mock interviews, and job offers', icon: Award },
  { title: 'Student Profile and Skills', desc: 'Verified academic credentials, coding profiles, and validated skills', icon: GraduationCap },
];
