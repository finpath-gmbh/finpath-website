import { teamPhotos } from "./images";
import type { TeamMember } from "./types";

export const team: TeamMember[] = [
  { name: "Fynn Wünsch", role: "CEO & Gründer", image: teamPhotos.fynn, text: "Über sechs Jahre in der Finanzbranche. Hat den digitalen Beratungsansatz entwickelt und macht ihn jetzt massenfähig." },
  { name: "Noah Specker", role: "Managing Partner", image: teamPhotos.noah, text: "Beratung, Online-Auftritt und Marketing – mit viel Durchhaltewille und Empathie." },
  { name: "Mevan Akdogan", role: "Managing Partner", image: teamPhotos.mevan, text: "Beratung und Finanzen. Offen, anpassungsfähig und bereit für jede Herausforderung." },
  { name: "Ruth Ian Martin", role: "Innendienst", image: teamPhotos.ruth, text: "Kündigungen, Policen, Einzahlungen und Admin – damit die Beratung im Zentrum bleibt." },
  { name: "Afraz Kazmi", role: "IT & Entwicklung", image: teamPhotos.afraz, text: "Seit über drei Jahren Vollzeit-Entwickler von Finly und unseren Systemen." },
];

export const experts: TeamMember[] = [
  { name: "Daniel Imhof", role: "Treuhand", image: teamPhotos.daniel, text: "Buchhaltung, Firmenkunden und Unternehmensberatung." },
  { name: "Pavel Matousek", role: "Steuern", image: teamPhotos.pavel, text: "Private Steuererklärungen und komplexe Steuerfälle." },
  { name: "Marc Fois", role: "Finanzplanung", image: teamPhotos.marc, text: "Pensionsplanung und Spezialfälle als Finanzplaner." },
];
