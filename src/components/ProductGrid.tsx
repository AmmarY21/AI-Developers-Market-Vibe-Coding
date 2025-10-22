import { ProductCard } from "./ProductCard";

const products = [
  {
    id: "1",
    title: "Sentiment Analysis Model – Fine-Tuned DistilBERT",
    description: "State-of-the-art sentiment analysis model fine-tuned on diverse datasets for accurate emotion detection.",
    price: 39,
    category: "Model",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&q=80",
  },
  {
    id: "2",
    title: "Customer Support Dataset – English/Arabic Chats",
    description: "10,000+ real customer support conversations in English and Arabic, perfect for chatbot training.",
    price: 19,
    category: "Dataset",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80",
  },
  {
    id: "3",
    title: "DeepFake Detection Dataset (Celeb-DF Processed)",
    description: "Preprocessed Celeb-DF dataset with 5,000+ real and fake videos for deepfake detection training.",
    price: 49,
    category: "Dataset",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80",
  },
  {
    id: "4",
    title: "AI Portfolio Template – Responsive Design",
    description: "Beautiful, fully responsive portfolio template built for AI engineers and data scientists.",
    price: 15,
    category: "Template",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80",
  },
  {
    id: "5",
    title: "GPT-4 Prompt Engineering Masterclass",
    description: "500+ tested prompts and templates for GPT-4, Claude, and other LLMs to maximize output quality.",
    price: 29,
    category: "Template",
    image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=500&q=80",
  },
  {
    id: "6",
    title: "Object Detection Model – YOLOv8 Custom Trained",
    description: "YOLOv8 model trained on custom datasets for real-time object detection with 95%+ accuracy.",
    price: 59,
    category: "Model",
    image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=500&q=80",
  },
];

export const ProductGrid = () => {
  return (
    <section id="products" className="py-24 bg-gradient-subtle">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Products</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our collection of premium AI tools, datasets, and templates
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};
