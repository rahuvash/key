// src/pages/ClientsPage.jsx
import Clients from '../components/features/clients/Clients'

const ClientsPage = ({ setCurrentPage, setSelectedUserId }) => {
  return <Clients setCurrentPage={setCurrentPage} setSelectedUserId={setSelectedUserId} />
}

export default ClientsPage