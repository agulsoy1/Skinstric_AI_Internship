import TextInputPage from "@/app/components/TextInputPage";

const NamePage = () => {
  return (
    <TextInputPage
      label="name"
      placeholder="Introduce Yourself"
      nextRoute="/introduction/location"
      backOption="/"
    />
  );
};

export default NamePage;