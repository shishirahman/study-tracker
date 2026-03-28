import type { Subject } from "./types";

function id() {
  return Math.random().toString(36).slice(2, 9);
}

const CHEM_URLS = [
  "https://www.youtube.com/watch?v=XuMieK0awRg",
  "https://www.youtube.com/watch?v=tdVzfGdwtFY",
  "https://www.youtube.com/watch?v=cCkBYD2XMwg",
  "https://www.youtube.com/watch?v=OXUiR_8X_o0",
  "https://www.youtube.com/watch?v=sdOgY4tL2zQ",
  "https://www.youtube.com/watch?v=_f63OQ1jnzg",
  "https://www.youtube.com/watch?v=Hcb9qrMkX0Y",
  "https://www.youtube.com/watch?v=xIvyOdcRW1A",
  "https://www.youtube.com/watch?v=fBD4roCrC5g",
  "https://www.youtube.com/watch?v=UbUFJk3RJz4",
  "https://www.youtube.com/watch?v=vCmKMgupKjo",
  "https://www.youtube.com/watch?v=PVH-VNAxNNc",
  "https://www.youtube.com/watch?v=QDwlcG7aSo0",
  "https://www.youtube.com/watch?v=11pp4YflVgM",
  "https://www.youtube.com/watch?v=nohb-x9kPqs",
  "https://www.youtube.com/watch?v=45LiZqprJfY",
  "https://www.youtube.com/watch?v=4YhGKKuwQDY",
  "https://www.youtube.com/watch?v=4__JH5NYS4w",
  "https://www.youtube.com/watch?v=a_DtxI-FY6g",
  "https://www.youtube.com/watch?v=a9r-BrxRs2Q",
  "https://www.youtube.com/watch?v=BKZqOY_TvmE",
  "https://www.youtube.com/watch?v=AJf4vxxBSgk",
  "https://www.youtube.com/watch?v=sTHD2tNVEsY",
  "https://www.youtube.com/watch?v=CVc2z1LSaXU",
  "https://www.youtube.com/watch?v=4pXMWzMF4YY",
  "https://www.youtube.com/watch?v=HEM2ki_bGqU",
  "https://www.youtube.com/watch?v=E2x9BJrbxqs",
  "https://www.youtube.com/watch?v=wl4ZfPel2kQ",
  "https://www.youtube.com/watch?v=4f4sHoQG3To",
  "https://www.youtube.com/watch?v=W4_3pxD9NVc",
  "https://www.youtube.com/watch?v=ETn3qwbIIOc",
  "https://www.youtube.com/watch?v=xdRZbe54Hx8",
  "https://www.youtube.com/watch?v=q3pxgQAeLhQ",
  "https://www.youtube.com/watch?v=59xEYB3zhD8",
  "https://www.youtube.com/watch?v=quOE9Iawnpc",
  "https://www.youtube.com/watch?v=cOPKl19N-9s",
  "https://www.youtube.com/watch?v=lpyZKS-wvj4",
  "https://www.youtube.com/watch?v=ZVl24h-f_tk",
  "https://www.youtube.com/watch?v=6jStIRMXq2M",
];

export const SEED_DATA: Subject[] = [
  {
    id: id(),
    name: "Chemistry",
    papers: [
      {
        id: id(),
        name: "1st Paper",
        chapters: [
          {
            id: id(),
            name: "Chapter 3 — পর্যায়বৃত্ত ধর্ম",
            classes: CHEM_URLS.map((url, i) => ({
              id: id(),
              name: `Class ${i + 1}`,
              url,
              done: false,
              due: "",
            })),
          },
        ],
      },
    ],
  },
];
