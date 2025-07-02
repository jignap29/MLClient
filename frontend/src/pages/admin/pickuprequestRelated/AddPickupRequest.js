import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  MenuItem,
  Grid,
} from '@mui/material';
import styled from 'styled-components';
import { addPickup } from '../../../redux/pickuprequestRelated/pickupHandle';

const AddPickupRequest = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    shippingPartner: '',
    warehouse: '',
    expectedPackageCount: '',
    pickupDate: '',
    pickupTime: '',
    center: '',
    deliveryPartner: '',
    deliveryType: '',
  });

  const [status, setStatus] = useState('');
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      ...formData,
      expectedPackageCount: parseInt(formData.expectedPackageCount),
      pickupDate: new Date(formData.pickupDate),
    };
    dispatch(addPickup(payload))
      .then(() => {
        setStatus('success');
        setMessage('Pickup request added successfully ✅');
        setTimeout(() => {
          setMessage('');
          setStatus('');
          onClose();
        }, 1500);
      })
      .catch(() => {
        setStatus('error');
        setMessage('Failed to add pickup request ❌');
      });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>New Pickup Request</DialogTitle>
      <DialogContent>
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField
              label="Shipping Partner"
              name="shippingPartner"
              fullWidth
              required
              select
              value={formData.shippingPartner}
              onChange={handleChange}
            >
              <MenuItem value="DELHIVERY">DELHIVERY</MenuItem>
              <MenuItem value="EKART">EKART</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Warehouse"
              name="warehouse"
              fullWidth
              required
              value={formData.warehouse}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Expected Package Count"
              name="expectedPackageCount"
              type="number"
              fullWidth
              required
              value={formData.expectedPackageCount}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Pickup Date"
              name="pickupDate"
              type="date"
              fullWidth
              required
              InputLabelProps={{ shrink: true }}
              value={formData.pickupDate}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Pickup Time"
              name="pickupTime"
              fullWidth
              select
              required
              value={formData.pickupTime}
              onChange={handleChange}
            >
              <MenuItem value="01:00 pm - 03:00 pm">01:00 pm - 03:00 pm</MenuItem>
              <MenuItem value="03:00 pm - 05:00 pm">03:00 pm - 05:00 pm</MenuItem>
              <MenuItem value="05:00 pm - 07:00 pm">05:00 pm - 07:00 pm</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Delivery Type"
              name="deliveryType"
              fullWidth
              select
              required
              value={formData.deliveryType}
              onChange={handleChange}
            >
              <MenuItem value="SMALL">SMALL</MenuItem>
              <MenuItem value="2KG">2KG</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Delivery Partner"
              name="deliveryPartner"
              fullWidth
              required
              value={formData.deliveryPartner}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Center"
              name="center"
              fullWidth
              required
              value={formData.center}
              onChange={handleChange}
            />
          </Grid>

          {message && (
            <Grid item xs={12}>
              <MessageText error={status === 'error'}>{message}</MessageText>
            </Grid>
          )}
        </Grid>

        <Grid container justifyContent="flex-end" mt={3} gap={2}>
          <Button variant="outlined" onClick={onClose} color="error">
            Cancel Request
          </Button>
          <Button variant="contained" onClick={handleSubmit} color="success">
            Add Pickup Request
          </Button>
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

export default AddPickupRequest;

// ✅ Styled component for message
const MessageText = styled.p`
  margin-top: 20px;
  text-align: center;
  font-weight: 500;
  color: ${({ error }) => (error ? "#e03131" : "#2f9e44")};
`;
