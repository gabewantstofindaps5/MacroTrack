const url = "https://gabewantstofindaps5.github.io/MacroTrack/";
const fm = FileManager.local();
const path = fm.joinPath(fm.documentsDirectory(), "macrotrack-widget.json");
const d = new Date();
const today = d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
let data;
if (args.queryParameters.data) {
  try {
    const x = JSON.parse(args.queryParameters.data);
    if (x.date !== today || !["calories","protein","calorieGoal","proteinGoal"].every(k => typeof x[k] === "number" && Number.isFinite(x[k]) && x[k] >= 0)) throw new Error("Invalid totals");
    fm.writeString(path, JSON.stringify(x));
  } catch(e) { console.log(String(e)); }
}
try { if (fm.fileExists(path)) data = JSON.parse(fm.readString(path)); } catch(e) {}
const w = new ListWidget();
w.backgroundColor = Color.dynamic(new Color("#F2F2F7"), new Color("#1C1C1E"));
w.setPadding(14,14,14,14);
w.url = url;
const ink = Color.dynamic(new Color("#1C1C1E"), new Color("#FFFFFF"));
const muted = Color.dynamic(new Color("#636366"), new Color("#AEAEB2"));
function line(str,size,color,bold=false) {
  const t = w.addText(str); t.font = bold ? Font.boldSystemFont(size) : Font.systemFont(size); t.textColor = color; t.minimumScaleFactor = 0.6; t.lineLimit=1; return t;
}
line("MacroTrack",12,muted,true);
w.addSpacer(6);
if(data && data.date === today) {
  const left = Math.round(data.calorieGoal-data.calories);
  line(Math.abs(left).toLocaleString(),34,new Color(left<0?"#FF453A":"#30B95A"),true);
  line(left<0?"kcal over":"kcal left",12,muted);
  w.addSpacer();
  line(Math.round(data.protein*10)/10+" g",24,ink,true);
  line("Protein · "+data.proteinGoal+" g goal",11,muted);
} else {
  line("— kcal",26,ink,true);
  line("— g protein",19,ink,true);
  w.addSpacer();
  line("Open MacroTrack to sync today",11,muted);
}
w.refreshAfterDate = new Date(Date.now()+15*60*1000);
Script.setWidget(w);
if(!config.runsInWidget && !args.queryParameters.data) await w.presentSmall();
Script.complete();