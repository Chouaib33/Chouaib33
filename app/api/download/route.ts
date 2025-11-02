import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'الرجاء إدخال رابط صحيح' },
        { status: 400 }
      );
    }

    // Validate URL format
    let parsedUrl;
    try {
      parsedUrl = new URL(url);
    } catch {
      return NextResponse.json(
        { error: 'الرابط غير صحيح. الرجاء التحقق من الرابط والمحاولة مرة أخرى' },
        { status: 400 }
      );
    }

    // Detect platform
    const hostname = parsedUrl.hostname.toLowerCase();
    let platform = 'unknown';

    if (hostname.includes('instagram.com')) {
      platform = 'instagram';
    } else if (hostname.includes('tiktok.com')) {
      platform = 'tiktok';
    } else if (hostname.includes('twitter.com') || hostname.includes('x.com')) {
      platform = 'twitter';
    } else if (hostname.includes('facebook.com') || hostname.includes('fb.com')) {
      platform = 'facebook';
    } else if (hostname.includes('youtube.com') || hostname.includes('youtu.be')) {
      platform = 'youtube';
    }

    if (platform === 'unknown') {
      return NextResponse.json(
        { error: 'المنصة غير مدعومة. الرجاء استخدام رابط من Instagram أو TikTok أو Twitter أو Facebook أو YouTube' },
        { status: 400 }
      );
    }

    // In a real implementation, you would use APIs or libraries to fetch the actual content
    // For demonstration purposes, we'll return mock data
    // You would typically use services like:
    // - yt-dlp for YouTube
    // - Instagram API or third-party services
    // - TikTok API or scraping services
    // - Twitter API
    // - Facebook API

    // Mock response for demonstration
    const mockResponse = {
      success: true,
      platform,
      title: `محتوى من ${getPlatformName(platform)}`,
      thumbnail: 'https://via.placeholder.com/640x360.png?text=' + encodeURIComponent('معاينة الفيديو'),
      downloadUrl: url, // In real implementation, this would be the actual download URL
      message: 'ملاحظة: هذا مثال توضيحي. في التطبيق الحقيقي، سيتم استخدام APIs متخصصة لجلب المحتوى الفعلي.',
    };

    return NextResponse.json(mockResponse);
  } catch (error: any) {
    console.error('Error processing download:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء معالجة الطلب. الرجاء المحاولة مرة أخرى' },
      { status: 500 }
    );
  }
}

function getPlatformName(platform: string): string {
  const names: Record<string, string> = {
    instagram: 'Instagram',
    tiktok: 'TikTok',
    twitter: 'Twitter/X',
    facebook: 'Facebook',
    youtube: 'YouTube',
  };
  return names[platform] || platform;
}
