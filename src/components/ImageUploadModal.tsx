import { useState, useRef } from 'react';
import { Upload, X, FolderOpen } from 'lucide-react';

interface ImageUploadModalProps {
  onUpload: (files: { name: string; previewUrl: string; file: File }[]) => void;
  onClose: () => void;
}

export default function ImageUploadModal({ onUpload, onClose }: ImageUploadModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList: FileList) => {
    const files = Array.from(fileList);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));

    if (imageFiles.length === 0) {
      alert('Please select valid image files');
      return;
    }

    const uploadedImages: { name: string; previewUrl: string; file: File }[] = [];
    let processed = 0;

    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          uploadedImages.push({
            name: file.name,
            previewUrl: e.target.result as string,
            file
          });
          processed++;

          if (processed === imageFiles.length) {
            onUpload(uploadedImages);
            onClose();
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl border border-gray-800 max-w-xl w-full shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl text-white">Upload Images</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div
            className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
              dragActive
                ? 'border-violet-500 bg-violet-500/10'
                : 'border-gray-700 hover:border-gray-600'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleChange}
              className="hidden"
            />

            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/20 rounded-full flex items-center justify-center">
                <Upload className="text-violet-400" size={32} />
              </div>

              <div>
                <p className="text-white mb-2">
                  Drag and drop images here, or click to browse
                </p>
                <p className="text-gray-400 text-sm">
                  Supports: JPG, PNG, GIF, BMP, WebP, SVG and more
                </p>
              </div>

              <button
                onClick={onButtonClick}
                className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white rounded-lg transition-colors flex items-center gap-2"
              >
                <FolderOpen size={20} />
                Browse Files
              </button>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
            <p className="text-sm text-gray-400 mb-2">
              💡 <span className="text-white">Tips:</span>
            </p>
            <ul className="text-xs text-gray-400 space-y-1 ml-4">
              <li>• You can upload multiple images at once</li>
              <li>• All major image formats are supported</li>
              <li>• Images are processed locally in your browser</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
