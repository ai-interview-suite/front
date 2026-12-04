const dateTimeFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

export function formatDateTime(value: string) {
  return dateTimeFormatter.format(new Date(value));
}

/** "system_design" -> "system design" */
export function formatCategory(category: string) {
  return category.replaceAll("_", " ");
}
