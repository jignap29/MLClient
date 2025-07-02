import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createKYCRequest } from '../../../redux/kycRelated/kycHandel';
import { getAllCourierCompanies } from '../../../redux/couriercompanyRelated/couriercompanyHandle';
import styled from 'styled-components';
import { TextField, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom'; // ✅ Import navigate

const KYCForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); // ✅ Hook for navigation

  const { courierCompanies, loading } = useSelector((state) => state.couriercompany);

  const [form, setForm] = useState({
    consignerMobileNo: '',
    organizationType: '',
    documentOneType: '',
    documentTwoType: '',
    documentOne: null,
    documentTwo: null,
  });

  useEffect(() => {
    dispatch(getAllCourierCompanies());
  }, [dispatch]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (let key in form) {
      formData.append(key, form[key]);
    }

    const result = await dispatch(createKYCRequest(formData));

    // ✅ Navigate after successful submission
    if (result?.meta?.requestStatus === 'fulfilled') {
      navigate('/Admin/ShowKYC');
    }
  };

  return (
    <StyledContainer>
      <StyledForm onSubmit={handleSubmit}>
        <Title>KYC Submission</Title>

        <InputRow>
          <StyledTextField
            select
            name="consignerMobileNo"
            label="Courier Company"
            value={form.consignerMobileNo}
            onChange={handleChange}
            required
            disabled={loading}
          >
            <MenuItem value="">Select Courier Company</MenuItem>
            {courierCompanies?.map((company) => (
              <MenuItem key={company._id} value={company.contactNo}>
                {company.companyName} ({company.contactNo})
              </MenuItem>
            ))}
          </StyledTextField>

          <StyledTextField
            select
            name="organizationType"
            label="Organization Type"
            value={form.organizationType}
            onChange={handleChange}
            required
          >
            <MenuItem value="">Select Organization</MenuItem>
            <MenuItem value="Individual">Individual</MenuItem>
            <MenuItem value="Company">Company</MenuItem>
            <MenuItem value="Partnership firm">Partnership firm</MenuItem>
            <MenuItem value="Trusts, Foundations">Trusts, Foundations</MenuItem>
          </StyledTextField>
        </InputRow>

        <InputRow>
          <StyledTextField
            name="documentOneType"
            label="Document 1 Type"
            value={form.documentOneType}
            onChange={handleChange}
            required
          />
          <StyledTextField
            type="file"
            name="documentOne"
            InputLabelProps={{ shrink: true }}
            onChange={handleFileChange}
            required
          />
        </InputRow>

        <InputRow>
          <StyledTextField
            name="documentTwoType"
            label="Document 2 Type"
            value={form.documentTwoType}
            onChange={handleChange}
            required
          />
          <StyledTextField
            type="file"
            name="documentTwo"
            InputLabelProps={{ shrink: true }}
            onChange={handleFileChange}
            required
          />
        </InputRow>

        <StyledButton type="submit">Submit</StyledButton>
      </StyledForm>
    </StyledContainer>
  );
};

export default KYCForm;

// --- Styling (unchanged) ---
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
