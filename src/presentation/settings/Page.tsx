import SlideInEffect from "../../animations/slide-in/SlideInEffect";

export default function SettingsPage() {
  return (
    <SlideInEffect duration={0.5}>
      <div className="p-4">
        <h1 className="mb-4 text-2xl font-bold">Settings</h1>
        <p className="text-gray-600">
          Manage your application preferences here.
        </p>
      </div>
    </SlideInEffect>
  );
}
