import React, { useState } from 'react'
import { assets, dummyUserData, ownerMenuLinks } from '../../assets/assets'
import { NavLink, useLocation } from 'react-router-dom'

const Sidebar = () => {

  const user = dummyUserData
  const location = useLocation()
  const [image, setImage] = useState(null)

  const updateImage = () => {
    user.image = URL.createObjectURL(image)
    setImage(null)
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center pt-8
      max-w-[13rem] md:max-w-[15rem] w-full border-r border-borderColor text-sm">

      {/* Profile Image */}
      <div className="relative group">
        <label htmlFor="image" className="cursor-pointer">
          <img
            src={
              image
                ? URL.createObjectURL(image)
                : user?.image ||
                  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"
            }
            alt="profile"
            className="w-24 h-24 rounded-full object-cover"
          />

          <input
            type="file"
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />

          <div className="absolute inset-0 hidden group-hover:flex
            bg-black/20 rounded-full items-center justify-center">
            <img src={assets.edit_icon} alt="edit" />
          </div>
        </label>
      </div>

      {/* Save Button */}
      {image && (
        <button
          onClick={updateImage}
          className="mt-2 flex items-center gap-1 px-3 py-1
          bg-primary/10 text-primary rounded cursor-pointer"
        >
          Save
          <img src={assets.check_icon} width={13} alt="check" />
        </button>
      )}

      <p className="mt-3 text-base max-md:hidden">{user?.name}</p>

      {/* Menu */}
      <div className="w-full mt-6">
        {ownerMenuLinks.map((link, index) => {
          const isActive = link.path === location.pathname

          return (
            <NavLink
              key={index}
              to={link.path}
              className={`relative flex items-center gap-3 w-full py-3 pl-4
                ${isActive ? 'bg-primary/10 text-primary' : 'text-gray-600'}`}
            >
              <img
                src={isActive ? link.coloredIcon : link.icon}
                alt="icon"
              />
              <span className="max-md:hidden">{link.name}</span>

              {isActive && (
                <div className="absolute right-0 w-1.5 h-8 bg-primary rounded"></div>
              )}
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}

export default Sidebar
