import React, { useContext } from 'react'
import { Navbar as HeroNavbar, NavbarBrand, NavbarContent, NavbarItem, Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Context/AuthContext';

export default function Navbar() {
  const { isLogged, setIsLogged, setUserData, userData } = useContext(AuthContext)
  let navigate = useNavigate();

  function logOut() {
    localStorage.removeItem('token')
    setIsLogged(null)
    setUserData(null)
    navigate('/login')
  }

  return (
    <HeroNavbar isBordered className="bg-white/70 backdrop-blur-md sticky top-0 z-50">
      <NavbarBrand>
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <span className="font-bold text-xl tracking-tight text-gray-800 hidden sm:block">LinkedPosts</span>
        </NavLink>
      </NavbarBrand>

      <NavbarContent justify="end">
        {isLogged ? (
          <div className="flex items-center gap-4">
            <NavbarItem className="hidden sm:flex">
                <NavLink to="/" className={({isActive}) => isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary transition-colors"}>
                    Home
                </NavLink>
            </NavbarItem>
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform"
                  color="primary"
                  name={userData?.user?.name}
                  size="sm"
                  src={userData?.user?.photo}
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as</p>
                  <p className="font-semibold">{userData?.user?.email}</p>
                </DropdownItem>
                <DropdownItem key="my-profile" onClick={() => navigate("/profile")}>
                  My Profile
                </DropdownItem>
                <DropdownItem key="logout" color="danger" onClick={logOut}>
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>

          </div>
        ) : (
          <>
            <NavbarItem>
              <Button as={NavLink} color="primary" to="/login" variant="light">
                Sign In
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button as={NavLink} color="primary" to="/register" variant="flat">
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroNavbar>
  )
}

