"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import LogoutIcon from "@mui/icons-material/Logout";
import { signOutAction } from "@/lib/actions/auth";

export default function UserMenu({ email, name }: { email: string; name?: string | null }) {
  const t = useTranslations("auth");
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const initial = (name || email || "?").charAt(0).toUpperCase();

  return (
    <>
      <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
        <Avatar sx={{ width: 32, height: 32, bgcolor: "primary.main", fontSize: 16 }}>
          {initial}
        </Avatar>
      </IconButton>
      <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={() => setAnchorEl(null)}>
        <MenuItem disabled sx={{ opacity: "1 !important" }}>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {email}
          </Typography>
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => signOutAction()}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          {t("signOut")}
        </MenuItem>
      </Menu>
    </>
  );
}
