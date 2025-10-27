import { GoogleGenAI, Type, Modality } from "@google/genai";
import { AdScript, SubtitleAnalysisResult, FoundProduct } from '../types';

// Helper to convert image URL to base64
export const urlToBase64 = async (url: string): Promise<string> => {
  // Use a proxy to avoid CORS issues in the browser
  const response = await fetch(`https://cors-anywhere.herokuapp.com/${url}`);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      // remove the data URL prefix
      resolve(base64data.split(',')[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};


// Renamed from generateAdCreatives
export const generateAdScripts = async (productUrl: string, reviews: string[]): Promise<AdScript[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const prompt = `
      Bạn là một chuyên gia viết kịch bản quảng cáo TikTok chuyên về các sản phẩm affiliate của Shopee.
      Một người dùng đã cung cấp URL sản phẩm Shopee này: ${productUrl}
      Đây là một vài đánh giá hàng đầu từ khách hàng:
      - "${reviews[0]}"
      - "${reviews[1]}"
      - "${reviews[2]}"

      Nhiệm vụ của bạn là tạo ra 3 kịch bản quảng cáo video riêng biệt, ngắn gọn (dưới 60 từ mỗi kịch bản), và hấp dẫn, phù hợp cho một video TikTok 15 giây.
      Mỗi kịch bản phải thu hút và tận dụng thông tin từ đánh giá của khách hàng để có tính thuyết phục cao.
      
      Với mỗi kịch bản, hãy cung cấp một "hook" (mồi câu), "main" (nội dung chính), và một "cta" (lời kêu gọi hành động).

      Trả về phản hồi dưới dạng một mảng JSON hợp lệ chứa các đối tượng, theo schema đã chỉ định.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              hook: {
                type: Type.STRING,
                description: "Một câu mở đầu ngắn, thu hút sự chú ý (1-3 giây)."
              },
              main: {
                type: Type.STRING,
                description: "Nội dung chính trình bày lợi ích, sử dụng từ khóa từ review."
              },
              cta: {
                type: Type.STRING,
                description: "Lời kêu gọi hành động rõ ràng, ví dụ: 'Xem ngay giỏ hàng màu vàng!'"
              }
            },
            required: ["hook", "main", "cta"],
          }
        }
      }
    });

    const jsonText = response.text;
    const scripts = JSON.parse(jsonText);

    // Add a unique ID to each script
    return scripts.map((script: Omit<AdScript, 'id'>, index: number) => ({
      ...script,
      id: `script-${Date.now()}-${index}`,
    }));

  } catch (error) {
    console.error("Error generating ad scripts:", error);
    return [
      {
        id: 'error-1',
        hook: "Tạo Thất Bại",
        main: "Đã có lỗi khi kết nối với dịch vụ AI. Vui lòng kiểm tra API key và thử lại.",
        cta: "Vui lòng thử lại sau."
      }
    ];
  }
};


export const generateVoiceOver = async (text: string, voiceName: 'Kore' | 'Puck' | 'Charon' | 'Zephyr' | 'Fenrir'): Promise<string | null> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-preview-tts",
            contents: [{ parts: [{ text: `Say this with a clear, engaging tone for a TikTok ad: ${text}` }] }],
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: voiceName },
                    },
                },
            },
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        return base64Audio || null;

    } catch (error) {
        console.error("Error generating voice over:", error);
        throw error;
    }
}

export const generateVideo = async (prompt: string, imageAsBase64: string): Promise<string | null> => {
    try {
        // Create a new instance right before the call to ensure the latest API key is used.
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        let operation = await ai.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            prompt: prompt,
            image: {
                imageBytes: imageAsBase64,
                mimeType: 'image/jpeg',
            },
            config: {
                numberOfVideos: 1,
                resolution: '720p',
                aspectRatio: '9:16' // TikTok aspect ratio
            }
        });

        // Polling logic
        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000));
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        return downloadLink || null;

    } catch (error) {
        console.error("Error generating video:", error);
        throw error;
    }
};

export const analyzeSubtitles = async (scriptText: string): Promise<SubtitleAnalysisResult | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const prompt = `
      Bạn là một chuyên gia quảng cáo TikTok với nhiều năm kinh nghiệm tối ưu hóa kịch bản video để đạt được tỷ lệ chuyển đổi cao nhất.
      Nhiệm vụ của bạn là phân tích kịch bản quảng cáo/phụ đề sau đây:
      ---
      "${scriptText}"
      ---
      Hãy cung cấp một phân tích chi tiết và đưa ra các đề xuất cụ thể để cải thiện.
      Hãy đánh giá kịch bản dựa trên 3 tiêu chí chính: "Mồi câu" (Hook), "Độ rõ ràng" (Clarity), và "Kêu gọi hành động" (CTA), mỗi tiêu chí trên thang điểm 10.
      Sau đó, cung cấp điểm tổng thể trên thang 100.
      
      Cung cấp các điểm mạnh chính của kịch bản hiện tại.
      Cung cấp một danh sách các đề xuất cụ thể, có thể hành động để cải thiện kịch bản.
      Cuối cùng, viết lại một phiên bản kịch bản đã được tối ưu hóa.

      Trả về kết quả dưới dạng một đối tượng JSON hợp lệ theo schema đã chỉ định.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.INTEGER, description: "Điểm tổng thể từ 0-100." },
            hookScore: { type: Type.INTEGER, description: "Điểm cho Mồi câu từ 0-10." },
            clarityScore: { type: Type.INTEGER, description: "Điểm cho Độ rõ ràng từ 0-10." },
            ctaScore: { type: Type.INTEGER, description: "Điểm cho Kêu gọi hành động từ 0-10." },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Danh sách các điểm mạnh của kịch bản."
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Danh sách các đề xuất để cải thiện."
            },
            revisedScript: { type: Type.STRING, description: "Phiên bản kịch bản đã được viết lại và tối ưu hóa." }
          },
          required: ["overallScore", "hookScore", "clarityScore", "ctaScore", "strengths", "suggestions", "revisedScript"]
        }
      }
    });

    const jsonText = response.text;
    return JSON.parse(jsonText) as SubtitleAnalysisResult;

  } catch (error) {
    console.error("Error analyzing subtitles:", error);
    throw new Error("Không thể phân tích phụ đề. Vui lòng thử lại.");
  }
};

export const findBestSellingProduct = async (productCategory: string): Promise<FoundProduct | null> => {
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
        const prompt = `
            Bạn là một chuyên gia nghiên cứu thị trường cho affiliate marketing trên sàn Shopee Việt Nam.
            Nhiệm vụ của bạn là tìm một sản phẩm cụ thể, đang bán chạy và có tiềm năng viral cao trong danh mục "${productCategory}".
            
            Hãy cung cấp:
            1.  Một tên sản phẩm cụ thể, hấp dẫn.
            2.  Một URL Shopee giả lập cho sản phẩm đó.
            3.  3 điểm bán hàng (selling points) chính, nên được viết như thể chúng là những đánh giá tích cực từ khách hàng.

            Trả về kết quả dưới dạng một đối tượng JSON hợp lệ theo schema đã chỉ định.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        productName: { type: Type.STRING, description: "Tên sản phẩm cụ thể, ví dụ: 'Máy hút bụi cầm tay không dây Redroad V17'." },
                        shopeeUrl: { type: Type.STRING, description: "Một URL Shopee.vn giả lập, ví dụ: 'shopee.vn/may-hut-bui-redroad-v17-chinh-hang'." },
                        sellingPoints: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "Ba đánh giá của khách hàng nêu bật các tính năng tốt nhất."
                        }
                    },
                    required: ["productName", "shopeeUrl", "sellingPoints"]
                }
            }
        });
        
        const jsonText = response.text;
        return JSON.parse(jsonText) as FoundProduct;

    } catch (error) {
        console.error("Error finding best-selling product:", error);
        return null;
    }
};