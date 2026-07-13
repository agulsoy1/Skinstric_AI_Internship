import TextInputPage from "@/app/components/TextInputPage";

const LocationPage = () => {
  return (
    <TextInputPage
      label="location"
      placeholder="Enter your city"
      nextRoute="/introduction/summary"
      backOption="/introduction/name"
    />
  );
};

export default LocationPage;