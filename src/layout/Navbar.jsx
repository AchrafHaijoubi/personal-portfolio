import { Button } from "@/components/Button"
import { X, Menu } from "lucide-react";
import { useState } from "react";

const NavLinks = [
{ href:'#about', label:"About"},
{ href:'#projects', label:"Projects"},
{ href:'#experience', label:"Experience"},
{ href:'#testimonials', label:"Testimonials"},
]
export const Navbar =()=>{
    const [isMobileMenuOpen,setMobileMenuOpen]=useState(false)

    return <header className="fixed top-0 left-0 bg-transparent py-5 right-0">
        <nav className=" container mx-auto px-6 flex items-center justify-between ">
        <a href="#" className="text-xl font-bold tracking-tight hover:text-primary">
            Achraf Haijoubi  
            <span className="text-primary">.</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
            {/*  Desktop Nav */}
            <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {NavLinks.map((link,index) =>(
                <a className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface" href={link.href} key={index}>{link.label}</a>
            ))}
            </div>
        </div>
        {/* Contact Button */}
        <div className="hidden md:block">
        <Button size="sm"> Contact Me</Button>
        </div>
        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-foreground cursor-pointer "onClick={()=>setMobileMenuOpen((prev)=>!prev)}>
            {isMobileMenuOpen?<X size={24}></X> :<Menu size={24}></Menu>}
        </button>       
        </nav>
        {/* Mobile Menu  */}
        {isMobileMenuOpen &&( <div className="md:hidden glass-strong animate-fade-in" >
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {NavLinks.map((link,index) =>(
                <a className="text-lg text-muted-foreground hover:text-foreground py-2" href={link.href} key={index}>{link.label}</a>
            ))}  
            <Button> Contact Me</Button>

            </div>
        </div>)}
    </header>
}