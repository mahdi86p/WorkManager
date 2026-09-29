import { useEffect, useState } from "react";
import {
  Autocomplete,
  TextField,
  CircularProgress
} from "@mui/material";

// types
type User = {
  userName: string;
};

type AutocompleteProps = {
  onUserSelect : any;
}

function AsyncAutoComplete({ onUserSelect } : AutocompleteProps){
  // managment state
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // useEffect
  useEffect(() => {
    // if dropdown close || data load before ? dont fetch again and return
    if (!open || options.length > 0) {
      return;
    }

    // for abort(cancel) fetch request
    const controller = new AbortController();
    let active = true;

    setLoading(true);

    // fetchUsers
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "http://localhost:3001/profiles",
          {
            signal: controller.signal,
            // mean this request can abort using controller.abort()
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
          // if status not 200 so throw an error
        }

        const data: User[] = await response.json();

        console.log("data : ", data)

        if (active) {
          setOptions(data.map((user) => user.userName));
        }
        // if component active set option with data.map
      } catch (error) {
        if (
          error instanceof DOMException &&
          error.name === "AbortError"
        ) {
          return;
        }
        // if error name is AbortError This means the request was intentionally canceled
        // intentionally = عمدا

        console.error(error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => {
      active = false;
      controller.abort();
    };
  }, [open, options.length]);

  return (
    <Autocomplete
      open={open}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      options={options}
      loading={loading}
      loadingText="در حال بارگذاری..."
      onChange={(event, value) => {
        if (!value)
          return
        onUserSelect(value)
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="جستجوی کاربر"
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps?.input,
              endAdornment: (
                <>
                  {loading && (
                    <CircularProgress
                      color="inherit"
                      size={20}
                    />
                  )}

                  {
                    params.slotProps?.input
                      ?.endAdornment
                  }
                </>
              ),
            },
          }}
          sx={{
            width: 300,
            margin: "10px auto",
          }}
        />
      )}
    />
  );
}

export default AsyncAutoComplete;