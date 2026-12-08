import { auth } from "@/config/auth";
import Image from "next/image";

// import { Metadata } from "next";
// export const metadata: Metadata = {
//   title: "Blog | Next App",
// };


const Profile = async () => {

  const session = await auth()

  console.log(session);


  if (!session?.user) return null


  return (
    <div>
      <h1>Profile of {session?.user.name}</h1>
      {session?.user.image && <img src={session?.user.image} alt='' />}
    </div>
  );
};

export default Profile;
