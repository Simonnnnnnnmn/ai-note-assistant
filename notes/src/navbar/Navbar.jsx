import "./Navbar.css";
function Navbar({currentPage, onChangePage}) {
    return (
        <nav className="navBar">
            <button onClick={() => onChangePage("notes")}>Notes</button>
            <button onClick={() => onChangePage("assistant")}>Assistant</button>
        </nav>
    );
    
}

export default Navbar