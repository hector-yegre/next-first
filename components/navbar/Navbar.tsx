
// todos los componentes son server componets por defecto
// si queremos que un componente sea client component hay que indicarlo con 'use client' al inicio del archivo

import Link from "next/link";
import {HomeIcon} from '@primer/octicons-react'
import { ActiveLink } from "../active-link/ActiveLink";

const navItems = [
    {path: '/about', label: 'About'},
    {path: '/pricing', label: 'Pricing'},
    {path: '/contact', label: 'Contact'}
]

export const Navbar = () => {

  return (

    <nav className="flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded">
        
        <Link className="flex item-center " href="/">
            <HomeIcon className="mr-2"/>
            <span>Home</span>
        </Link>

        <div className="flex flex-1"></div>

        {
            navItems.map( item => (
                <ActiveLink 
                    key={item.path}
                    path={item.path} 
                    text={item.label} 
                    /* {...navItem} podriamos mandar la desescruturacion */
                />
            ))
        }

    </nav>
  )
}