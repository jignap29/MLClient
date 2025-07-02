import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllKYCRequests, updateKYCStatus } from '../../../redux/kycRelated/kycHandel';
import { getAllCourierCompanies } from '../../../redux/couriercompanyRelated/couriercompanyHandle';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { CircularProgress } from '@mui/material';

const Wrapper = styled.div`
  padding: 20px;
  margin-top: 20px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const AddButton = styled.button`
  padding: 8px 16px;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

const LoaderContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 40px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  margin-top: 30px;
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

  a {
    color: #1976d2;
    text-decoration: none;
    font-weight: 500;
  }
`;

const ShowKYCRequests = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { kycs, loading } = useSelector((state) => state.kyc);
  const { courierCompanies } = useSelector((state) => state.couriercompany);

  useEffect(() => {
    dispatch(getAllKYCRequests());
    dispatch(getAllCourierCompanies());
  }, [dispatch]);

  const handleStatusChange = (id, newStatus) => {
    dispatch(updateKYCStatus({ id, status: newStatus }));
  };

  const getCompanyName = (mobile) => {
    const company = courierCompanies?.find(c => c.contactNo === mobile);
    return company?.companyName || '—';
  };

  return (
    <Wrapper>
      <Header>
        <h2>🧾 All KYC Requests</h2>
        <AddButton onClick={() => navigate('/Admin/KYCForm')}>+ Add KYC Request</AddButton>
      </Header>

      {loading ? (
        <LoaderContainer><CircularProgress /></LoaderContainer>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>Mobile No</th>
              <th>Company Name</th> {/* ✅ New Column */}
              <th>Org Type</th>
              <th>Doc 1</th>
              <th>Doc 2</th>
              <th>Status</th>
              <th>Change Status</th>
            </tr>
          </thead>
          <tbody>
            {kycs.map((kyc) => (
              <tr key={kyc._id}>
                <td>{kyc.consignerMobileNo}</td>
                <td>{getCompanyName(kyc.consignerMobileNo)}</td> {/* ✅ Show matched company */}
                <td>{kyc.organizationType}</td>
                <td>
                  <a href={`http://localhost:8000/${kyc.documentOne.filePath}`} target="_blank" rel="noreferrer">
                    View
                  </a>
                </td>
                <td>
                  <a href={`http://localhost:8000/${kyc.documentTwo.filePath}`} target="_blank" rel="noreferrer">
                    View
                  </a>
                </td>
                <td>{kyc.status}</td>
                <td>
                  <select value={kyc.status} onChange={(e) => handleStatusChange(kyc._id, e.target.value)}>
                    <option>Pending</option>
                    <option>Applied</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Wrapper>
  );
};

export default ShowKYCRequests;
