import { z } from 'zod';

export const personalSchema = z.object({
  prenom: z.string().min(2, "Le prénom est requis"),
  nom: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  telephone: z.string().min(10, "Numéro de téléphone invalide"),
  localisation: z.string().min(2, "La ville/pays est requise"),
  poste: z.string().min(2, "Le poste recherché est requis"),
  resume: z.string().min(50, "Le résumé doit contenir au moins 50 caractères").max(500, "Le résumé est trop long"),
});

export const experienceSchema = z.object({
  experiences: z.array(z.object({
    entreprise: z.string().min(2, "L'entreprise est requise"),
    poste_experience: z.string().min(2, "Le poste est requis"),
    date_debut: z.string().min(1, "La date de début est requise"),
    date_fin: z.string().optional(),
    description_experience: z.string().min(10, "La description est requise"),
    current: z.boolean().optional(),
  })).min(1, "Ajoutez au moins une expérience"),
});

export const educationSchema = z.object({
  education: z.array(z.object({
    ecole: z.string().min(2, "L'école est requise"),
    diplome: z.string().min(2, "Le diplôme est requis"),
    annee_debut: z.string().length(4, "Année invalide (4 chiffres)"),
    annee_fin: z.string().length(4, "Année invalide (4 chiffres)"),
  })).min(1, "Ajoutez au moins une formation"),
});

export const skillsSchema = z.object({
  competences: z.array(z.string()).min(1, "Ajoutez au moins une compétence"),
});

export const languagesSchema = z.object({
  langues: z.array(z.object({
    langue: z.string().min(2, "La langue est requise"),
    niveau: z.enum(["Débutant", "Intermédiaire", "Avancé", "Courant", "Bilingue"]),
  })).min(1, "Ajoutez au moins une langue"),
});

export const projectsSchema = z.object({
  projets: z.array(z.object({
    titre: z.string().min(2, "Le titre est requis"),
    description: z.string().min(10, "La description est requise"),
    lien: z.string().url("URL invalide").optional().or(z.literal("")),
  })).optional(),
});
