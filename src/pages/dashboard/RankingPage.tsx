import { getTopStudents, classes } from "../../data/mockData";
import { Trophy, Medal, Award } from "lucide-react";

export function RankingPage() {
  const top10 = getTopStudents(10);

  const formatAvg = (average: number, classId: string) => {
    const cls = classes.find(c => c.id === classId);
    const scoreType = cls?.scoreType || "percentage";
    if (scoreType === "percentage") return `${average.toFixed(1)}%`;
    return average.toFixed(1);
  };

  const podium = top10.slice(0, 3);

  const podiumOrder = [podium[1], podium[0], podium[2]];
  const podiumHeights = ["h-28", "h-36", "h-24"];
  const podiumColors = ["bg-stone-300", "bg-yellow-400", "bg-amber-600"];
  const podiumBorders = ["border-stone-900", "border-stone-900", "border-stone-900"];
  const podiumLabels = ["2nd", "1st", "3rd"];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-700 border-2 border-stone-900 flex items-center justify-center">
          <Trophy size={20} className="text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-stone-900 uppercase tracking-wide">
            Global Ranking
          </h2>
          <p className="text-sm text-stone-600">Top 10 students across all classes</p>
        </div>
      </div>

      <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917] p-6">
        <div className="flex items-end justify-center gap-4 mb-6">
          {podiumOrder.map((item, idx) => {
            if (!item) return null;
            const originalIdx = idx === 0 ? 1 : idx === 1 ? 0 : 2;
            return (
              <div key={item.student.id} className="flex flex-col items-center">
                <div className="w-14 h-14 bg-emerald-700 border-2 border-stone-900 flex items-center justify-center mb-2">
                  <span className="text-lg font-bold text-white">
                    {item.student.firstName[0]}{item.student.lastName[0]}
                  </span>
                </div>
                <p className="text-xs font-bold text-stone-900 text-center mb-1 max-w-[100px] truncate">
                  {item.student.firstName} {item.student.lastName}
                </p>
                <p className="text-[10px] text-stone-600 mb-2 max-w-[100px] truncate">{item.className}</p>
                <div className={`w-24 ${podiumHeights[originalIdx]} ${podiumColors[originalIdx]} border-2 ${podiumBorders[originalIdx]} flex flex-col items-center justify-start pt-2`}>
                  <span className="text-2xl font-bold text-stone-900">
                    {formatAvg(item.average, item.student.classId)}
                  </span>
                  <span className="text-xs font-bold text-stone-900 mt-1">{podiumLabels[originalIdx]}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border-2 border-stone-900 shadow-[4px_4px_0_0_#1c1917]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-stone-900 bg-stone-50">
                <th className="px-4 py-3 text-left font-bold text-stone-900 uppercase text-xs">#</th>
                <th className="px-4 py-3 text-left font-bold text-stone-900 uppercase text-xs">Student</th>
                <th className="px-4 py-3 text-left font-bold text-stone-900 uppercase text-xs">Class</th>
                <th className="px-4 py-3 text-right font-bold text-stone-900 uppercase text-xs">Average</th>
              </tr>
            </thead>
            <tbody>
              {top10.map((item, idx) => (
                <tr key={item.student.id} className="border-b border-stone-200 hover:bg-emerald-700/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {idx < 3 ? (
                        idx === 0 ? <Trophy size={18} className="text-yellow-500" /> :
                        idx === 1 ? <Medal size={18} className="text-stone-400" /> :
                        <Award size={18} className="text-amber-600" />
                      ) : (
                        <span className="inline-flex items-center justify-center w-6 h-6 border-2 border-stone-900 text-xs font-bold bg-white">
                          {idx + 1}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-emerald-700 border-2 border-stone-900 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {item.student.firstName[0]}{item.student.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-stone-900">
                          {item.student.firstName} {item.student.lastName}
                        </p>
                        <p className="text-xs text-stone-600 font-mono">{item.student.studentCode}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-stone-600 font-medium">{item.className}</td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-base font-bold text-emerald-700">
                      {formatAvg(item.average, item.student.classId)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
