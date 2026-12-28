import { useEffect, useState} from 'react'
import React from 'react'
import logo from '../../assets/image/logo.png'
import {Search,Bell,User,ChevronDown} from 'lucide-react'
import {Link} from 'react-router-dom'
import styles from './Header.module.css'


function Header() {
    const [isSearchOpen, setIsSearchOpen]=useState(false)
    const [isProfileOpen, setIsProfileOpen]=useState(false)
    
    
    //for blur
    const [isScrolled, setIsScrolled]=useState(false)
   useEffect(() => {
    const handleScroll = () => {
        setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
        window.removeEventListener('scroll', handleScroll);
    };
}, []);



  return (
    <header className={styles.header}>
        <div className={styles.container}>
            {/*logo*/}

            <img className={styles.logo} src={logo}/>

            {/*nav*/}
            <nav className={styles.nav}>
                <Link className={styles.navLink} href="">Home</Link>
                <Link className={styles.navLink} href="">Tv Show</Link>
                <Link className={styles.navLink} href="">Movies</Link>
                <Link className={styles.navLink} href="">Movies</Link>
                <Link className={styles.navLink} href="">New & Popular</Link>
                <Link className={styles.navLink} href="">My List</Link>
                <Link className={styles.navLink} href="">Browse by Language</Link>
            </nav>


            {/*right side*/}

            <div className={styles.rightSection}>
                {/*search */}

                <div className={styles.searchContainer}>
                    <button 
                    onClick={()=>setIsSearchOpen(!isSearchOpen)}
                    className={styles.searchButton}>
                        <Search size={20}/>
                    </button>
                    {
                        isSearchOpen && (
                            <input type="text" placeholder='movie title' className={styles.searchInput}/>
                        )
                    }
                    
                </div>

                {/*notification */}
                <button className={styles.iconButton}>
                      <Bell/>
                <span className={styles.notificationBadge}>4</span>
                </button>

                {/*profile */}
                <div className={styles.profileContainer}>
                    <button 
                    onClick={()=> setIsProfileOpen(!isProfileOpen)}
                    className={styles.profileButton}>
                        <div className={styles.profileAvatar}>
                            <User size={20}/>
                        </div>
                        <ChevronDown size={20}/>
                    </button>
                        {
                            isProfileOpen && (
                                <div className={styles.profileMenu}>
                                    <Link className={styles.profileMenuItem}>Account</Link>
                                    <Link className={styles.profileMenuItem}>help Center</Link>
                                    <hr className={styles.profileMenuDivider}/>
                                    <button className={styles.profileMenuItem}>Sign Out</button>
                                </div>
                            ) 
                        }
            
                </div>

            </div>
        </div>
    </header>
  )
}

export default Header