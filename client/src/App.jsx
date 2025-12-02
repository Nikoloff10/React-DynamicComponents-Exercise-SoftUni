import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import UserTable from "./components/UserTable";
import UserForm from "./components/UserForm";
import UserDetails from "./components/UserDetails";
import DeleteConfirm from "./components/DeleteConfirm";
import Pagination from "./components/Pagination";
import { useState, useEffect } from "react";

function App() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [users, setUsers] = useState([]);
  const [userToEdit, setUserToEdit] = useState(null);
  const [userToView, setUserToView] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const url = "http://localhost:3030/jsonstore/users";

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch");
        }
        return res.json();
      })
      .then((data) => {
        setUsers(Object.values(data));
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  async function handleUpdateUser(userId, userData) {
    try {
      const response = await fetch(`${url}/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...userData, _id: userId }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const updatedUser = await response.json();
      setUsers(users.map((user) => (user._id === userId ? updatedUser : user)));
      setUserToEdit(null);
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Failed to update user. Check console for details.");
    }
  }

  async function handleDeleteUser(userId) {
    try {
      const response = await fetch(`${url}/${userId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Remove the deleted user from state
      setUsers(users.filter((user) => user._id !== userId));
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user. Check console for details.");
    }
  }

  async function handleAddUser(userData) {
    try {
      const userWithId = {
        ...userData,
        _id: Date.now().toString(),
        createdAt: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userWithId),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const newUser = await response.json();
      setUsers([...users, newUser]);
      setIsAddOpen(false);
    } catch (error) {
      console.error("Error adding user:", error);
      alert("Failed to add user. Check console for details.");
    }
  }

  return (
    <>
      <Header />
      <main className="main">
        <section className="card users-container">
          <SearchBar />
          <UserTable
            users={users}
            onEdit={setUserToEdit}
            onView={setUserToView}
            onDelete={setUserToDelete}
            isLoading={isLoading}
            error={error}
          />
          <button className="btn-add btn" onClick={() => setIsAddOpen(true)}>
            Add new user
          </button>
          <Pagination />
        </section>
      </main>
      <Footer />

      {/* All modals at App level - outside table structure */}
      {isAddOpen && (
        <UserForm onClose={() => setIsAddOpen(false)} onSave={handleAddUser} />
      )}

      {userToEdit && (
        <UserForm
          isEditMode={true}
          user={userToEdit}
          onClose={() => setUserToEdit(null)}
          onSave={(userData) => handleUpdateUser(userToEdit._id, userData)}
        />
      )}

      {userToView && (
        <UserDetails user={userToView} onClose={() => setUserToView(null)} />
      )}

      {userToDelete && (
        <DeleteConfirm
          user={userToDelete}
          onClose={() => setUserToDelete(null)}
          onConfirm={() => {
            handleDeleteUser(userToDelete._id);
            setUserToDelete(null);
          }}
        />
      )}
    </>
  );
}

export default App;
