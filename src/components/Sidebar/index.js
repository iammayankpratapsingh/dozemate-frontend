import React, { useState, useEffect } from "react";
import { MotionConfig, motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Grid,
  Clock,
  Box,
  Settings,
  User,
  LogOut,
  PlusCircle,
  Activity,
  ChevronLeft,
  ChevronRight,
  Headset,
  Info,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import "./Sidebar.css";

const MOBILE_BREAKPOINT = 768;

export default function Sidebar() {
  const [expanded, setExpanded] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileSidebarWidth, setMobileSidebarWidth] = useState(260);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, role } = useAuth();
  // Detect mobile and update CSS variable for sidebar width
  useEffect(() => {
    const checkMobile = () => {
      const viewportWidth = window.innerWidth;
      const mobile = viewportWidth <= MOBILE_BREAKPOINT;
      setIsMobile(mobile);

      if (mobile) {
        const computedWidth = Math.min(
          280,
          Math.max(220, Math.round(viewportWidth * 0.8))
        );
        setMobileSidebarWidth(computedWidth);
        document.documentElement.style.setProperty('--sidebar-width', '0px');
        return;
      }

      setMobileSidebarWidth(260);
      document.documentElement.style.setProperty(
        '--sidebar-width',
        expanded ? '260px' : '64px'
      );
    };

    checkMobile(); // Initial check
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [expanded]);

  // Listen for toggle events from Header
  useEffect(() => {
    const handleToggleEvent = () => {
      if (isMobile) {
        setMobileOpen(prev => !prev);
      }
    };

    window.addEventListener('toggleSidebar', handleToggleEvent);
    return () => window.removeEventListener('toggleSidebar', handleToggleEvent);
  }, [isMobile]);

  const handleToggle = () => {
    if (isMobile) {
      setMobileOpen(!mobileOpen);
    } else {
      setExpanded(!expanded);
    }
  };

  const handleCloseMobile = () => {
    setMobileOpen(false);
  };

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: Grid, path: "/dashboard" },
    { key: "history", label: "History", icon: Clock, path: "/history" },
    { key: "devices", label: "Devices", icon: Box, path: "/my-devices" },
    { key: "add", label: "Add Device", icon: PlusCircle, path: "/add-device" },
    { key: "profile", label: "Profile", icon: User, path: "/profile" },
    { key: "settings", label: "Graph Settings", icon: Settings, path: "/graph-settings" },
    { key: "support", label: "Support", icon: Headset, path: "/support" },
    { key: "about", label: "About Us", icon: Info, path: "/about" },
  ];

  // Admin nav items
  const adminNavItems = [
    { key: "dashboard", label: "Dashboard", icon: Grid, path: "/admin/dashboard" },
    { key: "users", label: "User Management", icon: User, path: "/admin/users" },
    { key: "devices", label: "Device Management", icon: Box, path: "/admin/devices" },
    { key: "history", label: "User History", icon: Clock, path: "/admin/history" },
    { key: "profile", label: "Profile", icon: User, path: "/admin/profile" },
  ];

  // Super admin nav items
  const superAdminNavItems = [
    { key: "dashboard", label: "Master Dashboard", icon: Grid, path: "/superadmin/dashboard" },
    { key: "organizations", label: "Organizations", icon: Box, path: "/superadmin/organizations" },
    { key: "admins", label: "Admin Management", icon: User, path: "/superadmin/admins" },
    { key: "users", label: "User Management", icon: User, path: "/superadmin/users" },
    { key: "devices", label: "Device Management", icon: Box, path: "/superadmin/devices" },
    { key: "profile", label: "Profile", icon: User, path: "/superadmin/profile" },
    { key: "settings", label: "Graph Settings", icon: Settings, path: "/superadmin/graph-settings" },
  ];

  const iconSize = 22;

  const getNavItems = () => {
    if (role === "admin") return adminNavItems;
    if (role === "superadmin") return superAdminNavItems;
    return navItems;
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true, state: { loggedOut: true } });
  };

  const getRoleLabel = () => {
    if (role === "admin") return "Administrator";
    if (role === "superadmin") return "Super Administrator";
    return "Administrator";
  };

  const collapsed = !isMobile && !expanded;
  const navExpanded = isMobile ? mobileOpen : expanded;
  const targetWidth = isMobile
    ? mobileOpen
      ? mobileSidebarWidth
      : 0
    : expanded
      ? 260
      : 64;
  const isOpen = navExpanded;

  return (
    <MotionConfig transition={{ 
      type: "spring", 
      stiffness: 300, 
      damping: 30,
      mass: 0.5
    }}>
      {isMobile && mobileOpen && (
        <div className="sidebar-overlay open" onClick={handleCloseMobile} />
      )}
      <motion.aside
        initial={false}
        animate={{ width: targetWidth }}
        className={`doze-sidebar ${isMobile && mobileOpen ? 'sidebar-open' : ''} ${collapsed ? 'sidebar-collapsed' : ''}`}
        style={{ 
          borderTopRightRadius: 16, 
          borderBottomRightRadius: 16,
          willChange: 'width',
          flexBasis: isMobile ? 0 : targetWidth
        }}
      > 
        <div className="h-full flex flex-col">
          {/* Top section with brand + toggle */}
          <div
            className={`flex items-center justify-between transition-all duration-200 ${
              navExpanded ? "px-4 py-4" : "px-0 py-3 flex-col"
            }`}
          >
            {/* Brand Section (hidden when collapsed) */}
            {navExpanded ? (
              <div className="flex items-center gap-3">
                <div className="bg-white/10 rounded-full p-2">
                  <Activity size={20} />
                </div>
                <div>
                  <div className="text-lg font-bold">DozeMATE</div>
                  <div className="text-xs text-white/60">{getRoleLabel()}</div>
                </div>
              </div>
            ) : null}
            {/* Hamburger Toggle - stays visible and properly aligned */}
            <button
              onClick={handleToggle}
              aria-label={navExpanded ? "Collapse sidebar" : "Expand sidebar"}
              className={`sidebar-toggle-btn rounded transition-all duration-200 flex items-center justify-center ${
                navExpanded 
                  ? "ml-auto p-2 hover:bg-white/10" 
                  : "w-full p-3 hover:bg-transparent"
              } ${collapsed ? 'sidebar-toggle-collapsed' : ''}`}
            >
              {isOpen ? (
                <ChevronLeft size={iconSize} />
              ) : (
                <ChevronRight size={iconSize} />
              )}
            </button>
          </div>

          {/* NAV ITEMS */}
          <nav className={`flex-1 mt-2 ${navExpanded ? "px-2" : "px-0"} sidebar-nav`}>
            <ul className="flex flex-col gap-1 sidebar-nav-list">
              {getNavItems().map((it) => (
                <SidebarItem
                  key={it.key}
                  icon={it.icon}
                  label={it.label}
                  expanded={navExpanded}
                  path={it.path}
                  isActive={location.pathname === it.path}
                  onNavigate={isMobile ? handleCloseMobile : undefined}
                />
              ))}
            </ul>
          </nav>

          {/* Logout Button */}
          <div className={`logout-container ${navExpanded ? "px-2" : "px-0"} pb-6`}>
            <div className="logout-inner mt-2 border-t border-white/10 pt-4">
              <button
                onClick={handleLogout}
                className={`w-full flex items-center gap-3 px-3 justify-start py-2 rounded transition-colors duration-150 ${
                  navExpanded ? "hover:bg-white/10" : "hover:bg-transparent"
                }`}
              >
                <div className={`icon-slot ${navExpanded ? "expanded" : "collapsed"}`}>
                  <LogOut size={iconSize} />
                </div>
                <span className={`nav-label ${navExpanded ? "expanded" : ""}`}>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </MotionConfig>
  );
}

function SidebarItem({ icon: IconComponent, label, expanded, path, isActive, onNavigate }) {
  const navigate = useNavigate();
  const iconSize = 22;

  const handleClick = () => {
    navigate(path);
    if (onNavigate) {
      onNavigate();
    }
  };

  return (
    <li>
      <button
        type="button"
        onClick={handleClick}
        className={`w-full flex items-center gap-3 px-3 justify-start py-2 rounded-md transition-colors duration-150 ${
          expanded 
            ? `hover:bg-white/10 ${isActive ? "bg-white/10" : ""}` 
            : "hover:bg-transparent"
        }`}
        title={label}
      >
        <div className={`icon-slot ${expanded ? "expanded" : "collapsed"}`}>
          <IconComponent size={iconSize} />
        </div>
        <span className={`nav-label ${expanded ? "expanded" : ""}`}>{label}</span>
      </button>
    </li>
  );
}
