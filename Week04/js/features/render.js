export const generateReport = items => {
  const total = items.length;

  const totalSalary = items.reduce((acc, item) => acc + item.salary, 0);

  return {
    total,
    totalSalary
  };
};