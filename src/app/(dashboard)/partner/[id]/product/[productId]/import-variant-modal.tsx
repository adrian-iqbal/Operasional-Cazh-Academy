import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import FileUploadDropzone from "@/components/ui/file-upload-dropzone";
import { useCurrentParams } from "@/hooks";
import { useState } from "react";
import Link from "next/link";
import useActions from "./actions";

interface ImportVariantModalProps {
  partnerId: string;
  productId: string;
  storeId: string;
}

const ImportVariantModal = ({
  partnerId,
  productId,
  storeId,
}: ImportVariantModalProps) => {
  const { currentParams, replace } = useCurrentParams();
  const [urls, setUrls] = useState<string[]>([]);
  const { importPartnerProductVariantAction } = useActions();

  return (
    <AlertDialog open={currentParams.has("isImportVariant")}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Import Variant</AlertDialogTitle>
          <AlertDialogDescription>
            Please upload excel file to import data
          </AlertDialogDescription>
        </AlertDialogHeader>

        <FileUploadDropzone onUploadedFile={setUrls} folder="partner" />

        <div className="flex items-center justify-center">
          <Link
            href={
              "https://cazh-cdn.sgp1.digitaloceanspaces.com/template_import_variant_products.xls"
            }
            download={true}
          >
            <p className="text-text-link hover:underline">
              Download Template Import Product Variant
            </p>
          </Link>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel
            onClick={() => {
              currentParams.delete("isImportVariant");
              replace();
            }}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={urls.length <= 0}
            onClick={() => {
              importPartnerProductVariantAction(
                urls,
                partnerId,
                productId,
                storeId
              );
              currentParams.delete("isImportVariant");
              replace();
            }}
          >
            Import
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ImportVariantModal;
