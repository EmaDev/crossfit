import { RestDayNotice } from "@/components/molecules/RestDayNotice";
import { AttendanceButton } from "@/components/organisms/AttendanceButton";
import { ReviewsSection } from "@/components/organisms/ReviewsSection";
import { WodCard } from "@/components/organisms/WodCard";
import { SheetScreen } from "@/components/templates/SheetScreen";
import { WEEKLY_PLAN } from "@/data/crossfit";
import { getPlanForDate } from "@/lib/crossfit/plan";
import { formatLongDateEs, parseIsoDateLocal } from "@/lib/format";

interface WodDatePageProps {
  params: Promise<{ date: string }>;
}

export default async function WodDatePage({ params }: WodDatePageProps) {
  const { date } = await params;
  const parsedDate = parseIsoDateLocal(date);
  const plan = getPlanForDate(WEEKLY_PLAN, parsedDate);
  const label = formatLongDateEs(parsedDate);

  return (
    <SheetScreen eyebrow="Rutina del día" title={label} contentClassName="pb-40">
      {plan ? (
        <>
          <AttendanceButton date={date} />
          <div className="mb-6">
            <WodCard plan={plan} variant="detail" />
          </div>
          <ReviewsSection date={date} />
        </>
      ) : (
        <RestDayNotice />
      )}
    </SheetScreen>
  );
}
