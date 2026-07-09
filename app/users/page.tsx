import SearchableUserList from "@/app/components/SearchableUserList";

const mockUsers = [
    {
        id: "1",
        name: "An Nguyen",
        email: "an@example.com",
        active: true,
    },
    {
        id: "2",
        name: "Binh Tran",
        email: "binh@example.com",
        active: false,
    },
    {
        id: "3",
        name: "Chi Le",
        email: "chi@example.com",
        active: true,
    },
    {
        id: "4",
        name: "Dung Pham",
        email: "dung@example.com",
        active: false,
    },
];

export default function UsersPage() {
    return (
        <div className="mx-auto w-full max-w-3xl px-6 py-10">
            <h1 className="mb-6 text-2xl font-semibold">Users Page</h1>
            <SearchableUserList users={mockUsers} />
        </div>
    );
}
