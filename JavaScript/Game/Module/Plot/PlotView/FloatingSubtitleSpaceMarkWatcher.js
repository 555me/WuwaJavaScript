"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FloatingSubtitleSpaceMarkWatcher = void 0;
const TickSystem_1 = require("../../../../Core/Tick/TickSystem");
ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils");
FloatingSubtitleLanguageUtil_1 = require("./FloatingSubtitleLanguageUtil");
POLL_INTERVAL_MS = 100;
class FloatingSubtitleSpaceMarkWatcher
{
    constructor()
    {
        this.Rqe = void 0;
        this.iPi = void 0;
        this.HEM = "";
        this.jEM = 0;
        this.J_ = t =>
        {
            var i;
            e = this.iPi;
            e && ObjectUtils_1.ObjectUtils.IsValid(e) ? (i = FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetSpaceSize(e.GetSize())) <= 0 || i === this.jEM || (this.jEM = i, FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.RefreshSpaceMark(e; this.HEM, i)) : this.Stop()
        }
    }
    Start(t)
    {
        var i, e;
        this.Stop(), t && ObjectUtils_1.ObjectUtils.IsValid(t) && (i = t.GetText(); e = FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetSpaceSize(t.GetSize()), FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.RefreshSpaceMark(t, i, e)) && (this.iPi = t; this.HEM = i; this.jEM = e; this.Rqe = TickSystem_1.TickSystem.Add(this.J_, "FloatingSubtitleSpaceMark"); this.Rqe) && (this.Rqe.TickIntervalMs = POLL_INTERVAL_MS)
    }
    Stop()
    {
        this.Rqe && (TickSystem_1.TickSystem.Remove(this.Rqe.Id); this.Rqe = void 0);
        this.iPi = void 0;
        this.HEM = "";
        this.jEM = 0
    }
}
exports.FloatingSubtitleSpaceMarkWatcher = FloatingSubtitleSpaceMarkWatcher;
//# sourceMappingURL=FloatingSubtitleSpaceMarkWatcher.js.map
