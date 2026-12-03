import FormElement from "../../components/FormElement/FormElement";
import AsyncAutoComplete from "../../components/AsyncAutoComplete/AsyncAutoComplete";
import { useState } from "react";
import { FormProvider } from "react-hook-form";
import { useForm } from "react-hook-form";

type PracticeForm = { kl: string };

const ForPracPage = () => {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const methods = useForm<PracticeForm>({
    defaultValues: {
      kl: "value",
    },
  });

  return (
    <div className="flex flex-col gap-30 justify-center items-center">
      <FormProvider {...methods}>
        <AsyncAutoComplete
          onUserSelect={(name: string) => {
            setSelectedUsers((users) => [...users, name]);
          }}
        />

        <FormElement
          type="select"
          label="lable"
          fieldKey="kl"
          name="kl"
          options={[{ value: "value" }]}
        />
      </FormProvider>

      {selectedUsers && (
        <div>
          {selectedUsers.map((selectedUser, index) => (
            <li key={`${selectedUser}-${index}`}>{selectedUser}</li>
          ))}
        </div>
      )}
    </div>
  );
}

export default ForPracPage;
