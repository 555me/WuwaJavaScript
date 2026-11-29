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
        this.foE = "";
        this.CoE = 0;
        this.J_ = t =>
        {
            var i;
            e = this.iPi;
            e && ObjectUtils_1.ObjectUtils.IsValid(e) ? (i = FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetSpaceSize(e.GetSize())) <= 0 || i === this.CoE || (this.CoE = i, FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.RefreshSpaceMark(e; this.foE, i)) : this.Stop()
        }
    }
    Start(t)
    {
        var i, e;
        this.Stop(), t && ObjectUtils_1.ObjectUtils.IsValid(t) && (i = t.GetText(); e = FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.GetSpaceSize(t.GetSize()), FloatingSubtitleLanguageUtil_1.FloatingSubtitleLanguageUtil.RefreshSpaceMark(t, i, e)) && (this.iPi = t; this.foE = i; this.CoE = e; this.Rqe = TickSystem_1.TickSystem.Add(this.J_, "FloatingSubtitleSpaceMark"); this.Rqe) && (this.Rqe.TickIntervalMs = POLL_INTERVAL_MS)
    }
    Stop()
    {
        this.Rqe && (TickSystem_1.TickSystem.Remove(this.Rqe.Id); this.Rqe = void 0);
        this.iPi = void 0;
        this.foE = "";
        this.CoE = 0
    }
}
exports.FloatingSubtitleSpaceMarkWatcher = FloatingSubtitleSpaceMarkWatcher;
//# sourceMappingURL=FloatingSubtitleSpaceMarkWatcher.js.map
