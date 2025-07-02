import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Container, Grid, Box } from '@mui/material';
import styled from 'styled-components';
import mylogisticimage from "../assets/mylogisticimage.png";

const Homepage = () => {
    return (
        <Background>
            <StyledContainer maxWidth="lg">
                <ContentCard>
                    <Grid container spacing={4} alignItems="center">
                        {/* Left - Image */}
                        <Grid item xs={12} md={6}>
                            <img
                                src={mylogisticimage}
                                alt="MyLogistix Logo"
                                style={{ height: '100%', width: '100%', objectFit: 'contain' }}
                            />
                        </Grid>

                        {/* Right - Text & Buttons */}
                        <Grid item xs={12} md={6}>
                            <StyledBox>
                                <StyledTitle>
                                    Welcome to<br />MyLogistix Admin
                                </StyledTitle>
                                <StyledText>
                                    Effortlessly manage courier partners, customers, shipping plans,
                                    payments, and real-time tracking — all from one intuitive dashboard.
                                    Empower your business with smart automation and complete visibility.
                                </StyledText>

                                <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
                                    <StyledLink to="/Adminlogin">
                                        <Button
                                            sx={{
                                                backgroundColor: '#42A5F5',
                                                color: 'white',
                                                padding: '10px 25px',
                                                fontWeight: 600,
                                                borderRadius: '8px',
                                                '&:hover': { backgroundColor: '#1E88E5' },
                                            }}
                                        >
                                            Login
                                        </Button>
                                    </StyledLink>
                                    
                                </Box>
                            </StyledBox>
                        </Grid>
                    </Grid>
                </ContentCard>
            </StyledContainer>
        </Background>
    );
};

export default Homepage;




const Background = styled.div`
    background: linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%);
    min-height: 100vh;
    display: flex;
    align-items: center;
`;

const StyledContainer = styled(Container)`
    padding: 40px 20px;
`;

const ContentCard = styled.div`
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 40px 30px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
`;

const StyledBox = styled(Box)`
    text-align: center;
`;

const StyledTitle = styled.h1`
    font-size: 2.8rem;
    color: #1565C0;
    font-weight: bold;
    margin-bottom: 20px;
`;

const StyledText = styled.p`
    color: #333;
    font-size: 1.1rem;
    margin-bottom: 20px;
    line-height: 1.6;
`;

const StyledLink = styled(Link)`
    text-decoration: none;
`;
