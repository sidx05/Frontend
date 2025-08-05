"use client";

import { useState, createContext, useContext } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";
import { User, Shield, Edit, Settings } from "lucide-react";

type UserRole = "guest" | "editor";

interface UserContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole>("guest");

  return (
    <UserContext.Provider value={{ userRole, setUserRole }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}

export default function UserRoleSwitcher() {
  const { userRole, setUserRole } = useUser();

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "editor":
        return <Edit className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case "editor":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          {getRoleIcon(userRole)}
          <span className="capitalize">{userRole}</span>
          <Badge className={`${getRoleColor(userRole)} text-white ml-1`}>
            {userRole === "editor" ? "E" : "G"}
          </Badge>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <div className="px-2 py-1.5 text-sm font-semibold">
          User Role
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          onClick={() => setUserRole("guest")}
          className="flex items-center gap-2"
        >
          <User className="h-4 w-4" />
          <div className="flex-1">
            <div>Guest</div>
          </div>
          {userRole === "guest" && (
            <Badge className="bg-gray-500 text-white">G</Badge>
          )}
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setUserRole("editor")}
          className="flex items-center gap-2"
        >
          <Edit className="h-4 w-4" />
          <div className="flex-1">
            <div>Editor</div>
          </div>
          {userRole === "editor" && (
            <Badge className="bg-blue-500 text-white">E</Badge>
          )}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}