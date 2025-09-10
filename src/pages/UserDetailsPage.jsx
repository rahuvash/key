// src/pages/UserDetailsPage.jsx
import UserDetails from '../components/features/user/UserDetails/UserDetails.jsx'

const UserDetailsPage = ({ userId, setCurrentPage }) => {
  return <UserDetails userId={userId} setCurrentPage={setCurrentPage} />
}

export default UserDetailsPage