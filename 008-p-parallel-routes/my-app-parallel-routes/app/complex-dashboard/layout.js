
export default function ComplexDashboardLayout({ children, notification ,revenue, users}) {
  return (
    <div>
      {notification}
      {children}
      {revenue}
      {users}
    </div>
  );
}

