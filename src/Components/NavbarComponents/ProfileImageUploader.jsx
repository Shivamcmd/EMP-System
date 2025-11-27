import React, { useRef, useState, useContext, useEffect } from "react";
import { AUTHContextAPI } from "../../Context/AuthContext";
import toast from "react-hot-toast";

const ProfileImageUploader = () => {
  const fileInputRef = useRef(null);
  const { profileImage, setProfileImage, isAuthUser, setIsAuthUser } =
    useContext(AUTHContextAPI);
  const [preview, setPreview] = useState(profileImage);

  useEffect(() => {
    setPreview(profileImage);
  }, [profileImage]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Image = reader.result;

      // ✅ Update both profileImage and isAuthUser.userImage
      setProfileImage(base64Image);

      if (isAuthUser) {
        const updatedUser = { ...isAuthUser, userImage: base64Image };
        setIsAuthUser(updatedUser);
        localStorage.setItem("AUTH_USER", JSON.stringify(updatedUser));
      }

      toast.success("Profile picture updated ✅");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="relative cursor-pointer group">
      <div
        className="relative inline-flex items-center justify-center rounded-full p-[2px] bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 hover:scale-105 transition-transform"
        onClick={() => fileInputRef.current.click()}
      >
        <img
          src={
            preview ||
            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
          }
          alt="User"
          className="w-10 h-10 rounded-full object-cover border-2 border-white"
        />

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleImageChange}
        />
      </div>

      <span className="absolute bottom-0 right-0 bg-black/70 text-white text-[9px] px-1 rounded hidden group-hover:block">
        Change
      </span>
    </div>
  );
};

export default ProfileImageUploader;
