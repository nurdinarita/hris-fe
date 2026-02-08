import MaterialIcon from '@material/react-material-icon';

const SidebarData = [
  { caption: 'Dashboard' },
  {
    title: 'Dashboard',
    href: '/dashboard',
    id: 1,
    suffixColor: 'bg-info',
    icon: <MaterialIcon icon="speed" />,
    collapisble: false,
  },
  { caption: 'Employees' },
  {
    title: 'Employees',
    href: '/employees',
    id: 2,
    suffixColor: 'bg-info',
    icon: <MaterialIcon icon="people" />,
    collapisble: false,
  },
  {
    title: 'Payroll',
    href: '/payroll',
    id: 3,
    suffixColor: 'bg-info',
    icon: <MaterialIcon icon="paid" />,
    collapisble: false,
  },
];

export default SidebarData;
