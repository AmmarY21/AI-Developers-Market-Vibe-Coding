import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ShoppingCart, Download, Check } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const productDetails = {
  "1": {
    title: "Sentiment Analysis Model – Fine-Tuned DistilBERT",
    description: "State-of-the-art sentiment analysis model fine-tuned on diverse datasets for accurate emotion detection across multiple domains.",
    price: 39,
    category: "Model",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    features: [
      "Fine-tuned on 500K+ labeled examples",
      "Supports 5 emotion categories (positive, negative, neutral, mixed, unclear)",
      "97% accuracy on benchmark datasets",
      "Fast inference time (<50ms per text)",
      "Pre-trained on social media, reviews, and customer feedback",
      "Compatible with PyTorch and TensorFlow",
      "Includes training scripts and evaluation code",
      "Comprehensive documentation with usage examples",
    ],
    details: `This premium sentiment analysis model is based on DistilBERT and has been extensively fine-tuned on over 500,000 labeled examples from diverse sources including social media, product reviews, customer feedback, and news articles.

The model achieves 97% accuracy on standard benchmark datasets and provides granular emotion classification across 5 categories. It's optimized for production use with fast inference times and minimal memory footprint.

Perfect for: Customer feedback analysis, social media monitoring, review sentiment detection, chatbot emotion understanding, and content moderation systems.`,
    downloadIncludes: [
      "Pre-trained model weights (PyTorch & TensorFlow)",
      "Configuration files",
      "Training and fine-tuning scripts",
      "Evaluation metrics and benchmarks",
      "Sample datasets (10K examples)",
      "API integration examples",
      "Full documentation and tutorials",
    ],
  },
  "2": {
    title: "Customer Support Dataset – English/Arabic Chats",
    description: "10,000+ real customer support conversations in English and Arabic, perfect for chatbot training.",
    price: 19,
    category: "Dataset",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    features: [
      "10,000+ real support conversations",
      "Bilingual: English and Arabic",
      "Labeled intents and entities",
      "Multiple domains (e-commerce, tech support, banking)",
      "Includes customer satisfaction ratings",
      "Preprocessed and cleaned data",
      "CSV and JSON formats",
      "Anonymized for privacy compliance",
    ],
    details: `A comprehensive customer support dataset containing over 10,000 real conversations in both English and Arabic. Each conversation is fully annotated with intents, entities, and customer satisfaction scores.

The dataset covers multiple industries including e-commerce, technical support, banking, and telecommunications. All data has been carefully preprocessed, cleaned, and anonymized to ensure privacy compliance.

Ideal for: Training chatbots, building intent classification models, entity extraction systems, sentiment analysis, and customer service automation.`,
    downloadIncludes: [
      "10K+ labeled conversations (CSV/JSON)",
      "Intent and entity annotations",
      "Customer satisfaction scores",
      "Data preprocessing scripts",
      "Train/validation/test splits",
      "Data exploration notebooks",
      "Documentation and usage guide",
    ],
  },
  "3": {
    title: "DeepFake Detection Dataset (Celeb-DF Processed)",
    description: "Preprocessed Celeb-DF dataset with 5,000+ real and fake videos for deepfake detection training.",
    price: 49,
    category: "Dataset",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    features: [
      "5,000+ high-quality videos (real + fake)",
      "Pre-extracted frames and features",
      "Multiple deepfake generation methods",
      "Balanced dataset with metadata",
      "Face detection coordinates included",
      "Video quality metrics",
      "Ready for training CNNs and transformers",
      "Extensive documentation",
    ],
    details: `A professionally preprocessed version of the Celeb-DF dataset, optimized for deepfake detection research and model training. Contains over 5,000 videos with both real and synthesized content using state-of-the-art generation methods.

Each video comes with pre-extracted frames, face detection coordinates, and comprehensive metadata. The dataset is perfectly balanced and includes videos generated using multiple deepfake techniques.

Perfect for: Deepfake detection research, media forensics, fake video classification, and training detection models.`,
    downloadIncludes: [
      "5K+ labeled videos (real/fake)",
      "Pre-extracted frames (JPG)",
      "Face detection coordinates",
      "Video metadata and statistics",
      "Feature extraction scripts",
      "Baseline detection models",
      "Training pipelines (PyTorch)",
      "Research paper references",
    ],
  },
  "4": {
    title: "AI Portfolio Template – Responsive Design",
    description: "Beautiful, fully responsive portfolio template built for AI engineers and data scientists.",
    price: 15,
    category: "Template",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    features: [
      "Fully responsive modern design",
      "Built with React and Tailwind CSS",
      "Project showcase sections",
      "Skills and technologies display",
      "Blog integration ready",
      "Dark mode support",
      "Performance optimized",
      "Easy to customize",
    ],
    details: `A stunning, modern portfolio template specifically designed for AI engineers, data scientists, and ML practitioners. Built with the latest web technologies including React, TypeScript, and Tailwind CSS.

The template features beautiful project showcases, skills sections, blog integration, and smooth animations. It's fully responsive and optimized for all devices with excellent performance scores.

Ideal for: Personal portfolios, project showcases, professional profiles, and landing pages for AI/ML professionals.`,
    downloadIncludes: [
      "Complete React/TypeScript source code",
      "Tailwind CSS styling",
      "10+ customizable sections",
      "Blog template with MDX support",
      "Contact form integration",
      "SEO optimization",
      "Deployment guides",
      "Comprehensive documentation",
    ],
  },
  "5": {
    title: "GPT-4 Prompt Engineering Masterclass",
    description: "500+ tested prompts and templates for GPT-4, Claude, and other LLMs to maximize output quality.",
    price: 29,
    category: "Template",
    image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=800&q=80",
    features: [
      "500+ tested prompt templates",
      "Covers GPT-4, Claude, and other LLMs",
      "Categorized by use case",
      "Real-world examples and results",
      "Prompt optimization techniques",
      "Best practices guide",
      "Regular updates with new prompts",
      "Commercial usage rights",
    ],
    details: `An extensive collection of over 500 carefully crafted and tested prompt templates designed to get the best results from GPT-4, Claude, and other large language models.

Each prompt is categorized by use case, includes real-world examples, and comes with best practices for optimization. Learn advanced prompt engineering techniques that professionals use.

Perfect for: Content creation, code generation, data analysis, creative writing, research assistance, and business automation.`,
    downloadIncludes: [
      "500+ prompt templates (organized by category)",
      "GPT-4 optimization guide",
      "Claude-specific prompts",
      "Use case examples with outputs",
      "Prompt engineering best practices",
      "A/B testing results",
      "Video tutorials",
      "Lifetime updates",
    ],
  },
  "6": {
    title: "Object Detection Model – YOLOv8 Custom Trained",
    description: "YOLOv8 model trained on custom datasets for real-time object detection with 95%+ accuracy.",
    price: 59,
    category: "Model",
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80",
    features: [
      "YOLOv8 architecture (latest version)",
      "95%+ mAP on validation set",
      "Real-time inference (<30ms)",
      "50+ object classes",
      "Trained on 100K+ images",
      "GPU and CPU optimized",
      "Multiple model sizes (nano to xlarge)",
      "ONNX export included",
    ],
    details: `A high-performance object detection model based on YOLOv8, trained on over 100,000 images across 50+ object classes. Achieves 95%+ mean Average Precision (mAP) with real-time inference speeds.

The model comes in multiple sizes to fit different deployment scenarios, from edge devices to cloud servers. Includes ONNX exports for easy integration with various platforms.

Perfect for: Autonomous vehicles, surveillance systems, retail analytics, robotics, industrial automation, and smart city applications.`,
    downloadIncludes: [
      "Pre-trained model weights (all sizes)",
      "ONNX exports for production",
      "Training configuration",
      "Inference scripts (Python)",
      "Evaluation metrics and benchmarks",
      "Custom dataset preparation guide",
      "Fine-tuning tutorials",
      "API integration examples",
    ],
  },
};

const relatedProducts = [
  { id: "2", title: "Customer Support Dataset", price: 19 },
  { id: "4", title: "AI Portfolio Template", price: 15 },
  { id: "5", title: "GPT-4 Prompt Engineering", price: 29 },
];

const ProductDetail = () => {
  const { id } = useParams();
  const product = id ? productDetails[id as keyof typeof productDetails] : null;

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link to="/">
            <Button variant="hero">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container px-4">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Product Image */}
            <div className="animate-fade-in">
              <div className="relative rounded-2xl overflow-hidden shadow-elegant aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  {product.category}
                </Badge>
              </div>
            </div>

            {/* Product Info */}
            <div className="animate-fade-in-up">
              <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{product.description}</p>

              <div className="text-5xl font-bold gradient-primary bg-clip-text text-transparent mb-8">
                ${product.price}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button variant="hero" size="lg" className="flex-1">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="lg">
                  <Download className="mr-2 h-5 w-5" />
                  Preview
                </Button>
              </div>

              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-2">
              <Card className="p-8">
                <h2 className="text-2xl font-bold mb-4">Product Details</h2>
                <div className="prose prose-lg max-w-none text-muted-foreground whitespace-pre-line">
                  {product.details}
                </div>
              </Card>
            </div>

            <div>
              <Card className="p-6">
                <h3 className="font-semibold text-lg mb-4">What's Included</h3>
                <ul className="space-y-3">
                  {product.downloadIncludes.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>

          {/* Related Products */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.filter(p => p.id !== id).map((related) => (
                <Link key={related.id} to={`/product/${related.id}`}>
                  <Card className="hover-lift p-6">
                    <h3 className="font-semibold mb-2">{related.title}</h3>
                    <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent">
                      ${related.price}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
