import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  calculateExtraCharge,
} from "../../../redux/reconsilationRelated/reconciliationHandel";
import {
  clearResult,
} from "../../../redux/reconsilationRelated/reconciliationSlice";
import { getAllOrders } from "../../../redux/orderRelated/orderHandel";
import {
  Button,
  CircularProgress,
  TextField,
  Typography,
  Card,
  CardContent,
  Autocomplete,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const WeightReconciliation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, result, error } = useSelector((state) => state.reconciliation);
  const { orders } = useSelector((state) => state.order);

  const [orderId, setOrderId] = useState("");
  const [extraWeightKg, setExtraWeightKg] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    dispatch(getAllOrders());
  }, [dispatch]);

  useEffect(() => {
    if (result?.message) {
      setMessage(result.message);
      setStatus("success");
    } else if (error) {
      setMessage(error);
      setStatus("error");
    } else {
      setMessage("");
      setStatus("");
    }
  }, [result, error]);

  const filteredOrders = orders.filter(
    (o) => o.status === "pending" || o.status === "readytoship"
  );

  const handleSubmit = () => {
    if (!orderId || !extraWeightKg) return;
    dispatch(calculateExtraCharge(orderId, parseFloat(extraWeightKg)));
  };

  const handleBack = () => {
    dispatch(clearResult());
    navigate("/Admin/ShowExtraWeight");
  };

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Weight Reconciliation
        </Typography>

        <Autocomplete
          options={filteredOrders}
          getOptionLabel={(option) => option.orderId}
          renderInput={(params) => (
            <TextField {...params} label="Select Order ID" margin="normal" />
          )}
          onChange={(e, value) => setOrderId(value ? value.orderId : "")}
        />

        <TextField
          label="Extra Weight (kg)"
          variant="outlined"
          fullWidth
          margin="normal"
          value={extraWeightKg}
          onChange={(e) => setExtraWeightKg(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? <CircularProgress size={24} /> : "Calculate Extra Charge"}
        </Button>

        {result && (
          <Card sx={{ mt: 3, background: "#f9f9f9" }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Reconciliation Result</Typography>
              <Grid container spacing={1}>
                {Object.entries(result).map(([key, value]) => (
                  key !== "message" && (
                    <Grid item xs={12} sm={6} key={key}>
                      <Typography><strong>{key.replace(/([A-Z])/g, ' $1')}:</strong> {value}</Typography>
                    </Grid>
                  )
                ))}
              </Grid>

              <Button onClick={handleBack} variant="outlined" size="small" sx={{ mt: 2 }}>
                Back to All Extra Weights
              </Button>
            </CardContent>
          </Card>
        )}

        {message && (
          <MessageText error={status === "error"}>{message}</MessageText>
        )}
      </CardContent>
    </Card>
  );
};

export default WeightReconciliation;

// ✅ Styled component for message
const MessageText = styled.p`
  margin-top: 20px;
  text-align: center;
  font-weight: 500;
  color: ${({ error }) => (error ? "#e03131" : "#2f9e44")};
`;
