import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  Calendar,
  Package,
  Users,
  TrendingUp,
  FileText,
  Receipt,
  Settings,
  LayoutDashboard,
  Building2,
  UserCogIcon
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: LayoutDashboard,
    category: "Overview"
  },
  {
    title: "Event Management",
    url: "/events",
    icon: Calendar,
    category: "Operations"
  },
  {
    title: "Inventory",
    url: "/inventory",
    icon: Package,
    category: "Operations"
  },
  {
    title: "Vendors",
    url: "/vendors",
    icon: Users,
    category: "Partners"
  },
  {
    title: "Suppliers",
    url: "/suppliers",
    icon: Building2,
    category: "Partners"
  },
  {
    title: "Sales History",
    url: "/sales",
    icon: TrendingUp,
    category: "Analytics"
  },
  {
    title: "Reports",
    url: "/reports",
    icon: FileText,
    category: "Analytics"
  },
  {
    title: "Invoices",
    url: "/invoices",
    icon: Receipt,
    category: "Finance"
  },
  {
    title: "User Management",
    url: "/users",
    icon: UserCogIcon,
    category: "Admin"
  }
];

const groupedItems = navigationItems.reduce((acc, item) => {
  if (!acc[item.category]) {
    acc[item.category] = [];
  }
  acc[item.category].push(item);
  return acc;
}, {} as Record<string, typeof navigationItems>);

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => {
    if (path === "/" && currentPath === "/") return true;
    if (path !== "/" && currentPath.startsWith(path)) return true;
    return false;
  };

  const getNavClasses = ({
    isActive: active,
  }: {
    isActive: boolean;
  }) =>
    `flex items-center rounded-lg transition-all ${
      collapsed ? "justify-center px-2 py-2" : "gap-3 px-3 py-2"
    } ${
      active
        ? "bg-gradient-primary text-primary-foreground shadow-md"
        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
    }`;

  return (
    <Sidebar collapsible="icon">
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
              <BarChart3 className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-sidebar-accent-foreground">
                SR Events
              </h1>
              <p className="text-xs text-sidebar-foreground">
                Analytics Dashboard
              </p>
            </div>
          </div>
        )}
        <SidebarTrigger className="h-6 w-6" />
      </div>

      <SidebarContent className={collapsed ? "py-2" : "px-2 py-4"}>
        {Object.entries(groupedItems).map(([category, items]) => (
          <SidebarGroup key={category}>
            {!collapsed && (
              <SidebarGroupLabel className="mb-2 text-xs font-medium uppercase tracking-wider text-sidebar-foreground/60">
                {category}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className="p-0">
                      <NavLink
                        to={item.url}
                        className={({ isActive }) =>
                          getNavClasses({ isActive })
                        }
                      >
                        <item.icon
                          className={`${
                            collapsed ? "h-5 w-5" : "h-4 w-4"
                          } shrink-0`}
                        />
                        {!collapsed && (
                          <span className="text-sm font-medium">
                            {item.title}
                          </span>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
