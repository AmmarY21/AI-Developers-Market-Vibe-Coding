import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export const ProductCard = ({ id, title, description, price, category, image }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden hover-lift group">
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
          {category}
        </Badge>
      </div>

      <CardHeader>
        <CardTitle className="line-clamp-1">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="text-3xl font-bold gradient-primary bg-clip-text text-transparent">
          ${price}
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Button className="flex-1" size="sm">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
        <Button variant="outline" size="sm" asChild>
          <Link to={`/product/${id}`}>
            <ExternalLink className="mr-2 h-4 w-4" />
            Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
