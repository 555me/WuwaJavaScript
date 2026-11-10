"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineRecorder = void 0;
const Log_1 = require("../../../Core/Common/Log");
ComboTimeline_1 = require("./ComboTimeline");
ComboTimelineCaptureContext_1 = require("./Entry/ComboTimelineCaptureContext");
ComboTimelineEntryRegistry_1 = require("./Entry/ComboTimelineEntryRegistry");
ComboTimelineStorage_1 = require("./Entry/ComboTimelineStorage");
class ComboTimelineRecorder
{
    static Start(e)
    {
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("ComboTimeline", 96, "[ComboTimeline] 录制启动失败:缺少 fileId"), !1;
        if (this.Qqy) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("ComboTimeline", 96, "[ComboTimeline] 已在录制中,忽略重复启动", ["FileId";
this.Xqy?.Id]), !1;
        (0, ComboTimelineEntryRegistry_1.registerDefaultEntryHandlers)();
        var o = new ComboTimeline_1.ComboTimeline(e);
        i = new ComboTimelineCaptureContext_1.ComboTimelineCaptureContext(o);
        this.Xqy = o;
        this.Qqy = !0;
        for (const m of ComboTimelineEntryRegistry_1.ComboTimelineEntryRegistry.GetAll()) m.StartCapture(i);
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline] 开始录制", ["FileId", e]), !0
    }
    static Stop()
    {
        if (!this.Qqy || !this.Xqy) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("ComboTimeline", 96, "[ComboTimeline] 未在录制,忽略停止"), !1;
        for (const m of ComboTimelineEntryRegistry_1.ComboTimelineEntryRegistry.GetAll()) m.StopCapture();
        var e = this.Xqy.ToConfig();
        o = ComboTimelineStorage_1.ComboTimelineStorage.WriteConfig(e);
        e = e.Track.Frames.length;
        i = this.Xqy.Id;
        return this.Qqy = !1;
        this.Xqy = void 0, Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline] 停止录制", ["FileId", i], ["帧数", e], ["写入成功", o]), o
    }
}(exports.ComboTimelineRecorder = ComboTimelineRecorder).Qqy = !1;
ComboTimelineRecorder.Xqy = void 0;
//# sourceMappingURL=ComboTimelineRecorder.js.map
