"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default function Home() {
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Buscar os dados da API
  const fetchPostData = async () => {
    setIsLoading(true);
    setError(null);
    setPost(null);

    try {
      // Se for usar uma url base como variável de ambiente:
      // Usar process.env.NOME_DA_VARIAVEL, ex:
      // const URL_BASE = process.env.NEXT_PUBLIC_BASE_URL; <--- Para usar em client-side
      // const URL_BASE = process.env.BASE_URL; <--- Para usar em server-side
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/5"
      );

      if (!response.ok) {
        throw new Error("Falha ao buscar os dados da API.");
      }

      const data: Post = await response.json();
      setPost(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">Projeto template em next</h1>
        <p className="text-muted-foreground">
          Clique para buscar dados de uma API externa.
        </p>
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <Button onClick={fetchPostData}>Buscar Dados da API</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resposta da API</DialogTitle>
            <DialogDescription>
              {isLoading && "Carregando..."}
              {error && `Erro: ${error}`}
            </DialogDescription>
          </DialogHeader>

          {post && (
            <div className="mt-4 space-y-2">
              <h3 className="font-bold text-lg">{post.title}</h3>
              <p className="text-sm text-muted-foreground">{post.body}</p>
            </div>
          )}

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Fechar
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
