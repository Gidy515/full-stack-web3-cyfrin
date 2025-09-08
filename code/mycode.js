console.log("Heyo");
// Function to calculate the square of a number
function square(num) {
  return num * num;
}

// Example usage
console.log(square(5)); // Output: 25
console.log(square(12)); // Output: 144

async function main() {
  console.log("Hello, World!");
  let variable = 5;
  console.log(variable);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
