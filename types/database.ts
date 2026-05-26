export type Post = {
  id: string;
  slug: string;
  title: string;
  content: string;
  category: string | null;
  car_model: string | null;
  maker: string | null;
  image_url: string | null;
  seo_description: string | null;
  created_at: string;
};

export type PostInsert = {
  slug: string;
  title: string;
  content: string;
  category?: string | null;
  car_model?: string | null;
  maker?: string | null;
  image_url?: string | null;
  seo_description?: string | null;
  id?: string;
  created_at?: string;
};

export type UserRequest = {
  id: string;
  message: string;
  created_at: string;
  handled_at: string | null;
};

export type UserRequestInsert = {
  message: string;
  id?: string;
  created_at?: string;
  handled_at?: string | null;
};

export type Product = {
  id: string;
  title: string;
  product_url: string;
  image_url: string | null;
  car_slug: string | null;
  brand_slug: string | null;
  category_slug: string | null;
  created_at: string;
};

export type ProductInsert = {
  title: string;
  product_url: string;
  image_url?: string | null;
  car_slug?: string | null;
  brand_slug?: string | null;
  category_slug?: string | null;
  id?: string;
  created_at?: string;
};

export type Database = {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: ProductInsert;
        Update: Partial<ProductInsert>;
        Relationships: [];
      };
      posts: {
        Row: Post;
        Insert: PostInsert;
        Update: Partial<PostInsert>;
        Relationships: [];
      };
      user_requests: {
        Row: UserRequest;
        Insert: UserRequestInsert;
        Update: Partial<UserRequestInsert>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
