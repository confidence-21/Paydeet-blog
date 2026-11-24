const Navbar = () => {
    return ( 
        <nav className="navbar">
            <h1>Paydeet </h1>
            <div className="links">
                <a href="/">Home</a> 
                <a href="/about">Learn More</a>
                <a href="/create" style={{ backgroundColor: '#ffffff', color: '#08095e' , fontSize: '16px' }}
                  > Blog</a>
                <a href="/Pricing">Pricing</a>
            </div>
        </nav>
     );
}
 
export default Navbar;