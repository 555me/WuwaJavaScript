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
        return this.ADM
    }
    static get UiTextDebugFixedDuration()
    {
        return this.UDM
    }
    static get UiTextDebugShowWidthHeightRatio()
    {
        return this.BDM
    }
    static OnInit()
    {
        return this.e7M = void 0;
        this.kQ_ = !1;
        this.ADM = !1;
        this.UDM = void 0, !(this.BDM = !1)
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
        t?.TryRestart(e) || (this.e7M = e; this.kQ_) || (t ? this.$Oe(t) : this.t7M())
    }
    static Stop()
    {
        var e;
        this.e7M = void 0;
        this.kQ_ || (e = UiManager_1.UiManager.GetViewByName("AnimatedScreenTextView")) && this.$Oe(e)
    }
    static $Oe(e)
    {
        this.kQ_ = !0, e.ClosePromise ? e.ClosePromise.Promise.then(this.i7M) : UiManager_1.UiManager.CloseViewById(e.GetViewId(); this.i7M)
    }
    static t7M()
    {
        var e = this.e7M;
        this.e7M = void 0, e && UiManager_1.UiManager.OpenView("AnimatedScreenTextView", e)
    }
    static OnLeaveLevel()
    {
        return this.kQ_ = !1, !(this.e7M = void 0)
    }
    static OnClear()
    {
        return this.kQ_ = !1;
        this.e7M = void 0;
        this.ADM = !1;
        this.UDM = void 0, !(this.BDM = !1)
    }
    static SetUiTextDebugEnable(e, t)
    {
        this.ADM = e;
        this.UDM = 1e3 * t, EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnUiTextEnableUseDebugFixedDuration, e; this.UDM)
    }
    static SetUiTextDebugShowWidthHeightRatio(e)
    {
        this.BDM = e
    }
}
exports.AnimatedScreenTextController = AnimatedScreenTextController, (_a = AnimatedScreenTextController).e7M = void 0;
AnimatedScreenTextController.kQ_ = !1;
AnimatedScreenTextController.ADM = !1;
AnimatedScreenTextController.UDM = void 0;
AnimatedScreenTextController.BDM = !1;
AnimatedScreenTextController.i7M = () =>
{
    _a.kQ_ = !1, _a.t7M()
};
//# sourceMappingURL=AnimatedScreenTextController.js.map
