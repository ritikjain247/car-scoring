export type LengthSegmentCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'D1' | 'D2';

export interface SegmentClassification {
  code: LengthSegmentCode;
  group: 'A' | 'B' | 'C' | 'D';
  title: string;
  rangeLabel: string;
  description: string;
}

/**
 * Classifies a vehicle into the formal length-based segment taxonomy
 * from the Segments reference tab.
 */
export function getSegmentClassification(lengthMm?: number): SegmentClassification | null {
  if (typeof lengthMm !== 'number' || !Number.isFinite(lengthMm) || lengthMm <= 0) {
    return null;
  }

  if (lengthMm < 3500) {
    return {
      code: 'A1',
      group: 'A',
      title: 'A-Segment (Micro & Mini)',
      rangeLabel: 'Under 3,500 mm',
      description: 'Smallest and most affordable city hatchbacks (e.g., Alto K10, Kwid, S-Presso)',
    };
  }
  if (lengthMm <= 3699) {
    return {
      code: 'A2',
      group: 'A',
      title: 'A-Segment (Entry City)',
      rangeLabel: '3,500–3,699 mm',
      description: 'Larger entry hatchbacks approaching the upper A-segment limit (e.g., Wagon R, Celerio)',
    };
  }
  if (lengthMm <= 3849) {
    return {
      code: 'B1',
      group: 'B',
      title: 'B-Segment (Small & Micro)',
      rangeLabel: '3,700–3,849 mm',
      description: 'Small hatchbacks and micro SUVs (e.g., Tiago, Swift, Grand i10 Nios, Punch)',
    };
  }
  if (lengthMm <= 3999) {
    return {
      code: 'B2',
      group: 'B',
      title: 'B-Segment (Sub-4m)',
      rangeLabel: '3,850–3,999 mm',
      description: 'Premium hatchbacks, compact sedans, and sub-compact SUVs (e.g., Baleno, i20, Nexon, Brezza)',
    };
  }
  if (lengthMm <= 4399) {
    return {
      code: 'C1',
      group: 'C',
      title: 'C-Segment (Compact)',
      rangeLabel: '4,000–4,399 mm',
      description: 'Compact SUVs, mid-size sedans, and compact MPVs (e.g., Creta, Seltos, Grand Vitara, City, Verna)',
    };
  }
  if (lengthMm <= 4599) {
    return {
      code: 'C2',
      group: 'C',
      title: 'C-Segment (Mid-Size)',
      rangeLabel: '4,400–4,599 mm',
      description: 'Larger mid-size SUVs, three-row SUVs, and family MPVs/sedans (e.g., Alcazar, Carens, Slavia, Virtus)',
    };
  }
  if (lengthMm <= 4799) {
    return {
      code: 'D1',
      group: 'D',
      title: 'D-Segment (Large)',
      rangeLabel: '4,600–4,799 mm',
      description: 'Large SUVs, executive sedans, and large MPVs (e.g., Harrier, XUV 7XO, Hector, Hycross)',
    };
  }
  return {
    code: 'D2',
    group: 'D',
    title: 'D-Segment (Full-Size)',
    rangeLabel: '4,800 mm & above',
    description: 'Full-size body-on-frame SUVs, flagship MPVs, and executive sedans (e.g., Fortuner, Gloster)',
  };
}
