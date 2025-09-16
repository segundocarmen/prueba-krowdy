import { Route, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Layout from '../../pages/Layout'
import Home from '../../pages/home'
import IndirectCost from '../../pages/indirect-costs';
import NotFound from '../../pages/404';
import AddOperation from '../../pages/add-operation';
import AddVolume from '../../pages/add-volume';
import CostAssign from '../../pages/cost-assign';

const Router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route path='*' element={<NotFound />} />
      <Route path='/' element={<Home />} />
      <Route path='/home' element={<Home />} />
      <Route path='/indirect-costs' element={<IndirectCost />} />
      <Route path='/add-operation' element={<AddOperation />} />
      <Route path='/add-volume' element={<AddVolume />} />
      <Route path='/cost-assign' element={<CostAssign />} />
    </Route>
  )
)

export default Router;