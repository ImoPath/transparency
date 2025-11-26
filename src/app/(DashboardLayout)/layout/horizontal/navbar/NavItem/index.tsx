import React, { useContext } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

// mui imports
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { styled, useTheme } from '@mui/material/styles';

import { CustomizerContext } from "@/app/context/customizerContext";
import { ItemType } from "@/app/(DashboardLayout)/types/layout/sidebar";


const NavItem = ({ item, level, pathDirect, onClick }: ItemType) => {
  const { isBorderRadius } = useContext(CustomizerContext);

  const theme = useTheme();

  const ListItemStyled2 = styled(ListItemButton)(() => ({
    padding: "5px 10px",
    gap: "10px",
    borderRadius: `${isBorderRadius}px`,
    marginBottom: (level ?? 1) > 1 ? "3px" : "0px",
    color:
      (level ?? 1) > 1 && pathDirect === item.href
        ? `${theme.palette.primary.main}!important`
        : theme.palette.text.secondary,

    "&:hover": {
      backgroundColor: theme.palette.primary.light,
    },
    "&.Mui-selected": {
      color:
        (level ?? 1) > 1
          ? `${theme.palette.text.secondary} !important`
          : item.bgcolor + ".main",
      "& .MuiTypography-root": {
        fontWeight: (level ?? 1) > 1 ? "600 !important" : 400,
      },
      backgroundColor: (level ?? 1) > 1 ? "transparent" : theme.palette.primary.main,
      "&:hover": {
        backgroundColor: (level ?? 1) > 1 ? "" : theme.palette.primary.main,
        color: "white",
      },
    },
  }));



  return (
    <List component="li" disablePadding key={item.id}>
      <Link href={`${item?.href}`}>
        <ListItemStyled2
          disabled={item?.disabled}
          selected={pathDirect === item?.href}
          onClick={onClick}
        >

          <ListItemIcon
            sx={{
              minWidth: "auto",
              p: "3px 0",
              color:
                (level ?? 1) > 1 && pathDirect === item?.href
                  ? `${theme.palette.primary.main}!important`
                  : "inherit",
            }}
          >
            {(level ?? 1) > 1 ? (
              <Box
                sx={{
                  width: "6px",
                  height: "6px",
                  opacity: (level ?? 1) > 1 && pathDirect === item?.href ? 1 : "0.3",
                  backgroundColor:
                    (level ?? 1) > 1 && pathDirect === item?.href
                      ? theme.palette.text.secondary
                      : theme.palette.text.secondary,
                }}
              />
            ) : (
              <Icon icon={"solar:" + item.icon} width="24" height="24" />
            )}
          </ListItemIcon>
          <ListItemText>{item.title}</ListItemText>
        </ListItemStyled2>
      </Link>
    </List>
  );
};

export default NavItem;
