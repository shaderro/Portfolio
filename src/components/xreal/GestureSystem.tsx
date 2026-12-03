import { GestureCaseLinks } from "./GestureCaseLinks";

import { ScaledFigure } from "./ScaledFigure";
const assetPathPrefix = "/images/xreal/0";
const imgImage1 = `${assetPathPrefix}/f00e1.png`;
const imgImage2 = `${assetPathPrefix}/a19c2.png`;
const imgImage3 = `${assetPathPrefix}/5012c.png`;
const imgImage5 = `${assetPathPrefix}/e5529.png`;
const imgImage4 = `${assetPathPrefix}/470b7.png`;
const imgImage6 = `${assetPathPrefix}/736be.png`;

export default function GestureInteractionSystemNew() {
  return (
    <div className="bg-[white] content-stretch flex flex-col items-start relative size-full" data-node-id="2240:3820" data-name="Gesture Interaction System (New)">
      <div className="bg-[white] content-stretch flex flex-col gap-[24px] items-start pb-[48px] pt-[80px] px-6 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2243:3819" data-name="Gesture Interaction System (New)">
        <h1 className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[48px] text-[color:black] w-full" data-node-id="2243:3820">
          Gesture Interaction System
        </h1>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2251:3819" data-name="Paragraphs / Exploring input methods and establishing a mu">
          <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[18px] text-[color:#4a4a48] w-full" data-node-id="2251:3820">
            Exploring a multimodal gesture interaction system designed for AR glasses — from input method validation, to interaction principle definition, and finally product implementation.
          </p>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 w-full" data-node-id="2243:3822" data-name="Project Background">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2243:3823">
          Project Background
        </p>
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="2251:3821" data-name="Paragraphs / As AR glasses gradually enter the consumer ma">
          <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2243:3824">
            As AR glasses gradually enter the consumer market, there is a growing need for a truly hands-free interaction experience.
          </p>
          <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3822">{`Traditional interactions mainly rely on controllers or Ray Interaction. While mature and reliable, they still have significant limitations: `}</p>
          <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3823">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Require handheld devices, preventing a truly hands-free experience;</span>
            </li>
          </ul>
          <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3824">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Extend the traditional “point-and-click” interaction model, creating a gap between digital interaction and natural human actions;</span>
            </li>
          </ul>
          <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3825">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Maintaining ray-based pointing gestures for extended periods can cause fatigue.</span>
            </li>
          </ul>
          <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3826">
            Therefore, we initiated the Gesture Interaction System project to explore a more natural, stable, and scalable gesture interaction framework.
          </p>
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2251:3827" data-name="Paragraphs / Enable hands-free interaction in high-frequen">
            <div className="content-stretch flex items-center justify-center py-[24px] relative shrink-0" data-node-id="2267:10">
              <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2243:3826">
                Project Goals
              </p>
            </div>
            <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2243:3827">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Enable hands-free interaction in high-frequency scenarios without relying on controllers;</span>
              </li>
            </ul>
            <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3828">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Reduce learning costs by making interactions align with real-world intuition;</span>
              </li>
            </ul>
            <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3829">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Establish a unified interaction framework adaptable to different scenarios.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 w-full" data-node-id="2243:3828" data-name="Why Is It Possible Now?">
        <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2243:3829">
          Hands Free - Why Is It Possible Now?
        </p>
        <div
          className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 text-[16px] text-[color:black] w-full"
          data-node-id="2251:3830"
          data-name="Paragraphs / Gesture interaction is not a new concept.

Ho"
        >
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2243:3830">
            Gesture interaction is not a new concept. However, only in recent years has hardware capability become mature enough for practical implementation.
          </p>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2251:3832">{`Early AR glasses generally lacked wide-angle cameras, limiting gesture recognition to areas close to the user's head.`}</p>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2251:3833">
            Users had to keep their arms raised for gesture detection, resulting in unnatural and uncomfortable interactions.
          </p>
          <p className="font-sans font-semibold leading-[26px] not-italic relative shrink-0 w-full" data-node-id="2251:3834">
            With the introduction of wide-angle cameras in newer devices, systems can now reliably recognize large-scale two-hand movements above the waist, allowing users to interact with more natural body postures.
          </p>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2251:3835">
            Therefore, we began re-exploring hands-free interaction for AR environments.
          </p>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="2262:5">
          <ScaledFigure width={618} height={474}><div className="h-[474px] relative shrink-0 w-[618px]" data-node-id="2262:3" data-name="image 1">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[105.49%] left-[-0.05%] max-w-none top-0 w-[100.09%]" src={imgImage1} />
            </div>
          </div></ScaledFigure>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 w-full" data-node-id="2243:3831" data-name="Input Method Exploration (Interaction Landscape)">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2243:3832">
          Input Method Exploration (Interaction Landscape)
        </p>
        <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2243:3833">
          Before designing specific interactions, we first researched and evaluated common input methods currently used in AR.
        </p>
        <div className="bg-[white] content-stretch flex flex-wrap gap-[32px] items-start relative shrink-0 w-full" data-node-id="2243:3834" data-name="Input methods">
          <div className="bg-[white] border border-[#4a4a48] border-solid content-stretch flex flex-col gap-[8px]  items-start p-[24px] relative shrink-0 w-full md:w-[calc(50%-16px)]" data-node-id="2243:3835" data-name="Hand Ray">
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2243:3836">
              Hand Ray
            </p>
            <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2243:3837">
              Uses hand-generated rays for remote selection through pinch interaction.
            </p>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3838">
              Advantages
            </p>
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full"
              data-node-id="2251:3836"
              data-name="Paragraphs / Low learning cost;
Maintains the familiar ray"
            >
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3839">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Low learning cost;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3837">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Maintains the familiar ray interaction model.</span>
                </li>
              </ul>
            </div>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3840">
              Limitations
            </p>
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full"
              data-node-id="2251:3838"
              data-name="Paragraphs / Requires high precision;
Maintaining the gest"
            >
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3841">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Requires high precision;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3839">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Maintaining the gesture posture for extended periods causes fatigue.</span>
                </li>
              </ul>
            </div>
            <ScaledFigure width={572} height={359}><div className="h-[359px] relative shrink-0 w-[572px]" data-node-id="2267:8" data-name="image 2">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
            </div></ScaledFigure>
          </div>
          <div className="bg-[white] border border-[#4a4a48] border-solid content-stretch flex flex-col gap-[16px] items-start p-[24px] relative shrink-0 w-full md:w-[calc(50%-16px)]" data-node-id="2243:3842" data-name="Gaze + Gesture">
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2243:3843">
              Gaze + Gesture
            </p>
            <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2243:3844">
              Uses gaze to identify targets, then gestures for confirmation or manipulation.
            </p>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3845">
              Advantages
            </p>
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full"
              data-node-id="2251:3840"
              data-name="Paragraphs / Users naturally look toward their target;
Eas"
            >
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3846">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Users naturally look toward their target;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3841">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Easy to understand and learn.</span>
                </li>
              </ul>
            </div>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3847">
              Limitations
            </p>
            <div className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3842" data-name="Paragraphs / Not suitable as a continuous control method;">
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3848">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Not suitable as a continuous control method;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3843">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Long-term reliance on head movement can cause fatigue.</span>
                </li>
              </ul>
            </div>
            <ScaledFigure width={587} height={331}><div className="h-[331px] relative shrink-0 w-[587px]" data-node-id="2267:12" data-name="image 3">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
            </div></ScaledFigure>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-wrap gap-[32px] items-start relative shrink-0 w-full" data-node-id="2243:3849" data-name="Input methods">
          <div className="bg-[white] border border-[#4a4a48] border-solid content-stretch flex flex-col gap-[16px]  items-start p-[24px] relative shrink-0 w-full md:w-[calc(50%-16px)]" data-node-id="2243:3850" data-name="Gesture Action">
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2243:3851">
              Gesture Action
            </p>
            <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2243:3852">
              Triggers system functions directly through specific gestures, such as Open Hand, Fist, and Thumb Up.
            </p>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3853">
              Advantages
            </p>
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full"
              data-node-id="2251:3844"
              data-name="Paragraphs / Fast and direct;
Creates a “magical” interact"
            >
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3854">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Fast and direct;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3845">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Creates a “magical” interaction feeling aligned with everyday experiences.</span>
                </li>
              </ul>
            </div>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3855">
              Limitations
            </p>
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full"
              data-node-id="2251:3846"
              data-name="Paragraphs / Limited command expressiveness;
Requires user"
            >
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3856">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Limited command expressiveness;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3847">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Requires users to memorize gestures.</span>
                </li>
              </ul>
            </div>
            <ScaledFigure width={585} height={215}><div className="h-[215px] relative shrink-0 w-[585px]" data-node-id="2274:18" data-name="image 5">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage5} />
            </div></ScaledFigure>
          </div>
          <div className="bg-[white] border border-[#4a4a48] border-solid content-stretch flex flex-col gap-[16px]  items-start p-[24px] relative shrink-0 w-full md:w-[calc(50%-16px)]" data-node-id="2243:3857" data-name="Direct Touch">
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2243:3858">
              Direct Touch
            </p>
            <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2243:3859">
              Interacts with nearby virtual objects through direct hand contact.
            </p>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3860">
              Advantages
            </p>
            <div className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3848" data-name="Paragraphs / Most consistent with real-world interaction h">
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3861">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Most consistent with real-world interaction habits;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3849">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Highly immersive.</span>
                </li>
              </ul>
            </div>
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2243:3862">
              Limitations
            </p>
            <div
              className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full"
              data-node-id="2251:3850"
              data-name="Paragraphs / Only suitable for close-range interactions;
R"
            >
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3863">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Only suitable for close-range interactions;</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3851">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Requires high spatial recognition accuracy.</span>
                </li>
              </ul>
            </div>
            <ScaledFigure width={460} height={341}><div className="h-[341px] relative shrink-0 w-[460px]" data-node-id="2267:15" data-name="image 4">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage4} />
            </div></ScaledFigure>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 w-full" data-node-id="2243:3864" data-name="Validation: Why Not Choose a Single Input Method?">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2243:3865">
          Validation: Why Not Choose a Single Input Method?
        </p>
        <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[8px] items-start relative shrink-0 text-[color:black] w-full" data-node-id="2251:3852" data-name="Paragraphs / At the beginning of the project, we explored">
          <p className="font-sans leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2243:3866">
            At the beginning of the project, we explored whether one unified input method could replace traditional ray interaction.
          </p>
          <p className="font-sans leading-[0] not-italic relative shrink-0 text-[0px] w-full" data-node-id="2251:3853">
            <span className="leading-[26px] text-[16px]">{`Therefore, we selected the two lowest-cost approaches for rapid validation: `}</span>
            <span className="font-sans font-semibold leading-[26px] text-[16px]">{`Gaze & Hand Ray`}</span>
          </p>
        </div>
        <div className="bg-[white] border border-[black] border-solid content-stretch flex flex-col items-start relative shrink-0 w-[1216px]" data-node-id="2243:3868" data-name="Gaze & Hand Ray / Comparison">
          <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-[1216px]" data-node-id="2243:3869" data-name="Table headings">
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[160px]" data-node-id="2243:3870" data-name="Interaction Mode">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[128px]" data-node-id="2243:3871">
                Interaction Mode
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[260px]" data-node-id="2243:3872" data-name="Implementation Difficulty">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[228px]" data-node-id="2243:3873">
                Implementation Difficulty
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[420px]" data-node-id="2243:3874" data-name="Design Consideration">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[388px]" data-node-id="2243:3875">
                Design Consideration
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[328px]" data-node-id="2243:3876" data-name="Internal Testing Results">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[290px]" data-node-id="2243:3877">
                Internal Testing Results
              </p>
            </div>
          </div>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-[1215px]" data-node-id="2243:3878" data-name="Gaze Ray">
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[160px]" data-node-id="2243:3879" data-name="Interaction Mode">
              <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-[128px]" data-node-id="2243:3880">
                Gaze Ray
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[260px]" data-node-id="2243:3881" data-name="Implementation Difficulty">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[228px]" data-node-id="2243:3882">
                Low engineering cost: replacing the default ray interaction
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[420px]" data-node-id="2243:3883" data-name="Design Consideration">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[388px]" data-node-id="2243:3884">
                Maintains the existing “point-and-click” model. Only requires enlarging frequently used button hit areas to improve accuracy and reduce fatigue.
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[370px]" data-node-id="2243:3885" data-name="Internal Testing Results">
              <p className="[word-break:break-word] font-sans font-normal leading-[0] relative shrink-0 text-[0px] text-[color:black] w-[316px]" data-node-id="2243:3886">
                <span className="font-sans font-semibold leading-[26px] not-italic text-[16px]">{`Unnatural and unintuitive. `}</span>
                <span className="leading-[1.4] text-[16px]">Head-controlled interaction is unsuitable as a universal interaction method. Long-term usage can cause neck fatigue.</span>
              </p>
            </div>
          </div>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-[1216px]" data-node-id="2243:3887" data-name="Hand Ray">
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[160px]" data-node-id="2243:3888" data-name="Interaction Mode">
              <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-[128px]" data-node-id="2243:3889">
                Hand Ray
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[260px]" data-node-id="2243:3890" data-name="Implementation Difficulty">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[228px]" data-node-id="2243:3891">
                Low engineering cost: replacing the default ray interaction
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[420px]" data-node-id="2243:3892" data-name="Design Consideration">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[388px]" data-node-id="2243:3893">
                Maintains the existing “point-and-click” model. Only requires enlarging frequently used button hit areas to improve accuracy and reduce fatigue.
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start p-[16px] relative shrink-0 w-[297px]" data-node-id="2243:3894" data-name="Internal Testing Results">
              <p className="[word-break:break-word] font-sans font-normal leading-[0] relative shrink-0 text-[0px] text-[color:black] w-[304px]" data-node-id="2243:3895">
                <span className="font-sans font-semibold leading-[26px] not-italic text-[16px]">{`Insufficient accuracy, causing mis-selection or failure to select targets. `}</span>
                <span className="leading-[1.4] text-[16px]">Maintaining ray gestures for extended periods causes arm fatigue.</span>
              </p>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="2251:3854" data-name="Paragraphs / After multiple rounds of internal testing, we">
          <div className="font-sans font-normal leading-[0] relative shrink-0 text-[0px] text-[color:black] w-full" data-node-id="2243:3896">
            <p className="leading-[1.4] mb-0 text-[16px] whitespace-pre-wrap">{`After multiple rounds of internal testing, we reached two key conclusions: `}</p>
            <ul>
              <li className="list-disc ms-[calc(0*1.5*1)]">
                <span className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic text-[16px]">Gaze Ray is not suitable as a continuous control method.</span>
              </li>
            </ul>
          </div>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:#4a4a48] w-full" data-node-id="2251:3855">
            Long-term head-based control causes fatigue and is unsuitable for precise selection of small targets.
          </p>
          <ul className="block font-sans font-semibold leading-[0] not-italic relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3856">
            <li className="list-disc ms-[24px]">
              <span className="leading-[26px]">Hand Ray is not suitable for long-distance target selection.</span>
            </li>
          </ul>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:#4a4a48] w-full" data-node-id="2251:3857">
            Current recognition accuracy remains limited, and maintaining ray gestures also creates fatigue.
          </p>
          <div className="font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2251:3858">
            <p className="leading-[1.4] mb-0">​</p>
            <p className="leading-[1.4]">At the current stage, no single gesture-based input method can universally replace controller-based ray interaction or independently support all spatial interaction tasks.</p>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 text-[color:black] w-full" data-node-id="2243:3897" data-name="Interaction Principles">
        <p className="font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] w-full" data-node-id="2243:3898">
          Interaction Principles
        </p>
        <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2243:3899">
          Instead of continuing to optimize a single input method, we decided that different input methods should take responsibility for different interaction stages, forming a multimodal interaction framework.
        </p>
        <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2243:3900">
          Multimodal Interaction Principles
        </p>
        <div className="content-stretch flex flex-col font-sans font-normal gap-[4px] items-start leading-[0] relative shrink-0 text-[0px] w-full" data-node-id="2251:3859" data-name="Paragraphs / Multimodal Input: Different inputs serve diff">
          <p className="relative shrink-0 w-full" data-node-id="2243:3901">
            <span className="font-sans font-semibold leading-[26px] not-italic text-[16px]">{`Multimodal Input: `}</span>
            <span className="leading-[1.4] text-[16px]">Different inputs serve different interaction stages rather than replacing each other.</span>
          </p>
          <p className="relative shrink-0 w-full" data-node-id="2251:3860">
            <span className="font-sans font-semibold leading-[26px] not-italic text-[16px]">Continuous Interaction States:</span>
            <span className="leading-[1.4] text-[16px]">{` Interaction should consist of multiple continuous states instead of a single trigger action.`}</span>
          </p>
          <p className="relative shrink-0 w-full" data-node-id="2251:3861">
            <span className="font-sans font-semibold leading-[26px] not-italic text-[16px]">{`Visual Feedback: `}</span>
            <span className="leading-[1.4] text-[16px]">Visual feedback serves as a form of “virtual haptic feedback” for gesture interaction.</span>
          </p>
          <p className="relative shrink-0 w-full" data-node-id="2251:3862">
            <span className="font-sans font-semibold leading-[26px] not-italic text-[16px]">{`Error Prevention: `}</span>
            <span className="leading-[1.4] text-[16px]">Each stage should reduce accidental activation through interaction logic rather than relying only on algorithm accuracy.</span>
          </p>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 w-full" data-node-id="2243:3902" data-name="Interaction Framework: Decoupling Trigger and Operation">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2243:3903">
          Interaction Framework
        </p>
        <div
          className="[word-break:break-word] content-stretch flex flex-col font-sans font-normal gap-[4px] items-start relative shrink-0 text-[color:black] w-full"
          data-node-id="2251:3863"
          data-name="Paragraphs / Traditional interaction usually maps: 
Input"
        >
          <p className="leading-[0] relative shrink-0 text-[0px] w-full" data-node-id="2243:3904">
            <span className="leading-[1.4] text-[16px]">{`Traditional interaction usually maps `}</span>
            <span className="font-sans font-semibold leading-[26px] not-italic text-[16px]">Input → Execution</span>
            <span className="leading-[1.4] text-[16px]">{` directly.`}</span>
          </p>
          <p className="leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2251:3866">
            This approach is simple to implement, but in AR gesture interaction it can easily cause accidental activation.
          </p>
          <p className="leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2251:3867">
            Therefore, we divided interaction into two stages:
          </p>
        </div>
        <div className="content-stretch flex gap-[24px] items-start relative shrink-0" data-node-id="2289:31">
          <div className="[word-break:break-word] border border-[#333] border-solid content-stretch flex flex-col gap-[24px] items-start p-[24px] relative shrink-0 text-[color:black] w-[537px]" data-node-id="2289:23">
            <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2243:3905">
              Ready State
            </p>
            <div className="content-stretch flex flex-col font-sans font-normal gap-[4px] items-start leading-[0] relative shrink-0 text-[0px] w-full" data-node-id="2251:3868" data-name="Paragraphs / Responsible for confirming whether the user h">
              <ul className="block relative shrink-0 w-full" data-node-id="2243:3906">
                <li className="list-disc ms-[calc(0*1.5*1)] text-[16px]">
                  <span className="leading-[1.4]">{`Responsible for `}</span>
                  <span className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic">confirming</span>
                  <span className="leading-[1.4]">{` whether the user has genuine interaction intent.`}</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2251:3870">
                <li className="list-disc ms-[calc(0*1.5*1)] text-[16px]">
                  <span className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic">Provides continuous visual feedback</span>
                  <span className="leading-[1.4]">, allowing users to clearly understand the current system state and reducing interaction uncertainty.</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border border-[#333] border-solid content-stretch flex flex-col gap-[24px] h-[227px] items-start p-[24px] relative shrink-0 w-[537px]" data-node-id="2289:24">
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2289:25">
              Execution State
            </p>
            <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-node-id="2289:26" data-name="Paragraphs / Responsible for confirming whether the user h">
              <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2289:27">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Once the user confirms the action through further input, the system executes the operation, providing continuous visual feedback on its progress and outcome.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <ScaledFigure width={1131} height={281}><div className="h-[281px] relative shrink-0 w-[1131px]" data-node-id="2289:21" data-name="image 6">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[134.17%] left-0 max-w-none top-[-34.17%] w-full" src={imgImage6} />
          </div>
        </div></ScaledFigure>
      </div>
      <GestureCaseLinks />
    </div>
  );
}
