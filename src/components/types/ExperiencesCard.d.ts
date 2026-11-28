export default interface ExperiencesCardProps {
  date: string;
  type: string;
  title: string;
  points: string[];
  skills: string[];
  link: string;
  projectLinks?: { demo: string; github: string };
}
