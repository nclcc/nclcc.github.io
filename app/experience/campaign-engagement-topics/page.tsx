import ExperienceLayout from "@/components/ExperienceLayout";

export const metadata = {
  title: "The topics that drive the most engagement in election campaigns · Nicolò Ciccarone",
  description:
    "A study in preparation on the topics that generate the most social-media engagement during political campaigns.",
};

export default function Page() {
  return (
    <ExperienceLayout
      sector="Political research"
      title="The topics that drive the most engagement in election campaigns"
      role="Study in preparation"
      period="2027"
      summary="I am designing a study of the topics that generate the most social-media engagement during political campaigns."
    >
      <h2>Study design</h2>
      <ul>
        <li><strong>Data collection:</strong> automated acquisition of posts, videos, and public metrics.</li>
        <li><strong>Transcription:</strong> Whisper, running on a dedicated GPU.</li>
        <li><strong>Topics and tone:</strong> open language models served with vLLM, to be checked against a manually coded sample.</li>
        <li><strong>Voice and words:</strong> speech rate and intonation with Parselmouth and openSMILE; linguistic analysis with spaCy.</li>
        <li><strong>Statistics:</strong> the relationship between topics and engagement, using causal-inference methods.</li>
        <li><strong>Privacy:</strong> analysis on machines under my control, without external AI APIs.</li>
      </ul>
      <p><strong>Planned technologies:</strong> Python, SQLite, Whisper, vLLM, spaCy, Parselmouth, openSMILE.</p>
    </ExperienceLayout>
  );
}
