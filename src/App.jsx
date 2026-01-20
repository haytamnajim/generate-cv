import { FormProvider } from './context/FormContext';
import Layout from './components/Layout/Layout';
import StepWizard from './components/Form/StepWizard';

function App() {
  return (
    <FormProvider>
      <Layout>
        <StepWizard />
      </Layout>
    </FormProvider>
  );
}

export default App;
