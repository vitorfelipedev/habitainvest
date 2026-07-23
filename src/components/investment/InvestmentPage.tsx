import React from 'react';
import InvestmentForm from './InvestmentForm';
import InvestmentSummary from './InvestmentSummary';
import InvestmentTable from './InvestmentTable';

const InvestmentPage = () => {
  return (
    <>
      <InvestmentForm />
      <InvestmentSummary />
      <InvestmentTable />
    </>
  );
};

export default InvestmentPage;
