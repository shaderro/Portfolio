"use client";
import { MovementComparisonTable } from "./MovementComparisonTable";
import { ScaledFigure } from "./ScaledFigure";

const assetPathPrefix = "/images/xreal/1";
import { motion } from "framer-motion";
const imgImage7 = `${assetPathPrefix}/e460e.png`;
const imgImage8 = `${assetPathPrefix}/8dd1c.png`;
const imgImage9 = `${assetPathPrefix}/23e11.png`;
const imgAmbientGazeGlow = `${assetPathPrefix}/7f8b6.png`;
const imgLandscapeWindow = `${assetPathPrefix}/c27fa.png`;
const imgGazeEye = `${assetPathPrefix}/6cc04.png`;
const imgPinchHand = `${assetPathPrefix}/3fa86.png`;
const imgImage10 = `${assetPathPrefix}/798c6.png`;
const imgImage11 = `${assetPathPrefix}/dfd41.png`;
const imgGazeLeftDot = `${assetPathPrefix}/f6642.svg`;
const imgGazeRightDot = `${assetPathPrefix}/0e00c.svg`;
const imgGazeLeftDot1 = `${assetPathPrefix}/c4b6e.svg`;
const imgGazeRightDot1 = `${assetPathPrefix}/4715f.svg`;
const imgGazeLeftDot2 = `${assetPathPrefix}/5e57a.svg`;
const imgGazeRightDot2 = `${assetPathPrefix}/a9423.svg`;
const imgPinchCornerGuides = `${assetPathPrefix}/3b42a.svg`;
const imgRecoveryPinchCornerGuides = `${assetPathPrefix}/cacec.svg`;
const imgTimeoutPinchCornerGuides = `${assetPathPrefix}/294bb.svg`;
const imgEye = `${assetPathPrefix}/32ba1.svg`;
const imgClockHands = `${assetPathPrefix}/50421.svg`;
const imgPinchHand1 = `${assetPathPrefix}/e518a.svg`;
const imgWindow = `${assetPathPrefix}/fd329.svg`;
const imgResizeArrow = `${assetPathPrefix}/169d3.svg`;

export default function GestureInteractionSolutionWindowAdjustment() {
  return (
    <div className="bg-[white] content-stretch flex flex-col items-start relative size-full" data-node-id="2257:3819" data-name="Gesture Interaction Solution: Window Adjustment">
      <div className="bg-[white] content-stretch flex flex-col gap-[24px] h-[1001px] items-start px-6 py-16 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2257:3820" data-name="Gesture Interaction Solution: Window Adjustment">
        <h1 className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[48px] text-[color:black] w-full" data-node-id="2257:3821">
          Gesture Interaction Solution: Window Adjustment
        </h1>
        <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:3822" data-name="Paragraphs">
          <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[18px] text-[color:black] w-full" data-node-id="2257:3823">
            Using Gaze for Intent Detection and Hand Gesture for Spatial Manipulation, we designed a multimodal interaction model for far-field window adjustment in AR environments.
          </p>
        </div>
        <div className="bg-[white] content-stretch flex flex-col h-[440px] items-center relative shrink-0 w-full" data-node-id="2257:3824" data-name="Gesture Interaction Solution: Window Adjustment / Media 1">
          <ScaledFigure width={970} height={727}><div className="h-[727px] relative shrink-0 w-[970px]" data-node-id="2296:3820" data-name="image 7">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage7} />
          </div></ScaledFigure>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 text-[color:black] w-full" data-node-id="2257:3825" data-name="Project Overview">
        <p className="font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] w-full" data-node-id="2257:3826">
          Project Overview
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2257:3827" data-name="Paragraphs">
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3828">
            In AR viewing scenarios, users frequently need to adjust virtual screens, including:
          </p>
          <ul className="block font-sans font-semibold leading-[0] not-italic relative shrink-0 w-full" data-node-id="2257:3829">
            <li className="list-disc ms-[24px]">
              <span className="leading-[26px]">Position</span>
            </li>
          </ul>
          <ul className="block font-sans font-semibold leading-[0] not-italic relative shrink-0 w-full" data-node-id="2257:3830">
            <li className="list-disc ms-[24px]">
              <span className="leading-[26px]">Size</span>
            </li>
          </ul>
          <ul className="block font-sans font-semibold leading-[0] not-italic relative shrink-0 w-full" data-node-id="2257:3831">
            <li className="list-disc ms-[24px]">
              <span className="leading-[26px]">{`Viewing distance `}</span>
            </li>
          </ul>
          <p className="font-sans font-normal leading-[0] relative shrink-0 w-full" data-node-id="2257:3832">
            <span className="leading-[1.4]">Traditional solutions rely on controllers or ray-based interaction.</span>
            <span className="leading-[1.4]">{` However, these approaches conflict with the goal of a truly hands-free experience.`}</span>
          </p>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3833">
            This project explores a controller-free, gesture-based far-field window adjustment solution, enabling users to manipulate spatial windows in a more natural way.
          </p>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start pb-[48px] pt-[8px] px-6 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2257:3834" data-name="My Responsibilities">
        <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2257:3835">
          My Responsibilities
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:3836" data-name="Paragraphs">
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3837">
            Collaborated with the UX design team (3 designers total):
          </p>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3838">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Interaction design</span>
            </li>
          </ul>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3839">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Unity prototype development and validation</span>
            </li>
          </ul>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3840">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Parameter tuning with algorithm and engineering teams</span>
            </li>
          </ul>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3841">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">{`Internal user testing `}</span>
            </li>
          </ul>
          <div className="font-sans font-medium leading-[0] relative shrink-0 text-[14px] text-[color:#4a4a48] w-full" data-node-id="2257:3842">
            <p className="leading-[1.4] mb-0">​</p>
            <p className="leading-[1.4] mb-0">To protect company project assets, all UI demonstrations, interaction animations (Figma), and Unity demos in this case study were independently recreated during portfolio preparation.</p>
            <p className="leading-[1.4]">They are only intended to demonstrate the interaction concepts and state logic used in the project and do not include original company design files or engineering resources.</p>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 w-full" data-node-id="2257:3843" data-name="Starting from Window Adjustment">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2257:3844">
          Starting from Window Adjustment
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:3845" data-name="Paragraphs">
          <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3846">
            We decided not to begin with global gesture control, but instead start from a high-frequency, non-gaming, non-productivity, lightweight scenario to maximize the value of hands-free interaction.
          </p>
          <div className="[word-break:break-word] font-sans font-semibold leading-[0] not-italic relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3847">
            <p className="leading-[26px] mb-0">Video viewing is one of the primary use cases for AR glasses, and it typically requires minimal external input devices such as keyboards, mice, or controllers. Therefore, it provides an ideal scenario to demonstrate the value of hands-free interaction.</p>
            <p className="leading-[26px]">​</p>
          </div>
          <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-node-id="2303:3823">
            <ScaledFigure width={800} height={533}><div className="h-[533px] relative shrink-0 w-[800px]" data-node-id="2302:3822" data-name="image 8">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage8} />
            </div></ScaledFigure>
          </div>
          <div className="[word-break:break-word] font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full whitespace-pre-wrap" data-node-id="2257:3849">
            <p className="leading-[1.4] mb-0">​</p>
            <p className="leading-[1.4] mb-0">​</p>
            <p className="leading-[1.4]">In AR viewing scenarios, we identified the most common user actions:</p>
          </div>
        </div>
        <div className="bg-[white] border border-black border-solid content-stretch flex flex-col items-start relative shrink-0 w-[1222px]" data-node-id="2257:3850" data-name="Starting from Window Adjustment / Table">
          <div className="bg-[white] border border-black border-solid content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:3851" data-name="Table headings">
            <div className="content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] relative shrink-0 w-[520px]" data-node-id="2257:3852" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[488px]" data-node-id="2257:3853">
                Interaction Type
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] relative shrink-0 w-[616px]" data-node-id="2257:3854" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3855">
                Typical Actions
              </p>
            </div>
          </div>
          <div className="bg-[white] content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:3856" data-name="Table row">
            <div className="content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] relative shrink-0 w-[520px]" data-node-id="2257:3857" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[488px]" data-node-id="2257:3858">
                Window Adjustment
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] relative shrink-0 w-[693px]" data-node-id="2257:3859" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[653px]" data-node-id="2257:3860">
                Move, resize, adjust viewing distance
              </p>
            </div>
          </div>
          <div className="bg-[white] content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:3861" data-name="Table row">
            <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] relative shrink-0 w-[520px]" data-node-id="2257:3862" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[488px]" data-node-id="2257:3863">
                Video Control
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] relative shrink-0 w-[700px]" data-node-id="2257:3864" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full md:w-[calc(50%-16px)]" data-node-id="2257:3865">
                Play, pause, fast forward
              </p>
            </div>
          </div>
          <div className="bg-[white] content-stretch flex items-start relative shrink-0 w-[1221px]" data-node-id="2257:3866" data-name="Table row">
            <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start px-[16px] py-[8px] relative shrink-0 w-[520px]" data-node-id="2257:3867" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic relative shrink-0 text-[16px] text-[color:black] w-[488px]" data-node-id="2257:3868">
                System Control
              </p>
            </div>
            <div className="bg-[white] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px px-[16px] py-[8px] relative" data-node-id="2257:3869" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3870">
                Volume, brightness
              </p>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3871" data-name="Paragraphs">
          <div className="font-sans font-semibold leading-[0] not-italic relative shrink-0 w-full whitespace-pre-wrap" data-node-id="2257:3872">
            <p className="leading-[26px] mb-0">{`Among these interactions, window adjustment has two key characteristics: `}</p>
            <p className="leading-[26px]">1. High usage frequency 2. Naturally aligned with spatial manipulation</p>
          </div>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3875">
            Therefore, we selected window adjustment as the first validation scenario for the gesture interaction system.
          </p>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 sm:px-10 lg:px-20 py-[48px] relative shrink-0 w-full" data-node-id="2257:3878" data-name="Design Challenge: Why Does a Single Input Method Fail?">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2257:3879">
          Design Challenge: Why Does a Single Input Method Fail?
        </p>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3880" data-name="Paragraphs">
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3881">
            During early exploration, we validated two low-cost interaction approaches as potential replacements for controller-based ray interaction:
          </p>
          <ul className="block font-sans font-semibold leading-[0] not-italic relative shrink-0 w-full" data-node-id="2257:3882">
            <li className="list-disc ms-[24px]">
              <span className="leading-[26px]">Gaze Ray (head-directed ray) selection + gesture pinch confirmation</span>
            </li>
          </ul>
          <ul className="block font-sans font-semibold leading-[0] not-italic relative shrink-0 w-full" data-node-id="2257:3883">
            <li className="list-disc ms-[24px]">
              <span className="leading-[26px]">Hand Ray selection + gesture pinch confirmation</span>
            </li>
          </ul>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3884">
            Through internal testing, we identified:
          </p>
        </div>
        <div className="border border-black border-solid content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2257:3885" data-name="Design Challenge: Why Does a Single Input Method Fail? / Table">
          <div className="border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:3886" data-name="Table headings">
            <div className="bg-[white] border border-black border-solid content-stretch flex flex-col gap-[8px] h-[55px] items-start p-[16px] relative shrink-0 w-[240px]" data-node-id="2257:3887" data-name="Cell" />
            <div className="bg-[white] border border-black border-solid content-stretch flex flex-col gap-[8px] h-[55px] items-start p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:3888" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-[488px]" data-node-id="2257:3889">
                Gaze Ray
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:3890" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-[488px]" data-node-id="2257:3891">
                Hand Ray
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:3892" data-name="Table row">
            <div className="bg-[white] border border-black border-solid content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[240px]" data-node-id="2257:3893" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[208px]" data-node-id="2257:3894">
                Advantages
              </p>
            </div>
            <div className="bg-[white] border border-black border-solid content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:3895" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[488px]" data-node-id="2257:3896">
                Users naturally look toward targets
              </p>
            </div>
            <div className="border border-black border-solid content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:3897" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[488px]" data-node-id="2257:3898">
                Better matches the intuition of “using hands to control objects”
              </p>
            </div>
          </div>
          <div className="content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:3899" data-name="Table row">
            <div className="bg-[white] border border-black border-solid content-stretch flex flex-col gap-[8px] h-[116px] items-start p-[16px] relative shrink-0 w-[240px]" data-node-id="2257:3900" data-name="Cell">
              <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-[208px]" data-node-id="2257:3901">
                Limitations
              </p>
            </div>
            <div className="[word-break:break-word] bg-[white] border border-black border-solid content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[1.4] p-[16px] relative shrink-0 text-[16px] text-[color:black] w-[520px]" data-node-id="2257:3902" data-name="Cell">
              <p className="relative shrink-0 w-[488px]" data-node-id="2257:3903">
                • Long-term head control causes fatigue
              </p>
              <p className="relative shrink-0 w-[488px]" data-node-id="2257:3904">
                • Not suitable as a continuous operation method
              </p>
              <p className="relative shrink-0 w-[488px]" data-node-id="2257:3905">
                • Poor fit for small targets
              </p>
            </div>
            <div className="[word-break:break-word] border border-black border-solid content-stretch flex flex-col font-sans font-normal gap-[8px] h-[116px] items-start leading-[1.4] p-[16px] relative shrink-0 text-[16px] text-[color:black] w-[520px]" data-node-id="2257:3906" data-name="Cell">
              <p className="relative shrink-0 w-[488px]" data-node-id="2257:3907">
                • Current recognition accuracy is limited
              </p>
              <p className="relative shrink-0 w-[488px]" data-node-id="2257:3908">
                • Maintaining ray gestures causes fatigue
              </p>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[color:black] w-full" data-node-id="2257:3909" data-name="Key Conclusion">
          <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] w-full" data-node-id="2257:3910">
            Key Conclusion
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2257:3911" data-name="Paragraphs">
            <p className="font-sans font-semibold leading-[26px] not-italic relative shrink-0 w-full" data-node-id="2257:3912">
              At the current stage, neither Gaze Ray nor Hand Ray can replace traditional ray interaction as a universal interaction method.
            </p>
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3913">
              Gaze interaction is not suitable for frequent target selection, while Hand Ray requires further algorithm improvements to achieve sufficient precision.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 py-16 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2257:3914" data-name="Multimodal Input Responsibility Allocation">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2257:3915">
          Multimodal Input Responsibility Allocation
        </p>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3916" data-name="Paragraphs">
          <p className="relative shrink-0 w-full" data-node-id="2257:3917">
            Early validation showed that both Gaze Ray and Hand Ray were unsuitable as universal interaction methods.
          </p>
          <p className="relative shrink-0 w-full" data-node-id="2257:3918">
            However, each input method had unique strengths.
          </p>
          <p className="relative shrink-0 w-full" data-node-id="2257:3919">
            Instead of further optimizing a single input method, we reconsidered how different inputs should contribute to spatial interaction.
          </p>
        </div>
        <ScaledFigure width={1104} height={986}><div className="h-[986px] relative shrink-0 w-[1104px]" data-node-id="2303:3825" data-name="image 9">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-full left-0 max-w-none top-0 w-[102.9%]" src={imgImage9} />
          </div>
        </div></ScaledFigure>
        <div className="[word-break:break-word] content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-node-id="2306:3827">
          <div className="bg-[white] border border-[#333] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start leading-[1.4] min-w-px p-[12px] relative self-stretch text-[color:black]" data-node-id="2257:3920" data-name="Gaze as Intent Detection">
            <p className="font-sans font-semibold relative shrink-0 text-[28px] w-full" data-node-id="2257:3921">
              Gaze as Intent Detection
            </p>
            <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2257:3922" data-name="Paragraphs">
              <p className="relative shrink-0 w-full" data-node-id="2257:3923">
                Users naturally look toward the window they want to interact with, and virtual windows are usually large targets.
              </p>
              <p className="relative shrink-0 w-full" data-node-id="2257:3925">
                Matches natural behavior
              </p>
              <p className="relative shrink-0 w-full" data-node-id="2257:3926">
                Avoids precision limitations
              </p>
            </div>
          </div>
          <div className="border border-[#333] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px p-[12px] relative text-[color:#4a4a48]" data-node-id="2257:3927" data-name="Hand Gesture as Spatial Manipulation">
            <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2257:3928">
              Hand Gesture as Spatial Manipulation
            </p>
            <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2257:3929" data-name="Paragraphs">
              <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3930">
                Compared with target selection, gestures such as:
              </p>
              <p className="leading-[0] relative shrink-0 w-full" data-node-id="2257:3931">
                <span className="leading-[1.4]">{`Pinch, `}</span>
                <span className="leading-[1.4]">Drag</span>
                <span className="leading-[1.4]">{`, `}</span>
                <span className="leading-[1.4]">Two-hand scaling</span>
              </p>
              <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3934">
                better match real-world object manipulation behaviors:
              </p>
              <p className="leading-[0] relative shrink-0 w-full" data-node-id="2257:3935">
                <span className="leading-[1.4]">{`Picking up. `}</span>
                <span className="leading-[1.4]">Moving</span>
                <span className="leading-[1.4]">{` `}</span>
                <span className="leading-[1.4]">Resizing objects</span>
              </p>
              <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3937">
                Therefore, hand gestures are better suited for continuous spatial adjustment tasks.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 py-16 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2257:3952" data-name="Trigger Mechanism Design">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2257:3953">
          Trigger Mechanism Design
        </p>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start leading-[1.4] relative shrink-0 text-[color:black] w-full" data-node-id="2257:3954" data-name="Why Is a Trigger Stage Necessary?">
          <p className="font-sans font-semibold relative shrink-0 text-[28px] w-full" data-node-id="2257:3955">
            Why Is a Trigger Stage Necessary?
          </p>
          <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2257:3956" data-name="Paragraphs">
            <p className="relative shrink-0 w-full" data-node-id="2257:3957">
              If the system immediately enters adjustment mode whenever the user looks at a window and performs a pinch gesture, accidental activation would frequently occur.
            </p>
            <p className="relative shrink-0 w-full" data-node-id="2257:3958">
              Therefore, we introduced an intermediate state:
            </p>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:3959" data-name="Ready State">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2257:3960">
            Ready State
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:3961" data-name="Paragraphs">
            <div className="[word-break:break-word] font-sans font-normal leading-[0] relative shrink-0 text-[0px] text-[color:black] w-full whitespace-pre-wrap" data-node-id="2257:3964">
              <p className="leading-[1.4] mb-0 text-[16px]">After the user gazes at a window, the system does not immediately start manipulation.</p>
              <p className="mb-0 text-[16px]">
                <span className="font-sans font-normal leading-[1.4]">{`Instead, it first enters an `}</span>
                <span className="font-sans font-semibold leading-[26px] not-italic">interactive ready state.</span>
              </p>
              <p className="mb-0 text-[16px]">
                <span className="leading-[1.4]">When the user maintains gaze on the window for 0.3 seconds, the window provides</span>
                <span className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic">{` lightweight visual feedback, indicating: “The system has recognized your interaction intent.” `}</span>
              </p>
              <p className="leading-[1.4] text-[16px]">If the user only looks at the window without further action, the Ready State UI gradually fades to avoid distraction.</p>
            </div>
          </div>
          <div className="bg-[white] content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2257:3965" data-name="Ready State / Media 1">
            <ScaledFigure width={1280} height={798.6541137695312}><div className="aspect-[1280/798.6541137695312] bg-[rgba(255,255,255,0.9)] overflow-clip relative shrink-0 w-full" data-node-id="2328:4639" data-name="Gaze feedback · Motion">
              <motion.div className="absolute blur-[37.304px] h-[527.58px] left-[253.97px] mix-blend-multiply opacity-0 rounded-[74.735px] top-[145.67px] w-[804.56px]" data-node-id="2328:4640" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Ambient gaze glow">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[74.735px] size-full" src={imgAmbientGazeGlow} />
              </motion.div>
              <motion.div className="absolute bg-[#e9e8ff] blur-[37.114px] h-[519.347px] left-[253.97px] opacity-0 rounded-[74.735px] top-[145.67px] w-[792.004px]" data-node-id="2328:4641" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Purple gaze glow" />
              <div className="absolute h-[506.68px] left-[263.47px] rounded-[74.735px] top-[156.44px] w-[772.687px]" data-node-id="2328:4642" data-name="Landscape window">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[74.735px] size-full" src={imgLandscapeWindow} />
              </div>
              <motion.div className="absolute left-[580.15px] size-[31.667px] top-[678.95px]" data-node-id="2328:4643" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · left dot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGazeLeftDot} />
              </motion.div>
              <motion.div className="absolute left-[668.18px] size-[31.667px] top-[678.95px]" data-node-id="2328:4644" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · right dot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGazeRightDot} />
              </motion.div>
              <motion.div className="absolute h-[70.302px] left-[573.18px] opacity-0 top-[728.35px] w-[126.67px]" data-node-id="2328:4645" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · eye">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGazeEye} />
              </motion.div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[calc(50%+0.32px)] not-italic text-[#7979ff] text-[30.401px] text-center top-[65.87px] w-[1261.633px]" data-node-id="2328:4646">
                <span className="font-sans font-extrabold leading-[normal]">Idle</span>
                <span className="leading-[normal]">{`→ Gaze Enter, Ready State `}</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[640.32px] not-italic opacity-0 text-[#7979ff] text-[30.401px] text-center top-[65.87px] w-[1261.633px]" data-node-id="2328:4647">
                <span className="leading-[normal]">{`Idle→ `}</span>
                <span className="font-sans font-bold leading-[normal]">Gaze Enter, Ready State</span>
              </p>
            </div></ScaledFigure>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:3966" data-name="Why 0.3 Seconds?">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2257:3967">
            Why 0.3 Seconds?
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:3968" data-name="Paragraphs">
            <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3969">
              Based on internal testing (0.1s–0.5s), we found that 0.3 seconds provided the best balance between preventing accidental activation and avoiding noticeable delay.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 py-16 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2257:3970" data-name="Window Movement">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2257:3971">
          Window Movement
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:3972" data-name="Single-Hand Pinch + Drag">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2257:3973">
            Single-Hand Pinch + Drag
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:3974" data-name="Paragraphs">
            <div className="[word-break:break-word] font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:3975">
              <p className="leading-[1.4] mb-0">Single-hand pinch → movement mode</p>
              <p className="leading-[1.4] mb-0">{`Moves hand forward/backward & left/right → adjust the window’s position and distance`}</p>
              <p className="leading-[1.4] mb-0">Releasing the pinch → completes placement</p>
              <p className="leading-[1.4]">The interaction mimics the real-world action of “picking up an object and moving it.”</p>
            </div>
          </div>
          <div className="bg-[white] content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2257:3983" data-name="Single-Hand Pinch + Drag / Media 1">
            <ScaledFigure width={1278} height={797.4061889648438}><div className="aspect-[1278/797.4061889648438] bg-white overflow-clip relative shrink-0 w-full" data-node-id="2323:4068" data-name="Gaze & pinch · Motion">
              <motion.div className="absolute h-[526.756px] left-[253.58px] top-[145.44px] w-[803.303px]" data-node-id="2323:4069" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Ambient glow · continuous transform">
                <motion.div className="absolute blur-[18.971px] h-[526.756px] left-0 mix-blend-multiply opacity-0 rounded-[74.619px] top-0 w-[803.303px]" data-node-id="2323:4070" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Ambient glow · moving">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[74.619px] size-full" src={imgAmbientGazeGlow} />
                </motion.div>
              </motion.div>
              <motion.div className="absolute h-[518.535px] left-[253.58px] top-[145.44px] w-[790.766px]" data-node-id="2323:4072" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Purple glow · continuous transform">
                <motion.div className="absolute bg-[#e9e8ff] blur-[37.056px] h-[518.535px] left-0 opacity-0 rounded-[74.619px] top-0 w-[790.766px]" data-node-id="2323:4073" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Purple glow · moving" />
              </motion.div>
              <motion.div className="absolute h-[505.888px] left-[263.06px] top-[156.19px] w-[771.479px]" data-node-id="2323:4075" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Landscape · continuous transform">
                <motion.div className="absolute h-[505.888px] left-0 rounded-[74.619px] top-0 w-[771.479px]" data-node-id="2323:4076" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Landscape · moving">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[74.619px] size-full" src={imgLandscapeWindow} />
                </motion.div>
              </motion.div>
              <motion.div className="absolute left-[579.24px] size-[31.618px] top-[677.89px]" data-node-id="2323:4078" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · left dot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGazeLeftDot1} />
              </motion.div>
              <motion.div className="absolute left-[667.14px] size-[31.618px] top-[677.89px]" data-node-id="2323:4079" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · right dot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGazeRightDot1} />
              </motion.div>
              <motion.div className="absolute h-[25.294px] left-[579.24px] top-[681.05px] w-[119.516px]" data-node-id="2323:4080" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Grab handle · continuous transform">
                <motion.div className="absolute bg-[#7979ff] h-[25.294px] left-0 opacity-0 rounded-[54.383px] top-1/2 transform-[translateY(-50%)] w-[119.516px]" data-node-id="2323:4081" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translateY(-50%)" } as React.CSSProperties} data-name="Pinch · grab handle" />
              </motion.div>
              <motion.div className="absolute h-[70.192px] left-[572.29px] opacity-0 top-[727.21px] w-[127px]" data-node-id="2323:4083" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · eye">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGazeEye} />
              </motion.div>
              <motion.div className="absolute h-[202.355px] left-[222.59px] opacity-0 top-[592.52px] w-[220.694px]" data-node-id="2323:4084" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Pinch · hand">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPinchHand} />
              </motion.div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-1/2 not-italic text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2323:4085">
                <span className="font-sans font-extrabold leading-[normal]">Idle</span>
                <span className="leading-[normal]">→ Gaze Enter, Ready State → Pinch → Adjust → Release, Idle</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2323:4086">
                <span className="leading-[normal]">{`Idle→ `}</span>
                <span className="font-sans font-bold leading-[normal]">Gaze Enter, Ready State</span>
                <span className="leading-[normal]">{` → Pinch → Adjust → Release, Idle`}</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2323:4087">
                <span className="leading-[normal]">{`Idle→ Gaze Enter, Ready State → `}</span>
                <span className="font-sans font-extrabold leading-[normal]">Pinch</span>
                <span className="leading-[normal]">{` → Adjust → Release, Idle`}</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2323:4088">
                <span className="leading-[normal]">{`Idle→ Gaze Enter, Ready State → Pinch → `}</span>
                <span className="font-sans font-extrabold leading-[normal]">Adjust</span>
                <span className="leading-[normal]">{` → Release, Idle`}</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2323:4089">
                <span className="leading-[normal]">{`Idle→ Gaze Enter, Ready State → Pinch → Adjust → `}</span>
                <span className="font-sans font-extrabold leading-[normal]">Release, Idle</span>
              </p>
            </div></ScaledFigure>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[color:black] w-full" data-node-id="2257:3984" data-name="Movement State Differentiation">
          <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2257:3985">
            Movement State Differentiation
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2257:3986" data-name="Paragraphs">
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3987">
              Based on user intent, we distinguish between:
            </p>
            <ul className="block font-sans font-semibold leading-[0] list-disc not-italic relative shrink-0 w-full" data-node-id="2257:3988">
              <li className="mb-0 ms-[24px]">
                <span className="leading-[26px]">Adjustment</span>
              </li>
              <li className="ms-[24px]">
                <span className="leading-[26px]">Follow-along movement</span>
              </li>
            </ul>
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 w-full" data-node-id="2257:3990">
              The system calculates the average window movement speed to determine the interaction mode.
            </p>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:3991" data-name="Static Adjustment">
          <MovementComparisonTable />
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 py-16 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2257:4002" data-name="Window Scaling">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2257:4003">
          Window Scaling
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:4004" data-name="Two-Hand Pinch + Stretch">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2257:4005">
            Two-Hand Pinch + Stretch
          </p>
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:4006" data-name="Paragraphs">
            <p className="relative shrink-0 w-full" data-node-id="2257:4007">
              When the user performs pinch gestures with both hands, the system enters scaling mode.
            </p>
            <p className="relative shrink-0 w-full" data-node-id="2257:4008">
              Move hands outward → Increase window size
            </p>
            <p className="relative shrink-0 w-full" data-node-id="2257:4009">
              Move hands inward → Decrease window size
            </p>
          </div>
          <div className="bg-[white] content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2257:4010" data-name="Two-Hand Pinch + Stretch / Media 1">
            <ScaledFigure width={1278} height={797.40625}><div className="aspect-[1278/797.40625] bg-white overflow-clip relative shrink-0 w-full" data-node-id="2325:4570" data-name="Two-hand resize · Motion">
              <motion.div className="absolute blur-[37.246px] h-[526.756px] left-[253.58px] mix-blend-multiply opacity-0 rounded-[74.619px] top-[145.44px] w-[803.303px]" data-node-id="2325:4571" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Ambient glow">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[74.619px] size-full" src={imgAmbientGazeGlow} />
              </motion.div>
              <motion.div className="absolute bg-[#e9e8ff] blur-[37.056px] h-[518.535px] left-[253.58px] opacity-0 rounded-[74.619px] top-[145.44px] w-[790.766px]" data-node-id="2325:4572" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Purple glow" />
              <motion.div className="absolute h-[505.888px] left-[263.06px] rounded-[74.619px] top-[156.19px] w-[771.479px]" data-node-id="2325:4573" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Landscape window">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[74.619px] size-full" src={imgLandscapeWindow} />
              </motion.div>
              <motion.div className="absolute left-[579.24px] size-[31.618px] top-[677.89px]" data-node-id="2325:4574" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · left dot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGazeLeftDot2} />
              </motion.div>
              <motion.div className="absolute left-[667.14px] size-[31.618px] top-[677.89px]" data-node-id="2325:4575" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · right dot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGazeRightDot2} />
              </motion.div>
              <motion.div className="absolute h-[70.192px] left-[572.29px] opacity-0 top-[727.21px] w-[127px]" data-node-id="2325:4576" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Gaze · eye">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGazeEye} />
              </motion.div>
              <motion.div className="absolute h-[528.326px] left-[243.38px] top-[147.97px] w-[805.39px]" data-node-id="2325:4577" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Pinch · corner guides">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPinchCornerGuides} />
              </motion.div>
              <motion.div className="absolute h-[202.355px] left-0 opacity-0 top-[595.05px] w-[220.694px]" data-node-id="2325:4578" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Pinch · left hand">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPinchHand} />
              </motion.div>
              <div className="absolute flex h-[202.355px] items-center justify-center left-[1057.31px] top-[595.05px] w-[220.694px]" data-node-id="2325:4579">
                <div className="flex-none transform-[matrix(-1,_0,_0,_1,_0,_0)]">
                  <motion.div className="h-[202.355px] opacity-0 relative w-[220.694px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2325:4579" data-name="Pinch · right hand">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPinchHand} />
                  </motion.div>
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-1/2 not-italic text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2325:4580">
                <span className="font-sans font-extrabold leading-[normal]">Idle</span>
                <span className="leading-[normal]">→ Gaze Enter, Ready State → Pinch → Adjust → Release, Idle</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2325:4581">
                <span className="leading-[normal]">{`Idle→ `}</span>
                <span className="font-sans font-bold leading-[normal]">Gaze Enter, Ready State</span>
                <span className="leading-[normal]">{` → Pinch → Adjust → Release, Idle`}</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2325:4582">
                <span className="leading-[normal]">{`Idle→ Gaze Enter, Ready State → `}</span>
                <span className="font-sans font-extrabold leading-[normal]">Pinch</span>
                <span className="leading-[normal]">{` → Adjust → Release, Idle`}</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2325:4583">
                <span className="leading-[normal]">{`Idle→ Gaze Enter, Ready State → Pinch → `}</span>
                <span className="font-sans font-extrabold leading-[normal]">Adjust</span>
                <span className="leading-[normal]">{` → Release, Idle`}</span>
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[0] left-[639px] not-italic opacity-0 text-[#7979ff] text-[30.353px] text-center top-[65.77px] w-[1227.411px]" data-node-id="2325:4584">
                <span className="leading-[normal]">Idle→ Gaze Enter, Ready State → Pinch → Adjust →</span>
                <span className="font-sans font-extrabold leading-[normal]">{` Release, Idle`}</span>
              </p>
            </div></ScaledFigure>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 py-16 sm:px-10 lg:px-20 relative shrink-0 w-full" data-node-id="2257:4011" data-name="Improving Stability: Error Prevention & Engineering Tuning">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2257:4012">{`Improving Stability: Error Prevention & Engineering Tuning`}</p>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:4013" data-name="Interaction Zone">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2257:4014">
            Interaction Zone
          </p>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:4015" data-name="Enter Restricted, Interaction Unrestricted">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2257:4016">
            Enter Restricted, Interaction Unrestricted
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:4017" data-name="Paragraphs">
            <ul className="[word-break:break-word] block font-sans font-normal leading-[0] list-disc relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:4018">
              <li className="mb-0 ms-[24px]">
                <span className="leading-[1.4]">{`The user's hands must first enter a clearly defined interaction zone, with hands raised above waist level and recognized within a specific height range. This prevents accidental activation when hands are naturally resting on a desk or on the user's lap. `}</span>
              </li>
              <li className="ms-[24px]">
                <span className="leading-[1.4]">After entering window interaction mode, the interaction area is no longer restricted, preventing interruptions during continuous manipulation.</span>
              </li>
            </ul>
          </div>
          <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0 w-full" data-node-id="2349:596">
            <ScaledFigure width={426} height={564}><div className="h-[564px] mix-blend-darken relative shrink-0 w-[426px]" data-node-id="2349:594" data-name="image 10">
              <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage10} />
            </div></ScaledFigure>
            <ScaledFigure width={482} height={564}><div className="h-[564px] mix-blend-darken relative shrink-0 w-[482px]" data-node-id="2353:803" data-name="image 11">
              <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage11} />
            </div></ScaledFigure>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:4027" data-name="Interruption Prevention">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2257:4028">
            Interruption Prevention
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2257:4029" data-name="Paragraphs">
            <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:4030">
              During window manipulation, if either hand leaves the interaction range or releases the pinch, the system waits 0.1 seconds before ending the interaction. If the user returns within 0.1 seconds while maintaining the pinch, the system interprets it as an accidental interruption and continues the interaction.
            </p>
          </div>
          <ScaledFigure width={1280} height={798.654}><div className="bg-white h-[798.654px] overflow-clip relative shrink-0 w-full" data-node-id="2353:741" data-name="Interruption tolerance · 100 ms · Motion">
            <div className="[word-break:break-word] absolute h-[114.003px] left-[44.33px] not-italic top-[25.33px] w-[1191.331px]" data-node-id="2353:742" data-name="Rule heading">
              <p className="absolute font-sans font-extrabold leading-[43.068px] left-0 text-[#5546c8] text-[34.201px] top-[27.23px] w-[880.356px]" data-node-id="2353:744">
                0.1 s interruption tolerance
              </p>
              <p className="absolute font-sans font-extralight leading-[22.801px] left-0 text-[#252534] text-[16.467px] top-[79.8px] w-[1191.331px]" data-node-id="2353:745">
                Either hand leaves the interaction range or releases the pinch → wait before ending.
              </p>
              <p className="absolute font-sans font-bold leading-[22.801px] left-[924.69px] text-[#5b4ba5] text-[16.467px] top-[30.4px] w-[266.64px]" data-node-id="2353:746">
                10× SLOW MOTION
              </p>
              <p className="absolute font-sans font-extralight leading-[19px] left-[924.69px] text-[#5f5f73] text-[13.934px] top-[58.27px] w-[266.64px]" data-node-id="2353:747">
                100 ms shown over 1 second
              </p>
            </div>
            <div className="absolute h-[563.681px] left-0 top-[158.34px] w-[633.35px]" data-node-id="2353:748" data-name="Return and continue">
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[20.901px] left-[44.33px] not-italic text-[#5546c8] text-[15.2px] top-0 w-[538.347px] whitespace-pre-wrap" data-node-id="2353:749">{`01  RETURN WITHIN 0.1 s`}</p>
              <p className="[word-break:break-word] absolute font-sans font-extralight leading-[24.067px] left-[44.33px] not-italic text-[#252534] text-[17.734px] top-[29.13px] w-[538.347px]" data-node-id="2353:750">
                Pinch maintained · return at 80 ms
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[15.834px] left-[126.67px] not-italic text-[#5f5f73] text-[11.4px] top-[59.53px] w-[430.678px]" data-node-id="2353:751">
                INTERACTION RANGE
              </p>
              <div className="absolute border-[#a3a3b8] border-[0.95px] border-dashed h-[316.675px] left-[126.67px] rounded-[39.268px] top-[79.8px] w-[430.678px]" data-node-id="2353:752" data-name="Recovery interaction range" />
              <motion.div className="absolute h-[285.007px] left-[129.84px] top-[101.34px] w-[418.011px]" data-node-id="2353:753" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Recovery · continuous window">
                <div className="absolute blur-[9.5px] h-[263.79px] left-[7.92px] mix-blend-multiply rounded-[37.368px] top-[7.28px] w-[402.28px]" data-node-id="2353:754" data-name="Recovery ambient glow">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[37.368px] size-full" src={imgAmbientGazeGlow} />
                </div>
                <div className="absolute bg-[rgba(233,232,255,0.36)] blur-[18.557px] h-[259.673px] left-[7.92px] rounded-[37.368px] top-[7.28px] w-[396.002px]" data-node-id="2353:755" data-name="Recovery purple glow" />
                <div className="absolute h-[253.34px] left-[12.67px] rounded-[37.368px] top-[12.67px] w-[386.343px]" data-node-id="2353:756" data-name="Recovery landscape">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[37.368px] size-full" src={imgLandscapeWindow} />
                </div>
                <div className="absolute h-[264.576px] left-[2.81px] top-[8.55px] w-[403.325px]" data-node-id="2353:757" data-name="Recovery pinch corner guides">
                  <div className="absolute inset-[-0.84%_-0.55%]">
                    <img alt="" className="block max-w-none size-full" src={imgRecoveryPinchCornerGuides} />
                  </div>
                </div>
              </motion.div>
              <motion.div className="absolute h-[101.336px] left-[69.67px] shadow-[0px_0.633px_1.9px_0px_rgba(31,31,51,0.25)] top-[345.18px] w-[110.52px]" data-node-id="2353:758" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Recovery · left pinching hand">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPinchHand} />
              </motion.div>
              <div className="absolute flex h-[101.336px] items-center justify-center left-[472.16px] top-[345.18px] w-[110.52px]" data-node-id="2353:759">
                <div className="flex-none transform-[matrix(-1,_0,_0,_1,_0,_0)]">
                  <motion.div className="h-[101.336px] relative shadow-[0px_0.633px_1.9px_0px_rgba(31,31,51,0.25)] w-[110.52px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2353:759" data-name="Recovery · right pinching hand">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPinchHand} />
                  </motion.div>
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-bold leading-[17.1px] left-[345.18px] not-italic text-[#5b4ba5] text-[12.667px] text-center top-[397.74px] w-[297.674px]" data-node-id="2353:760">
                PINCH HELD THROUGHOUT
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[15.834px] left-[126.67px] not-italic text-[#5f5f73] text-[11.4px] top-[457.28px] w-[209.005px]" data-node-id="2353:761">
                GRACE PERIOD
              </p>
              <p className="-translate-x-full [word-break:break-word] absolute font-sans font-bold leading-[19px] left-[557.35px] not-italic text-[#5b4ba5] text-[13.934px] text-right top-[454.74px] w-[224.839px]" data-node-id="2353:762">
                Return at 80 ms
              </p>
              <div className="absolute bg-[#dddde8] h-[3.167px] left-[126.67px] rounded-[1.583px] top-[483.88px] w-[430.678px]" data-node-id="2353:763" data-name="Recovery timer track" />
              <motion.div className="absolute bg-[#7979ff] h-[3.167px] left-[126.67px] rounded-[1.583px] top-[483.88px] w-[0.006px]" data-node-id="2353:764" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Recovery elapsed timer" />
              <div className="absolute bg-[#77778c] h-[18.367px] left-[556.71px] top-[476.28px] w-[1.267px]" data-node-id="2353:765" data-name="Recovery 100 ms deadline" />
              <motion.div className="absolute bg-[#6353cc] h-[18.367px] left-[470.58px] opacity-0 top-[476.28px] w-[1.267px]" data-node-id="2353:766" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Recovery decision marker" />
              <p className="[word-break:break-word] absolute font-sans font-extralight leading-[17.1px] left-[126.67px] not-italic text-[#5f5f73] text-[12.667px] top-[498.45px] w-[126.67px]" data-node-id="2353:767">
                0 ms
              </p>
              <p className="-translate-x-full [word-break:break-word] absolute font-sans font-extralight leading-[17.1px] left-[557.35px] not-italic text-[#5f5f73] text-[12.667px] text-right top-[498.45px] w-[126.67px]" data-node-id="2353:768">
                100 ms
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[25.967px] left-[126.67px] not-italic text-[#252534] text-[19px] top-[527.58px] w-[462.345px]" data-node-id="2353:769">
                Manipulating window
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[25.967px] left-[126.67px] not-italic opacity-0 text-[#5b4ba5] text-[19px] top-[527.58px] w-[462.345px]" data-node-id="2353:770">
                Waiting · interaction retained
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[25.967px] left-[126.67px] not-italic opacity-0 text-[#5546c8] text-[19px] top-[527.58px] w-[462.345px]" data-node-id="2353:771">
                Continue the same interaction
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[17.1px] left-[345.18px] not-italic opacity-0 text-[#5f5f73] text-[12.667px] text-center top-[377.48px] w-[297.674px]" data-node-id="2353:772">
                One hand briefly leaves the range
              </p>
            </div>
            <div className="absolute h-[563.681px] left-[646.65px] top-[158.34px] w-[633.35px]" data-node-id="2353:773" data-name="Timeout and end">
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[20.901px] left-[12.67px] not-italic text-[#5546c8] text-[15.2px] top-0 w-[538.347px] whitespace-pre-wrap" data-node-id="2353:774">{`02  NO RECOVERY WITHIN 0.1 s`}</p>
              <p className="[word-break:break-word] absolute font-sans font-extralight leading-[24.067px] left-[12.67px] not-italic text-[#252534] text-[17.734px] top-[29.13px] w-[538.347px]" data-node-id="2353:775">
                Pinch released · end at 100 ms
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[15.834px] left-[95px] not-italic text-[#5f5f73] text-[11.4px] top-[59.53px] w-[430.678px]" data-node-id="2353:776">
                INTERACTION RANGE
              </p>
              <div className="absolute border-[#a3a3b8] border-[0.95px] border-dashed h-[316.675px] left-[95px] rounded-[39.268px] top-[79.8px] w-[430.678px]" data-node-id="2353:777" data-name="Timeout interaction range" />
              <motion.div className="absolute h-[285.007px] left-[98.17px] top-[101.34px] w-[418.011px]" data-node-id="2353:778" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Timeout · continuous window">
                <motion.div className="absolute blur-[9.5px] h-[263.79px] left-[7.92px] mix-blend-multiply rounded-[37.368px] top-[7.28px] w-[402.28px]" data-node-id="2353:779" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Timeout ambient glow">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[37.368px] size-full" src={imgAmbientGazeGlow} />
                </motion.div>
                <motion.div className="absolute bg-[rgba(233,232,255,0.36)] blur-[18.557px] h-[259.673px] left-[7.92px] rounded-[37.368px] top-[7.28px] w-[396.002px]" data-node-id="2353:780" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Timeout purple glow" />
                <div className="absolute h-[253.34px] left-[12.67px] rounded-[37.368px] top-[12.67px] w-[386.343px]" data-node-id="2353:781" data-name="Timeout landscape">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[37.368px] size-full" src={imgLandscapeWindow} />
                </div>
                <motion.div className="absolute h-[264.576px] left-[2.81px] top-[8.55px] w-[403.325px]" data-node-id="2353:782" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Timeout pinch corner guides">
                  <div className="absolute inset-[-0.84%_-0.55%]">
                    <img alt="" className="block max-w-none size-full" src={imgTimeoutPinchCornerGuides} />
                  </div>
                </motion.div>
              </motion.div>
              <motion.div className="absolute h-[101.336px] left-[38px] shadow-[0px_0.633px_1.9px_0px_rgba(31,31,51,0.25)] top-[345.18px] w-[110.52px]" data-node-id="2353:783" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Timeout · left pinching hand">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPinchHand} />
              </motion.div>
              <div className="absolute flex h-[101.336px] items-center justify-center left-[440.49px] top-[345.18px] w-[110.52px]" data-node-id="2353:784">
                <div className="flex-none transform-[matrix(-1,_0,_0,_1,_0,_0)]">
                  <motion.div className="h-[101.336px] relative shadow-[0px_0.633px_1.9px_0px_rgba(31,31,51,0.25)] w-[110.52px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2353:784" data-name="Timeout · right pinching hand">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPinchHand} />
                  </motion.div>
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-bold leading-[17.1px] left-[313.51px] not-italic text-[#5b4ba5] text-[12.667px] text-center top-[397.74px] w-[297.674px]" data-node-id="2353:785">
                BOTH HANDS PINCHING
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-bold leading-[17.1px] left-[313.51px] not-italic opacity-0 text-[#5b4ba5] text-[12.667px] text-center top-[397.74px] w-[297.674px]" data-node-id="2353:786">
                PINCH RELEASED
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[15.834px] left-[95px] not-italic text-[#5f5f73] text-[11.4px] top-[457.28px] w-[209.005px]" data-node-id="2353:787">
                GRACE PERIOD
              </p>
              <p className="-translate-x-full [word-break:break-word] absolute font-sans font-bold leading-[19px] left-[525.68px] not-italic text-[#5b4ba5] text-[13.934px] text-right top-[454.74px] w-[224.839px]" data-node-id="2353:788">
                Timeout at 100 ms
              </p>
              <div className="absolute bg-[#dddde8] h-[3.167px] left-[95px] rounded-[1.583px] top-[483.88px] w-[430.678px]" data-node-id="2353:789" data-name="Timeout timer track" />
              <motion.div className="absolute bg-[#7979ff] h-[3.167px] left-[95px] rounded-[1.583px] top-[483.88px] w-[0.006px]" data-node-id="2353:790" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Timeout elapsed timer" />
              <div className="absolute bg-[#77778c] h-[18.367px] left-[525.05px] top-[476.28px] w-[1.267px]" data-node-id="2353:791" data-name="Timeout 100 ms deadline" />
              <motion.div className="absolute bg-[#6353cc] h-[18.367px] left-[525.05px] opacity-0 top-[476.28px] w-[1.267px]" data-node-id="2353:792" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Timeout decision marker" />
              <p className="[word-break:break-word] absolute font-sans font-extralight leading-[17.1px] left-[95px] not-italic text-[#5f5f73] text-[12.667px] top-[498.45px] w-[126.67px]" data-node-id="2353:793">
                0 ms
              </p>
              <p className="-translate-x-full [word-break:break-word] absolute font-sans font-extralight leading-[17.1px] left-[525.68px] not-italic text-[#5f5f73] text-[12.667px] text-right top-[498.45px] w-[126.67px]" data-node-id="2353:794">
                100 ms
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[25.967px] left-[95px] not-italic text-[#252534] text-[19px] top-[527.58px] w-[462.345px]" data-node-id="2353:795">
                Manipulating window
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[25.967px] left-[95px] not-italic opacity-0 text-[#5b4ba5] text-[19px] top-[527.58px] w-[462.345px]" data-node-id="2353:796">
                Waiting · interaction retained
              </p>
              <p className="[word-break:break-word] absolute font-sans font-bold leading-[25.967px] left-[95px] not-italic opacity-0 text-[#252534] text-[19px] top-[527.58px] w-[462.345px]" data-node-id="2353:797">
                Interaction ended
              </p>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-sans font-extralight leading-[17.1px] left-[313.51px] not-italic opacity-0 text-[#5f5f73] text-[12.667px] text-center top-[377.48px] w-[297.674px]" data-node-id="2353:798">
                One hand releases the pinch
              </p>
            </div>
          </div></ScaledFigure>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2257:4036" data-name="Parameter Tuning">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2257:4037">
            Parameter Tuning
          </p>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2257:4038" data-name="Parameter Tuning / Table">
            <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:4039" data-name="Table headings">
              <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:4040" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-[488px]" data-node-id="2257:4041">
                  Parameter
                </p>
              </div>
              <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[760px]" data-node-id="2257:4042" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-full" data-node-id="2257:4043">
                  Goal
                </p>
              </div>
            </div>
            <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:4044" data-name="Table row">
              <div className="bg-[white] content-stretch flex gap-[8px] items-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:4045" data-name="Cell">
                <div className="relative shrink-0 size-[24px]" data-node-id="2356:3" data-name="Gaze Enter Time / Icon">
                  <div className="absolute left-0 overflow-clip size-[24px] top-0" data-node-id="2356:34" data-name="Frame">
                    <div className="absolute bottom-[37.5%] left-[12.5%] right-[12.5%] top-1/4" data-node-id="2356:35" data-name="eye">
                      <div className="absolute inset-[-8.89%_-4.44%]">
                        <img alt="" className="block max-w-none size-full" src={imgEye} />
                      </div>
                    </div>
                    <div className="absolute bottom-[22.92%] left-3/4 right-[12.5%] top-[64.58%]" data-node-id="2356:38" data-name="clock-hands">
                      <div className="absolute inset-[-26.67%]">
                        <img alt="" className="block max-w-none size-full" src={imgClockHands} />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.4] min-w-px relative text-[16px] text-[color:black]" data-node-id="2257:4046">
                  Gaze Enter Time
                </p>
              </div>
              <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[760px]" data-node-id="2257:4047" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:4048">
                  Balance efficiency and accidental activation prevention
                </p>
              </div>
            </div>
            <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:4049" data-name="Table row">
              <div className="bg-[white] content-stretch flex gap-[8px] items-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:4050" data-name="Cell">
                <div className="relative shrink-0 size-[24px]" data-node-id="2356:41" data-name="Pinch Threshold / Icon">
                  <div className="absolute left-0 overflow-clip size-[24px] top-0" data-node-id="2356:88" data-name="Frame">
                    <div className="absolute inset-[11.67%_21.36%_11.67%_19.47%]" data-node-id="2356:89" data-name="pinch-hand">
                      <div className="absolute inset-[-4.35%_-5.63%_-4.35%_-5.65%]">
                        <img alt="" className="block max-w-none size-full" src={imgPinchHand1} />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.4] min-w-px relative text-[16px] text-[color:black]" data-node-id="2257:4051">
                  Pinch Threshold (distance between index finger and thumb)
                </p>
              </div>
              <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[760px]" data-node-id="2257:4052" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:4053">
                  Ensure stable gesture recognition
                </p>
              </div>
            </div>
            <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-full" data-node-id="2257:4054" data-name="Table row">
              <div className="bg-[white] content-stretch flex gap-[8px] items-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2257:4055" data-name="Cell">
                <div className="relative shrink-0 size-[24px]" data-node-id="2356:92" data-name="Mapping / Icon">
                  <div className="absolute left-0 overflow-clip size-[24px] top-0" data-node-id="2356:117" data-name="Frame">
                    <div className="absolute inset-[11.67%]" data-node-id="2356:118" data-name="window">
                      <div className="absolute inset-[-4.35%]">
                        <img alt="" className="block max-w-none size-full" src={imgWindow} />
                      </div>
                    </div>
                    <div className="absolute inset-[31.25%]" data-node-id="2356:120" data-name="resize-arrow">
                      <div className="absolute inset-[-8.89%]">
                        <img alt="" className="block max-w-none size-full" src={imgResizeArrow} />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[1.4] min-w-px relative text-[16px] text-[color:black]" data-node-id="2257:4056">
                  Mapping parameters for single-hand movement, two-hand scaling, and window adjustment
                </p>
              </div>
              <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[760px]" data-node-id="2257:4057" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2257:4058">
                  Improve efficiency and controllability
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-6 py-16 sm:px-10 lg:px-20 relative shrink-0 text-[color:black] w-full" data-node-id="2257:4072" data-name="Key Insights">
        <p className="font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] w-full" data-node-id="2257:4073">
          Key Insights
        </p>
        <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2257:4074" data-name="Paragraphs">
          <ul className="block relative shrink-0 w-full" data-node-id="2257:4075">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Hand Gesture is better suited for spatial manipulation rather than target selection.</span>
            </li>
          </ul>
          <ul className="block relative shrink-0 w-full" data-node-id="2257:4076">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Although Gaze can help users naturally focus on interaction targets, its precision is limited, and frequent head-based control can cause neck fatigue.</span>
            </li>
          </ul>
          <ul className="block relative shrink-0 w-full" data-node-id="2257:4077">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Hand Gesture should follow natural physical interactions instead of replicating traditional input methods.</span>
            </li>
          </ul>
          <ul className="block relative shrink-0 w-full" data-node-id="2257:4078">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Hand Ray essentially imitates mouse or controller ray interaction, which does not align with intuitive physical behavior.</span>
            </li>
          </ul>
          <ul className="block relative shrink-0 w-full" data-node-id="2257:4079">
            <li className="leading-[1.4] list-disc ms-[24px]">
              {`Gestures such as picking up, placing, and dragging objects `}
              <span className="[word-break:break-word] font-sans font-normal">better match real-world interaction habits.</span>
              {` `}
              <span className="[word-break:break-word] font-sans font-normal">Therefore, spatial interactions should prioritize intuitive gestures rather than directly adapting existing ray-based interaction patterns.</span>
            </li>
          </ul>
          <ul className="block relative shrink-0 w-full" data-node-id="2257:4082">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Different input modalities should serve different responsibilitie, instead of replacing each other.</span>
            </li>
          </ul>
          <ul className="block relative shrink-0 w-full" data-node-id="2257:4084">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Beyond interaction logic, additional engineering mechanisms and system-level considerations are necessary to improve robustness and reliability.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
