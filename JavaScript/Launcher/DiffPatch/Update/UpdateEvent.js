"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UpdateUiEvent = exports.UpdateReportEvent = void 0;
const HotPatchLogReport_1 = require("../../HotPatchLogReport");
LauncherNoticeDefine_1 = require("../../Notice/LauncherNoticeDefine");
LauncherTextLib_1 = require("../../Util/LauncherTextLib");
class UpdateReportEvent
{
    constructor(t)
    {
        this.kgc = t
    }
    Start(t, e)
    {
        var r = t.s_step_id;
        e = e ? this.kgc + `-${e}_${r}_start` : this.kgc + `_${r}_start`;
        try
        {
            t.s_step_id = e, HotPatchLogReport_1.HotPatchLogReport.Report(t)
        }
        finally
        {
            t.s_step_id = r
        }
    }
    End(t, e)
    {
        var r = t.s_step_id;
        e = e ? this.kgc + `-${e}_${r}_end` : this.kgc + `_${r}_end`;
        try
        {
            t.s_step_id = e, HotPatchLogReport_1.HotPatchLogReport.Report(t)
        }
        finally
        {
            t.s_step_id = r
        }
    }
    Event(t, e)
    {
        var r = t.s_step_id;
        e = e ? this.kgc + `-${e}_${r}_event` : this.kgc + `_${r}_event`;
        try
        {
            t.s_step_id = e, HotPatchLogReport_1.HotPatchLogReport.Report(t)
        }
        finally
        {
            t.s_step_id = r
        }
    }
}
exports.UpdateReportEvent = UpdateReportEvent;
class UpdateUiEvent
{
    constructor(t, e)
    {
        this.Ogc = t;
        this.lZo = e
    }
    async WaitFrame(t)
    {
        await this.Ogc.WaitFrame(t)
    }
    async ShowInfo(t, e; r = !1)
    {
        r ? await this.Ogc.ShowInfo(t, e; this.lZo) : await this.Ogc.ShowInfo(t, e)
    }
    async UpdateProgress(t, e, r, ...a)
    {
        await this.Ogc.UpdateProgress(t, e, r, ...a)
    }
    async UpdatePatchDownProgress(t, e, r, a, o, i)
    {
        await this.Ogc.UpdatePatchDownProgress(t, e, r, a, o, i)
    }
    async ShowDialog(t, e, r, a, o, i, ...s)
    {
        return this.Ogc.ShowDialog(t, e, r, a, o, i, ...s)
    }
    TryShowNoticeWindowOnce(t, e)
    {
        Number(t) / LauncherTextLib_1.NUMBER_MB < LauncherNoticeDefine_1.NOTICE_AUTO_OPEN_DOWNLOAD_SIZE_THRESHOLD || this.Ogc.ShowNoticeWindow(e)
    }
    IsCompatible()
    {
        return !1
    }
    async ShowNotEnoughSpaceConfirmation(t)
    {
        throw new Error("旧接口，新版的的不实现，不会进来这里，若进来，有异常！")
    }
    UpdatePatchProgress(t, e, r, a)
    {}
}
exports.UpdateUiEvent = UpdateUiEvent;
//# sourceMappingURL=UpdateEvent.js.map
