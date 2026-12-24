// export default async function UserProfilePage({ params }: any) {
//   const { id } = await params;
//   const router = useRouter();
  
//   const logout = async () => {
//     try {
//       const res = await axios.get("api/users/logout");
//       console.log("Logout successful:", res.data);
//       toast.success("Logout successful");
//       router.push("/login");
//     } catch (error: any) {
//       console.log("Logout failed\n" + error.response?.data.error);
//       toast.error(error.message || "Logout failed, please try again...");
//     }
//   }

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen py-2">
//       <h1>Profile</h1>
//       <hr />
//       <p className="text-4xl">
//         Profile Page{" "}
//         <span className="p-2 ml-2 rounded bg-orange-500 text-black">{id}</span>
//       </p>
//       <hr />
//       <button
//         onClick={logout}
//         className="px-4 py-2 mt-4 text-white bg-red-500 rounded hover:bg-red-600"
//       >
//         Logout
//       </button>
//     </div>
//   );
// }


/*
 When not using the loading.tsx file, we can use the below commented out code instead to show a loading state while the ProfileBadge component is being fetched. In fact, using Suspense is a more modern and recommended approach for handling asynchronous components in React.
*/

import { Suspense } from "react";
import ProfileBadge from "./ProfileBadge";
import LogoutButton from "./LogoutButton";

export default function UserProfilePage({ params }: any) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p className="text-4xl">
        Profile Page{" "}
        <Suspense
          fallback={
            <span className="p-2 ml-2 rounded bg-orange-500 text-black">
              ...
            </span>
          }
        >
          <ProfileBadge params={params} />
        </Suspense>
      </p>
      <LogoutButton />
    </div>
  );
}
