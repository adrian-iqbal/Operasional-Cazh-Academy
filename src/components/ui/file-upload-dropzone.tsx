"use client";

import { useState } from "react";
import {
  FileUploader,
  FileUploaderContent,
  FileUploaderItem,
  FileInput,
} from "@/components/ui/extension/file-upload";
import { Paperclip } from "lucide-react";
import { DropzoneOptions } from "react-dropzone";
import { toast } from "@/hooks";

const uploadFile = async (file: File, folder: string) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const response = await fetch(`/api/upload`, {
      method: "POST",
      body: formData,
    });

    const { data } = await response.json();

    return data;
  } catch (error: unknown) {
    toast({
      description: (error as Error).message,
      variant: "destructive",
    });
  }
};

interface FileUploadDropzoneProps {
  onUploadedFile: (urls: string[]) => void;
  folder: string;
  dropzoneOptions?: DropzoneOptions;
}

const FileSvgDraw = () => {
  return (
    <>
      <svg
        className="w-8 h-8 mb-3 text-gray-500 dark:text-gray-400"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 20 16"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
        />
      </svg>
      <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">
        <span className="font-semibold">Click to upload</span>
        &nbsp; or drag and drop
      </p>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        SVG, PNG, JPG or GIF
      </p>
    </>
  );
};

const FileUploadDropzone = ({
  onUploadedFile,
  dropzoneOptions,
}: FileUploadDropzoneProps) => {
  const [files, setFiles] = useState<File[] | null>(null);

  const dropZoneConfig = dropzoneOptions ?? {
    maxFiles: 5,
    maxSize: 1024 * 1024 * 4,
    multiple: true,
  };

  const handleFileChange = async (newFiles: File[] | null) => {
    setFiles(newFiles);
    if (newFiles) {
      const files = await Promise.all(
        newFiles.map((file) => uploadFile(file, "partner"))
      );

      onUploadedFile(files.map((file) => file.url));

      toast({
        description: "File uploaded successfully",
      });
    }
  };

  return (
    <FileUploader
      value={files}
      onValueChange={handleFileChange}
      dropzoneOptions={dropZoneConfig}
      className="relative bg-background rounded-lg p-2"
    >
      <FileInput className="outline-dashed outline-1 dark:outline-white">
        <div className="flex items-center justify-center flex-col pt-3 pb-4 w-full ">
          <FileSvgDraw />
        </div>
      </FileInput>
      <FileUploaderContent>
        {files &&
          files.length > 0 &&
          files.map((file, i) => (
            <FileUploaderItem key={i} index={i}>
              <Paperclip className="h-4 w-4 stroke-current" />
              <span>{file.name}</span>
            </FileUploaderItem>
          ))}
      </FileUploaderContent>
    </FileUploader>
  );
};

export default FileUploadDropzone;
