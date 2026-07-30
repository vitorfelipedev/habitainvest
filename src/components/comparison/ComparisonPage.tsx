import React from 'react';
import ComparisonForm from './ComparisonForm';
import ComparisonVerdict from './ComparisonVerdict';
import ComparisonTable from './ComparisonTable';

const ComparisonPage = () => {
  return (
    <>
      <ComparisonForm />
      <ComparisonVerdict />
      <ComparisonTable />
    </>
  );
};

export default ComparisonPage;
