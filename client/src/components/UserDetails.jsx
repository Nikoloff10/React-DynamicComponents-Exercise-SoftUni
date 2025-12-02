import { useEffect, useState } from "react";

export default function UserDetails({ onClose, user }) {
  const [userDetails, setUserDetails] = useState(user);

  useEffect(() => {
    const url = `http://localhost:3030/jsonstore/users/${user._id}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => setUserDetails(data))
      .catch((e) =>
        console.error("Bro u messed up the user fetching details bro", e)
      );
  }, [user._id]);

  if (!userDetails) {
    return null;
  }

  return (
    <div className="overlay">
      <div className="backdrop" onClick={onClose}></div>
      <div className="modal">
        <div className="detail-container">
          <header className="headers">
            <h2>User Details</h2>
            <button className="btn close" onClick={onClose}>
              <svg
                aria-hidden="true"
                focusable="false"
                data-prefix="fas"
                data-icon="xmark"
                className="svg-inline--fa fa-xmark"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path
                  fill="currentColor"
                  d="M310.6 361.4c12.5 12.5 12.5 32.75 0 45.25C304.4 412.9 296.2 416 288 416s-16.38-3.125-22.62-9.375L160 301.3L54.63 406.6C48.38 412.9 40.19 416 32 416S15.63 412.9 9.375 406.6c-12.5-12.5-12.5-32.75 0-45.25l105.4-105.4L9.375 150.6c-12.5-12.5-12.5-32.75 0-45.25s32.75-12.5 45.25 0L160 210.8l105.4-105.4c12.5-12.5 32.75-12.5 45.25 0s12.5 32.75 0 45.25l-105.4 105.4L310.6 361.4z"
                ></path>
              </svg>
            </button>
          </header>
          <div className="content">
            <div className="image-container">
              <img
                src={
                  userDetails.imageUrl ||
                  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460__340.png"
                }
                alt={`${userDetails.firstName}'s profile`}
                className="image"
              />
            </div>
            <div className="user-details">
              <p>
                User Id: <strong>{userDetails._id}</strong>
              </p>
              <p>
                Full Name:
                <strong>
                  {userDetails.firstName} {userDetails.lastName}
                </strong>
              </p>
              <p>
                Email: <strong>{userDetails.email}</strong>
              </p>
              <p>
                Phone Number: <strong>{userDetails.phoneNumber}</strong>
              </p>
              <p>
                Address:
                <strong>
                  {userDetails.street &&
                  userDetails.streetNumber &&
                  userDetails.city &&
                  userDetails.country
                    ? ` ${userDetails.street} ${userDetails.streetNumber}, ${userDetails.city}, ${userDetails.country}`
                    : " N/A"}
                </strong>
              </p>

              <p>
                Created on: <strong>{userDetails.createdAt || "N/A"}</strong>
              </p>
              <p>
                Modified on: <strong>Thursday, June 29, 2022</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
