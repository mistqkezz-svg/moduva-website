import { Language, ModelId } from '../types/moduva';

interface FloorPlanSvgProps {
  modelId: ModelId;
  lang: Language;
  className?: string;
}

export function FloorPlanSvg({ modelId, lang, className = 'w-full h-full' }: FloorPlanSvgProps) {
  const isHu = lang === 'hu';

  if (modelId === 'compact') {
    return (
      <svg
        viewBox="0 0 280 155"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MODUVA Compact Floor Plan"
      >
        <rect
          x="55"
          y="25"
          width="170"
          height="105"
          fill="none"
          className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
          strokeWidth="3"
        />
        <line
          x1="140"
          y1="25"
          x2="140"
          y2="130"
          className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
          strokeWidth="2"
        />
        <line
          x1="140"
          y1="78"
          x2="225"
          y2="78"
          className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
          strokeWidth="2"
        />
        <text
          x="97"
          y="75"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
          textAnchor="middle"
        >
          {isHu ? 'NAPPALI /' : 'LIVING /'}
        </text>
        <text
          x="97"
          y="88"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
          textAnchor="middle"
        >
          {isHu ? 'KONYHA' : 'KITCHEN'}
        </text>
        <text
          x="182"
          y="55"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
          textAnchor="middle"
        >
          {isHu ? 'HÁLÓ' : 'BEDROOM'}
        </text>
        <text
          x="182"
          y="108"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#516477] dark:fill-[#9FB5CE]"
          textAnchor="middle"
        >
          {isHu ? 'FÜRDŐ' : 'BATH'}
        </text>
      </svg>
    );
  }

  if (modelId === 'living') {
    return (
      <svg
        viewBox="0 0 280 155"
        className={className}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MODUVA Living Floor Plan"
      >
        <rect
          x="28"
          y="22"
          width="224"
          height="110"
          fill="none"
          className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
          strokeWidth="3"
        />
        <line
          x1="112"
          y1="22"
          x2="112"
          y2="132"
          className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
          strokeWidth="2"
        />
        <line
          x1="184"
          y1="22"
          x2="184"
          y2="132"
          className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
          strokeWidth="2"
        />
        <line
          x1="184"
          y1="78"
          x2="252"
          y2="78"
          className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
          strokeWidth="2"
        />
        <text
          x="70"
          y="74"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
          textAnchor="middle"
        >
          {isHu ? 'NAPPALI +' : 'LIVING +'}
        </text>
        <text
          x="70"
          y="88"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
          textAnchor="middle"
        >
          {isHu ? 'KONYHA' : 'KITCHEN'}
        </text>
        <text
          x="148"
          y="80"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
          textAnchor="middle"
        >
          {isHu ? 'HÁLÓ 1' : 'BED 1'}
        </text>
        <text
          x="218"
          y="54"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
          textAnchor="middle"
        >
          {isHu ? 'HÁLÓ 2' : 'BED 2'}
        </text>
        <text
          x="218"
          y="108"
          fontSize="9.5"
          fontWeight="700"
          className="fill-[#516477] dark:fill-[#9FB5CE]"
          textAnchor="middle"
        >
          {isHu ? 'FÜRDŐ' : 'BATH'}
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 155"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MODUVA Premium Floor Plan"
    >
      <rect
        x="18"
        y="20"
        width="192"
        height="114"
        fill="none"
        className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
        strokeWidth="3"
      />
      <rect
        x="210"
        y="40"
        width="52"
        height="94"
        className="fill-[#1B5F8A]/10 dark:fill-[#3B98D4]/15 stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <line
        x1="94"
        y1="20"
        x2="94"
        y2="134"
        className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
        strokeWidth="2"
      />
      <line
        x1="154"
        y1="20"
        x2="154"
        y2="134"
        className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
        strokeWidth="2"
      />
      <line
        x1="94"
        y1="77"
        x2="210"
        y2="77"
        className="stroke-[#1B5F8A] dark:stroke-[#3B98D4]"
        strokeWidth="2"
      />
      <text
        x="56"
        y="72"
        fontSize="9"
        fontWeight="700"
        className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
        textAnchor="middle"
      >
        {isHu ? 'NAGY NAPPALI' : 'LARGE LIVING'}
      </text>
      <text
        x="56"
        y="86"
        fontSize="9"
        fontWeight="700"
        className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
        textAnchor="middle"
      >
        {isHu ? 'ÉS KONYHA' : '& KITCHEN'}
      </text>
      <text
        x="124"
        y="52"
        fontSize="9"
        fontWeight="700"
        className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
        textAnchor="middle"
      >
        {isHu ? 'HÁLÓ 1' : 'BED 1'}
      </text>
      <text
        x="124"
        y="108"
        fontSize="9"
        fontWeight="700"
        className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
        textAnchor="middle"
      >
        {isHu ? 'HÁLÓ 2' : 'BED 2'}
      </text>
      <text
        x="182"
        y="52"
        fontSize="9"
        fontWeight="700"
        className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
        textAnchor="middle"
      >
        {isHu ? 'HÁLÓ 3' : 'BED 3'}
      </text>
      <text
        x="182"
        y="108"
        fontSize="9"
        fontWeight="700"
        className="fill-[#516477] dark:fill-[#9FB5CE]"
        textAnchor="middle"
      >
        {isHu ? 'FÜRDŐ' : 'BATH'}
      </text>
      <text
        x="236"
        y="90"
        fontSize="8.5"
        fontWeight="700"
        className="fill-[#1B5F8A] dark:fill-[#EEF3F8]"
        textAnchor="middle"
      >
        {isHu ? 'TERASZ' : 'TERRACE'}
      </text>
    </svg>
  );
}
