import PGNUploadPanel from "../PGNUploadPanel";

export default function PGNUploadPanelExample() {
  return (
    <div className="p-8 max-w-3xl">
      <PGNUploadPanel
        onUpload={(files, options) => {
          console.log("Files to upload:", files);
          console.log("Upload options:", options);
        }}
      />
    </div>
  );
}
