import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCust, deleteCust, updateCust } from '../../../redux/custRelated/custHandle';
import { getAllWallets } from '../../../redux/walletRelated/walletHandel';
import SearchIcon from '@mui/icons-material/Search';


import {
  CircularProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  TextField,
  DialogActions,
  Button,
  Grid,
  Alert,
  Snackbar,
  Box,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import dayjs from 'dayjs';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import styled from 'styled-components';

const ShowCustomers = () => {
  const dispatch = useDispatch();
  const { custList, loading } = useSelector((state) => state.cust);
  const { transactions } = useSelector(state => state.wallet);

  const [viewCustomer, setViewCustomer] = useState(null);
  const [editCustomer, setEditCustomer] = useState(null);
  const [editedValues, setEditedValues] = useState({});
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success'); // 'success' or 'error'
  const [confirmDeleteId, setConfirmDeleteId] = React.useState(null);
  const { allWallets } = useSelector(state => state.wallet);

  const [searchTerm, setSearchTerm] = useState('');



  const navigate = useNavigate();


  useEffect(() => {
    dispatch(getAllCust());
    dispatch(getAllWallets()); // ✅ fetch all wallets for admin view
  }, [dispatch]);


  useEffect(() => {
    dispatch(getAllCust());
  }, [dispatch]);

  const openConfirmDialog = (id) => {
    setConfirmDeleteId(id);
  };

  const closeConfirmDialog = () => {
    setConfirmDeleteId(null);
  };

  const confirmDelete = () => {
    dispatch(deleteCust(confirmDeleteId))
      .then(() => {
        dispatch(getAllCust());
        setSnackbarMessage('Customer deleted successfully!');  // Success message
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
      })
      .catch(() => {
        setSnackbarMessage('❌ Failed to delete customer.');    // Error message
        setSnackbarSeverity('error');
        setSnackbarOpen(true);
      })
      .finally(() => closeConfirmDialog());
  };



  const handleEditClick = (cust) => {
    setEditCustomer(cust);
    setEditedValues(cust);
    setFormErrors({});

    setSnackbarOpen(false);
    setSnackbarMessage('');
  };

  const handleChange = (e) => {
    setEditedValues({
      ...editedValues,
      [e.target.name]: e.target.value,
    });
    // Clear error for this field on change
    setFormErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const validateForm = () => {
    const errors = {};
    if (!editedValues.firstName || editedValues.firstName.trim() === '') {
      errors.firstName = 'First name is required';
    }
    if (!editedValues.lastName || editedValues.lastName.trim() === '') {
      errors.lastName = 'Last name is required';
    }
    if (!editedValues.email || editedValues.email.trim() === '') {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(editedValues.email)) {
      errors.email = 'Email is invalid';
    }
    if (!editedValues.phoneNumber || editedValues.phoneNumber.trim() === '') {
      errors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10,15}$/.test(editedValues.phoneNumber)) {
      errors.phoneNumber = 'Phone number must be 10 to 15 digits';
    }
    if (!editedValues.gender || editedValues.gender.trim() === '') {
      errors.gender = 'Gender is required';
    }
    if (!editedValues.birthDate || editedValues.birthDate.trim() === '') {
      errors.birthDate = 'Birth date is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleUpdateSubmit = async () => {

    if (!validateForm()) return;

    setUpdateLoading(true);

    try {
      const actionResult = await dispatch(updateCust(editCustomer._id, editedValues));
      const response = actionResult.payload || actionResult;

      if (response && response.success) {
        setSnackbarMessage('Customer updated successfully!');
        setSnackbarSeverity('success');
        setSnackbarOpen(true);
        setEditCustomer(null);
        dispatch(getAllCust());
      } else {
        setSnackbarMessage(response.message || 'Update failed. Please try again.');
        setSnackbarSeverity('error');
        setSnackbarOpen(true);
      }
    } catch (error) {
      setSnackbarMessage(error.message || 'Update failed. Please try again.');
      setSnackbarSeverity('error');
      setSnackbarOpen(true);
    } finally {
      setUpdateLoading(false);
    }
  };


  const getCustomerBalance = (userId) => {
    const wallet = allWallets?.find(
      (wallet) => String(wallet.userId) === String(userId) && wallet.userModel === "Customer"
    );
    return wallet?.balance ?? 0;
  };



  const handleSnackbarClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);
  };

  const renderTable = () => {
    if (loading) {
      return <LoaderContainer><CircularProgress /></LoaderContainer>;
    }

    if (!Array.isArray(custList)) {
      return <p>❌ Invalid data format. Expected an array of customers.</p>;
    }

    if (custList.length === 0) {
      return <p>No customers found.</p>;
    }

    return (
      <Table>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Balance</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {custList
  .filter((cust) => {
    const search = searchTerm.toLowerCase();
    return (
      cust.firstName?.toLowerCase().includes(search) ||
      cust.lastName?.toLowerCase().includes(search) ||
      cust.phoneNumber?.toLowerCase().includes(search) ||
      cust.gender?.toLowerCase().includes(search)
    );
  }).map((cust) => (
            <tr key={cust._id}>
              <td>{cust.firstName}</td>
              <td>{cust.lastName}</td>
              <td>{cust.gender}</td>
              <td>{cust.email}</td>
              <td>{cust.phoneNumber}</td>
              <td>₹ {Number(getCustomerBalance(cust._id)).toFixed(4)}</td>

              <td>
                <IconButton onClick={() => setViewCustomer(cust)}><VisibilityIcon color="primary" /></IconButton>
                <IconButton onClick={() => handleEditClick(cust)}><EditIcon color="secondary" /></IconButton>
                <IconButton onClick={() => openConfirmDialog(cust._id)}>
                  <DeleteIcon color="error" />
                </IconButton>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    );
  };

  return (
    <Wrapper>
      <Header>
  <LeftSection>
    <h2>👥 Customers</h2>
  </LeftSection>

<CenterSection>
  <SearchWrapper>
    <SearchIconStyled />
    <SearchInput
      type="text"
      placeholder="Search by name, phone, gender..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </SearchWrapper>
</CenterSection>


  <RightSection>
    <AddButton onClick={() => navigate('/Admin/addcust')}>+ Add Customer</AddButton>
  </RightSection>
</Header>



      {renderTable()}

      {/* View Dialog */}
      <Dialog
        open={!!viewCustomer}
        onClose={() => setViewCustomer(null)}
        fullWidth
        maxWidth="md"
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: 4,
            boxShadow: 6,
            padding: 1,
            width: '700px'
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 600, fontSize: '1.5rem', position: 'relative', pr: 6 }}>
          Customer Details
          <IconButton
            onClick={() => setViewCustomer(null)}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: 'grey.500'
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers>
          {viewCustomer && (
            <Grid container spacing={3}>
              {[
                'firstName',
                'lastName',
                'email',
                'phoneNumber',
                'gender',
                'birthDate'
              ].map((key) => (
                viewCustomer[key] && (
                  <Grid item xs={12} sm={6} key={key}>
                    <Typography variant="subtitle2" color="text.secondary">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </Typography>
                    <Typography variant="body1" fontWeight={500}>
                      {key === 'birthDate'
                        ? dayjs(viewCustomer[key]).format('DD/MM/YYYY')
                        : String(viewCustomer[key])}
                    </Typography>
                  </Grid>

                )
              ))}
            </Grid>
          )}
        </DialogContent>
      </Dialog>



      {/* Edit Dialog */}
      <Dialog
        open={!!editCustomer}
        onClose={() => setEditCustomer(null)}
        fullWidth
        maxWidth="md"
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: 4,
            boxShadow: 6,
            padding: 1,
            width: '700px',
          }
        }}
      >
        {snackbarOpen && snackbarSeverity === 'error' && (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              mb: 2,
            }}
          >
            <Typography
              sx={{
                color: 'red',
                fontWeight: 500,
                fontSize: '1rem',
                textAlign: 'center',
              }}
            >
              {snackbarMessage}
            </Typography>
          </Box>
        )}



        <DialogTitle sx={{ fontWeight: 600, fontSize: '1.5rem', position: 'relative', pr: 6 }}>
          Edit Customer
          <IconButton
            onClick={() => setEditCustomer(null)}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: 'grey.600',
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ px: 4, py: 3 }}>

          {editCustomer && (
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="First Name"
                  name="firstName"
                  value={editedValues.firstName || ''}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  error={!!formErrors.firstName}
                  helperText={formErrors.firstName}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Last Name"
                  name="lastName"
                  value={editedValues.lastName || ''}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  error={!!formErrors.lastName}
                  helperText={formErrors.lastName}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Gender"
                  name="gender"
                  value={editedValues.gender || ''}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  error={!!formErrors.gender}
                  helperText={formErrors.gender}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Birth Date"
                  type="date"
                  name="birthDate"
                  value={editedValues.birthDate?.slice(0, 10) || ''}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                  error={!!formErrors.birthDate}
                  helperText={formErrors.birthDate}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email"
                  name="email"
                  value={editedValues.email || ''}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  error={!!formErrors.email}
                  helperText={formErrors.email}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Phone Number"
                  name="phoneNumber"
                  value={editedValues.phoneNumber || ''}
                  onChange={handleChange}
                  fullWidth
                  variant="outlined"
                  error={!!formErrors.phoneNumber}
                  helperText={formErrors.phoneNumber}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>

        <DialogActions>
          <Button variant="contained" color="primary" onClick={handleUpdateSubmit} disabled={updateLoading} >
            {updateLoading ? <CircularProgress size={24} /> : 'Update'}

          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbarOpen && snackbarSeverity === 'success'}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="success"
          variant="standard"
          sx={{
            width: '100%',
            fontWeight: 500,
            fontSize: '1rem',
            backgroundColor: 'green',
            boxShadow: 'none',
            border: 'white',
            color: 'white',
            borderRadius: '8px',
            boxShadow: '0px 4px 12px rgba(0,0,0,0.2)',
            padding: '0 16px',
          }}
          icon={false}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* delete confirm  */}
      <Dialog open={!!confirmDeleteId} onClose={closeConfirmDialog}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>Are you sure you want to delete this customer?</DialogContent>
        <DialogActions>
          <Button onClick={closeConfirmDialog} color="primary">
            Cancel
          </Button>
          <Button onClick={confirmDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>




    </Wrapper>
  );
};

export default ShowCustomers;

// Styled Components
const Wrapper = styled.div`
  padding: 2rem;
  max-width: 1500px;
  margin: auto;
  background: #ffffff;
  min-height: 100vh;
`;

// const Header = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   margin-bottom: 25px;

//   h2 {
//     font-weight: 600;
//     color: #343a40;
//   }
// `;

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 50px;
`;

const AddButton = styled.button`
  background-color: #339af0;
  color: white;
  border: none;
  padding: 10px 20px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;

  &:hover {
    background-color: #1c7ed6;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);

  th, td {
    padding: 14px 20px;
    text-align: left;
    border-bottom: 1px solid #dee2e6;
    font-size: 14px;
  }

  th {
    background-color: #f1f3f5;
    font-weight: 600;
  }

  tr:hover {
    background-color: #f8f9fa;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  flex-wrap: wrap;
`;

const LeftSection = styled.div`
  flex: 1;
`;

const CenterSection = styled.div`
  flex: 2;
  display: flex;
  justify-content: center;
`;

const RightSection = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
`;



const SearchWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 350px;
`;

const SearchIconStyled = styled(SearchIcon)`
  position: absolute;
  left: 10px;
  color: #339af0; // 🔵 Blue icon
  font-size: 20px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 8px 12px 8px 36px; // 👈 Left padding to avoid overlapping icon
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  transition: border-color 0.3s;

  &:focus {
    border-color: #339af0;
  }
`;


