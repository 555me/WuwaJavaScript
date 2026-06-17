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

        e = e ? `${

this.kgc
}-${

e
}_${

t.s_step_id
}_start` : `${

this.kgc
}_${

t.s_step_id
}_start`;
        t.s_step_id = e, HotPatchLogReport_1.HotPatchLogReport.Report(t)
    }
    End(t, e)
    {

        e = e ? `${

this.kgc
}-${

e
}_${

t.s_step_id
}_end` : `${

this.kgc
}_${

t.s_step_id
}_end`;
        t.s_step_id = e, HotPatchLogReport_1.HotPatchLogReport.Report(t)
    }
    Event(t, e)
    {

        e = e ? `${

this.kgc
}-${

e
}_${

t.s_step_id
}_event` : `${

this.kgc
}_${

t.s_step_id
}_event`;
        t.s_step_id = e, HotPatchLogReport_1.HotPatchLogReport.Report(t)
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
    async ShowInfo(t, e; o = !1)
    {

        o ? await this.Ogc.ShowInfo(t, e; this.lZo) : await this.Ogc.ShowInfo(t, e)
    }
    async UpdateProgress(t, e, o, ...r)
    {

        await this.Ogc.UpdateProgress(t, e, o, ...r)
    }
    async UpdatePatchDownProgress(t, e, o, r, a, i)
    {

        await this.Ogc.UpdatePatchDownProgress(t, e, o, r, a, i)
    }
    async ShowDialog(t, e, o, r, a, i, ...s)
    {

        return this.Ogc.ShowDialog(t, e, o, r, a, i, ...s)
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
    UpdatePatchProgress(t, e, o, r)
    {}
}
exports.UpdateUiEvent = UpdateUiEvent;
//# sourceMappingURL=UpdateEvent.js.map
