export const websitePattern =
  /(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z0-9]{2,}(\.[a-zA-Z0-9]{2,})(\.[a-zA-Z0-9]{2,})?/;
export const emailPattern = /\S+@\S+\.\S+/g;
export const phonePattern = /^\+?[1-9]\d{1,14}$/;
export const numberPattern = /^[0-9]+$/g;
export const positiveNumberPattern = /^[0-9]\d*(\.\d+)?$/;
export const alphaNumericPattern = /^[a-zA-Z0-9]+$/g;
export const alphaPattern = /^[a-zA-Z]+$/g;
export const passwordPattern =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
export const datePattern = /^\d{4}-\d{2}-\d{2}$/g;
export const timePattern = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/g;
export const dateTimePattern =
  /^\d{4}-\d{2}-\d{2} ([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/g;
export const ipAddressPattern = /^([0-9]{1,3}\.){3}[0-9]{1,3}$/g;
export const hexColorPattern = /^#?([a-f0-9]{6}|[a-f0-9]{3})$/g;
export const hexPattern = /^#?([a-f0-9]{6}|[a-f0-9]{3})$/g;
export const slugPattern = /^[a-z0-9-]+$/g;

export const importDataApiPath = 'import-data/';
export const exportDataApiPath = 'export-data/';
