'use client';

import { useState } from 'react';

export default function Home() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const platforms = [
    { name: 'Instagram', icon: '📷' },
    { name: 'TikTok', icon: '🎵' },
    { name: 'Twitter/X', icon: '🐦' },
    { name: 'Facebook', icon: '👥' },
    { name: 'YouTube', icon: '▶️' },
  ];

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'حدث خطأ أثناء معالجة الرابط');
      }

      setResult(data);
    } catch (err: any) {
      setError(err.message || 'حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            تحميل من مواقع التواصل الاجتماعي
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            حمّل الفيديوهات والصور من منصاتك المفضلة بسهولة
          </p>
        </div>

        {/* Supported Platforms */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800 dark:text-white">
              المنصات المدعومة
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {platforms.map((platform) => (
                <div
                  key={platform.name}
                  className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-gray-700 dark:to-gray-600 rounded-xl hover:scale-105 transition-transform duration-200"
                >
                  <span className="text-4xl mb-2">{platform.icon}</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                    {platform.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Download Form */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
            <form onSubmit={handleDownload} className="space-y-6">
              <div>
                <label
                  htmlFor="url"
                  className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-3 text-right"
                >
                  الصق رابط الفيديو أو الصورة هنا
                </label>
                <input
                  type="url"
                  id="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.instagram.com/p/..."
                  className="w-full px-6 py-4 text-lg border-2 border-gray-300 dark:border-gray-600 rounded-xl focus:ring-4 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
                  required
                  dir="ltr"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !url}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg
                      className="animate-spin h-6 w-6"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    جاري المعالجة...
                  </span>
                ) : (
                  '🚀 تحميل الآن'
                )}
              </button>
            </form>

            {/* Error Message */}
            {error && (
              <div className="mt-6 p-4 bg-red-100 dark:bg-red-900 border-r-4 border-red-500 rounded-lg">
                <p className="text-red-700 dark:text-red-200 text-right font-medium">
                  ⚠️ {error}
                </p>
              </div>
            )}

            {/* Success Result */}
            {result && (
              <div className="mt-6 p-6 bg-green-100 dark:bg-green-900 border-r-4 border-green-500 rounded-lg">
                <h3 className="text-xl font-bold text-green-800 dark:text-green-200 mb-4 text-right">
                  ✅ تم بنجاح!
                </h3>
                <div className="space-y-3 text-right">
                  {result.title && (
                    <p className="text-gray-700 dark:text-gray-200">
                      <span className="font-semibold">العنوان:</span> {result.title}
                    </p>
                  )}
                  {result.thumbnail && (
                    <div className="mt-4">
                      <img
                        src={result.thumbnail}
                        alt="Preview"
                        className="w-full rounded-lg shadow-md"
                      />
                    </div>
                  )}
                  {result.downloadUrl && (
                    <a
                      href={result.downloadUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      📥 تحميل الملف
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions */}
        <div className="max-w-3xl mx-auto mt-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800 dark:text-white">
              كيفية الاستخدام
            </h2>
            <div className="space-y-4 text-right">
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </span>
                <p className="text-gray-700 dark:text-gray-300 pt-1">
                  انسخ رابط الفيديو أو الصورة من المنصة المطلوبة
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </span>
                <p className="text-gray-700 dark:text-gray-300 pt-1">
                  الصق الرابط في الحقل أعلاه
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </span>
                <p className="text-gray-700 dark:text-gray-300 pt-1">
                  اضغط على زر "تحميل الآن" وانتظر المعالجة
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </span>
                <p className="text-gray-700 dark:text-gray-300 pt-1">
                  احفظ الملف على جهازك
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            جميع الحقوق محفوظة © 2025 | تحميل من مواقع التواصل الاجتماعي
          </p>
        </div>
      </div>
    </div>
  );
}
