'use client';
import Link from "next/link";
import styles from './activeLink.module.css';
import { usePathname } from "next/navigation";

interface Props {
    path: string;
    text: string;
}

export const ActiveLink = ( {path,text} : Props) => {

    //use path name to determine if the link is active
    const pathname = usePathname();
    
    return (
        <Link 
            prefetch
            className={`${styles.link} ${pathname === path ? styles['active-link'] : ''}`} 
            key={path} 
            href={path}>{text}
        </Link>
    )
}