"use client";

import * as React from "react";
import {
  IconBuildingBank,
  IconBurger,
  IconChecklist,
  IconFileCheckFilled,
  IconMapRoute,
  IconPhoto,
  IconSocial,
  IconWorld,
} from "@tabler/icons-react";

import { NavMain } from "@/components/sidebar/nav-main";

import { NavUser } from "@/components/sidebar/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";

const data = {
  navMain: [
    // {
    //   title: "Dashboard",
    //   url: "/dashboard",
    //   icon: IconDashboard,
    // },
    {
      title: "Menu",
      url: "/menu",
      icon: IconBurger,
    },
    {
      title: "Cities",
      url: "/cities",
      icon: IconWorld,
    },
    {
      title: "Branches",
      url: "/branches",
      icon: IconBuildingBank,
    },
    {
      title: "Areas",
      url: "/areas",
      icon: IconMapRoute,
    },
    {
      title: "Orders",
      url: "/orders",
      icon: IconFileCheckFilled,
    },
    // {
    //   title: "Banner",
    //   url: "/banner",
    //   icon: IconPhoto,
    // },
    {
      title: "Blogs",
      url: "/blogs",
      icon: IconChecklist,
    }
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <div className="flex items-center gap-3">
                  <Image
                    src="/logo/logo.png"
                    alt="Hod Logo"
                    width={20}
                    height={20}
                    unoptimized
                  />
                  <span className="text-base font-semibold uppercase">
                    House of Dumplings
                  </span>
                </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
