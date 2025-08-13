import Link from "next/link";

export default function Sidebar() {
  return (
    <aside
      className='bg-light border-end p-3'
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h5 className='fw-bold mb-3'>UI Components</h5>
      <nav className='nav flex-column'>
        <Link className='nav-link' href='/'>
          Home
        </Link>
        <Link className='nav-link' href='/components/button'>
          Button
        </Link>
        <Link className='nav-link' href='/components/tabs'>
          Tabs
        </Link>
        <Link className='nav-link' href='/components/modal'>
          Modal
        </Link>
      </nav>
    </aside>
  );
}
