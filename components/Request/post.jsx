import { Linking } from "react-native";

export let request_id = 0;
let listeners = [];

export const setRequestId = (val) => {
  request_id = val;
  listeners.forEach((l) => l(val));
};

export const getRequestId = () => request_id;
export const subscribeRequestId = (listener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};

export const RequestPost = async (message, updateId, confirm, context) => {
  try {
    const response = await fetch(
      process.env.EXPO_PUBLIC_FETCH_ADDRESS + "room",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_prompt: message,
          get_conversation: context,
          get_confirm: confirm,
        }),
      },
    );

    const reqData = await response.json();

    if (response.ok) {
      if (reqData.id !== undefined) updateId(reqData.id);
      // Check if the response status is OK (200-299)
      console.log(reqData); // Log the response data to the console
    } else {
      console.error(reqData); // Log the error response to the console
    }
  } catch (error) {
    // Catch any errors during the request
    console.error(error); // Log the error to the console
  }
};

export const ResponsePost = async (message, updateId, context) => {
  try {
    const response = await fetch(
      process.env.EXPO_PUBLIC_FETCH_ADDRESS + "response",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_prompt: message,
          get_conversation: context,
        }),
      },
    );

    const resData = await response.json();
    if (response.ok && resData.id !== undefined) updateId(resData.id);
    {
      /*setRequestId(resData.id);*/
    }

    if (response.ok) {
      // Check if the response status is OK (200-299)
      console.log(resData); // Log the response data to the console
    } else {
      console.error(resData); // Log the error response to the console
    }
  } catch (error) {
    // Catch any errors during the request
    console.error(error); // Log the error to the console
  }
};

// Opens the native iOS Messages composer with a prefilled SMS/iMessage draft.
// The user must review and tap Send; the app never sends silently.
export const openMessageComposer = async (phoneNumber, message) => {
  const url = `sms:${phoneNumber}&body=${encodeURIComponent(message)}`;
  const supported = await Linking.canOpenURL(url);

  if (!supported) {
    throw new Error("Messages is not available on this device.");
  }

  await Linking.openURL(url);
};

// Opens Apple Maps with a place or restaurant search.
export const openAppleMapsSearch = async (query) => {
  const url = `http://maps.apple.com/?q=${encodeURIComponent(query)}`;
  const supported = await Linking.canOpenURL(url);

  if (!supported) {
    throw new Error("Apple Maps is not available on this device.");
  }

  await Linking.openURL(url);
};

// Opens Apple Maps directions to a destination.
export const openAppleMapsDirections = async (destination) => {
  const url = `http://maps.apple.com/?daddr=${encodeURIComponent(destination)}`;
  const supported = await Linking.canOpenURL(url);

  if (!supported) {
    throw new Error("Apple Maps is not available on this device.");
  }

  await Linking.openURL(url);
};

export const createEvent = async (event) => {
  const response = await fetch(
    process.env.EXPO_PUBLIC_FETCH_ADDRESS + "events",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    },
  );

  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      data.detail || data.error || `Event creation failed (${response.status})`,
    );
  }
  return data;
};

export const updateEvent = async (eventId, event) => {
  const response = await fetch(
    process.env.EXPO_PUBLIC_FETCH_ADDRESS + `events/${eventId}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    },
  );

  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      data.detail || data.error || `Event update failed (${response.status})`,
    );
  }
  return data;
};

export const deleteEvent = async (eventId) => {
  const response = await fetch(
    process.env.EXPO_PUBLIC_FETCH_ADDRESS + `events/${eventId}`,
    { method: "DELETE" },
  );

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(
      data.detail || data.error || `Event deletion failed (${response.status})`,
    );
  }
};
