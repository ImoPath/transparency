"use client"

import Box from '@mui/material/Box';
import { Grid } from '@mui/material';
import PageContainer from '@/app/components/container/PageContainer';
import ProfileBanner from '@/app/components/apps/userprofile2/profile/ProfileBanner';
import FriendsCard from '@/app/components/apps/userprofile2/projects/FriendsCard';
import { UserDataProvider } from '@/app/context/UserDataContext';



const Friends = () => {
  return (
    (
      <UserDataProvider>
        <PageContainer title="Friends" description="this is Friends">
          <Grid container spacing={3}>
            <Grid
              size={{
                sm: 12
              }}>
              <ProfileBanner />
            </Grid>
            <Grid
              size={{
                sm: 12
              }}>
              <Box mx={3}>
                <FriendsCard />
              </Box>
            </Grid>
          </Grid>
        </PageContainer>
      </UserDataProvider>
    )
  );
};

export default Friends;
