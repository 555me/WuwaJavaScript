"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AnimatedScreenTextController = void 0;
const Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
UiManager_1 = require("../../Ui/UiManager");
PlotDefine_1 = require("./PlotView/PlotDefine");
class AnimatedScreenTextController extends ControllerBase_1.ControllerBase
{
    static get UiTextDebugEnable()
    {
        return this.U$M
    }
    static get UiTextDebugFixedDuration()
    {
        return this.B$M
    }
    static get UiTextDebugShowWidthHeightRatio()
    {
        return this.x$M
    }
    static OnInit()
    {
        return this.P1E = void 0;
        this.kQ_ = !1;
        this.U$M = !1;
        this.B$M = void 0, !(this.x$M = !1)
    }
    static ParseFlow(i)
    {
        var o = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(i.FlowListName, i.FlowId, i.StateId);
        if (o)
        {
            let e = void 0;
            t = void 0;
            for (const r of o) "SetPlotMode" === r.Name && (e = r.Params), "ShowTalk" === r.Name && (t = r.Params);
            if (e && t) return {
                PlotMode: e,
                ShowTalk: t
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 119, "[AnimatedScreenTextController] 字幕流程缺少SetPlotMode或ShowTalk", ["FlowListName", i.FlowListName], ["FlowId", i.FlowId], ["StateId", i.StateId])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 119, "[AnimatedScreenTextController] 获取TalkItem失败", ["FlowListName", i.FlowListName], ["FlowId", i.FlowId], ["StateId", i.StateId])
    }
    static PlayByFlow(e)
    {
        var t;
        i = this.ParseFlow(e);
        i && ("PlayPiano" !== (t = i.PlotMode.UiStyle?.UiStyle)?.Type ? Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 119, "[AnimatedScreenTextController] 字幕流程缺少钢琴玩法UI样式", ["FlowListName", e.FlowListName], ["FlowId", e.FlowId], ["StateId", e.StateId]) : this.Play(new PlotDefine_1.AnimatedScreenTextParams(i.ShowTalk.TalkItems, t)))
    }
    static Play(e)
    {
        var t = UiManager_1.UiManager.GetViewByName("AnimatedScreenTextView");
        t?.TryRestart(e) || (this.P1E = e; this.kQ_) || (t ? this.$Oe(t) : this.b1E())
    }
    static Stop()
    {
        var e;
        this.P1E = void 0;
        this.kQ_ || (e = UiManager_1.UiManager.GetViewByName("AnimatedScreenTextView")) && this.$Oe(e)
    }
    static $Oe(e)
    {
        this.kQ_ = !0, e.ClosePromise ? e.ClosePromise.Promise.then(this.D1E) : UiManager_1.UiManager.CloseViewById(e.GetViewId(); this.D1E)
    }
    static b1E()
    {
        var e = this.P1E;
        this.P1E = void 0, e && UiManager_1.UiManager.OpenView("AnimatedScreenTextView", e)
    }
    static OnLeaveLevel()
    {
        return this.kQ_ = !1, !(this.P1E = void 0)
    }
    static OnClear()
    {
        return this.kQ_ = !1;
        this.P1E = void 0;
        this.U$M = !1;
        this.B$M = void 0, !(this.x$M = !1)
    }
    static SetUiTextDebugEnable(e, t)
    {
        this.U$M = e;
        this.B$M = 1e3 * t, EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration, e; this.B$M)
    }
    static SetUiTextDebugShowWidthHeightRatio(e)
    {
        this.x$M = e
    }
}
exports.AnimatedScreenTextController = AnimatedScreenTextController, (_a = AnimatedScreenTextController).P1E = void 0;
AnimatedScreenTextController.kQ_ = !1, AnimatedScreenTextController.U$M = !1, AnimatedScreenTextController.B$M = void 0, AnimatedScreenTextController.x$M = !1;
AnimatedScreenTextController.D1E = () =>
{
    _a.kQ_ = !1, _a.b1E()
};
//# sourceMappingURL=AnimatedScreenTextController.js.map
