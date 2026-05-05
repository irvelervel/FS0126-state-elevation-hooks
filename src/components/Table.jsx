import { ListGroup } from 'react-bootstrap'

const Table = function (props) {
  const checkSelected = (value) =>
    value === props.selectedFromApp ? 'selezionato' : '' // applicazione della classe
  // "selezionato" in maniera condizionale

  return (
    <>
      <ListGroup className="text-dark">
        <ListGroup.Item
          onClick={() => props.changeSelectedInApp('Uno')} // questo cambia lo stato in App!
          className={checkSelected('Uno')} // per l'elemento selezionato la classe diventa "selezionato"
        >
          Uno
        </ListGroup.Item>
        <ListGroup.Item
          onClick={() => props.changeSelectedInApp('Due')} // questo cambia lo stato in App!
          className={checkSelected('Due')}
        >
          Due
        </ListGroup.Item>
        <ListGroup.Item
          onClick={() => props.changeSelectedInApp('Tre')} // questo cambia lo stato in App!
          className={checkSelected('Tre')}
        >
          Tre
        </ListGroup.Item>
      </ListGroup>
      <p className="mt-3">Stato del componente: {props.selectedFromApp}</p>
    </>
  )
}

export default Table
