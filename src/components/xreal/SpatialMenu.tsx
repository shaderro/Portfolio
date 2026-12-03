"use client";
import { ScaledFigure } from "./ScaledFigure";

const assetPathPrefix = "/images/xreal/menu";
import { motion } from "framer-motion";
const imgPdfP1SpatialMenuOverview = `${assetPathPrefix}/ba024.png`;
const imgPdfP4TriggerAndConfirmation = `${assetPathPrefix}/f8c41.png`;
const imgPdfP5RadialMenuInteraction = `${assetPathPrefix}/7d09a.png`;
const imgImage12 = `${assetPathPrefix}/3a651.png`;
const img = `${assetPathPrefix}/64a1b.png`;
const imgPdfP9GlobalFunctions = `${assetPathPrefix}/fe5aa.png`;
const imgPdfP9ContextualFunctions = `${assetPathPrefix}/b8e1b.png`;
const imgImage13 = `${assetPathPrefix}/a66ee.png`;
const img1 = `${assetPathPrefix}/d33b0.svg`;
const img2 = `${assetPathPrefix}/f5239.svg`;
const img3 = `${assetPathPrefix}/8bf20.svg`;
const imgRectangle3470355 = `${assetPathPrefix}/d8302.svg`;
const imgSound = `${assetPathPrefix}/93188.svg`;
const imgGroup1312316523 = `${assetPathPrefix}/b5bcd.svg`;
const imgHome = `${assetPathPrefix}/de41f.svg`;
const imgUnion = `${assetPathPrefix}/e1b9c.svg`;
const imgUnion1 = `${assetPathPrefix}/b8688.svg`;
const imgGroup1717 = `${assetPathPrefix}/e701c.svg`;
const img4 = `${assetPathPrefix}/1e451.svg`;
const imgGroup1716 = `${assetPathPrefix}/33123.svg`;
const imgGroup2401 = `${assetPathPrefix}/703f5.svg`;
const imgEllipse = `${assetPathPrefix}/853c1.svg`;
const imgSound1 = `${assetPathPrefix}/91a46.svg`;
const img5 = `${assetPathPrefix}/75fd5.svg`;
const imgGroup2402 = `${assetPathPrefix}/ffc23.svg`;
const imgEllipse1 = `${assetPathPrefix}/866fa.svg`;

export default function GestureBasedSpatialMenu() {
  return (
    <div className="bg-[white] content-stretch flex flex-col items-start relative size-full" data-node-id="2260:3819" data-name="Gesture-Based Spatial Menu">
      <div className="bg-[white] content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="2260:3820" data-name="Gesture-Based Spatial Menu">
        <h1 className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[48px] text-[color:black] w-full" data-node-id="2260:3821">
          Gesture-Based Spatial Menu
        </h1>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3822" data-name="Global Menu Invocation and Interaction in Spatial Environment">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2260:3823">
            Global Menu Invocation and Interaction in Spatial Environment
          </p>
        </div>
        <ScaledFigure width={1000} height={526}><div className="h-[526px] relative shrink-0 w-[1000px]" data-node-id="2360:1173" data-name="PDF p1 — Spatial menu overview">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[154.33%] left-0 max-w-none top-[-24.71%] w-full" src={imgPdfP1SpatialMenuOverview} />
          </div>
        </div></ScaledFigure>
      </div>
      <div className="[word-break:break-word] bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 text-[color:black] w-full" data-node-id="2260:3825" data-name="Background & Design Goals">
        <p className="font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] w-full" data-node-id="2260:3826">{`Background & Design Goals`}</p>
        <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2260:3827" data-name="Paragraphs">
          <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3828">{`In XR gesture interaction, if the global menu continues to rely on non-gesture interaction patterns (such as dropdown panels or physical shortcut buttons), it interrupts the user's current task flow.`}</p>
          <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3829">
            Therefore, this project aimed to design:
          </p>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3831">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">A complete interaction system including:</span>
            </li>
          </ul>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3832">
            <ul>
              <li className="list-disc ms-[48px]">
                <span className="leading-[1.4]">Menu invocation method</span>
              </li>
            </ul>
          </ul>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3833">
            <ul>
              <li className="list-disc ms-[48px]">
                <span className="leading-[1.4]">Interaction method</span>
              </li>
            </ul>
          </ul>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3834">
            <ul>
              <li className="list-disc ms-[48px]">
                <span className="leading-[1.4]">UI behavior and visual style</span>
              </li>
            </ul>
          </ul>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="2260:3835" data-name="Design Principles">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2260:3836">
          Design Principles
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2260:3837" data-name="Paragraphs">
          <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3838">
            The design followed three key principles:
          </p>
        </div>
        <div className="content-stretch flex gap-[24px] h-[180px] items-start overflow-clip relative shrink-0 w-full" data-node-id="2362:2" data-name="Design Principles / Three outlined cards">
          <div className="[word-break:break-word] bg-[white] border border-[black] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[24px] relative text-[color:black]" data-node-id="2260:3839" data-name="Easy to Remember">
            <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] w-full" data-node-id="2260:3840">
              Easy to Remember
            </p>
            <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3841" data-name="Paragraphs">
              <ul className="block relative shrink-0 w-full" data-node-id="2260:3842">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Based on familiar gestures</span>
                </li>
              </ul>
              <ul className="block relative shrink-0 w-full" data-node-id="2260:3843">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Requires minimal intentional memorization</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[24px] relative" data-node-id="2260:3844" data-name="Low Accidental Activation">
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2260:3845">
              Low Accidental Activation
            </p>
            <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2260:3846" data-name="Paragraphs">
              <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3847">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Prevents unintended triggering during everyday hand movements</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[24px] relative" data-node-id="2260:3848" data-name="No Interaction Conflict">
            <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2260:3849">
              No Interaction Conflict
            </p>
            <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2260:3850" data-name="Paragraphs">
              <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3851">
                <li className="list-disc ms-[24px]">
                  <span className="leading-[1.4]">Does not conflict with existing window adjustment gestures</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 text-[color:black] w-full" data-node-id="2260:3852" data-name="My Responsibilities">
        <p className="font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] w-full" data-node-id="2260:3853">
          My Responsibilities
        </p>
        <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2260:3854" data-name="Paragraphs">
          <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3855">
            Collaborated with the UX design team (3 designers total):
          </p>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3856">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Interaction design</span>
            </li>
          </ul>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3857">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Unity prototype development and validation</span>
            </li>
          </ul>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3858">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Parameter tuning with algorithm and engineering teams</span>
            </li>
          </ul>
          <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3859">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Internal testing</span>
            </li>
          </ul>
          <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3860">
            To protect company project assets, all UI demonstrations, interaction animations (Figma), and Unity demos in this case study were independently recreated during portfolio preparation.
          </p>
          <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3861">
            They are only intended to demonstrate the interaction concepts and state logic used in the project and do not include original company design files or engineering resources.
          </p>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="2260:3862" data-name="Menu Trigger Mechanism: Detection + Confirmation">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2260:3863">
          Menu Trigger Mechanism: Detection + Confirmation
        </p>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[color:black] w-full" data-node-id="2260:3864" data-name="Paragraphs">
          <p className="font-sans font-normal leading-[0] relative shrink-0 text-[0px] w-full" data-node-id="2260:3865">
            <span className="leading-[1.4] text-[16px]">{`The system adopts a `}</span>
            <span className="font-sans font-bold leading-[1.4] text-[16px]">two-stage “Trigger + Confirmation” interaction model</span>
            <span className="leading-[1.4] text-[16px]">:</span>
          </p>
          <p className="font-sans font-bold leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:3866">
            Detect trigger gesture → After a short delay, enter confirmation state → Detect confirmation gesture → Display menu
          </p>
          <p className="font-sans font-bold leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:3867">
            Design considerations:
          </p>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3868">
            <li className="leading-[1.4] list-disc ms-[24px]">
              {`To prevent accidental activation, a `}
              <span className="[word-break:break-word] font-sans font-bold">delayed confirmation mechanism</span>
              {` was introduced. The user needs to maintain the gesture for `}
              <span className="[word-break:break-word] font-sans font-bold">0.3 seconds</span>
              {` before confirmation.`}
            </li>
          </ul>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3870">
            <ul>
              <li className="list-disc ms-[48px]">
                <span className="leading-[1.4]">(0.3s was selected based on internal testing.)</span>
              </li>
            </ul>
          </ul>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3871">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">The reverse Open Hand gesture requires the palm to face the glasses camera, reducing accidental activation during daily activities.</span>
            </li>
          </ul>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3872">
            <li className="leading-[1.4] list-disc ms-[24px]">
              {`The trigger stage provides `}
              <span className="[word-break:break-word] font-sans font-bold">immediate visual feedback</span>
              {` to avoid making the system feel unresponsive.`}
            </li>
          </ul>
          <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3873">
            <li className="list-disc ms-[24px]">
              <span className="leading-[1.4]">Animation replaces perceived delay:</span>
            </li>
          </ul>
          <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:3874">
            Users understand that maintaining the gesture until the animation completes will successfully open the menu.
          </p>
        </div>
        <div className="bg-[white] content-stretch flex flex-col h-[711.941px] items-start relative shrink-0 w-full" data-node-id="2260:3875" data-name="Menu Trigger Mechanism: Detection + Confirmation / Media 1">
          <ScaledFigure width={1265} height={691}><div className="h-[691px] relative shrink-0 w-[1265px]" data-node-id="2363:1541" data-name="PDF p4 — Trigger and confirmation">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[103.03%] left-0 max-w-none top-0 w-full" src={imgPdfP4TriggerAndConfirmation} />
            </div>
          </div></ScaledFigure>
        </div>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[color:black] w-full" data-node-id="2260:3876" data-name="Why Use Reverse Open Hand as Trigger and Pinch as Confirmation?">
          <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2260:3877">
            Why Use Reverse Open Hand as Trigger and Pinch as Confirmation?
          </p>
          <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2260:3878" data-name="Paragraphs">
            <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3879">
              Both Open Hand and Pinch are common and easy-to-perform gestures.
            </p>
            <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3880">
              However:
            </p>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3881">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Reverse Open Hand (palm facing the camera) is uncommon in daily behavior, reducing accidental activation.</span>
              </li>
            </ul>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3882">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Open Hand is a static gesture, making it suitable for entering a trigger state.</span>
              </li>
            </ul>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3883">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Pinch is a dynamic gesture, making it suitable for confirmation.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="2260:3884" data-name="Menu Style & Interaction Design">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2260:3885">{`Menu Style & Interaction Design`}</p>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[color:black] w-full" data-node-id="2260:3886" data-name="Solution 1: Reverse Hand — Radial Menu">
          <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2260:3887">
            Solution 1: Reverse Hand — Radial Menu
          </p>
          <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2260:3888" data-name="Paragraphs">
            <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3889">
              Interaction flow:
            </p>
            <p className="leading-[0] relative shrink-0 w-full" data-node-id="2260:3890">
              <span className="leading-[1.4]">{`Trigger menu → `}</span>
              <span className="leading-[1.4]">Radial menu expands from the cursor point</span>
              <span className="leading-[1.4]">{` → `}</span>
              <span className="leading-[1.4]">Maintain reverse Open Hand posture and move hand to select</span>
              <span className="leading-[1.4]">{` → `}</span>
              <span className="leading-[1.4]">Pinch and release to confirm selection</span>
            </p>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3897" data-name="Why use a radial menu?">
          <div className="bg-[white] content-stretch flex flex-col h-[390.496px] items-start relative shrink-0 w-full" data-node-id="2260:3902" data-name="Why use a radial menu? / Media 1">
            <div className="aspect-[3468/1058] relative shrink-0 w-full" data-node-id="2363:1544" data-name="PDF p5 — Radial menu interaction">
              <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgPdfP5RadialMenuInteraction} />
            </div>
          </div>
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] text-[color:black] w-full" data-node-id="2260:3898">
            Why use a radial menu?
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2260:3899" data-name="Paragraphs">
            <ul className="[word-break:break-word] block font-sans font-normal leading-[0] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3900">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The center area remains empty, preventing accidental selection immediately after menu activation</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3903" data-name="Solution 2: Palm-Up — Flip Menu">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2260:3904">
            Solution 2: Palm-Up — Flip Menu
          </p>
          <div className="bg-[white] content-stretch flex flex-col h-[595.819px] items-start relative shrink-0 w-full" data-node-id="2260:3914" data-name="PDF p6 — Palm-up flip menu">
            <div className="aspect-[1280/512] relative shrink-0 w-full" data-node-id="2378:3822" data-name="image 12">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[116.33%] left-0 max-w-none top-[0.09%] w-full" src={imgImage12} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3905" data-name="Paragraphs">
            <p className="relative shrink-0 w-full" data-node-id="2260:3906">
              Interaction flow:
            </p>
            <div className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="2375:2" data-name="Horizontal interaction flow">
              <p className="relative shrink-0" data-node-id="2260:3907">
                Trigger menu
              </p>
              <p className="relative shrink-0" data-node-id="2260:3908">
                →
              </p>
              <p className="relative shrink-0" data-node-id="2260:3909">
                Menu flips open from the cursor point
              </p>
              <p className="relative shrink-0" data-node-id="2260:3910">
                →
              </p>
              <p className="relative shrink-0" data-node-id="2260:3911">
                Rotate palm upward
              </p>
              <p className="relative shrink-0" data-node-id="2260:3912">
                →
              </p>
              <p className="relative shrink-0" data-node-id="2260:3913">
                Tap menu items with finger
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3915" data-name="Comparison Between Two Solutions">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2260:3916">
            Comparison Between Two Solutions
          </p>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2260:3917" data-name="Comparison Between Two Solutions / Table">
            <div className="bg-[white] border border-[black] border-solid content-stretch flex h-[52px] items-start relative shrink-0 w-full" data-node-id="2260:3918" data-name="Table headings">
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[240px]" data-node-id="2260:3919" data-name="Cell" />
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2260:3920" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-full" data-node-id="2260:3921">
                  Radial Menu
                </p>
              </div>
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2260:3922" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-full" data-node-id="2260:3923">
                  Flip Menu
                </p>
              </div>
            </div>
            <div className="bg-[white] border border-[black] border-solid content-stretch flex h-[54px] items-start relative shrink-0 w-full" data-node-id="2260:3924" data-name="Table row">
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[240px]" data-node-id="2260:3925" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3926">
                  Advantages
                </p>
              </div>
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2260:3927" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3928">
                  Intuitive spatial layout
                </p>
              </div>
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2260:3929" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3930">
                  Palm-up interaction is more comfortable
                </p>
              </div>
            </div>
            <div className="bg-[white] border border-[black] border-solid content-stretch flex h-[76px] items-start relative shrink-0 w-full" data-node-id="2260:3931" data-name="Table row">
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[240px]" data-node-id="2260:3932" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3933">
                  Limitations
                </p>
              </div>
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2260:3934" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3935">
                  Requires maintaining an unnatural reverse-hand posture
                </p>
              </div>
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] h-full items-start justify-center p-[16px] relative shrink-0 w-[520px]" data-node-id="2260:3936" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3937">
                  Less fluid than radial expansion; requires an additional flipping gesture
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start leading-[1.4] relative shrink-0 text-[color:black] w-full" data-node-id="2260:3938" data-name="Final Solution">
          <p className="font-sans font-semibold relative shrink-0 text-[28px] w-full" data-node-id="2260:3939">
            Final Solution
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2260:3940" data-name="Paragraphs">
            <p className="font-sans font-normal relative shrink-0 w-full" data-node-id="2260:3941">
              After internal A/B testing: The radial menu required users to maintain a reverse-hand posture, causing fatigue.
            </p>
            <p className="font-sans font-normal relative shrink-0 w-full" data-node-id="2260:3942">
              Most internal testers preferred the flip menu interaction.
            </p>
            <p className="font-sans font-bold relative shrink-0 w-full" data-node-id="2260:3943">
              Therefore, the final design adopted the flip menu solution.
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="2260:3944" data-name="Virtual Haptic Feedback Design">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2260:3945">
          Virtual Haptic Feedback Design
        </p>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 text-[color:black] w-full" data-node-id="2260:3946" data-name="Poke Interaction Feedback">
          <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2260:3947">
            Poke Interaction Feedback
          </p>
          <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 w-full" data-node-id="2260:3948" data-name="Paragraphs">
            <p className="leading-[0] relative shrink-0 text-[0px] w-full" data-node-id="2260:3949">
              <span className="leading-[1.4] text-[16px]">{`To avoid the uncertainty of “poking the air,” the system uses `}</span>
              <span className="font-sans font-bold leading-[1.4] text-[16px]">visual feedback to simulate physical interaction feedback</span>
              <span className="leading-[1.4] text-[16px]">.</span>
            </p>
            <p className="leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:3950">
              A multi-layer feedback system was designed for finger tapping:
            </p>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3951" data-name="1. Proximity Feedback">
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative text-[color:black]" data-node-id="2260:3953" data-name="Paragraphs">
            <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] w-full" data-node-id="2260:3952">
              1. Proximity Feedback
            </p>
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:3954">
              When the index finger approaches a UI component:
            </p>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3955">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">A visual focus point appears on the button</span>
              </li>
            </ul>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3956">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The closer the finger gets, the stronger the focus effect becomes</span>
              </li>
            </ul>
          </div>
          <ScaledFigure width={650} height={600}><div className="content-stretch flex flex-col h-[600px] items-start justify-center overflow-clip relative shrink-0 w-[650px]" data-node-id="2381:3884" data-name="指尖感应 · 聚光 Motion">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="2381:3885" data-name="感应场景">
              <div className="bg-[rgba(122,120,255,0.68)] border-[#7979ff] border-[1.133px] border-solid col-1 h-[127.454px] ml-0 mt-[113.94px] relative rounded-[28px] row-1 w-[179.058px]" data-node-id="2381:3886" data-name="感应区域" />
              <div className="col-1 flex h-[682.085px] items-center justify-center ml-[108px] mt-0 relative row-1 w-[622.864px]" data-node-id="2381:3887">
                <div className="flex-none transform-[matrix(0.7986354827880859,_-0.6018150448799133,_0.6018150448799133,_0.7986354827880859,_0,_0)]">
                  <motion.div className="h-[616.349px] relative w-[315.457px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2381:3887" data-name="手指 · 靠近">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-[152.84%] left-[-229.79%] max-w-none top-[-28.05%] w-[397.92%]" src={img} />
                    </div>
                  </motion.div>
                </div>
              </div>
              <motion.div className="col-1 ml-[125.56px] mt-[141.93px] relative row-1 size-[52px]" data-node-id="2381:3888" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="光点 · 聚拢变亮">
                <div className="absolute inset-[-30.77%]">
                  <img alt="" className="block max-w-none size-full" src={img1} />
                </div>
              </motion.div>
            </div>
          </div></ScaledFigure>
        </div>
        <div className="bg-[white] content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3957" data-name="2. Touch Feedback">
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative text-[color:black]" data-node-id="2260:3959" data-name="Paragraphs">
            <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] w-full" data-node-id="2260:3958">
              2. Touch Feedback
            </p>
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:3960">
              At the moment of contact:
            </p>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3961">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The button displays a pressing animation</span>
              </li>
            </ul>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3962">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">After the finger leaves, the button naturally returns to its original state</span>
              </li>
            </ul>
          </div>
          <ScaledFigure width={650} height={672}><div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="2384:4012" data-name="按钮点击场景">
            <motion.div className="bg-[#4e49ff] blur-[4.95px] border-0 border-[#4e49ff] border-solid col-1 h-[139.877px] ml-0 mt-[113.26px] opacity-46 relative rounded-[28px] row-1 w-[196.025px]" data-node-id="2384:4013" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="按钮光晕 · 按压增强" />
            <motion.div className="bg-[rgba(192,191,255,0.68)] border-[#7979ff] border-[1.133px] border-solid col-1 h-[125.549px] ml-[10.84px] mt-[116.11px] relative rounded-[28px] row-1 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[176.381px]" data-node-id="2384:4014" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="按钮 · 按下回弹" />
            <motion.div className="col-1 ml-[125.1px] mt-[147.76px] relative row-1 size-[39.402px]" data-node-id="2384:4015" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="光标 · 出现与点击">
              <div className="absolute inset-[-33.75%]">
                <img alt="" className="block max-w-none size-full" src={img2} />
              </div>
            </motion.div>
            <div className="col-1 flex h-[671.89px] items-center justify-center ml-[36.45px] mt-0 relative row-1 w-[613.553px]" data-node-id="2384:4016">
              <div className="flex-none transform-[matrix(0.7986354827880859,_-0.6018150448799133,_0.6018150448799133,_0.7986354827880859,_0,_0)]">
                <motion.div className="h-[607.136px] relative w-[310.742px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2384:4016" data-name="手指 · 按压">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute h-[152.84%] left-[-229.79%] max-w-none top-[-28.05%] w-[397.92%]" src={img} />
                  </div>
                </motion.div>
              </div>
            </div>
          </div></ScaledFigure>
        </div>
        <div className="bg-[white] content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3964" data-name="3. Overtouch State">
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative text-[color:black]" data-node-id="2260:3966" data-name="Paragraphs">
            <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[22px] w-full" data-node-id="2260:3965">
              3. Overtouch State
            </p>
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:3967">
              If the finger penetrates too deeply or remains too long:
            </p>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3968">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The system interprets it as accidental input or a cancel action</span>
              </li>
            </ul>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3969">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The button activation is canceled</span>
              </li>
            </ul>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:3970">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The cursor disappears</span>
              </li>
            </ul>
            <p className="font-sans font-normal leading-[0] min-w-full relative shrink-0 text-[0px] w-[min-content]" data-node-id="2260:3971">
              <span className="leading-[1.4] text-[16px]">{`This combination of `}</span>
              <span className="font-sans font-bold leading-[1.4] text-[16px]">visual feedback + dynamic response</span>
              <span className="leading-[1.4] text-[16px]">{` improves user confidence and interaction reliability.`}</span>
            </p>
          </div>
          <div className="bg-[white] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="2260:3972" data-name="PDF p8 — Overtouch feedback">
            <ScaledFigure width={650} height={680}><div className="h-[680px] relative shrink-0 w-[650px]" data-node-id="2389:4066" data-name="Overtouch · 超深度置灰 Motion">
              <div className="absolute contents left-[64px] top-[64px]" data-node-id="2389:4067" data-name="Overtouch · 无光标无光晕失效">
                <motion.div className="absolute bg-[rgba(78,73,255,0.46)] blur-[4.95px] border-0 border-[#4e49ff] border-solid h-[142px] left-[149px] rounded-[28px] top-[179.05px] w-[199px]" data-node-id="2389:4068" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="按钮光晕 · 超深度后熄灭" />
                <div className="absolute bg-[rgba(192,191,255,0.68)] border-[#7979ff] border-[1.133px] border-solid h-[127.454px] left-[160px] rounded-[28px] top-[181.94px] w-[179.058px]" data-node-id="2389:4069" data-name="虚拟按钮 · 原图失效状态" />
                <motion.div className="absolute left-[247px] size-[40px] top-[214.94px]" data-node-id="2389:4070" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="光标 · 超深度后消失">
                  <div className="absolute inset-[-33.25%]">
                    <img alt="" className="block max-w-none size-full" src={img3} />
                  </div>
                </motion.div>
                <div className="absolute flex h-[728.746px] items-center justify-center left-[64px] top-[64px] w-[689.624px]" data-node-id="2389:4071">
                  <div className="flex-none transform-[matrix(0.7986354827880859,_-0.6018150448799133,_0.6018150448799133,_0.7986354827880859,_0,_0)]">
                    <motion.div className="h-[605.783px] relative w-[407.012px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2389:4071" data-name="手指 · 穿透深度">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[155.5%] left-[-155.82%] max-w-none top-[-29.12%] w-[308.41%]" src={img} />
                      </div>
                    </motion.div>
                  </div>
                </div>
                <div className="absolute flex h-[633.671px] items-center justify-center left-[135.64px] top-[159.08px] w-[617.98px]" data-node-id="2389:4072">
                  <div className="flex-none transform-[matrix(0.7986354827880859,_-0.6018150448799133,_0.6018150448799133,_0.7986354827880859,_0,_0)]">
                    <motion.div className="h-[486.737px] relative w-[407.012px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2389:4072" data-name="手掌 · 持续推进">
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <img alt="" className="absolute h-[193.53%] left-[-155.82%] max-w-none top-[-60.7%] w-[308.41%]" src={img} />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div></ScaledFigure>
          </div>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[48px] items-start px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="2260:3973" data-name="Menu Interface Design">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2260:3974">
          Menu Interface Design
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:3975" data-name="Context-Based Function Design">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2260:3976">
            Context-Based Function Design
          </p>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2260:3977" data-name="Context-Based Function Design / Table">
            <div className="bg-[white] border border-[black] border-solid content-stretch flex items-start relative shrink-0 w-full" data-node-id="2260:3978" data-name="Table headings">
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[640px]" data-node-id="2260:3979" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-[608px]" data-node-id="2260:3980">
                  Global Functions (Always Available)
                </p>
              </div>
              <div className="border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[640px]" data-node-id="2260:3981" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-[608px]" data-node-id="2260:3982">
                  Contextual Functions (Shown When Needed)
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] border border-[black] border-solid content-stretch flex font-sans font-normal items-start leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3983" data-name="Table row">
              <div className="bg-[white] border border-[#d1d1d1] border-solid content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[640px]" data-node-id="2260:3984" data-name="Cell">
                <p className="relative shrink-0 w-[608px]" data-node-id="2260:3985">
                  • Volume control
                </p>
                <p className="relative shrink-0 w-[608px]" data-node-id="2260:3986">
                  • Screenshot / screen recording
                </p>
                <p className="relative shrink-0 w-[608px]" data-node-id="2260:3987">
                  • Mode switching (0DoF / 3DoF)
                </p>
                <p className="relative shrink-0 w-[608px]" data-node-id="2260:3988">
                  • Window recall
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start p-[16px] relative shrink-0 w-[640px]" data-node-id="2260:3989" data-name="Cell">
                <p className="relative shrink-0 w-[608px]" data-node-id="2260:3990">
                  • Play / Pause
                </p>
                <p className="relative shrink-0 w-[608px]" data-node-id="2260:3991">
                  • Timeline control
                </p>
                <p className="relative shrink-0 w-[608px]" data-node-id="2260:3992">
                  • Fast forward / rewind
                </p>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:3993" data-name="Paragraphs">
            <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:3994">
              Design decisions:
            </p>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3995">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Functions are ordered from right to left based on usage frequency.</span>
              </li>
            </ul>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3996">
              <ul>
                <li className="list-disc ms-[48px]">
                  <span className="leading-[1.4]">Higher-frequency actions are positioned closer to the hand, allowing faster selection after palm rotation.</span>
                </li>
              </ul>
            </ul>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3997">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The menu expands horizontally:</span>
              </li>
            </ul>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:3998">
              <ul>
                <li className="list-disc ms-[48px]">
                  <span className="leading-[1.4]">Horizontal movement is more comfortable than vertical movement for hand gestures.</span>
                </li>
              </ul>
            </ul>
          </div>
          <div className="bg-[white] content-stretch flex gap-[48px] items-start py-[41px] relative shrink-0 w-full" data-node-id="2260:3999" data-name="PDF p9 — Global and contextual menu examples">
            <ScaledFigure width={440} height={293.713}><div className="h-[293.713px] relative shrink-0 w-[440px]" data-node-id="2370:3819" data-name="PDF p9 — Global functions">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPdfP9GlobalFunctions} />
            </div></ScaledFigure>
            <ScaledFigure width={736} height={253.095}><div className="h-[253.095px] relative shrink-0 w-[736px]" data-node-id="2370:3820" data-name="PDF p9 — Contextual functions">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPdfP9ContextualFunctions} />
            </div></ScaledFigure>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:4000" data-name="Left / Right Hand Adaptation">
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative text-[color:black]" data-node-id="2260:4002" data-name="Paragraphs">
            <p className="font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] w-full" data-node-id="2260:4001">
              Left / Right Hand Adaptation
            </p>
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:4003">
              During initial setup:
            </p>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:4004">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Users select their dominant hand.</span>
              </li>
            </ul>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:4005">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">The gesture menu adapts:</span>
              </li>
            </ul>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:4006">
              <ul>
                <li className="list-disc ms-[48px]">
                  <span className="leading-[1.4]">Invocation side</span>
                </li>
              </ul>
            </ul>
            <ul className="block font-sans font-normal leading-[0] relative shrink-0 text-[16px] w-full" data-node-id="2260:4007">
              <ul>
                <li className="list-disc ms-[48px]">
                  <span className="leading-[1.4]">Menu position</span>
                </li>
              </ul>
            </ul>
            <p className="font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] w-full" data-node-id="2260:4008">
              This enables more comfortable palm rotation and interaction.
            </p>
          </div>
          <div className="bg-[white] content-stretch flex flex-col items-start relative shrink-0" data-node-id="2260:4009" data-name="PDF p10 — Left and right hand adaptation">
            <ScaledFigure width={723} height={625}><div className="h-[625px] relative shrink-0 w-[723px]" data-node-id="2389:4079" data-name="image 13">
              <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgImage13} />
            </div></ScaledFigure>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:4010" data-name="Button Interaction Area">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2260:4011">
            Button Interaction Area
          </p>
          <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="2260:4012" data-name="Paragraphs">
            <div className="[word-break:break-word] font-sans font-normal leading-[0] relative shrink-0 text-[0px] text-[color:black] w-full whitespace-pre-wrap" data-node-id="2260:4013">
              <p className="mb-0 text-[16px]">
                <span className="leading-[1.4]">Because some UI elements, such as</span>
                <span className="[word-break:break-word] font-sans font-semibold leading-[26px] not-italic">{` timeline controls, volume controls have relative small visual sizes`}</span>
                <span className="leading-[1.4]">.</span>
              </p>
              <p className="text-[16px]">
                <span className="leading-[1.4]">{` `}</span>
                <span className="[word-break:break-word] font-sans font-normal leading-[1.4]">The actual interactive area is larger than the visible UI component.</span>
                <span className="leading-[1.4]">{` `}</span>
                <span className="[word-break:break-word] font-sans font-normal leading-[1.4]">This improves usability while maintaining visual simplicity.</span>
              </p>
            </div>
          </div>
          <ScaledFigure width={1000} height={994}><div className="bg-[white] content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2260:4019" data-name="PDF p11 — Button activation and interaction areas">
            <div className="h-[493.75px] relative shrink-0 w-[1000px]" data-node-id="2370:3821" data-name="PDF p11 — Activation area" />
            <div className="h-[500px] relative shrink-0 w-[1000px]" data-node-id="2370:3822" data-name="PDF p11 — Interaction area" />
            <div className="absolute h-[493.75px] left-[106.11px] overflow-clip top-px w-[789.782px]" data-node-id="2402:3886" data-name="Frame1">
              <div className="absolute contents left-[210.52px] top-[165.04px]" data-node-id="2402:3887">
                <div className="-translate-x-1/2 absolute h-[136.169px] left-[calc(50%+13.62px)] top-[165.04px] w-[395.98px]" data-node-id="2402:3888">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3470355} />
                </div>
                <div className="absolute contents left-[587.71px] top-[173.21px]" data-node-id="2402:3889">
                  <motion.div className="absolute bg-[#e5e4ec] h-[106.212px] left-[587.71px] rounded-[7.625px] top-[173.21px] w-[9.532px]" data-node-id="2402:3890" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="sound" />
                  <motion.div className="absolute h-[63.455px] left-[587.71px] top-[215.97px] w-[9.532px]" data-node-id="2402:3891" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="sound">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound} />
                  </motion.div>
                  <div className="absolute left-[588.52px] size-[9.804px] top-[283.23px]" data-node-id="2402:3892">
                    <div className="absolute h-[8.217px] left-[0.54px] top-[0.82px] w-[9.532px]" data-node-id="2402:3893">
                      <div className="absolute inset-[0_0_0_-4.28%]">
                        <img alt="" className="block max-w-none size-full" src={imgGroup1312316523} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.17px] items-center leading-[0] left-[218.69px] top-[173.21px]" data-node-id="2402:3897">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="2402:3898">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:3899">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:3900">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:3901" data-name="play">
                          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:3902" data-name="PlayBtns">
                            <div className="col-1 flex h-[119.829px] items-center justify-center ml-0 mt-0 relative row-1 w-[179.199px]" data-node-id="2402:3903">
                              <div className="-scale-y-100 flex-none rotate-180">
                                <div className="bg-[#7f7fee] h-[119.829px] relative rounded-[7.625px] w-[179.199px]" data-name="board" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-1 ml-[67px] mt-[61px] relative row-1 size-[45.208px]" data-node-id="2402:3904" data-name="Home">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
                        </div>
                      </div>
                      <div className="col-1 ml-[10.89px] mt-[64.82px] relative row-1 size-[37.038px]" data-node-id="2402:3905">
                        <div className="absolute contents inset-[25.73%_29.08%_25.51%_28.68%]" data-node-id="2402:3906">
                          <div className="absolute contents inset-[44.01%_39.5%_37.1%_40.26%]" data-node-id="2402:3907" style={{ containerType: "size" }}>
                            <div className="[word-break:break-word] absolute flex flex-col font-sans inset-[44.01%_39.5%_37.1%_40.26%] justify-center leading-[0] not-italic text-[6.995px] text-[rgba(255,255,255,0.9)] text-center" data-node-id="2402:3908">
                              <p className="leading-[normal]">15</p>
                            </div>
                          </div>
                          <div className="absolute flex inset-[25.73%_29.08%_25.51%_28.68%] items-center justify-center" data-node-id="2402:3909" style={{ containerType: "size" }}>
                            <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                              <div className="relative size-full" data-name="Union">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[10.35px] mt-[31.86px] place-items-start relative row-1" data-node-id="2402:3918">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[25.06px] mt-0 place-items-start relative row-1" data-node-id="2402:3919" data-name="Progress">
                          <div className="col-1 flex h-[5.447px] items-center justify-center ml-0 mt-0 relative row-1 w-[103.489px]" data-node-id="2402:3920">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="bg-[#e5e4ec] h-[5.447px] relative rounded-[5.447px] w-[103.489px]" data-name="board" />
                            </div>
                          </div>
                          <div className="col-1 flex h-[5.447px] items-center justify-center ml-0 mt-0 relative row-1 w-[58.008px]" data-node-id="2402:3921">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="bg-[#b1b1ff] h-[5.447px] relative rounded-br-[4.357px] rounded-tr-[4.357px] w-[58.008px]" data-name="board" />
                            </div>
                          </div>
                        </div>
                        <p className="[word-break:break-word] col-1 font-sans font-medium leading-[normal] ml-0 mt-0 opacity-60 relative row-1 text-[4.357px] text-right text-white whitespace-nowrap" data-node-id="2402:3922">
                          00: 00: 00
                        </p>
                        <p className="[word-break:break-word] col-1 font-sans font-medium leading-[normal] ml-[131.27px] mt-0 not-italic opacity-60 relative row-1 text-[4.357px] text-white whitespace-nowrap" data-node-id="2402:3923">
                          00: 30: 00
                        </p>
                      </div>
                      <div className="col-1 ml-[125.82px] mt-[64.82px] relative row-1 size-[37.038px]" data-node-id="2402:3924" data-name="recenter">
                        <div className="absolute contents inset-[25.73%_29.07%_25.51%_28.68%]" data-node-id="2402:3925">
                          <div className="absolute contents inset-[44.01%_39.5%_37.1%_40.26%]" data-node-id="2402:3926" style={{ containerType: "size" }}>
                            <div className="[word-break:break-word] absolute flex flex-col font-sans inset-[44.01%_39.5%_37.1%_40.26%] justify-center leading-[0] not-italic text-[6.995px] text-[rgba(255,255,255,0.9)] text-center" data-node-id="2402:3927">
                              <p className="leading-[normal]">15</p>
                            </div>
                          </div>
                          <div className="absolute inset-[25.73%_29.07%_25.51%_28.68%]" data-node-id="2402:3928" data-name="Union">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion1} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] col-1 font-sans font-normal h-[7.898px] leading-[normal] ml-[13.62px] mt-[14.71px] not-italic relative row-1 text-[5.447px] text-white w-[96.136px]" data-node-id="2402:3937">
                      Playing:...
                    </p>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="2402:3938">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:3939">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:3940" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[6.536px] leading-[normal] ml-[8.17px] mt-[24.78px] relative row-1 text-[6.536px] text-white w-[34.859px]" data-node-id="2402:3941">
                        截屏
                      </p>
                      <div className="col-1 ml-[55.83px] mt-[20.7px] relative row-1 size-[14.434px]" data-node-id="2402:3942">
                        <div className="absolute inset-[-4.76%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup1717} />
                        </div>
                      </div>
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[86.6px] mt-[64px] place-items-start relative row-1" data-node-id="2402:3945">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:3946" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[8.715px] leading-[normal] ml-[8.17px] mt-[23.97px] relative row-1 text-[6.536px] text-white w-[35.132px]" data-node-id="2402:3947">
                        窗口召回
                      </p>
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.65px] mt-[18.25px] place-items-start relative row-1" data-node-id="2402:3948">
                        <div className="col-1 flex items-center justify-center ml-0 mt-0 relative row-1 size-[19.62px]" data-node-id="2402:3949">
                          <div className="flex-none rotate-45">
                            <div className="relative size-[13.873px]" data-name="图层 1">
                              <div className="absolute inset-[-4.63%]">
                                <img alt="" className="block max-w-none size-full" src={img4} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[86.6px] mt-0 place-items-start relative row-1" data-node-id="2402:3963">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:3964" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[8.715px] leading-[normal] ml-[8.17px] mt-[23.69px] relative row-1 text-[6.536px] text-white w-[34.859px]" data-node-id="2402:3965">
                        录屏
                      </p>
                      <div className="col-1 h-[13.202px] ml-[51.74px] mt-[21.24px] relative row-1 w-[18.519px]" data-node-id="2402:3966">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1716} />
                      </div>
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[64px] place-items-start relative row-1" data-node-id="2402:3969">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:3970" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[8.715px] leading-[normal] ml-[8.17px] mt-[23.69px] relative row-1 text-[6.536px] text-white w-[35.132px]" data-node-id="2402:3971">
                        随身防抖
                      </p>
                      <div className="col-1 ml-[50.65px] mt-[18.25px] relative row-1 size-[19.608px]" data-node-id="2402:3972">
                        <div className="absolute contents left-0 top-[1.36px]" data-node-id="2402:3973">
                          <div className="absolute contents left-0 top-[1.36px]" data-node-id="2402:3974">
                            <div className="absolute flex h-[16.927px] items-center justify-center left-0 top-[1.36px] w-[19.658px]" data-node-id="2402:3975">
                              <div className="flex-none rotate-[29.93deg] skew-x-[-0.15deg]">
                                <div className="bg-[#b1b1dd] h-[9.727px] relative rounded-[1.56px] w-[17.058px]" />
                              </div>
                            </div>
                            <div className="absolute h-[10.887px] left-[1.17px] top-[7.58px] w-[10.919px]" data-node-id="2402:3976">
                              <div className="absolute inset-[-21.49%_-28.57%_-41.19%_-33.93%]">
                                <img alt="" className="block max-w-none size-full" src={imgGroup2401} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute aspect-[2900/1813] left-[192.54px] right-[-1.91px] top-[120.37px]" data-node-id="2402:3979" />
              <div className="absolute flex h-[357.578px] items-center justify-center left-[531.88px] top-[144.88px] w-[300.627px]" data-node-id="2402:3980">
                <div className="flex-none transform-[matrix(0.8660253882408142,_-0.5,_0.5,_0.8660253882408142,_0,_0)]">
                  <motion.div className="h-[318.716px] opacity-60 relative w-[163.124px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2402:3980" data-name="311306823_preview_rev_1 4">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-[152.84%] left-[-229.79%] max-w-none top-[-28.05%] w-[397.92%]" src={img} />
                    </div>
                  </motion.div>
                </div>
              </div>
              <motion.div className="absolute left-[585.53px] mix-blend-soft-light size-[20.698px] top-[206.98px]" data-node-id="2402:3981" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Ellipse">
                <div className="absolute inset-[-31.58%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse} />
                </div>
              </motion.div>
            </div>
            <div className="absolute h-[493.75px] left-[106.11px] overflow-clip top-[529.88px] w-[789.782px]" data-node-id="2402:4034" data-name="Frame2">
              <div className="absolute contents left-[210.52px] top-[165.04px]" data-node-id="2402:4035">
                <div className="-translate-x-1/2 absolute h-[136.169px] left-[calc(50%+13.62px)] top-[165.04px] w-[395.98px]" data-node-id="2402:4036">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3470355} />
                </div>
                <div className="absolute contents left-[588.52px] top-[173.21px]" data-node-id="2402:4037">
                  <div className="absolute bg-[#e5e4ec] h-[106.212px] left-[590.16px] rounded-[7.625px] top-[173.21px] w-[5.447px]" data-node-id="2402:4038" data-name="sound" />
                  <div className="absolute h-[32.408px] left-[590.16px] top-[247.01px] w-[5.447px]" data-node-id="2402:4039" data-name="sound">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSound1} />
                  </div>
                  <div className="absolute left-[588.52px] size-[9.804px] top-[283.23px]" data-node-id="2402:4040">
                    <div className="absolute h-[8.217px] left-[0.54px] top-[0.82px] w-[9.532px]" data-node-id="2402:4041">
                      <div className="absolute inset-[0_0_0_-4.28%]">
                        <img alt="" className="block max-w-none size-full" src={imgGroup1312316523} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.17px] items-center leading-[0] left-[218.69px] top-[173.21px]" data-node-id="2402:4045">
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="2402:4046">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:4047">
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:4048">
                        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:4049" data-name="play">
                          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:4050" data-name="PlayBtns">
                            <div className="col-1 flex h-[119.829px] items-center justify-center ml-0 mt-0 relative row-1 w-[179.199px]" data-node-id="2402:4051">
                              <div className="-scale-y-100 flex-none rotate-180">
                                <div className="bg-[#7f7fee] h-[119.829px] relative rounded-[7.625px] w-[179.199px]" data-name="board" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-1 ml-[67px] mt-[61px] relative row-1 size-[45.208px]" data-node-id="2402:4052" data-name="Home">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
                        </div>
                      </div>
                      <div className="col-1 ml-[10.89px] mt-[64.82px] relative row-1 size-[37.038px]" data-node-id="2402:4053">
                        <div className="absolute contents inset-[25.73%_29.08%_25.51%_28.68%]" data-node-id="2402:4054">
                          <div className="absolute contents inset-[44.01%_39.5%_37.1%_40.26%]" data-node-id="2402:4055" style={{ containerType: "size" }}>
                            <div className="[word-break:break-word] absolute flex flex-col font-sans inset-[44.01%_39.5%_37.1%_40.26%] justify-center leading-[0] not-italic text-[6.995px] text-[rgba(255,255,255,0.9)] text-center" data-node-id="2402:4056">
                              <p className="leading-[normal]">15</p>
                            </div>
                          </div>
                          <div className="absolute flex inset-[25.73%_29.08%_25.51%_28.68%] items-center justify-center" data-node-id="2402:4057" style={{ containerType: "size" }}>
                            <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
                              <div className="relative size-full" data-name="Union">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[10.35px] mt-[30.77px] place-items-start relative row-1" data-node-id="2402:4066">
                        <motion.div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[25.06px] mt-0 place-items-start relative row-1" data-node-id="2402:4067" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Progress">
                          <div className="col-1 flex h-[8.17px] items-center justify-center ml-0 mt-0 relative row-1 w-[103.489px]" data-node-id="2402:4068">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="bg-[#e5e4ec] h-[8.17px] relative rounded-[5.447px] w-[103.489px]" data-name="board" />
                            </div>
                          </div>
                          <div className="col-1 flex h-[8.17px] items-center justify-center ml-0 mt-0 relative row-1 w-[58.008px]" data-node-id="2402:4069">
                            <div className="flex-none transform-[matrix(-1,_0,_0,_1,_0,_0)]">
                              <motion.div className="bg-[#b1b1ff] h-[8.17px] relative rounded-br-[4.357px] rounded-tr-[4.357px] w-[58.008px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2402:4069" data-name="board" />
                            </div>
                          </div>
                        </motion.div>
                        <p className="[word-break:break-word] col-1 font-sans font-medium leading-[normal] ml-0 mt-[1.09px] opacity-60 relative row-1 text-[4.357px] text-right text-white whitespace-nowrap" data-node-id="2402:4070">
                          00: 00: 00
                        </p>
                        <p className="[word-break:break-word] col-1 font-sans font-medium leading-[normal] ml-[131.27px] mt-[1.09px] not-italic opacity-60 relative row-1 text-[4.357px] text-white whitespace-nowrap" data-node-id="2402:4071">
                          00: 30: 00
                        </p>
                      </div>
                      <div className="col-1 ml-[125.82px] mt-[64.82px] relative row-1 size-[37.038px]" data-node-id="2402:4072" data-name="recenter">
                        <div className="absolute contents inset-[25.73%_29.07%_25.51%_28.68%]" data-node-id="2402:4073">
                          <div className="absolute contents inset-[44.01%_39.5%_37.1%_40.26%]" data-node-id="2402:4074" style={{ containerType: "size" }}>
                            <div className="[word-break:break-word] absolute flex flex-col font-sans inset-[44.01%_39.5%_37.1%_40.26%] justify-center leading-[0] not-italic text-[6.995px] text-[rgba(255,255,255,0.9)] text-center" data-node-id="2402:4075">
                              <p className="leading-[normal]">15</p>
                            </div>
                          </div>
                          <div className="absolute inset-[25.73%_29.07%_25.51%_28.68%]" data-node-id="2402:4076" data-name="Union">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgUnion1} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] col-1 font-sans font-normal h-[7.898px] leading-[normal] ml-[13.62px] mt-[14.71px] not-italic relative row-1 text-[5.447px] text-white w-[96.136px]" data-node-id="2402:4085">
                      Playing:...
                    </p>
                  </div>
                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-node-id="2402:4086">
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="2402:4087">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:4088" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[6.536px] leading-[normal] ml-[8.17px] mt-[24.78px] relative row-1 text-[6.536px] text-white w-[34.859px]" data-node-id="2402:4089">
                        截屏
                      </p>
                      <div className="col-1 ml-[55.83px] mt-[20.7px] relative row-1 size-[14.434px]" data-node-id="2402:4090">
                        <div className="absolute inset-[-4.76%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup1717} />
                        </div>
                      </div>
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[86.6px] mt-[64px] place-items-start relative row-1" data-node-id="2402:4093">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:4094" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[8.715px] leading-[normal] ml-[8.17px] mt-[23.97px] relative row-1 text-[6.536px] text-white w-[35.132px]" data-node-id="2402:4095">
                        窗口召回
                      </p>
                      <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[50.65px] mt-[18.25px] place-items-start relative row-1" data-node-id="2402:4096">
                        <div className="col-1 flex items-center justify-center ml-0 mt-0 relative row-1 size-[19.62px]" data-node-id="2402:4097">
                          <div className="flex-none rotate-45">
                            <div className="relative size-[13.873px]" data-name="图层 1">
                              <div className="absolute inset-[-4.63%]">
                                <img alt="" className="block max-w-none size-full" src={img5} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[86.6px] mt-0 place-items-start relative row-1" data-node-id="2402:4111">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:4112" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[8.715px] leading-[normal] ml-[8.17px] mt-[23.69px] relative row-1 text-[6.536px] text-white w-[34.859px]" data-node-id="2402:4113">
                        录屏
                      </p>
                      <div className="col-1 h-[13.202px] ml-[51.74px] mt-[21.24px] relative row-1 w-[18.519px]" data-node-id="2402:4114">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1716} />
                      </div>
                    </div>
                    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[64px] place-items-start relative row-1" data-node-id="2402:4117">
                      <div className="bg-[#7f7fee] col-1 h-[55.829px] ml-0 mt-0 relative rounded-[7.625px] row-1 w-[78.434px]" data-node-id="2402:4118" />
                      <p className="[word-break:break-word] col-1 font-sans font-medium h-[8.715px] leading-[normal] ml-[8.17px] mt-[23.69px] relative row-1 text-[6.536px] text-white w-[35.132px]" data-node-id="2402:4119">
                        随身防抖
                      </p>
                      <div className="col-1 ml-[50.65px] mt-[18.25px] relative row-1 size-[19.608px]" data-node-id="2402:4120">
                        <div className="absolute contents left-0 top-[1.36px]" data-node-id="2402:4121">
                          <div className="absolute contents left-0 top-[1.36px]" data-node-id="2402:4122">
                            <div className="absolute flex h-[16.927px] items-center justify-center left-0 top-[1.36px] w-[19.658px]" data-node-id="2402:4123">
                              <div className="flex-none rotate-[29.93deg] skew-x-[-0.15deg]">
                                <div className="bg-[#b1b1dd] h-[9.727px] relative rounded-[1.56px] w-[17.058px]" />
                              </div>
                            </div>
                            <div className="absolute h-[10.887px] left-[1.17px] top-[7.58px] w-[10.919px]" data-node-id="2402:4124">
                              <div className="absolute inset-[-21.49%_-28.57%_-41.19%_-33.93%]">
                                <img alt="" className="block max-w-none size-full" src={imgGroup2402} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[351.589px] left-[180.29px] top-[136.17px] w-[599.281px]" data-node-id="2402:4127" />
              <motion.div className="absolute left-[295.49px] mix-blend-soft-light size-[20.698px] top-[197.99px]" data-node-id="2402:4128" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Ellipse">
                <div className="absolute inset-[-31.58%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse1} />
                </div>
              </motion.div>
              <div className="absolute flex h-[357.578px] items-center justify-center left-[231.49px] top-[136.17px] w-[300.627px]" data-node-id="2402:4129">
                <div className="flex-none transform-[matrix(0.8660253882408142,_-0.5,_0.5,_0.8660253882408142,_0,_0)]">
                  <motion.div className="h-[318.716px] opacity-60 relative w-[163.124px]" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-motion-for="2402:4129" data-name="311306823_preview_rev_1 3">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-[152.84%] left-[-229.79%] max-w-none top-[-28.05%] w-[397.92%]" src={img} />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div></ScaledFigure>
        </div>
      </div>
      <div className="bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="2260:4020" data-name="Engineering-Level Interaction Tuning">
        <p className="[word-break:break-word] font-sans font-bold leading-[1.4] relative shrink-0 text-[36px] text-[color:black] w-full" data-node-id="2260:4021">
          Engineering-Level Interaction Tuning
        </p>
        <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col gap-[16px] items-start leading-[1.4] relative shrink-0 text-[color:black] w-full" data-node-id="2260:4022" data-name="Optimization Goals">
          <p className="font-sans font-semibold relative shrink-0 text-[28px] w-full" data-node-id="2260:4023">
            Optimization Goals
          </p>
          <div className="bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px]" data-node-id="2260:4024" data-name="Paragraphs">
            <p className="relative shrink-0 w-full" data-node-id="2260:4025">
              The gesture menu trigger sequence consists of multiple continuous states:
            </p>
            <p className="relative shrink-0 w-full" data-node-id="2260:4026">
              Reverse Open Hand → Pinch Confirmation → Menu Interaction
            </p>
            <p className="relative shrink-0 w-full" data-node-id="2260:4031">
              Among these states, trigger parameters determine whether users can invoke the menu naturally and reliably.
            </p>
          </div>
        </div>
        <div className="bg-[white] content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="2260:4032" data-name="Key Parameters">
          <p className="[word-break:break-word] font-sans font-semibold leading-[1.4] relative shrink-0 text-[28px] text-[color:black] w-full" data-node-id="2260:4033">
            Key Parameters
          </p>
          <div className="bg-[white] border border-[black] border-solid content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="2260:4034" data-name="Key Parameters / Table">
            <div className="bg-[white] border-[black] border-b border-solid content-stretch flex h-[54px] items-start relative shrink-0 w-full" data-node-id="2260:4035" data-name="Table headings">
              <div className="bg-[white] border-[#d1d1d1] border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4036" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-full" data-node-id="2260:4037">
                  Parameter
                </p>
              </div>
              <div className="bg-[white] border-0 border-[#d1d1d1] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4038" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-medium leading-[1.4] relative shrink-0 text-[14px] text-[color:black] w-full" data-node-id="2260:4039">
                  Description
                </p>
              </div>
            </div>
            <div className="bg-[white] border-[black] border-b border-solid content-stretch flex h-[80px] items-start relative shrink-0 w-full" data-node-id="2260:4040" data-name="Table row">
              <div className="bg-[white] border-[#d1d1d1] border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4041" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:4042">
                  Reverse Open Hand trigger angle and distance
                </p>
              </div>
              <div className="bg-[white] border-0 border-[#d1d1d1] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4043" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:4044">
                  Determines whether the user intends to open the menu while filtering out actions such as resting hands or adjusting glasses
                </p>
              </div>
            </div>
            <div className="bg-[white] border-[black] border-b border-solid content-stretch flex h-[80px] items-start relative shrink-0 w-full" data-node-id="2260:4045" data-name="Table row">
              <div className="bg-[white] border-[#d1d1d1] border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4046" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:4047">
                  Pinch threshold
                </p>
              </div>
              <div className="bg-[white] border-0 border-[#d1d1d1] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4048" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:4049">
                  Prevents accidental activation from weak gestures while maintaining ease of triggering
                </p>
              </div>
            </div>
            <div className="bg-[white] border-0 border-[black] border-solid content-stretch flex h-[60px] items-start relative shrink-0 w-full" data-node-id="2260:4050" data-name="Table row">
              <div className="bg-[white] border-[#d1d1d1] border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4051" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:4052">
                  Menu UI 3D interaction range (3D Box Collider)
                </p>
              </div>
              <div className="bg-[white] border-0 border-[#d1d1d1] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] h-full items-start min-w-px p-[16px] relative" data-node-id="2260:4053" data-name="Cell">
                <p className="[word-break:break-word] font-sans font-normal leading-[1.4] relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:4054">
                  Improves usability while preventing accidental input
                </p>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] bg-[white] content-stretch flex flex-col font-sans font-normal gap-[8px] items-start relative shrink-0 text-[16px] text-[color:black] w-full" data-node-id="2260:4055" data-name="Paragraphs">
            <p className="leading-[1.4] relative shrink-0 w-full" data-node-id="2260:4056">
              Find an optimal parameter range that:
            </p>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:4057">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Allows users to trigger the interaction easily</span>
              </li>
            </ul>
            <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2260:4058">
              <li className="list-disc ms-[24px]">
                <span className="leading-[1.4]">Prevents frequent accidental activation during daily movement</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[white] border-[var(--core\/black,rgba(0,0,0,0))] border-solid border-t content-stretch flex flex-col gap-[24px] items-start leading-[1.4] px-[80px] py-[48px] relative shrink-0 text-[color:black] w-full" data-node-id="2260:4070" data-name="Key Insights">
        <p className="font-sans font-bold relative shrink-0 text-[36px] w-full" data-node-id="2260:4071">
          Key Insights
        </p>
        <div className="bg-[white] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 text-[16px] w-full" data-node-id="2260:4072" data-name="Paragraphs">
          <p className="font-sans font-bold relative shrink-0 w-full" data-node-id="2260:4074">
            1. Gesture interaction is often a continuous state system rather than a single trigger action.
          </p>
          <p className="font-sans font-normal relative shrink-0 w-full" data-node-id="2260:4075">
            Introducing intermediate states — trigger → ready → confirm → interact — creates interaction buffers and reduces accidental activation.
          </p>
          <p className="font-sans font-bold relative shrink-0 w-full" data-node-id="2260:4076">
            2. Visual feedback acts as a substitute for physical feedback in XR.
          </p>
          <p className="font-sans font-normal relative shrink-0 w-full" data-node-id="2260:4077">
            Without physical touch feedback, motion and animation can simulate the feeling of interacting with real objects.
          </p>
          <p className="font-sans font-bold relative shrink-0 w-full" data-node-id="2260:4078">
            3. When confirmation requires delay, immediate visual feedback and state transitions prevent users from perceiving latency.
          </p>
          <p className="font-sans font-bold relative shrink-0 w-full" data-node-id="2260:4079">
            4. To balance visual simplicity and interaction usability, near-field XR interaction often requires interactive areas larger than visible UI components.
          </p>
          <p className="font-sans font-normal relative shrink-0 w-full" data-node-id="2260:4080">
            Users should receive feedback as they approach the target, not only after precise contact.
          </p>
        </div>
      </div>
    </div>
  );
}
