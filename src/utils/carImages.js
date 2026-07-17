// Automatically loads every photo in src/assets/images/cars/
// and maps it by filename (without extension) to match each car's `id`.
const modules = import.meta.glob("../assets/images/cars/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

export const carImages = {};
for (const path in modules) {
  const filename = path.split("/").pop().replace(/\.(jpg|jpeg|png|webp)$/, "");
  carImages[filename] = modules[path];
}