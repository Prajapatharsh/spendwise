export function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(value || 0);
}

export function shortDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    month: "short",
    day: "2-digit"
  });
}

export function fullDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit"
  });
}
