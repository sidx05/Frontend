"use client";

import { useUser } from "./UserRoleSwitcher";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Edit, 
  Eye, 
  FileText
} from "lucide-react";

export default function RoleBasedActions() {
  const { userRole } = useUser();

  if (userRole === "guest") {
    return null;
  }

  const getRoleActions = () => {
    const baseActions = [
      {
        title: "Content Management",
        icon: FileText,
        actions: [
          { name: "View Articles", icon: Eye },
          { name: "Edit Articles", icon: Edit },
        ]
      }
    ];

    if (userRole === "editor") {
      return [
        ...baseActions,
        {
          title: "Editor Tools",
          icon: Edit,
          actions: [
            { name: "Review Submissions", icon: Eye },
            { name: "Edit Content", icon: Edit },
          ]
        }
      ];
    }

    return baseActions;
  };

  const actions = getRoleActions();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Badge variant={userRole === "editor" ? "secondary" : "outline"}>
          {userRole === "editor" ? "Editor" : "User"} Mode
        </Badge>
        <span className="text-sm text-muted-foreground">
          Additional actions available
        </span>
      </div>

      <div className="grid gap-4">
        {actions.map((section, index) => {
          const Icon = section.icon;
          return (
            <Card key={index}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Icon className="h-4 w-4" />
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2">
                  {section.actions.map((action, actionIndex) => {
                    const ActionIcon = action.icon;
                    return (
                      <Button
                        key={actionIndex}
                        variant="outline"
                        size="sm"
                        className="justify-start"
                      >
                        <ActionIcon className="h-4 w-4 mr-2" />
                        {action.name}
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}