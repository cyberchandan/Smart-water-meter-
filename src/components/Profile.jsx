
// import { useState } from "react";
// import "./Profile.css";

// export default function Profile() {
//   const [isEditing, setIsEditing] = useState(false);

//   const [profile, setProfile] = useState({
//     name: "chandan kr. M S/O vishwanath mukhiya",
//     meterId: "76759416",
//     consumerId: "A089234",
//     mobile: "+91 8527307240",
//     address: "Sector 63, Noida",
//     photo: null,
//   });

//   const handleChange = (e) => {
//     setProfile({ ...profile, [e.target.name]: e.target.value });
//   };

//   const handlePhotoChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfile({ ...profile, photo: URL.createObjectURL(file) });
//     }
//   };

//   return (
//     <div className="profile-page">
//       <div className="profile-header">
//         <h2>My Profile</h2>

//         <button
//           className="edit-btn"
//           onClick={() => setIsEditing(!isEditing)}
//         >
//           {isEditing ? "Save Profile" : "Edit Profile"}
//         </button>
//       </div>

//       <div className="profile-card">
//         {/* PROFILE IMAGE */}
//         <div className="profile-image">
//           {profile.photo ? (
//             <img src={profile.photo} alt="Profile" />
//           ) : (
//             <div className="avatar">Profile</div>
//           )}

//           {isEditing && (
//             <label className="upload-btn">
//               Change Photo
//               <input type="file" accept="image/*" onChange={handlePhotoChange} />
//             </label>
//           )}
//         </div>

//         {/* PROFILE DETAILS */}
//         <div className="profile-details">
//           <ProfileRow
//             label="Name"
//             value={profile.name}
//             name="name"
//             editing={isEditing}
//             onChange={handleChange}
//           />

//           <ProfileRow label="Meter ID" value={profile.meterId} disabled />

//           <ProfileRow
//             label="Consumer ID"
//             value={profile.consumerId}
//             disabled
//           />

//           <ProfileRow
//             label="Mobile"
//             value={profile.mobile}
//             name="mobile"
//             editing={isEditing}
//             onChange={handleChange}
//           />

//           <ProfileRow
//             label="Address"
//             value={profile.address}
//             name="address"
//             editing={isEditing}
//             onChange={handleChange}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// /* Reusable Row */
// function ProfileRow({
//   label,
//   value,
//   name,
//   editing,
//   onChange,
//   disabled,
// }) {
//   return (
//     <div className="profile-row">
//       <span>{label}:</span>

//       {editing && !disabled ? (
//         <input
//           name={name}
//           value={value}
//           onChange={onChange}
//         />
//       ) : (
//         <strong>{value}</strong>
//       )}
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import "./Profile.css";

const DEFAULT_PROFILE = {
  name: "chandan kr. M S/O vishwanath mukhiya",
  meterId: "76759416",
  consumerId: "A089234",
  mobile: "+91 8527307240",
  address: "Sector 63, Noida",
  photo: "/default-profile.png", // default image
};

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);

  /* LOAD FROM LOCAL STORAGE */
  useEffect(() => {
    const savedProfile = localStorage.getItem("profileData");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  /* SAVE TO LOCAL STORAGE */
  useEffect(() => {
    localStorage.setItem("profileData", JSON.stringify(profile));
  }, [profile]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfile({ ...profile, photo: imageURL });
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h2>My Profile</h2>
        <button
          className="edit-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Save Profile" : "Edit Profile"}
        </button>
      </div>

      <div className="profile-card">
        {/* PROFILE IMAGE */}
        <div className="profile-image">
  <img
    src="/default-profile.png"
    alt="Profile"
    onError={(e) => {
      e.target.src = "/default-profile.png";
    }}
  />
</div>


        {/* DETAILS */}
        <div className="profile-details">
          <ProfileRow
            label="Name"
            name="name"
            value={profile.name}
            editing={isEditing}
            onChange={handleChange}
          />

          <ProfileRow label="Meter ID" value={profile.meterId} disabled />
          <ProfileRow label="Consumer ID" value={profile.consumerId} disabled />

          <ProfileRow
            label="Mobile"
            name="mobile"
            value={profile.mobile}
            editing={isEditing}
            onChange={handleChange}
          />

          <ProfileRow
            label="Address"
            name="address"
            value={profile.address}
            editing={isEditing}
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}

function ProfileRow({ label, value, name, editing, onChange, disabled }) {
  return (
    <div className="profile-row">
      <span>{label}:</span>
      {editing && !disabled ? (
        <input name={name} value={value} onChange={onChange} />
      ) : (
        <strong>{value}</strong>
      )}
    </div>
  );
}
