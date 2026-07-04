import { Sparkles } from "lucide-react"
import { FaUserCircle } from "react-icons/fa"
import { useAuthContext } from "../../../contexts/AuthContext"
import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"

export const Header = ({ onLogout }) => {
  const { user, logout } = useAuthContext()
  const [menuOpen, setMenuOpen] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <>

      <div className="bg-gradient-to-r from-teal-600 via-teal-500 to-teal-700 shadow-lg fixed top-0 left-0 w-full z-50">
        <div className="px-4 py-2.5 flex items-center justify-between">
          
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-teal-200 animate-pulse" />
            <h2 className="text-base font-bold text-white drop-shadow-md">
              CRIME FACE
            </h2>
          </div>

        
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-teal-600 bg-white rounded-full hover:bg-gray-100 transition-all shadow-md"
            >
              <FaUserCircle size={16} />
              <span className="capitalize">{user?.fullName || "User"}</span>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 z-[9999] animate-fadeIn">
                <button
                  className="w-full text-left text-red-600 px-4 py-2 text-sm hover:bg-gray-100"
                  onClick={() => {
                    setMenuOpen(false)
                    navigate('/user-profile')
                  }}
                >
                  My Profile
                </button>
                <button
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  onClick={() => {
                    setMenuOpen(false)
                    setShowConfirm(true)
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-[99999] animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-80 text-center">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Are you sure you want to logout?
            </h3>
            <p className="text-sm text-gray-500 mb-5">
              You’ll be signed out from your session.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConfirm(false)
                  onLogout ? onLogout() : logout()
                }}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
