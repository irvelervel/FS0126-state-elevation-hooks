import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Col, Container, Row } from 'react-bootstrap'
import Table from './components/Table'
import Detail from './components/Detail'
import { useState } from 'react'

const App = function () {
  // una soluzione per condividere lo stato di Table con Detail può essere quella di SPOSTARE
  // lo stato da Table al padre comune di tutti e due i componenti

  const [selected, setSelected] = useState('') // al click diventa "Uno", "Due" o "Tre"

  const changeSelectedInApp = (value) => {
    setSelected(value)
  }

  return (
    <div className="d-flex justify-content-center align-content-center vh-100 flex-wrap">
      <Container>
        <Row>
          <Col>
            <Table
              selectedFromApp={selected}
              // Table dovrebbe ricevere DUE props: una per leggere il valore di selected dallo
              // stato di App, e una per MODIFICARE selected
              changeSelectedInApp={changeSelectedInApp}
              // state fornendo a vostro figlio Table la capacità di cambiare lo stato di App!
            />
          </Col>
          <Col className="my-auto">
            <Detail selectedFromApp={selected} />
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default App
