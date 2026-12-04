// The Builder: ink-line character scenes generated from the site's own hero photo
// (Gemini, approved account). One story across the scroll:
// problem -> understanding -> building -> trust -> call.
import scene1 from "@/assets/builder/scene1-problem.png";
import scene1Robot from "@/assets/builder/scene1-robot.webp";
import scene2Robot from "@/assets/builder/scene2-robot.webp";
import scene2 from "@/assets/builder/scene2-understand.png";
import scene3Robot from "@/assets/builder/scene3-robot.webp";
import scene3 from "@/assets/builder/scene3-build.png";
import scene4Robot from "@/assets/builder/scene4-robot.webp";
import scene4 from "@/assets/builder/scene4-trust.png";
import scene5Robot from "@/assets/builder/scene5-robot.webp";
import scene5 from "@/assets/builder/scene5-call.png";

export const builderScenes = {
  problem: {
    src: scene1,
    under: scene1Robot,
    line: { en: "Your work shouldn't feel like this.", ar: "شغلك ما لازم يكون هالقد صعب." },
  },
  understand: {
    src: scene2,
    under: scene2Robot,
    line: { en: "First, I understand how your work really runs.", ar: "أول شي بفهم كيف شغلك ماشي فعلاً." },
  },
  build: {
    src: scene3,
    under: scene3Robot,
    line: { en: "Then I build the system that fits you.", ar: "وبعدين ببنيلك النظام يلي بيلبقلك." },
  },
  trust: {
    src: scene4,
    under: scene4Robot,
    line: { en: "And I stay until it runs, and grows.", ar: "وبضل معك لحتى يشتغل فعلاً… ويكبر." },
  },
  call: {
    src: scene5,
    under: scene5Robot,
    line: { en: "One call is enough.", ar: "اتصال واحد بيكفي." },
  },
};
