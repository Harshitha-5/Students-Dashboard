type SidebarProps = {
  setPage: (page: string) => void;
};

function Sidebar({ setPage }: SidebarProps) {
  return (
    <div className="sidebar">
      <p onClick={() => setPage("dashboard")}>Dashboard</p>
      <p onClick={() => setPage("courses")}>Courses</p>
      <p onClick={() => setPage("students")}>Students</p>
      <p onClick={() => setPage("enroll")}>Enroll</p>
    </div>
  );
}

export default Sidebar;


