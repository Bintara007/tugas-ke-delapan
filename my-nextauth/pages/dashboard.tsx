import { getSession, signOut } from 'next-auth/react'
import { GetServerSideProps } from 'next'

export default function Dashboard({ user }: { user: { name: string; email: string } }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-6 py-10">
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md border border-gray-700 p-8 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Welcome, {user.name || 'User'}!</h1>
            <p className="text-sm text-gray-300">{user.email}</p>
          </div>
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium"
            onClick={() => signOut()}
          >
            Sign Out
          </button>
        </div>

        <div className="mt-4">
          <h2 className="text-xl font-semibold mb-2">Your Dashboard</h2>
          <p className="text-gray-300">
            This is a protected page. Only logged-in users can see this content.
          </p>
        </div>
      </div>
    </div>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getSession(context)

  if (!session) {
    return {
      redirect: {
        destination: '/login',
        permanent: false,
      },
    }
  }

  return {
    props: {
      user: {
        name: session.user?.name || '',
        email: session.user?.email || '',
      },
    },
  }
}
