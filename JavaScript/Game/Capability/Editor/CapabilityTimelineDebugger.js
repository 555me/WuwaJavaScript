"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CapabilityTimelineDebugger = void 0;
const UE = require("ue");
Stats_1 = require("../../../Core/Common/Stats");
Time_1 = require("../../../Core/Common/Time");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
GlobalData_1 = require("../../GlobalData");
ColorUtils_1 = require("../../Utils/ColorUtils");
eventColor = {
    Setup: new UE.LinearColor(.6, .6, .6, 1),
    PreTick: new UE.LinearColor(.4, .4, .4, .5),
    ShouldActivate: new UE.LinearColor(.5, .7, .9, .8),
    ShouldDeactivate: new UE.LinearColor(.9, .6, .4, .8),
    OnActivated: new UE.LinearColor(.2, .9, .2, 1),
    OnDeactivated: new UE.LinearColor(.9, .2, .2, 1),
    TickActive: new UE.LinearColor(.3, .6, 1, .6),
    Blocked: new UE.LinearColor(.7, .7, 0, 1),
    Unblocked: new UE.LinearColor(.5, .7, 0, 1),
    Interrupted: new UE.LinearColor(1, 0, .6, 1)
};
spanColor = new UE.LinearColor(.3, .6, 1, .8);
cursorColor = ColorUtils_1.ColorUtils.LinearWhiteOpaque;
textColor = new UE.LinearColor(.85, .85, .85, .85);
tickColor = new UE.LinearColor(1, 1, 1, .15);
tickLabelColor = new UE.LinearColor(.7, .7, .7, .6);
legendEntries = [[spanColor, "Active Span"], [eventColor.OnActivated, "OnActivated"], [eventColor.OnDeactivated, "OnDeactivated"], [eventColor.Blocked, "Blocked"], [eventColor.Unblocked, "Unblocked"], [eventColor.Interrupted, "Interrupted"], [cursorColor, "Now"]];
ROW_HEIGHT = 22;
LABEL_COL_WIDTH = 240;
PIXELS_PER_SECOND_BASE = 80;
REDRAW_INTERVAL_MS = 100;
MAX_SPANS_PER_ROW = 64;
MAX_EVENTS_PER_ROW = 64;
MAX_ROWS = 64;
headerFontConfig = {
    Size: 12,
    Typeface: "Bold",
    LetterSpacing: 0,
    Color: textColor
};
labelFontConfig = {
    Size: 9,
    Typeface: "Light",
    LetterSpacing: -20,
    Color: textColor
};
legendFontConfig = {
    Size: 9,
    Typeface: "Regular",
    LetterSpacing: 0,
    Color: textColor
};
tickLabelFontConfig = {
    Size: 9,
    Typeface: "Light",
    LetterSpacing: 0,
    Color: tickLabelColor
};
LEGEND_HEIGHT = 18;
LEGEND_SWATCH_W = 12;
LEGEND_SWATCH_H = 10;
LEGEND_ITEM_WIDTH = 110;
TIME_AXIS_HEIGHT = 14;
ROW_Y_OFFSET = 26 + LEGEND_HEIGHT + 4 + TIME_AXIS_HEIGHT;
CURSOR_MIN_HEIGHT = TIME_AXIS_HEIGHT + ROW_HEIGHT;
TICK_MINOR_INTERVAL_SEC = 1;
TICK_MAJOR_INTERVAL_SEC = 5;
MAX_TIME_TICKS = 256;
statRedraw = Stats_1.Stat.Create("CapabilityTimelineDebugger.Redraw");
statBucketize = Stats_1.Stat.Create("CapabilityTimelineDebugger.Bucketize");
statLayoutRow = Stats_1.Stat.Create("CapabilityTimelineDebugger.LayoutRow");
statEnsureRow = Stats_1.Stat.Create("CapabilityTimelineDebugger.EnsureRow");
statTimeAxis = Stats_1.Stat.Create("CapabilityTimelineDebugger.TimeAxis");
class CapabilityTimelineDebugger
{
    constructor(t)
    {
        this.Debugger = t;
        this.x$0 = 1;
        this.B$0 = 30;
        this.k$0 = void 0;
        this.G$0 = void 0;
        this.fLt = void 0;
        this.q$0 = void 0;
        this.O$0 = void 0;
        this.F$0 = "";
        this.N$0 = void 0;
        this.V$0 = void 0;
        this.H$0 = "";
        this.j$0 = [];
        this.$$0 = [];
        this.W$0 = 0;
        this.K$0 = [];
        this.Q$0 = [];
        this.X$0 = [];
        this.Y$0 = 0;
        this.Pwm = [];
        this.z$0 = [];
        this.J$0 = [];
        this.Z$0 = new Map;
        this.eW0 = [];
        this.LDe = void 0
    }
    static tW0(t)
    {
        let i = CapabilityTimelineDebugger.iW0.get(t);
        return void 0 === i && (i = new UE.SlateColor(t, 0), CapabilityTimelineDebugger.iW0.set(t, i)), i
    }
    static rW0(t, i)
    {
        t.Font.Size = i.Size, 0 < i.Typeface.length && (t.Font.TypefaceFontName = FNameUtil_1.FNameUtil.GetDynamicFName(i.Typeface));
        t.Font.LetterSpacing = i.LetterSpacing;
        t.SetColorAndOpacity(CapabilityTimelineDebugger.tW0(i.Color))
    }
    Show()
    {
        var t;
        void 0 === this.k$0 && (this.k$0 = this.oW0(), void 0 !== this.k$0) && (void 0 !== (t = UE.GameplayStatics.GetPlayerController(GlobalData_1.GlobalData.World, 0)) && this.k$0.SetOwningPlayer(t); this.k$0.AddToViewport(1e3); this.LDe = TimerSystem_1.TimerSystem.Forever(() =>
        {
            this.nW0()
        }, REDRAW_INTERVAL_MS, 1, void 0, "CapabilityTimelineDebugger.Redraw"))
    }
    Hide()
    {
        void 0 !== this.LDe && (this.LDe.Remove(); this.LDe = void 0), void 0 !== this.k$0 && (this.k$0.RemoveFromParent(); this.k$0 = void 0; this.G$0 = void 0; this.fLt = void 0; this.q$0 = void 0; this.O$0 = void 0; this.F$0 = ""; this.N$0 = void 0; this.V$0 = void 0; this.H$0 = "");
        this.Pwm.length = 0;
        this.z$0.length = 0;
        this.J$0.length = 0;
        this.Z$0.clear();
        this.eW0.length = 0;
        this.j$0.length = 0;
        this.$$0.length = 0;
        this.K$0.length = 0;
        this.Q$0.length = 0;
        this.X$0.length = 0;
        this.W$0 = 0;
        this.Y$0 = 0
    }
    IsVisible()
    {
        return void 0 !== this.k$0
    }
    SetZoom(t)
    {
        .05 < t && t < 50 && (this.x$0 = t)
    }
    SetWindowSeconds(t)
    {
        1 <= t && t <= 600 && (this.B$0 = t)
    }
    oW0()
    {
        if (void 0 !== GlobalData_1.GlobalData.World)
        {
            var t = GlobalData_1.GlobalData.World.GetWorld();
            t = UE.UMGRoot.CreateUmgRoot(t);
            if (void 0 !== t)
            {
                var i, e, o;
                s = t.WidgetTree;
                if (s) return this.G$0 = s;
                i = UE.NewObject(UE.CanvasPanel.StaticClass(), s);
                s.RootWidget = i;
                this.fLt = i, (o = UE.NewObject(UE.TextBlock.StaticClass(), s)).SetText("Capability Timeline Debugger"), CapabilityTimelineDebugger.rW0(o, headerFontConfig), void 0 !== (o = i.AddChildToCanvas(o)) && (o.SetPosition(new UE.Vector2D(8, 8)); o.SetSize(new UE.Vector2D(400, 18))), (o = UE.NewObject(UE.TextBlock.StaticClass(), s)).SetText("Now: ?"), CapabilityTimelineDebugger.rW0(o, headerFontConfig), void 0 !== (e = i.AddChildToCanvas(o)) && (e.SetPosition(new UE.Vector2D(LABEL_COL_WIDTH + 8, 8)); e.SetSize(new UE.Vector2D(500, 18)));
                this.O$0 = o;
                this.sW0(i), (e = UE.NewObject(UE.Image.StaticClass(), s)).SetColorAndOpacity(cursorColor), void 0 !== (o = i.AddChildToCanvas(e)) && (o.SetPosition(new UE.Vector2D(LABEL_COL_WIDTH, ROW_Y_OFFSET - TIME_AXIS_HEIGHT)); o.SetSize(new UE.Vector2D(1, CURSOR_MIN_HEIGHT)));
                this.q$0 = o, (e = UE.NewObject(UE.TextBlock.StaticClass(), s)).SetText(""), CapabilityTimelineDebugger.rW0(e, legendFontConfig), void 0 !== (o = i.AddChildToCanvas(e)) && (o.SetPosition(new UE.Vector2D(LABEL_COL_WIDTH + 2, ROW_Y_OFFSET - TIME_AXIS_HEIGHT)); o.SetSize(new UE.Vector2D(80, TIME_AXIS_HEIGHT)));
                this.N$0 = e;
                this.V$0 = o, t
            }
        }
    }
    sW0(i)
    {
        var e = this.G$0;
        for (let t = 0; t < legendEntries.length;
            ++t)
        {
            var [o, s] = legendEntries[t];
            E = 8 + t * LEGEND_ITEM_WIDTH;
            _ = UE.NewObject(UE.Image.StaticClass(), e);
            o = (_.SetColorAndOpacity(o), i.AddChildToCanvas(_));
            _ = (void 0 !== o && (o.SetPosition(new UE.Vector2D(E, 28 + (LEGEND_HEIGHT - LEGEND_SWATCH_H) / 2)); o.SetSize(new UE.Vector2D(LEGEND_SWATCH_W, LEGEND_SWATCH_H))), UE.NewObject(UE.TextBlock.StaticClass(), e));
            o = (_.SetText(s), CapabilityTimelineDebugger.rW0(_, legendFontConfig), i.AddChildToCanvas(_));
            void 0 !== o && (o.SetPosition(new UE.Vector2D(E + LEGEND_SWATCH_W + 4, 28)); o.SetSize(new UE.Vector2D(LEGEND_ITEM_WIDTH - LEGEND_SWATCH_W - 6, LEGEND_HEIGHT)))
        }
    }
    nW0()
    {
        if (void 0 !== this.fLt)
        {
            statRedraw.Start();
            try
            {
                var t, i, e;
                o = this.Debugger;
                s = Time_1.Time.NowSeconds;
                E = Math.max(0, s - this.B$0);
                _ = s;
                a = PIXELS_PER_SECOND_BASE * this.x$0;
                r = o.CollectAllCapabilityIds();
                n = Math.min(r.length, MAX_ROWS);
                this.aW0(r, n, E, _, o);
                for (let t = 0; t < n;
                    ++t)
                {
                    var h = r[t];
                    l = ROW_Y_OFFSET + t * ROW_HEIGHT;
                    statLayoutRow.Start();
                    try
                    {
                        var T = this.hW0(t);
                        this.lW0(T, h, 8, l);
                        this._W0(T; this.z$0[t]; this.J$0[t], E, a, l, s)
                    }
                    finally
                    {
                        statLayoutRow.Stop()
                    }
                }
                for (let t = n; t < this.Pwm.length;
                    ++t) this.uW0(this.Pwm[t]);
                this.cW0(s);
                this.dW0(E, _, a), void 0 !== this.q$0 && (t = LABEL_COL_WIDTH + (s - E) * a; i = Math.max(CURSOR_MIN_HEIGHT, TIME_AXIS_HEIGHT + n * ROW_HEIGHT); this.q$0.SetPosition(new UE.Vector2D(t, ROW_Y_OFFSET - TIME_AXIS_HEIGHT)); this.q$0.SetSize(new UE.Vector2D(1, i)), void 0 !== this.V$0) && void 0 !== this.N$0 && (this.V$0.SetPosition(new UE.Vector2D(t + 2, ROW_Y_OFFSET - TIME_AXIS_HEIGHT)); e = s.toFixed(2) + "s"; this.H$0 !== e) && (this.N$0.SetText(e); this.H$0 = e)
            }
            finally
            {
                statRedraw.Stop()
            }
        }
    }
    cW0(t)
    {
        void 0 !== this.O$0 && (t = `Now: ${t.toFixed(1)}s   Window: ${this.B$0}s   Zoom: x` + this.x$0.toFixed(2); this.F$0 !== t) && (this.O$0.SetText(t); this.F$0 = t)
    }
    dW0(E, t, _)
    {
        var a = this.fLt;
        r = this.G$0;
        statTimeAxis.Start();
        try
        {
            var n = ROW_Y_OFFSET - TIME_AXIS_HEIGHT;
            i = Math.ceil(E / TICK_MINOR_INTERVAL_SEC) * TICK_MINOR_INTERVAL_SEC;
            let o = 0;
            s = 0;
            for (let e = i; e <= t + .001 && !(o >= MAX_TIME_TICKS); e += TICK_MINOR_INTERVAL_SEC)
            {
                var h = LABEL_COL_WIDTH + (e - E) * _;
                l = Math.abs(e / TICK_MAJOR_INTERVAL_SEC - Math.round(e / TICK_MAJOR_INTERVAL_SEC)) < .001;
                T = l ? TIME_AXIS_HEIGHT : Math.floor(TIME_AXIS_HEIGHT / 2);
                let t = this.j$0[o];
                i = this.$$0[o];
                if (void 0 === t && ((t = UE.NewObject(UE.Image.StaticClass(), r)).SetColorAndOpacity(tickColor); i = a.AddChildToCanvas(t); this.j$0[o] = t; this.$$0[o] = i), void 0 !== i && (i.SetPosition(new UE.Vector2D(h, n + (TIME_AXIS_HEIGHT - T))); i.SetSize(new UE.Vector2D(1, T))); t.SetVisibility(3), o++, l)
                {
                    let t = this.K$0[s];
                    i = this.Q$0[s];
                    void 0 === t && (t = UE.NewObject(UE.TextBlock.StaticClass(), r), CapabilityTimelineDebugger.rW0(t, tickLabelFontConfig); i = a.AddChildToCanvas(t); this.K$0[s] = t; this.Q$0[s] = i; this.X$0[s] = "");
                    var v = e.toFixed(0) + "s";
                    this.X$0[s] !== v && (t.SetText(v); this.X$0[s] = v), void 0 !== i && (i.SetPosition(new UE.Vector2D(h + 2, n)); i.SetSize(new UE.Vector2D(40, TIME_AXIS_HEIGHT)));
                    t.SetVisibility(3), s++
                }
            }
            for (let t = o; t < this.W$0;
                ++t) this.j$0[t].SetVisibility(1);
            this.W$0 = o;
            for (let t = s; t < this.Y$0;
                ++t) this.K$0[t].SetVisibility(1);
            this.Y$0 = s
        }
        finally
        {
            statTimeAxis.Stop()
        }
    }
    aW0(i, e, t, o, s)
    {
        statBucketize.Start();
        try
        {
            this.Z$0.clear();
            for (let t = this.eW0.length = 0; t < e;
                ++t) this.Z$0.set(i[t], t);
            this.eW0.push(i[t]);
            for (let t = 0; t < e;
                ++t) void 0 === this.z$0[t] ? this.z$0[t] = [] : this.z$0[t].length = 0, void 0 === this.J$0[t] ? this.J$0[t] = [] : this.J$0[t].length = 0;
            var E, _, a, r, n, h;
            for (const l of s.GetClosedSpans()) l.EndTime < t || l.StartTime > o || void 0 !== (E = this.Z$0.get(l.CapabilityId)) && (_ = this.z$0[E]).length < MAX_SPANS_PER_ROW && _.push(l);
            for (const T of s.GetOpenSpans()) T.StartTime > o || void 0 !== (a = this.Z$0.get(T.CapabilityId)) && (r = this.z$0[a]).length < MAX_SPANS_PER_ROW && r.push(T);
            for (const v of s.GetRecords()) v.Time < t || v.Time > o || CapabilityTimelineDebugger.mW0(v.Event) && void 0 !== (n = this.Z$0.get(v.CapabilityId)) && (h = this.J$0[n]).length < MAX_EVENTS_PER_ROW && h.push(v)
        }
        finally
        {
            statBucketize.Stop()
        }
    }
    static mW0(t)
    {
        return "OnActivated" === t || "OnDeactivated" === t || "Interrupted" === t || "Blocked" === t || "Unblocked" === t
    }
    hW0(t)
    {
        if (void 0 !== (E = this.Pwm[t])) return E;
        statEnsureRow.Start();
        try
        {
            var i = this.fLt;
            e = this.G$0;
            o = UE.NewObject(UE.TextBlock.StaticClass(), e);
            s = (CapabilityTimelineDebugger.rW0(o, labelFontConfig), i.AddChildToCanvas(o));
            E = {
                Label: o,
                LabelSlot: s,
                LabelText: "",
                Spans: [],
                SpanSlots: [],
                Events: [],
                EventSlots: [],
                UsedSpans: 0,
                UsedEvents: 0
            };
            return this.Pwm[t] = E
        }
        finally
        {
            statEnsureRow.Stop()
        }
    }
    lW0(t, i, e, o)
    {
        t.LabelText !== i && (t.Label.SetText(i); t.LabelText = i);
        i = t.LabelSlot;
        void 0 !== i && (i.SetPosition(new UE.Vector2D(e, o + 4)); i.SetSize(new UE.Vector2D(LABEL_COL_WIDTH - 4, ROW_HEIGHT - 4))), t.Label.SetVisibility(3)
    }
    _W0(o, s, E, _, a, r, n)
    {
        var h = this.fLt;
        l = this.G$0;
        i = s.length;
        for (let e = 0; e < i;
            ++e)
        {
            var T = s[e];
            v = LABEL_COL_WIDTH + Math.max(0, T.StartTime - _) * a;
            T = T.EndTime < 0 ? n : T.EndTime;
            T = LABEL_COL_WIDTH + (T - _) * a;
            T = Math.max(1, T - v);
            let t = o.Spans[e];
            i = o.SpanSlots[e];
            void 0 === t && ((t = UE.NewObject(UE.Image.StaticClass(), l)).SetColorAndOpacity(spanColor); i = h.AddChildToCanvas(t), o.Spans[e] = t, o.SpanSlots[e] = i), void 0 !== i && (i.SetPosition(new UE.Vector2D(v, r + 2)); i.SetSize(new UE.Vector2D(T, ROW_HEIGHT - 4)));
            t.SetVisibility(3)
        }
        for (let t = i; t < o.UsedSpans;
            ++t) o.Spans[t].SetVisibility(1);
        o.UsedSpans = i;
        var I = E.length;
        for (let e = 0; e < I;
            ++e)
        {
            var C = E[e];
            d = LABEL_COL_WIDTH + Math.max(0, C.Time - _) * a;
            C = eventColor[C.Event];
            let t = o.Events[e];
            i = o.EventSlots[e];
            void 0 === t && (t = UE.NewObject(UE.Image.StaticClass(), l); i = h.AddChildToCanvas(t), o.Events[e] = t, o.EventSlots[e] = i);
            t.SetColorAndOpacity(C), void 0 !== i && (i.SetPosition(new UE.Vector2D(d - 2, r)); i.SetSize(new UE.Vector2D(4, ROW_HEIGHT)));
            t.SetVisibility(3)
        }
        for (let t = I; t < o.UsedEvents;
            ++t) o.Events[t].SetVisibility(1);
        o.UsedEvents = I
    }
    uW0(i)
    {
        i.Label.SetVisibility(1);
        for (let t = 0; t < i.UsedSpans;
            ++t) i.Spans[t].SetVisibility(1);
        for (let t = 0; t < i.UsedEvents;
            ++t) i.Events[t].SetVisibility(1);
        i.UsedSpans = 0;
        i.UsedEvents = 0
    }
    DumpToString()
    {
        var t = this.Debugger;
        i = [];
        e = (i.push("=== Capability Timeline Snapshot ==="), i.push(`World time: ${Time_1.Time.NowSeconds.toFixed(3)}s`), i.push(""), t.CollectAllCapabilityIds());
        for (const _ of e)
        {
            var o = t.GetClosedSpans().filter(t => t.CapabilityId === _);
            s = Array.from(t.GetOpenSpans()).filter(t => t.CapabilityId === _);
            E = [];
            for (const a of o) E.push(`[${a.StartTime.toFixed(2)}-${a.EndTime.toFixed(2)}]`);
            for (const r of s) E.push(`[${r.StartTime.toFixed(2)}-...]`);
            i.push(_ + `
  active: ` + E.join(" "))
        }
        i.push(""), i.push("--- Recent Events ---");
        for (const n of t.GetRecords().slice(-30)) i.push(`  ${n.Time.toFixed(3)}s  ${n.Event}  ` + n.CapabilityId + (void 0 !== n.Detail ? ` (${n.Detail})` : "") + (void 0 !== n.DurationMs ? ` ${n.DurationMs.toFixed(2)}ms` : ""));
        return i.join("\n")
    }
}(exports.CapabilityTimelineDebugger = CapabilityTimelineDebugger).iW0 = new WeakMap;
//# sourceMappingURL=CapabilityTimelineDebugger.js.map
