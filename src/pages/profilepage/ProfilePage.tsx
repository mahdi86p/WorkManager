import { useState, useEffect } from "react";
import { useForm, type FieldValues, FormProvider } from "react-hook-form";

import {
  useGetProfileQuery,
  useUpdateProfileMutation,
} from "../../services/profileApi";
import Loading from "../../components/Loading/Loading";
import ErrorBoundary from "../../components/ErrorBoundary/ErrorBoundary";
import { Avatar, ButtonBase, Button } from "@mui/material";
import FormElement from "../../components/FormElement/FormElement";
import { useParams } from "react-router";
import Header from "../../components/Header/Header";
import ErrorInTakeInfo from "../../components/ErrorInTakeInfo/ErrorInTakeInfo";

type EditableField = "name" | "gmail" | "password" | "password2" | null;
type ProfileType = {
  userImage: string | null;
  userName: string;
  userGmail: string;
  userPassword: number;
  userGender: string;
  userAge: number;
  userPassword2: number;
  userId: number;
};

const ProfilePage = () => {
  const [editField, setEditField] = useState<EditableField>(null);
  const [updateProfile, { isLoading: isLoadingUpdateProfile }] =
    useUpdateProfileMutation();
  const params = useParams();
  const [profile, setProfile] = useState<null | ProfileType>();

  const {
    data: user,
    isLoading,
    isError,
  } = useGetProfileQuery(params.profileId);

  const methods = useForm({
    defaultValues: {
      userName: "",
      userGmail: "",
      userPassword: "",
      userPassword2: "",
    },
  });

  const { handleSubmit, reset } = methods;

  async function submitEditProfile(values: FieldValues) {
    const profile = user?.[0];

    setProfile(profile);

    if (!profile) return;

    try {
      await updateProfile({
        userAge: profile?.userAge,
        userGender: profile?.userGender,
        userGmail: values.userGmail,
        userId: profile?.userId,
        userImage: null,
        userName: values.userName,
        userPassword: values.userPassword,
        userPassword2: values.userPassword2,
      }).unwrap();

      setEditField(null);
    } catch (error) {
      console.error("خطا در ذخیره داده", error);
    }
  }

  useEffect(() => {
    const profile = user?.[0];

    if (!profile) return;

    reset({
      userName: profile.userName ?? "",
      userGmail: profile.userGmail ?? "",
      userPassword: String(profile.userPassword ?? ""),
      userPassword2: String(profile.userPassword2 ?? ""),
    });
  }, [user, reset]);

  return (
    <ErrorBoundary>
      {isLoadingUpdateProfile && <Loading />}
      <Header profileId={profile?.userId} />
      <FormProvider {...methods}>
        {isLoading && <Loading />}
        {isError && <ErrorInTakeInfo />}
        {!user && !isLoading && <ErrorInTakeInfo />}
        {user && !isLoading && (
          <div className="flex justify-center flex-col gap-3 max-w-120 mx-auto my-5 shadow-md p-10">
            <ButtonBase
              component="label"
              role={undefined}
              tabIndex={-1} // prevent label from tab focus
              aria-label="Avatar image"
              sx={{
                borderRadius: "40px",
                "&:has(:focus-visible)": {
                  outline: "2px solid",
                  outlineOffset: "2px",
                },
              }}
            >
              <Avatar alt="Upload new avatar" src={""} />
              <input
                type="file"
                accept="image/*"
                style={{
                  border: 0,
                  clip: "rect(0 0 0 0)",
                  height: "1px",
                  margin: "-1px",
                  overflow: "hidden",
                  padding: 0,
                  position: "absolute",
                  whiteSpace: "nowrap",
                  width: "1px",
                }}
                onChange={() => {}}
              />
            </ButtonBase>
            <div className="flex items-center justify-between p-2 rounded-md transition hover:bg-gray-100">
              <div>اسم شما : </div>
              {editField !== "name" ? (
                <div onClick={() => setEditField("name")}>
                  {user[0]?.userName ?? "بدون اسم"}
                </div>
              ) : (
                <FormElement
                  type="text"
                  label="اسم شما"
                  name="userName"
                  fieldKey="userName"
                  formClass="max-w-[200px]"
                />
              )}
            </div>
            <div className="flex items-center justify-between p-2 rounded-md transition hover:bg-gray-100">
              <div>ایمیل شما : </div>
              {editField !== "gmail" ? (
                <div onClick={() => setEditField("gmail")}>
                  {user[0]?.userGmail ?? "بدون ایمیل"}
                </div>
              ) : (
                <FormElement
                  type="text"
                  label="ایمیل شما"
                  name="userGmail"
                  fieldKey="userGmail"
                  formClass="max-w-[200px]"
                />
              )}
            </div>
            <div className="flex items-center justify-between p-2 rounded-md transition hover:bg-gray-100">
              <div>شناسه شما : </div>
              <div>{user[0]?.userId ?? "بدون شناسه"}</div>
            </div>
            <div className="flex items-center justify-between p-2 rounded-md transition hover:bg-gray-100">
              <div>رمز شما : </div>
              {editField !== "password" ? (
                <div onClick={() => setEditField("password")}>
                  {user[0]?.userPassword ?? "بدون رمز"}
                </div>
              ) : (
                <FormElement
                  type="text"
                  label="رمز شما"
                  name="userPassword"
                  fieldKey="userPassword"
                  formClass="max-w-[200px]"
                />
              )}
            </div>
            <div className="flex items-center justify-between p-2 rounded-md transition hover:bg-gray-100">
              <div>رمز دوم شما : </div>
              {editField !== "password2" ? (
                <div onClick={() => setEditField("password2")}>
                  {user[0]?.userPassword2 ?? "بدون رمز دوم"}
                </div>
              ) : (
                <FormElement
                  type="text"
                  label="رمز دوم شما"
                  name="userPassword2"
                  fieldKey="userPassword2"
                  formClass="max-w-[200px]"
                />
              )}
            </div>
            <Button color="secondary" onClick={handleSubmit(submitEditProfile)}>
              ذخیره تغییرات
            </Button>
          </div>
        )}
      </FormProvider>
    </ErrorBoundary>
  );
};

export default ProfilePage;
