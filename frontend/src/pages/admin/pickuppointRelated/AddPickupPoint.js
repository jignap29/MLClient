// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { createPickupPoint } from "../../../redux/pickuppointRelated/pickupPointHandel";
// import {
//   TextField,
//   Button,
//   Grid,
//   Paper,
//   Typography,
//   Box,
//   MenuItem,
//   Select,
//   InputLabel,
//   FormControl,
// } from "@mui/material";
// import { useJsApiLoader, GoogleMap, Marker } from "@react-google-maps/api";
// import { useNavigate } from "react-router-dom";
// import { useSnackbar } from "notistack";


// const containerStyle = {
//   width: "100%",
//   height: "300px",
//   borderRadius: "8px",
//   overflow: "hidden",
// };

// const defaultCenter = { lat: 23.0225, lng: 72.5714 };

// const addressTypes = ['Office', 'Warehouse', 'Shop', 'Home', 'Other'];

// const AddPickupPoint = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { enqueueSnackbar } = useSnackbar();

//   const [formData, setFormData] = useState({
//     pickupPointName: "",
//     contactName: "",
//     contactNumber: "",
//     address: "",
//     city: "",
//     state: "",
//     pincode: "",
//     email: "",
//     addressType: "Office",
//     latitude: defaultCenter.lat,
//     longitude: defaultCenter.lng,
//   });

//   const [errors, setErrors] = useState({});

//   const { isLoaded } = useJsApiLoader({
//     googleMapsApiKey: "AIzaSyDqnDBKkPCnJhlwoyLpuGSakkjUH7lfiAU",
//   });

//   const handleMapClick = (e) => {
//     const lat = e.latLng.lat();
//     const lng = e.latLng.lng();
//     setFormData({ ...formData, latitude: lat, longitude: lng });
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     Object.entries(formData).forEach(([key, value]) => {
//       if (!value && key !== "latitude" && key !== "longitude") {
//         newErrors[key] = "This field is required";
//       }
//     });
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     dispatch(createPickupPoint(formData))
//       .then(() => {
//         enqueueSnackbar("Pickup point added successfully!", {
//           variant: "success",
//           anchorOrigin: { vertical: "bottom", horizontal: "center" },
//           style: { backgroundColor: "green", color: "white" },
//         });
//         navigate("/Admin/pickuppoints");
//       })
//       .catch(() => {
//         enqueueSnackbar("Failed to add pickup point!", {
//           variant: "error",
//         });
//       });
//   };

//   return (
//     <Box
//       sx={{
//         padding: 4,
//         backgroundColor: "#ffffff",
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "start",
//       }}
//     >
//       <Paper elevation={3} sx={{ p: 4, maxWidth: 1000, width: "100%" }}>
//         <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, color: "#343a40" }}>
//           Add Pickup Point 📍
//         </Typography>

//         <form onSubmit={handleSubmit}>
//           <Grid container spacing={2}>
//             {[
//               { name: "pickupPointName", label: "Pickup Point Name" },
//               { name: "contactName", label: "Contact Name" },
//               { name: "contactNumber", label: "Contact Number" },
//               { name: "email", label: "Email" },
//               { name: "address", label: "Address" },
//               { name: "city", label: "City" },
//               { name: "state", label: "State" },
//               { name: "pincode", label: "Pincode" },
//             ].map((field, idx) => (
//               <Grid item xs={12} sm={6} key={idx}>
//                 <TextField
//                   fullWidth
//                   label={field.label}
//                   name={field.name}
//                   value={formData[field.name]}
//                   onChange={(e) =>
//                     setFormData({ ...formData, [field.name]: e.target.value })
//                   }
//                   variant="outlined"
//                   size="small"
//                   required
//                   error={Boolean(errors[field.name])}
//                   helperText={errors[field.name]}
//                 />
//               </Grid>
//             ))}

//             <Grid item xs={12} sm={6}>
//               <FormControl fullWidth size="small" required error={Boolean(errors.addressType)}>
//                 <InputLabel>Address Type</InputLabel>
//                 <Select
//                   name="addressType"
//                   value={formData.addressType}
//                   label="Address Type"
//                   onChange={(e) => setFormData({ ...formData, addressType: e.target.value })}
//                 >
//                   {addressTypes.map((type) => (
//                     <MenuItem key={type} value={type}>
//                       {type}
//                     </MenuItem>
//                   ))}
//                 </Select>
//               </FormControl>
//             </Grid>

//             <Grid item xs={12}>
//               <Typography variant="subtitle1" sx={{ mb: 1 }}>
//                 Select Location on Map
//               </Typography>
//               <Box sx={containerStyle}>
//                 {isLoaded && (
//                   <GoogleMap
//                     mapContainerStyle={{ height: "100%", width: "100%" }}
//                     center={{
//                       lat: formData.latitude,
//                       lng: formData.longitude,
//                     }}
//                     zoom={14}
//                     onClick={handleMapClick}
//                   >
//                     <Marker
//                       position={{
//                         lat: formData.latitude,
//                         lng: formData.longitude,
//                       }}
//                       draggable
//                       onDragEnd={handleMapClick}
//                     />
//                   </GoogleMap>
//                 )}
//               </Box>
//             </Grid>

//             <Grid item xs={12}>
//               <Typography variant="body2" sx={{ mt: 2 }}>
//                 <b>Latitude:</b> {formData.latitude.toFixed(6)} |{" "}
//                 <b>Longitude:</b> {formData.longitude.toFixed(6)}
//               </Typography>
//             </Grid>

//             <Grid item xs={12}>
//               <Button
//                 type="submit"
//                 variant="contained"
//                 color="primary"
//                 sx={{ mt: 2, px: 4 }}
//               >
//                 Add Pickup Point
//               </Button>
//             </Grid>
//           </Grid>
//         </form>
//       </Paper>
//     </Box>
//   );
// };

// export default AddPickupPoint;



import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createPickupPoint } from "../../../redux/pickuppointRelated/pickupPointHandel";
import {
  TextField,
  Button,
  Grid,
  Typography,
  Box,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useJsApiLoader, GoogleMap, Marker } from "@react-google-maps/api";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const containerStyle = {
  width: "100%",
  height: "300px",
  borderRadius: "8px",
  overflow: "hidden",
};

const defaultCenter = { lat: 23.0225, lng: 72.5714 };

const addressTypes = ["Office", "Warehouse", "Shop", "Home", "Other"];

const AddPickupPoint = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    pickupPointName: "",
    contactName: "",
    contactNumber: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    email: "",
    addressType: "Office",
    latitude: defaultCenter.lat,
    longitude: defaultCenter.lng,
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyDqnDBKkPCnJhlwoyLpuGSakkjUH7lfiAU",
  });

  const handleMapClick = (e) => {
    const lat = e.latLng.lat();
    const lng = e.latLng.lng();
    setFormData({ ...formData, latitude: lat, longitude: lng });
  };

  const validateForm = () => {
    const newErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      if (!value && key !== "latitude" && key !== "longitude") {
        newErrors[key] = "This field is required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    dispatch(createPickupPoint(formData))
      .then(() => {
        setStatus("success");
        setMessage("Pickup point added successfully ✅");
        setTimeout(() => {
          navigate("/Admin/pickuppoints");
        }, 1500);
      })
      .catch(() => {
        setStatus("error");
        setMessage("Failed to add pickup point ❌");
      });
  };

  return (
    <StyledContainer>
      <StyledForm onSubmit={handleSubmit}>
        <Title>Add Pickup Point 📍</Title>

        <Grid container spacing={2}>
          {[
            { name: "pickupPointName", label: "Pickup Point Name" },
            { name: "contactName", label: "Contact Name" },
            { name: "contactNumber", label: "Contact Number" },
            { name: "email", label: "Email" },
            { name: "address", label: "Address" },
            { name: "city", label: "City" },
            { name: "state", label: "State" },
            { name: "pincode", label: "Pincode" },
          ].map((field, idx) => (
            <Grid item xs={12} sm={6} key={idx}>
              <StyledTextField
                label={field.label}
                name={field.name}
                value={formData[field.name]}
                onChange={(e) =>
                  setFormData({ ...formData, [field.name]: e.target.value })
                }
                variant="outlined"
                size="small"
                required
                error={Boolean(errors[field.name])}
                helperText={errors[field.name]}
              />
            </Grid>
          ))}

          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small" required error={Boolean(errors.addressType)}>
              <InputLabel>Address Type</InputLabel>
              <Select
                name="addressType"
                value={formData.addressType}
                label="Address Type"
                onChange={(e) => setFormData({ ...formData, addressType: e.target.value })}
              >
                {addressTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              Select Location on Map
            </Typography>
            <Box sx={containerStyle}>
              {isLoaded && (
                <GoogleMap
                  mapContainerStyle={{ height: "100%", width: "100%" }}
                  center={{
                    lat: formData.latitude,
                    lng: formData.longitude,
                  }}
                  zoom={14}
                  onClick={handleMapClick}
                >
                  <Marker
                    position={{
                      lat: formData.latitude,
                      lng: formData.longitude,
                    }}
                    draggable
                    onDragEnd={handleMapClick}
                  />
                </GoogleMap>
              )}
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="body2" sx={{ mt: 2 }}>
              <b>Latitude:</b> {formData.latitude.toFixed(6)} |{" "}
              <b>Longitude:</b> {formData.longitude.toFixed(6)}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <StyledButton type="submit">Add Pickup Point</StyledButton>
          </Grid>

          {message && (
            <Grid item xs={12}>
              <MessageText error={status === "error"}>{message}</MessageText>
            </Grid>
          )}
        </Grid>
      </StyledForm>
    </StyledContainer>
  );
};

export default AddPickupPoint;

const StyledContainer = styled.div`
  flex: 1;
  padding: 2rem;
  background: #ffffff;
  height: 100vh;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const StyledForm = styled.form`
  background: #ffffff;
  padding: 60px;
  border-radius: 12px;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 30px;
  font-weight: 600;
  color: #343a40;
`;

const StyledTextField = styled(TextField)`
  width: 100%;
`;

const StyledButton = styled(Button)`
  margin-top: 30px;
  background-color: #339af0;
  color: white;
  font-weight: 600;
  padding: 10px 24px;
  border-radius: 6px;
  &:hover {
    background-color: #1c7ed6;
  }
`;

const MessageText = styled.p`
  margin-top: 20px;
  text-align: center;
  font-weight: 500;
  color: ${({ error }) => (error ? "#e03131" : "#2f9e44")};
`;
