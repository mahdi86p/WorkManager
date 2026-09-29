import FormElement from "../../components/FormElement/FormElement";
import AsyncAutoComplete from "../../components/AsyncAutoComplete/AsyncAutoComplete";
import { useState } from "react";
import { FormProvider } from "react-hook-form";
import { useForm } from "react-hook-form";

function ForPracPage() {
  const [selectedUsers, setSelectedUsers] = useState<Array<string> | null>([]);

  const methods = useForm<FormData>({
    defaultValues: {
      kl: "value",
    },
  });

  return (
    <div className="flex flex-col gap-30 justify-center items-center">
      <FormProvider {...methods}>
        <AsyncAutoComplete
          onUserSelect={(name: string) => {
            setSelectedUsers([...selectedUsers, name]);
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
          {selectedUsers.map((selectedUser: any) => {
            return <li>{selectedUser}</li>;
          })}
        </div>
      )}
    </div>
  );
}

export default ForPracPage;
