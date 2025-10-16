import { fetchPodcasts } from "@/app/page";
import { Header } from "@/components/Header";
import { Episode } from "@/lib/types";
import { notFound } from "next/navigation";
import React from 'react';

interface EpisodePageProps {
  params: { id: string };
}

export default async function EpisodePage({ params }: EpisodePageProps) {
  const episodes = await fetchPodcasts();
  
  // Try to find episode by _id first, then by slugified title
  const episode = episodes.find(ep => 
    ep._id === params.id || 
    ep.title.toLowerCase().replace(/\s+/g, '-') === params.id
  );
  
  if (!episode) {
    notFound();
  }

  return (
    <div>
      <Header />
      <div className="max-w-3xl mx-auto py-10 px-6">
        <img
          src={episode.imageUrl}
          alt={episode.title}
          className="rounded-xl mb-6 w-full h-64 object-cover"
        />
        <h1 className="text-3xl font-bold mb-2">{episode.title}</h1>
        <p className="text-gray-600 mb-4">Hosted by: {episode.host}</p>
        <p className="text-gray-700 leading-relaxed mb-6">{episode.description}</p>

        <audio controls className="mt-6 w-full">
          <source src={episode.audioUrl} type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      </div>
    </div>
  );
}
