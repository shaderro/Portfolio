export default function Section6() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[var(--spacing\/lg,24px)] items-start px-[80px] py-[64px] relative size-full" data-node-id="2073:3931" data-name="4.3 Canonical Key: Enabling a Knowledge Network">
      <p className="[word-break:break-word] font-sans font-semibold h-[30px] leading-[30px] min-w-full not-italic relative shrink-0 text-[#141414] text-[22px] w-full" data-node-id="2073:3933" id="linktext-canonical" data-toc>
        4.3 Canonical Key: Enabling a Knowledge Network
      </p>
      <div className="[word-break:break-word] font-sans font-normal h-[56px] leading-[0] min-w-full not-italic relative shrink-0 text-[#141414] text-[0px] w-full" data-node-id="2073:3935">
        <p className="leading-[28px] mb-0 text-[20px]">When users ask different questions about the same grammar concept, AI may describe the same concept in different ways:</p>
        <p className="font-sans font-semibold leading-[28px] text-[20px]">relative clause / adjective clause / clause modifying a noun</p>
      </div>
      <div className="content-stretch flex flex-col h-[56px] items-start relative shrink-0 w-full" data-node-id="2153:3822">
        <p className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[28px] min-h-px not-italic relative text-[#141414] text-[20px] w-full" data-node-id="2073:3938">
          If these descriptions are stored directly as knowledge identifiers, the knowledge base gradually becomes fragmented. To solve this problem, LinkText introduces Canonical Key.
        </p>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col font-sans font-semibold gap-[var(--spacing\/md,16px)] items-start not-italic overflow-clip px-[var(--spacing\/sm,12px)] py-[var(--spacing\/xs,8px)] relative rounded-[12px] shrink-0 text-[#141414] text-[20px] w-full" data-node-id="2073:3939" data-name="What is Canonical Key">
        <p className="leading-[28px] relative shrink-0 w-full" data-node-id="2073:3940">
          What Is Canonical Key?
        </p>
        <ul className="block leading-[0] relative shrink-0 w-full" data-node-id="2073:3941">
          <li className="list-disc ms-[30px]">
            <span className="leading-[28px]">Canonical Key is not the name of a grammar concept. Instead, it is a unique identity identifier for a knowledge concept.</span>
          </li>
        </ul>
      </div>
      <div className="content-stretch flex flex-col gap-[var(--spacing\/md,16px)] items-start overflow-clip px-[var(--spacing\/sm,12px)] py-[var(--spacing\/xs,8px)] relative rounded-[12px] shrink-0 w-[270px]" data-node-id="2073:3942" data-name="Concept taxonomy">
        <div className="[word-break:break-word] font-sans font-normal leading-[0] not-italic relative shrink-0 text-[#141414] text-[0px] w-full whitespace-pre-wrap" data-node-id="2073:3944">
          <p className="font-sans font-semibold leading-[28px] mb-0 text-[20px]">Example:</p>
          <p className="leading-[28px] mb-0 text-[20px]">English</p>
          <p className="leading-[28px] mb-0 text-[20px]">└─ Clause</p>
          <p className="leading-[28px] text-[20px]">{`    └─ Relative Clause`}</p>
        </div>
      </div>
      <p className="[word-break:break-word] font-sans font-normal leading-[28px] not-italic relative shrink-0 text-[#141414] text-[20px] whitespace-nowrap" data-node-id="2073:3945">
        All descriptions referring to the same grammar concept are mapped to the same Canonical Key.
      </p>
      <div className="content-stretch flex flex-col gap-[var(--spacing\/md,16px)] items-start overflow-clip px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="2073:3946" data-name="Example sentence and analysis">
        <p className="[word-break:break-word] font-sans font-bold leading-[normal] not-italic relative shrink-0 text-[#141414] text-[18px] w-full" data-node-id="2073:3947">
          Example
        </p>
        <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-node-id="2154:3822">
          <div className="bg-white border border-[#c7c7c7] border-solid content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[var(--spacing\/sm,12px)] py-[var(--spacing\/xs,8px)] relative rounded-[var(--radius\/lg,12px)] self-stretch" data-node-id="2154:3820">
            <div className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[0] min-w-px not-italic relative text-[#141414] text-[15px]" data-node-id="2073:3948">
              <p className="leading-[normal] mb-0">Sentence:</p>
              <p className="leading-[normal]">The book that I bought yesterday is very interesting.</p>
            </div>
          </div>
          <div className="border border-[var(--neutral\/300,#c7c7c7)] border-solid content-stretch flex flex-[1_0_0] items-center justify-center min-w-px px-[var(--spacing\/sm,12px)] py-[var(--spacing\/xs,8px)] relative rounded-[var(--radius\/lg,12px)]" data-node-id="2154:3821">
            <div className="[word-break:break-word] flex-[1_0_0] font-sans font-normal leading-[0] min-w-px not-italic relative text-[#141414] text-[15px]" data-node-id="2073:3949">
              <p className="leading-[normal] mb-0">AI Analysis:</p>
              <ul className="list-disc">
                <li className="mb-0 ms-[22.5px]">
                  <span className="leading-[normal]">Grammar Type: Relative Clause</span>
                </li>
                <li className="mb-0 ms-[22.5px]">
                  <span className="leading-[normal]">Introducer: that</span>
                </li>
                <li className="ms-[22.5px]">
                  <span className="leading-[normal]">Function: Noun Modifier</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] bg-[#f8f8f8] border border-[#d6d6d6] border-solid content-stretch flex flex-col gap-[var(--spacing\/lg,24px)] items-start not-italic overflow-clip px-[var(--spacing\/sm,12px)] py-[var(--spacing\/xs,8px)] relative rounded-[12px] shrink-0 text-[#141414] w-full" data-node-id="2073:3950" data-name="Generated Canonical Key">
        <p className="font-sans font-bold leading-[normal] relative shrink-0 text-[18px] w-full" data-node-id="2073:3951">
          Generated Canonical Key:
        </p>
        <p className="font-sans font-semibold leading-[28px] relative shrink-0 text-[20px] w-full" data-node-id="2073:3952">
          english::clause::relative
        </p>
        <p className="font-sans font-normal leading-[28px] relative shrink-0 text-[20px] w-full" data-node-id="2073:3953">
          Through Canonical Key, different natural language descriptions of the same grammar concept — relative clause, adjective clause, noun-modifying clause — can all be unified into a single knowledge entity.
        </p>
      </div>
      <div className="content-stretch flex h-[24px] items-center justify-center px-[var(--spacing\/sm,12px)] py-[var(--spacing\/xs,8px)] relative shrink-0 w-full" data-node-id="2154:3823">
        <p className="[word-break:break-word] flex-[1_0_0] font-sans font-semibold h-full leading-[28px] min-w-px not-italic relative text-[#141414] text-[20px]" data-node-id="2073:3954">
          Future Direction: LLM-Powered Knowledge Connections
        </p>
      </div>
      <div className="content-stretch flex items-center justify-center px-[var(--spacing\/sm,12px)] py-[var(--spacing\/xs,8px)] relative shrink-0 w-full" data-node-id="2159:3824">
        <p className="[word-break:break-word] flex-[1_0_0] font-sans font-normal h-[56px] leading-[28px] min-w-px not-italic relative text-[#141414] text-[20px]" data-node-id="2073:3955">
          Canonical Key is not only used for categorization. It also provides the foundation for building a knowledge network. In future versions, LLMs can use these structured identities to establish deeper relationships:
        </p>
      </div>
    </div>
  );
}
