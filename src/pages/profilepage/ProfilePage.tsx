import { useState } from "react";
import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useGetProfileQuery, useUpdateProfileMutation } from "../../services/profileApi";
import Loading from "../../components/Loading/Loading";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";
import { Avatar, ButtonBase, Button } from "@mui/material";
import FormElement from "../../components/FormElement/FormElement";

type EditableField = "name" | "gmail" | "id" | "password" | "password2" | null;

function ProfilePage() {
    const { data: user, isLoading, isError } = useGetProfileQuery(11231232134312)
    const [editField, setEditField] = useState<EditableField>(null)
    const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation()


    console.log(user)

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            userName: user[0]?.userName ?? "",
            userGmail: user[0]?.userGmail ?? "",
            userId: user[0]?.userId ?? "",
            userPassword: user[0]?.userPassword ?? "",
            userPassword2: user[0]?.userPassword2 ?? "",
        },
    });

    async function submitEditProfile(values: FieldValues) {
        try {
            await updateProfile({

            }).unwrap()
            setEditField(null)
        } catch (error) {
            console.error("خطا در ذخیره داده", error)
        }
    }

    return (
        <ErrorBoundary>
            {isLoading && <Loading />}
            {isError && <div>Error detect</div>}
            {user && !isLoading &&
                <div className="flex justify-center flex-col gap-3 max-w-120 mx-auto my-5 shadow-md p-10">
                    <ButtonBase
                        component="label"
                        role={undefined}
                        tabIndex={-1} // prevent label from tab focus
                        aria-label="Avatar image"
                        sx={{
                            borderRadius: '40px',
                            '&:has(:focus-visible)': {
                                outline: '2px solid',
                                outlineOffset: '2px',
                            },
                        }}
                    >
                        <Avatar alt="Upload new avatar" src={""} />
                        <input
                            type="file"
                            accept="image/*"
                            style={{
                                border: 0,
                                clip: 'rect(0 0 0 0)',
                                height: '1px',
                                margin: '-1px',
                                overflow: 'hidden',
                                padding: 0,
                                position: 'absolute',
                                whiteSpace: 'nowrap',
                                width: '1px',
                            }}
                            onChange={() => { }}
                        />
                    </ButtonBase>
                    <div className="flex items-center justify-between">
                        <div>اسم شما : </div>
                        {editField !== "name"
                            ? <div onClick={() => setEditField("name")}>
                                {user[0].userName}
                            </div>
                            : <FormElement
                                type="text"
                                label="اسم شما"
                                name="userName"
                                control={control}
                                fieldKey="userName"
                                formClass="max-w-[200px]"
                            />}
                    </div>
                    <div className="flex items-center justify-between">
                        <div>ایمیل شما : </div>
                        {editField !== "gmail"
                            ? <div onClick={() => setEditField("gmail")}>
                                {user[0].userGmail}
                            </div>
                            : <FormElement
                                type="text"
                                label="ایمیل شما"
                                name="userGmail"
                                control={control}
                                fieldKey="userGmail"
                                formClass="max-w-[200px]"
                            />
                        }
                    </div>
                    <div className="flex items-center justify-between">
                        <div>شناسه شما : </div>
                        {editField !== "id"
                            ? <div onClick={() => setEditField("id")}>
                                {user[0].userId}
                            </div>
                            : <FormElement
                                type="text"
                                label="شناسه شما"
                                name="userId"
                                control={control}
                                fieldKey="userId"
                                formClass="max-w-[200px]"
                            />}
                    </div>
                    <div className="flex items-center justify-between">
                        <div>رمز شما : </div>
                        {editField !== "password"
                            ? <div onClick={() => setEditField("password")}>
                                {user[0].userPassword}
                            </div>
                            : <FormElement
                                type="text"
                                label="رمز شما"
                                name="userPassword"
                                control={control}
                                fieldKey="userPassword"
                                formClass="max-w-[200px]"
                            />}
                    </div>
                    <div className="flex items-center justify-between">
                        <div>رمز دوم شما : </div>
                        {editField !== "password2"
                            ? <div onClick={() => setEditField("password2")}>
                                {user[0].userPassword2}
                            </div>
                            :
                            <FormElement
                                type="text"
                                label="رمز دوم شما"
                                name="userPassword2"
                                control={control}
                                fieldKey="userPassword2"
                                formClass="max-w-[200px]"
                            />
                        }
                    </div>
                    <Button
                        color="secondary"
                        onClick={handleSubmit(submitEditProfile)}
                    >ذخیره تغییرات</Button>
                </div>
            }
        </ErrorBoundary>
    )
}

export default ProfilePage;