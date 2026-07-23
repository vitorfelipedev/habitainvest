import { Navigate, Route, Routes } from 'react-router-dom';
import TabNav from './components/ui/TabNav';
import FinancingPage from './components/financing/FinancingPage';
import InvestmentPage from './components/investment/InvestmentPage';
import ComparisonPage from './components/comparison/ComparisonPage';
import { FinancingProvider } from './contexts/FinancingContext';
import { InvestmentProvider } from './contexts/InvestmentContext';

function App() {
  return (
    <FinancingProvider>
      <InvestmentProvider>
        <div className="min-h-screen bg-surface-900 ">
          <div className="container ">
            <h1 className="text-3xl font-bold text-emerald-500 p-8">
              HabitaInvest funcionando
            </h1>
            <TabNav />
            <main>
              <Routes>
                <Route path="/" element={<Navigate to={'/financing'} />} />
                <Route path="/financing" element={<FinancingPage />} />
                <Route path="/investment" element={<InvestmentPage />} />
                <Route path="/comparison" element={<ComparisonPage />} />
              </Routes>
            </main>
          </div>
        </div>
      </InvestmentProvider>
    </FinancingProvider>
  );
}

export default App;
