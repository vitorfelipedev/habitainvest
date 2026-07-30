import React from 'react';
import ComparisonForm from './ComparisonForm';
import ComparisonVerdict from './ComparisonVerdict';
import ComparisonTable from './ComparisonTable';
import ComparisonChart from './ComparisonChart';

const ComparisonPage = () => {
  return (
    <>
      <ComparisonForm />
      <ComparisonVerdict />
      <ComparisonChart />
      <ComparisonTable />
    </>
  );
};

export default ComparisonPage;
