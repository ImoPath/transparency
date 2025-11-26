import ListSubheader from '@mui/material/ListSubheader';
import { Theme } from '@mui/material/styles';
import { styled } from '@mui/material/styles';
import { IconDots } from '@tabler/icons-react';
import React from 'react';

type NavGroup = {
  navlabel?: boolean;
  subheader?: string;
};

interface ItemType {
  item: NavGroup;
  hideMenu: string | boolean;
}

// Properly typed styled component
const ListSubheaderStyle = styled(ListSubheader)(
  ({ theme }: { theme: Theme }) => ({
    ...theme.typography.overline,
    fontWeight: '700',
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(1),
    color: theme.palette.text.primary,
    opacity: "0.50",
    lineHeight: '26px',
    padding: '3px 20px',

  })
);

const NavGroup = ({ item, hideMenu }: ItemType) => {
  return (
    <ListSubheaderStyle
      sx={{
        marginLeft: hideMenu ? '' : '-10px',
      }}
    >
      {hideMenu ? <IconDots size="14" /> : item?.subheader}
    </ListSubheaderStyle>
  );
};

export default NavGroup;

