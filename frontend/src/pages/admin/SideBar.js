import * as React from 'react';
import { Divider, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

import HomeIcon from "@mui/icons-material/Home";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import PeopleIcon from '@mui/icons-material/People';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ReceiptIcon from '@mui/icons-material/Receipt';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import RoomIcon from '@mui/icons-material/Room';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import ScaleIcon from '@mui/icons-material/Scale';
import CalculateIcon from '@mui/icons-material/Calculate';
import PublicIcon from '@mui/icons-material/Public'; // Or your preferred one





const SideBar = () => {
    const location = useLocation();
    return (
        <>
            {/* home sidebar */}
            <React.Fragment>
                <ListItemButton component={Link} to="/">
                    <ListItemIcon>
                        <HomeIcon color={location.pathname === ("/" || "/Admin/dashboard") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Home" />
                </ListItemButton>

                {/* customer sidebar */}
                <ListItemButton component={Link} to="/Admin/custs">
                    <ListItemIcon>
                        <PeopleIcon color={location.pathname.startsWith("/Admin/custs") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Customers" />
                </ListItemButton>

                {/* plan sidebar */}
                <ListItemButton component={Link} to="/Admin/plans">
                    <ListItemIcon>
                        <LocalOfferIcon color={location.pathname.startsWith("/Admin/plans") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Plans" />
                </ListItemButton>

                {/* company sidebar */}
                <ListItemButton component={Link} to="/Admin/couriercompanys">
                    <ListItemIcon>
                        <LocalShippingIcon color={location.pathname.startsWith("/Admin/couriercompanys") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Courier Companies" />
                </ListItemButton>

                {/* KYC */}
                <ListItemButton component={Link} to="/Admin/ShowKYC">
                    <ListItemIcon>
                        <PublicIcon color={location.pathname.startsWith("/Admin/ShowKYC") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="International KYC" />
                </ListItemButton>


                {/* pickup point */}
                <ListItemButton component={Link} to="/Admin/pickuppoints">
                    <ListItemIcon>
                        <RoomIcon color={location.pathname.startsWith("/Admin/pickuppoints") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="PickUp Points" />
                </ListItemButton>

                {/* pickup request */}
                <ListItemButton component={Link} to="/Admin/pickurequest">
                    <ListItemIcon>
                        <Inventory2Icon color={location.pathname.startsWith("/Admin/pickurequest") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="PickUp Request" />
                </ListItemButton>

                {/* weight reconsilation */}
                <ListItemButton component={Link} to="/Admin/ShowExtraWeight">
                    <ListItemIcon>
                        <ScaleIcon color={location.pathname.startsWith("/Admin/ShowExtraWeight") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Weight Reconciliation" />
                </ListItemButton>

                {/* rate calculator */}
                <ListItemButton component={Link} to="/Admin/ratecalculator">
                    <ListItemIcon>
                        <CalculateIcon color={location.pathname.startsWith("/Admin/ratecalculator") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Rate Calculator" />
                </ListItemButton>


                {/* courier rate side bar */}
                <ListItemButton component={Link} to="/Admin/courierrates">
                    <ListItemIcon>
                        <AttachMoneyIcon color={location.pathname.startsWith("/Admin/courierrates") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Company Rates" />
                </ListItemButton>

                {/* order side bar */}
                <ListItemButton component={Link} to="/Admin/orders">
                    <ListItemIcon>
                        <ShoppingCartIcon color={location.pathname.startsWith("/Admin/orders") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Orders" />
                </ListItemButton>

                {/* invoice side bar */}
                <ListItemButton component={Link} to="/Admin/invoices">
                    <ListItemIcon>
                        <ReceiptIcon color={location.pathname.startsWith("/Admin/invoices") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Invoices" />
                </ListItemButton>



                {/* wallete side bar */}
                <ListItemButton component={Link} to="/Admin/walletsHistory">
                    <ListItemIcon>
                        <AccountBalanceWalletIcon
                            color={location.pathname.startsWith("/Admin/walletsHistory") ? 'primary' : 'inherit'}
                        />
                    </ListItemIcon>
                    <ListItemText primary="Wallet" />
                </ListItemButton>

            </React.Fragment>
            <Divider sx={{ my: 1 }} />
            <React.Fragment>
                <ListSubheader component="div" inset>
                    User
                </ListSubheader>
                <ListItemButton component={Link} to="/Admin/profile">
                    <ListItemIcon>
                        <AccountCircleOutlinedIcon color={location.pathname.startsWith("/Admin/profile") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Profile" />
                </ListItemButton>
                <ListItemButton component={Link} to="/logout">
                    <ListItemIcon>
                        <ExitToAppIcon color={location.pathname.startsWith("/logout") ? 'primary' : 'inherit'} />
                    </ListItemIcon>
                    <ListItemText primary="Logout" />
                </ListItemButton>
            </React.Fragment>
        </>
    )
}

export default SideBar
