
const NavLinks = [
{ href:'#about', label:"About"},
{ href:'#projects', label:"projects"},
{ href:'#experience', label:"experience"},
{ href:'#testimonials', label:"testimonials"},
{ href:'#contact', label:"contact"},
]
export const Navbar =()=>{
    return <header>
        <nav>
        <a>Achraf Haijoubi <span>.</span></a>

        <div>
            {/*  Desktop Nav */}
            <div>
            {NavLinks.map((link) =>(
                <a>{link.label}</a>
            ))}
            </div>
        </div>
        </nav>
    </header>
}