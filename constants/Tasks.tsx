export type TaskStatus = 'Done' | 'In Progress' | 'To-do';

export type TaskIcon = {
  name: string;
  backgroundColor: string;
};

export type Task = {
  id: string;
  category: string;
  title: string;
  time: string;
  status: TaskStatus;
  icon: TaskIcon;
};

  


export const TASKS: Task[] = [
  {
    id: '1',
    category: 'Grocery shopping app design',
    title: 'Market Research',
    time: '10:00 AM',
    status: 'Done',
    icon: { name: 'grid', backgroundColor: '#FF608A' },
  },
  {
    id: '2',
    category: 'Grocery shopping app design',
    title: 'Competitive Analysis',
    time: '12:00 PM',
    status: 'In Progress',
    icon: { name: 'grid', backgroundColor: '#FF608A' },
  },
  {
    id: '3',
    category: 'User test redesign challenge',
    title: 'Create Low-Fidelity Wireframe',
    time: '07:00 PM',
    status: 'To-do',
    icon: { name: 'arrow-down-circle', backgroundColor: '#4ADE80' },
  },
  {
    id: '4',
    category: 'User test redesign challenge',
    title: 'Design User Flow',
    time: '08:00 PM',
    status: 'To-do',
    icon: { name: 'arrow-down-circle', backgroundColor: '#4ADE80' },
  },
  {
    id: '5',
    category: 'Mobile banking app',
    title: 'Create UI Components',
    time: '09:00 AM',
    status: 'Done',
    icon: { name: 'layers', backgroundColor: '#38BDF8' },
  },
  {
    id: '6',
    category: 'Mobile banking app',
    title: 'Build Dashboard Layout',
    time: '11:00 AM',
    status: 'In Progress',
    icon: { name: 'layers', backgroundColor: '#38BDF8' },
  },
  {
    id: '7',
    category: 'E-commerce Website',
    title: 'Product Page Design',
    time: '02:00 PM',
    status: 'Done',
    icon: { name: 'shopping-bag', backgroundColor: '#FBBF24' },
  },
  {
    id: '8',
    category: 'E-commerce Website',
    title: 'Checkout Flow',
    time: '03:30 PM',
    status: 'In Progress',
    icon: { name: 'shopping-bag', backgroundColor: '#FBBF24' },
  },
  {
    id: '9',
    category: 'Portfolio Website',
    title: 'Responsive Layout',
    time: '05:00 PM',
    status: 'To-do',
    icon: { name: 'monitor', backgroundColor: '#A78BFA' },
  },
  {
    id: '10',
    category: 'Portfolio Website',
    title: 'Dark Mode Support',
    time: '06:00 PM',
    status: 'To-do',
    icon: { name: 'moon', backgroundColor: '#A78BFA' },
  },
];
