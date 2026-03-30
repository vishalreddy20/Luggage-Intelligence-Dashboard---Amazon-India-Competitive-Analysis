import { createBrowserRouter } from 'react-router';
import { DashboardLayout } from './components/DashboardLayout';
import { Overview } from './components/Overview';
import { BrandComparison } from './components/BrandComparison';
import { ProductDrilldown } from './components/ProductDrilldown';
import { AgentInsights } from './components/AgentInsights';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: DashboardLayout,
    children: [
      { index: true, Component: Overview },
      { path: 'comparison', Component: BrandComparison },
      { path: 'products', Component: ProductDrilldown },
      { path: 'insights', Component: AgentInsights }
    ]
  }
]);
