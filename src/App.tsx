import AppRouter from '@/router';

// Root application component. Renders the router; this is also where global
// providers (theme, auth, query client, etc.) would wrap the app as it grows.
const App = () => {
  return <AppRouter />;
};

export default App;
