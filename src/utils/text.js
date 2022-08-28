export function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function setDocumentTitle(string) {
  document.title = `${string} | ${process.env.REACT_APP_APP_NAME}`;
}
