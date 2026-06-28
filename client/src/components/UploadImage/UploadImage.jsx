import React, { useState } from "react";
import { AiOutlineCloudUpload } from "react-icons/ai";
import { Button, Group, Text } from "@mantine/core";
import { Dropzone, IMAGE_MIME_TYPE } from "@mantine/dropzone";
import { supabase } from "../../utils/supabase";
import { toast } from "react-toastify";
import "./UploadImage.css";

const UploadImage = ({
  propertyDetails,
  setPropertyDetails,
  nextStep,
  prevStep,
}) => {
  const [imageURLs, setImageURLs] = useState(propertyDetails.images || []);
  const [uploading, setUploading] = useState(false);

  const handleNext = () => {
    setPropertyDetails((prev) => ({ ...prev, images: imageURLs }));
    nextStep();
  };

  const handleDrop = async (files) => {
    setUploading(true);
    const uploadedUrls = [];

    for (const file of files) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${Math.random()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from("real-estate-images")
        .upload(fileName, file);

      if (uploadError) {
        toast.error(`Error uploading ${file.name}: ${uploadError.message}`);
        continue;
      }

      const { data } = supabase.storage
        .from("real-estate-images")
        .getPublicUrl(fileName);

      if (data?.publicUrl) {
        uploadedUrls.push(data.publicUrl);
      }
    }

    setImageURLs((prev) => [...prev, ...uploadedUrls]);
    setUploading(false);
  };

  return (
    <div className="flexColCenter uploadWrapper" style={{ width: "100%", padding: "20px" }}>
      <Dropzone
        onDrop={handleDrop}
        accept={IMAGE_MIME_TYPE}
        multiple={true}
        loading={uploading}
        style={{ width: "100%", minHeight: "200px", display: "flex", justifyContent: "center", alignItems: "center" }}
      >
        <div style={{ pointerEvents: 'none', textAlign: 'center' }}>
          <AiOutlineCloudUpload size={50} color="grey" />
          <Text size="xl" inline>
            Drag images here or click to select files
          </Text>
          <Text size="sm" color="dimmed" inline mt={7}>
            Attach as many images as you like, they will be uploaded to your Supabase Bucket.
          </Text>
        </div>
      </Dropzone>
      
      {imageURLs.length > 0 && (
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center", marginTop: "20px" }}>
          {imageURLs.map((url, idx) => (
            <img key={idx} src={url} alt={`upload-${idx}`} style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "10px" }} />
          ))}
        </div>
      )}

      <Group position="center" mt={"xl"}>
        <Button variant="default" onClick={prevStep} disabled={uploading}>
          Back
        </Button>
        <Button onClick={handleNext} disabled={imageURLs.length === 0 || uploading}>
          Next
        </Button>
      </Group>
    </div>
  );
};

export default UploadImage;
