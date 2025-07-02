

// import React, { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { addStuff, updateUser } from '../../../redux/userRelated/userHandle';
// import { underControl } from '../../../redux/userRelated/userSlice';
// import { CircularProgress, TextField } from '@mui/material';
// import styled from 'styled-components';

// const AddCustomer = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const { status, error } = useSelector(state => state.user);

//   const [customer, setCustomer] = useState({
//     firstName: '',
//     lastName: '',
//     gender: '',
//     birthDate: '',
//     email: '',
//     phoneNumber: '',
//     otp: ''
//   });

//   const [loader, setLoader] = useState(false);
//   const [message, setMessage] = useState("");
//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (status === 'added') {
//       setMessage("Customer added successfully ✅");
//       setLoader(false);
//       setErrors({});
//       setTimeout(() => {
//         navigate('/Admin/custs');
//         dispatch(underControl());
//       }, 1500);
//     } else if (status === 'updated') {
//       setMessage("Customer updated successfully ✅");
//       setLoader(false);
//       setErrors({});
//       setTimeout(() => {
//         navigate('/Admin/custs');
//         dispatch(underControl());
//       }, 1500);
//     } else if (status === 'error') {
//       setMessage(error || "Something went wrong");
//       setLoader(false);
//     }
//   }, [status, navigate, error, dispatch]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCustomer(prev => ({ ...prev, [name]: value }));

//     if (errors[name]) {
//       setErrors(prev => {
//         const newErrors = { ...prev };
//         delete newErrors[name];
//         return newErrors;
//       });
//     }
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!customer.firstName.trim()) newErrors.firstName = "First Name is required";
//     if (!customer.lastName.trim()) newErrors.lastName = "Last Name is required";
//     if (!customer.gender.trim()) newErrors.gender = "Gender is required";
//     if (!customer.birthDate.trim()) newErrors.birthDate = "Birth Date is required";

//     if (!customer.email.trim()) {
//       newErrors.email = "Email is required";
//     } else if (!/\S+@\S+\.\S+/.test(customer.email)) {
//       newErrors.email = "Invalid email format";
//     }

//     if (!/^\d{10}$/.test(customer.phoneNumber)) {
//       newErrors.phoneNumber = "Phone number must be 10 digits";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const submitHandler = (event) => {
//     event.preventDefault();

//     if (!validate()) {
//       setLoader(false);
//       return;
//     }

//     setLoader(true);
//     if (id) {
//       dispatch(updateUser(id, customer, "Cust"));
//     } else {
//       dispatch(addStuff(customer, "Cust"));
//     }
//   };

//   return (
//     <StyledContainer>
//       <StyledForm onSubmit={submitHandler}>
//         <Title>{id ? "Update Customer ✏️" : "Add Customer 🧍"}</Title>

//         <InputRow>
//           <StyledTextField
//             label="First Name"
//             name="firstName"
//             value={customer.firstName}
//             onChange={handleChange}
//             error={!!errors.firstName}
//             helperText={errors.firstName}
//           />
//           <StyledTextField
//             label="Last Name"
//             name="lastName"
//             value={customer.lastName}
//             onChange={handleChange}
//             error={!!errors.lastName}
//             helperText={errors.lastName}
//           />
//         </InputRow>

//         <InputRow>
//           <StyledTextField
//             label="Gender"
//             name="gender"
//             value={customer.gender}
//             onChange={handleChange}
//             error={!!errors.gender}
//             helperText={errors.gender}
//           />
//           <StyledTextField
//             label="Birth Date"
//             name="birthDate"
//             type="date"
//             InputLabelProps={{ shrink: true }}
//             value={customer.birthDate}
//             onChange={handleChange}
//             error={!!errors.birthDate}
//             helperText={errors.birthDate}
//           />
//         </InputRow>

//         <InputRow>
//           <StyledTextField
//             label="Email"
//             name="email"
//             type="email"
//             value={customer.email}
//             onChange={handleChange}
//             error={!!errors.email}
//             helperText={errors.email}
//           />
//           <StyledTextField
//             label="Phone Number"
//             name="phoneNumber"
//             type="tel"
//             value={customer.phoneNumber}
//             onChange={handleChange}
//             error={!!errors.phoneNumber}
//             helperText={errors.phoneNumber}
//           />
//         </InputRow>

//         <StyledButton type="submit" disabled={loader}>
//           {loader ? <CircularProgress size={24} color="inherit" /> : id ? "Update Customer" : "Add Customer"}
//         </StyledButton>

//         {/* ✅ Success/Error Message Below Button */}
//         {message && <MessageText error={status === 'error'}>{message}</MessageText>}
//       </StyledForm>
//     </StyledContainer>
//   );
// };

// export default AddCustomer;

// // ✅ Styled Components

// const StyledContainer = styled.div`
//   flex: 1;
//   padding: 2rem;
//   background: #ffffff;
//   height: 100vh;
//   overflow-y: auto;

//   @media (max-width: 768px) {
//     padding: 1rem;
//   }
// `;

// const StyledForm = styled.form`
//   background: #ffffff;
//   padding: 60px;
//   border-radius: 12px;
//   max-width: 1200px;
//   margin: 0 auto;
//   display: flex;
//   flex-direction: column;

//   @media (max-width: 768px) {
//     padding: 30px 20px;
//   }
// `;

// const Title = styled.h2`
//   text-align: center;
//   margin-bottom: 30px;
//   font-weight: 600;
//   color: #343a40;
// `;

// const InputRow = styled.div`
//   display: flex;
//   gap: 40px;
//   margin-bottom: 20px;
//   flex-wrap: wrap;

//   @media (max-width: 768px) {
//     flex-direction: column;
//     gap: 20px;
//   }
// `;

// const StyledTextField = styled(TextField)`
//   flex: 1;
// `;

// const StyledButton = styled.button`
//   margin-top: 40px;
//   background: #339af0;
//   color: white;
//   font-weight: 600;
//   padding: 12px;
//   border: none;
//   border-radius: 6px;
//   cursor: pointer;
//   transition: background 0.3s ease;

//   &:hover:not(:disabled) {
//     background: #1c7ed6;
//   }

//   &:disabled {
//     background: #74c0fc;
//     cursor: not-allowed;
//   }
// `;

// const MessageText = styled.p`
//   margin-top: 20px;
//   text-align: center;
//   font-weight: 500;
//   color: ${({ error }) => (error ? '#e03131' : '#2f9e44')};
// `;


import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff, updateUser } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import { CircularProgress, TextField,MenuItem } from '@mui/material';
import styled from 'styled-components';

const AddCustomer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { status, error } = useSelector(state => state.user);

  const [customer, setCustomer] = useState({
    firstName: '',
    lastName: '',
    gender: '',
    birthDate: '',
    email: '',
    phoneNumber: '',
    otp: ''
  });

  const [loader, setLoader] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (status === 'added') {
      setMessage("Customer added successfully ✅");
      setLoader(false);
      setErrors({});
      setTimeout(() => {
        navigate('/Admin/custs');
        dispatch(underControl());
      }, 1500);
    } else if (status === 'updated') {
      setMessage("Customer updated successfully ✅");
      setLoader(false);
      setErrors({});
      setTimeout(() => {
        navigate('/Admin/custs');
        dispatch(underControl());
      }, 1500);
    } else if (status === 'error') {
      setLoader(false);

      // 🔁 Handle field-level errors (if error is object), or general errors (if string)
      if (error && typeof error === 'object' && !Array.isArray(error)) {
        setErrors(error);
        setMessage("");
      } else {
        setMessage(error || "Something went wrong");
      }
    }
  }, [status, navigate, error, dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer(prev => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!customer.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!customer.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!customer.gender.trim()) newErrors.gender = "Gender is required";
    if (!customer.birthDate.trim()) newErrors.birthDate = "Birth Date is required";

    if (!customer.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(customer.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!/^\d{10}$/.test(customer.phoneNumber)) {
      newErrors.phoneNumber = "Phone number must be 10 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = (event) => {
    event.preventDefault();

    if (!validate()) {
      setLoader(false);
      return;
    }

    setLoader(true);
    if (id) {
      dispatch(updateUser(id, customer, "Cust"));
    } else {
      dispatch(addStuff(customer, "Cust"));
    }
  };

  return (
    <StyledContainer>
      <StyledForm onSubmit={submitHandler}>
        <Title>{id ? "Update Customer ✏️" : "Add Customer 🧍"}</Title>

        <InputRow>
          <StyledTextField
            label="First Name"
            name="firstName"
            value={customer.firstName}
            onChange={handleChange}
            error={!!errors.firstName}
            helperText={errors.firstName}
          />
          <StyledTextField
            label="Last Name"
            name="lastName"
            value={customer.lastName}
            onChange={handleChange}
            error={!!errors.lastName}
            helperText={errors.lastName}
          />
        </InputRow>

        <InputRow>
          <StyledTextField
            select
            label="Gender"
            name="gender"
            value={customer.gender}
            onChange={handleChange}
            error={!!errors.gender}
            helperText={errors.gender}
          >
            <MenuItem value="male">Male</MenuItem>
            <MenuItem value="female">Female</MenuItem>
          </StyledTextField>

          <StyledTextField
            label="Birth Date"
            name="birthDate"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={customer.birthDate}
            onChange={handleChange}
            error={!!errors.birthDate}
            helperText={errors.birthDate}
          />
        </InputRow>

        <InputRow>
          <StyledTextField
            label="Email"
            name="email"
            type="email"
            value={customer.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
          />
          <StyledTextField
            label="Phone Number"
            name="phoneNumber"
            type="tel"
            value={customer.phoneNumber}
            onChange={handleChange}
            error={!!errors.phoneNumber}
            helperText={errors.phoneNumber}
          />
        </InputRow>

        <StyledButton type="submit" disabled={loader}>
          {loader ? <CircularProgress size={24} color="inherit" /> : id ? "Update Customer" : "Add Customer"}
        </StyledButton>

        {/* ✅ Success/Error Message */}
        {message && <MessageText error={status === 'error'}>{message}</MessageText>}
      </StyledForm>
    </StyledContainer>
  );
};

export default AddCustomer;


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

const InputRow = styled.div`
  display: flex;
  gap: 40px;
  margin-bottom: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const StyledTextField = styled(TextField)`
  flex: 1;
`;

const StyledButton = styled.button`
  margin-top: 40px;
  background: #339af0;
  color: white;
  font-weight: 600;
  padding: 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover:not(:disabled) {
    background: #1c7ed6;
  }

  &:disabled {
    background: #74c0fc;
    cursor: not-allowed;
  }
`;

const MessageText = styled.p`
  margin-top: 20px;
  text-align: center;
  font-weight: 500;
  color: ${({ error }) => (error ? '#e03131' : '#2f9e44')};
`;
