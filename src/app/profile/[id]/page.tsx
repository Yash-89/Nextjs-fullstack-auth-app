// When not using the loading.tsx file, we can use the below commented out code instead of the Suspense component to show a loading state while the ProfileBadge component is being fetched. However, using Suspense is a more modern and recommended approach for handling asynchronous components in React.

// import { Suspense } from "react";

// async function ProfileBadge({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params;
//   return (
//     <span className="p-2 ml-2 rounded bg-orange-500 text-black">{id}</span>
//   );
// }

// export default async function UserProfilePage({ params }: any) {
//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen py-2">
//       <h1>Profile</h1>
//       <hr />
//       <p className="text-4xl">
//         Profile Page{" "}
//         <Suspense fallback={
//           <span className="p-2 ml-2 rounded bg-orange-500 text-black">
//             ...
//           </span>}
//         >
//           <ProfileBadge params={params} />
//         </Suspense>
//       </p>
//     </div>
//   );
// }

export default async function UserProfilePage({ params }: any) {
  const { id } = await params;
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p className="text-4xl">
        Profile Page{" "}
        <span className="p-2 ml-2 rounded bg-orange-500 text-black">{id}</span>
      </p>
    </div>
  )
}