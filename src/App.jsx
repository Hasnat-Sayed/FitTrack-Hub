
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './components/DaisyNav/DaisyNav'
import NavBar from './components/Nav/NavBar'
import PricingOptions from './components/PricingOptions/PricingOptions'
import ResultsChart from './components/ResultsChart/ResultsChart'
import MarksChart from './components/MarksChart/MarksChart'
// import axios from 'axios'
import Banner from './components/Banner/Banner'


const pricingPromise = fetch('pricingData.json').then(res => res.json());
// const marksPromise = axios.get('marksData.json');

function App() {


  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      {/* <DaisyNav></DaisyNav> */}

      <main>
        <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>


        {/* axios data fetch */}
        {/* <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense> */}

        <ResultsChart></ResultsChart>

      </main>
    </>
  )
}

export default App
