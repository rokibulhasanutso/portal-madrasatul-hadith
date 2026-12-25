import { customAlphabet } from "nanoid";
import { enToBnNumber, formatGPA, getBanglaPosition } from "../../utils/functions";
import priceMedel from "/assets/gold_award_300x300.png";

const ResultMarkSheetTemplate = ({ sheetName, data, examName }) => {

  return (
    <div
      className={`${sheetName} bg-[url(/assets/pattern-image/pattern-1.jpg)] p-9 bg-center bg-cover grayscale-100 contrast-100`}
    >
      <div className="bg-[url(/assets/pattern-image/pattern-3.jpg)] bg-repeat-y bg-center bg-cover h-full grayscale-100 brightness-[112.5%]">
        <div className="font-bangla text-base px-9 py-8 border border-gray-400 flex flex-col h-full">
          {/* heading point */}
          <div className="text-center">
            <div className="relative">
              <img
                src="/assets/logo-transparent.jpg"
                alt="logo"
                className="w-24 absolute -top-2"
              />
              {/* 🏆 */}
              {/* 🥇 */}

              <h1 className="font-galada text-3xl my-4">মাদ্‌রাসাতুল হাদিস</h1>
              {[1, 2, 3].includes(data?.placement) && (
                <div className="absolute -top-7 right-0">
                  <img
                    src={priceMedel}
                    alt="price model"
                    className="size-40"
                  />

                  <p className="absolute top-16 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-semibold">
                    {data?.placement === 1 && <>1<sup className="text-2xl">st</sup></>}
                    {data?.placement === 2 && <>2<sup className="text-2xl">nd</sup></>}
                    {data?.placement === 3 && <>3<sup className="text-2xl">rd</sup></>}
                  </p>
                </div>
              )}
            </div>
            <h2 className="text-lg font-semibold">একাডেমিক ট্রান্সক্রিপ্ট</h2>
            <h2 className="font-semibold">{examName}</h2>
          </div>

          <div className="space-y-8 mt-8 flex-1">
            {/* student info details */}
            <div className="flex w-full justify-between">
              <div className="w-1/2">
                <table className="border-collapse w-full font-semibold text-lg">
                  <tbody className="**:w-1/2">
                    <tr>
                      <td>শিক্ষার্থীর নামঃ</td>
                      <td>{data?.name}</td>
                    </tr>
                    <tr>
                      <td>রোলঃ</td>
                      <td>{enToBnNumber(data?.roll).padStart(2, "০")}</td>
                    </tr>
                    <tr>
                      <td>শ্রেণীঃ</td>
                      <td>{data?.class}</td>
                    </tr>
                    <tr>
                      <td>প্রাপ্ত মোট নম্বরঃ</td>
                      <td>
                        {enToBnNumber(data?.total_obtained_marks.toFixed(2))}
                      </td>
                    </tr>
                    <tr>
                      <td>প্রাপ্ত গ্রেডঃ</td>
                      <td>{data?.grade}</td>
                    </tr>
                    <tr>
                      <td>প্রাপ্ত জিপিএঃ</td>
                      <td className="text-nowrap">{formatGPA(data?.gpa)} (৫.০০-এর মধ্যে)</td>
                    </tr>
                    {
                      data?.grade !== "F" && (
                        <tr>
                          <td>স্থান অর্জনঃ</td>
                          <td>{getBanglaPosition(data?.placement)}</td>
                        </tr>
                      )
                    }
                  </tbody>
                </table>
              </div>

              {/* grading system */}
              <div className="w-1/3">
                <table className="border-collapse **:border **:border-gray-400 **:py-0.5 w-full text-base text-center">
                  <thead>
                    <tr className="bg-stone-400/45">
                      <th>নম্বরের পরিসর</th>
                      <th>গ্রেড সমূহ</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>৮০-১০০</td>
                      <td>A+</td>
                    </tr>
                    <tr>
                      <td>৭০-৭৯</td>
                      <td>A</td>
                    </tr>
                    <tr>
                      <td>৬০-৬৯</td>
                      <td>A-</td>
                    </tr>
                    <tr>
                      <td>৫০-৫৯</td>
                      <td>B</td>
                    </tr>
                    <tr>
                      <td>৪০-৪৯</td>
                      <td>C</td>
                    </tr>
                    <tr>
                      <td>৩৩-৩৯</td>
                      <td>D</td>
                    </tr>
                    <tr>
                      <td>০০-৩২</td>
                      <td>F</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* result table */}
            <div className="">
              <table className="border-collapse w-full **:py-1 **:border **:border-gray-400 font-medium">
                <thead>
                  <tr className="bg-stone-400/45">
                    <th className="w-[60px]">ক্রঃ নংঃ</th>
                    <th>বিষয়</th>
                    <th className="w-[90px]">পূর্ণমান</th>
                    <th className="w-[90px]">প্রাপ্ত নম্বর</th>
                    <th className="w-[90px]">প্রাপ্ত গ্রেড</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.results
                    ?.filter((data) => parseInt(data.sub_code) !== 100)
                    .map((data, index) => (
                      <tr key={index} className="*:border text-center *:leading-none">
                        <td>{enToBnNumber(index + 1)}</td>
                        <td className="px-4 text-left">{data?.sub_name}</td>
                        <td>{enToBnNumber(data?.full_marks)}</td>
                        <td>{enToBnNumber(data?.obtained_marks)}</td>
                        <td>{data.grade}</td>
                      </tr>
                    ))}

                  <tr>
                    <td colSpan={5} className="!pt-2 text-center font-bold">
                      অতিরিক্ত নাম্বার
                    </td>
                  </tr>
                  <tr className="text-center">
                    <td>{enToBnNumber(data?.results.length)}</td>
                    <td className="pl-4 !py-0 text-left flex justify-between border-none *:border-none">
                      <div className="text-nowrap self-center">হাজিরা নাম্বার</div>
                      <div className="flex *:w-20 !pb-0 *:!py-0 !py-0 *:leading-none *:border-none">
                        <div className="text-center">
                          <div className="!border-y-0 !border-r-0 !pt-2">উপস্থিতি</div>
                          <div className="!border-b-0 !border-r-0 !pt-2">{enToBnNumber(data?.present || 0)} দিন</div>
                        </div>
                        <div className="text-center">
                          <div className="!border-y-0 !border-r-0 !pt-2">অনুপস্থিতি</div>
                          <div className="!border-b-0 !border-r-0 !pt-2">{enToBnNumber(data?.absent || 0)} দিন</div>
                        </div>
                      </div>
                    </td>
                    <td>{enToBnNumber(data?.results[data?.results.length - 1]?.full_marks)}</td>
                    <td>
                      {enToBnNumber(data?.results[data?.results.length - 1]?.obtained_marks.toFixed(3))}
                    </td>
                    <td>{data?.results[data?.results.length - 1]?.grade}</td>
                  </tr>

                  {/* total result table */}
                  <tr className="*:border text-center font-semibold *:bg-stone-400/45">
                    <td
                      colSpan={2}
                      className="!border-l-transparent !border-b-transparent !bg-transparent"
                    />
                    <td>{enToBnNumber(data?.total_full_marks)}</td>
                    <td>
                      {enToBnNumber(data?.total_obtained_marks.toFixed(3))}
                    </td>
                    <td>{data?.grade}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-sm my-5">
            [বিঃ দ্রঃ]: ফলাফল বিষয়ে কোনো সমস্যা থাকলে অফিস কক্ষে জানানোর জন্য
            অনুরোধ করা হলো।
          </p>

          {/* footer info */}
          <div className="flex justify-between">
            <div className="text-xs *:text-nowrap">
              <p>প্রতিষ্ঠানের নাম: মাদ্‌রাসাতুল হদিস</p>
              <p>স্থাপিতঃ ২০২০ইং</p>
              <p>মাদ্‌রাসা ভিত্তিক প্রতিষ্ঠান</p>
            </div>
            <div className="text-xs text-center self-end mx-4 w-[120px]">
              <div className="flex justify-center">
                <img
                  src="/assets/author-vice-singnature.png"
                  alt="authorizer-singnature"
                  className="w-[120px] contrast-100"
                />
              </div>
              <p>জাহাঙ্গীর সরকার</p>
              <p>পরিচালক</p>
              <p>মাদ্‌রাসাতুল হদিস</p>
            </div>
          </div>
          <div className="absolute *:inline-block text-xs left-1.5 bottom-0 font-rajdhani font-medium">
            <p className="font-bangla text-nowrap">সফটওয়্যার নির্মাতা - রকিবুল হাসান উৎস</p>
            <p className="pl-1 text-nowrap font-bold">| {customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 10)()}</p>          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultMarkSheetTemplate;
