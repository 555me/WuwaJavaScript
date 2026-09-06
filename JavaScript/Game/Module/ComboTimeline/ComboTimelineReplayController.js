"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineReplayController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
ComboTimeline_1 = require("./ComboTimeline");
ComboTimelineReplaySession_1 = require("./ComboTimelineReplaySession");
ComboTimelineEntryRegistry_1 = require("./Entry/ComboTimelineEntryRegistry");
ComboTimelineReplayContext_1 = require("./Entry/ComboTimelineReplayContext");
ComboTimelineReplayInputBlocker_1 = require("./Entry/ComboTimelineReplayInputBlocker");
ComboTimelineStorage_1 = require("./Entry/ComboTimelineStorage");
class ComboTimelineReplayController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.PauseTick(), !0
    }
    static Start(e)
    {
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("ComboTimeline", 96, "[ComboTimeline] 回放启动失败:缺少 fileId"), !1;
        if (this.b1v) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("ComboTimeline", 96, "[ComboTimeline] 已在回放中,忽略重复触发"), !1;
        var o = ComboTimelineStorage_1.ComboTimelineStorage.ReadConfig(e);
        if (!o) return !1;
        (0, ComboTimelineEntryRegistry_1.registerDefaultEntryHandlers)();
        this.b1v = new ComboTimelineReplaySession_1.ComboTimelineReplaySession(ComboTimeline_1.ComboTimeline.FromConfig(o), Time_1.Time.Now);
        var i = this.IAy.GetMainControlEntityId() ?? 0;
        return 0 === i && Log_1.Log.CheckWarn() && Log_1.Log.Warn("ComboTimeline", 96, "[ComboTimeline] 回放启动:未取到主控实体,输入吞噬层未生效");
        this.TAy.Enable(i);
        this.ResumeTick(), Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline] 触发回放,3 秒后开始", ["FileId", e], ["帧数", o.Track.Frames.length]), !0
    }
    static Stop()
    {
        return this.b1v ? (this.b1v = void 0; this.TAy.Disable(); this.PauseTick(), Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline] 停止回放"), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("ComboTimeline", 96, "[ComboTimeline] 未在回放,忽略停止"), !1)
    }
    static OnTick(e)
    {
        var o = this.b1v;
        if (o)
            if (0 === o.Phase) void 0 !== (i = o.TickCountdown(Time_1.Time.Now)) && Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline] 回放倒计时", ["剩余秒", i]);
            else
            {
                var i = Time_1.Time.Now;
                m = o.CurrentFrame(i);
                n = (this.IAy.SetCurrentFrame(m), o.DrainPending());
                for (const r of n) this.RAy(r.Entry) ? Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Replaying] 补发操作成功", ["操作";
this.d9(r.Entry)], ["计划帧", r.PlannedFrame], ["晚帧", m - r.PlannedFrame]) : o.AddPending(r);
                for (const t of o.CollectDueEntries(i)) this.RAy(t.Entry) || (o.AddPending(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline][Replaying] 操作触发失败,入队待补发", ["操作";
this.d9(t.Entry)], ["计划帧", t.PlannedFrame]));
                o.CheckFinished(i) && (0 < o.PendingCount && Log_1.Log.CheckWarn() && Log_1.Log.Warn("ComboTimeline", 96, "[ComboTimeline] 回放结束(超出补发宽限),仍有操作未能补发", ["未补发数", o.PendingCount]), Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline] 回放结束"); this.Stop())
            }
    }
    static RAy(e)
    {
        var o = ComboTimelineEntryRegistry_1.ComboTimelineEntryRegistry.Get(e.Type);
        return !o || o.Apply(e; this.IAy)
    }
    static d9(e)
    {
        return ComboTimelineEntryRegistry_1.ComboTimelineEntryRegistry.Get(e.Type)?.Describe(e) ?? e.Type
    }
}(exports.ComboTimelineReplayController = ComboTimelineReplayController).b1v = void 0;
ComboTimelineReplayController.IAy = new ComboTimelineReplayContext_1.ComboTimelineReplayContext;
ComboTimelineReplayController.TAy = new ComboTimelineReplayInputBlocker_1.ComboTimelineReplayInputBlocker;
//# sourceMappingURL=ComboTimelineReplayController.js.map
