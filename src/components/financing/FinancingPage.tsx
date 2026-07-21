import React from 'react';
import FinancingForm from './FinancingForm';
import FinancingSummary from './FinancingSummary';
import FinancingTable from './FinancingTable';

const FinancingPage = () => {
  return (
    <>
      <FinancingForm />
      <FinancingSummary />
      <FinancingTable />
    </>
  );
};

export default FinancingPage;
