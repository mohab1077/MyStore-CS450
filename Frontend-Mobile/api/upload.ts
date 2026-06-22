import * as ImagePicker from "expo-image-picker";

export async function uploadImagesToBackend(
  files: ImagePicker.ImagePickerAsset[],
  apiUrl: string = process.env.EXPO_PUBLIC_API_URL || ""
): Promise<string[]> {
  const form = new FormData();

  files.forEach((file, index) => {
    form.append("images", {
      uri: file.uri,
      name: file.fileName || `image-${index}.jpg`,
      type: file.mimeType || "image/jpeg",
    } as any);
  });

  const res = await fetch(`${apiUrl}/upload/images`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Upload failed: ${res.status} ${text}`);
  }

  const data = await res.json();

  return data.urls as string[];
}