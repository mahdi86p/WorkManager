import AsyncAutoComplete from "../../components/AsyncAutoComplete/AsyncAutoComplete";
import { useState } from "react";

function ForPracPage() {
    const [selectedUsers, setSelectedUsers] = useState<Array | null>([]);

    return (
        <div className="flex flex-col gap-30 justify-center items-center">
            <AsyncAutoComplete onUserSelect={(name: string) => setSelectedUsers([ ...selectedUsers, name ])} />

            {selectedUsers && (
                <div>
                    {selectedUsers.map((selectedUser : any) => {
                        return <li>{selectedUser}</li>
                    })}
                </div>
            )}
        </div>
    )
}

export default ForPracPage;