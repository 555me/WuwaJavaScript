"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TransitionPopupView = void 0;
const UE = require("ue");
CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
TransitionPopupById_1 = require("../../../../Core/Define/ConfigQuery/TransitionPopupById");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
UiViewBase_1 = require("../../../Ui/Base/UiViewBase");
class TransitionPopupView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.fzv = !1;
        this.IsLimitOperation = !1;
        this.r1t = 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    OnStart()
    {
        var e;
        i = this.OpenParam;
        t = this.GetText(0);
        r = this.GetText(1);
        i.Style ? (this.P9e(t, i.Style.TitleText); this.P9e(r, i.Style.ContentText)) : (e = void 0 !== i.BoardId ? TransitionPopupById_1.configTransitionPopupById.GetConfig(i.BoardId) : void 0) ? (this.P9e(t, e.Title); this.P9e(r, e.ContentText)) : (t?.SetUIActive(!1), r?.SetUIActive(!1)), i.InPlot || (ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(16, void 0, 1); this.fzv = !0; this.IsLimitOperation = !0);
        this.r1t = i.Duration ?? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TransitionPopupTime
    }
    P9e(e, i)
    {
        i ? e?.ShowTextNew(i) : e?.SetUIActive(!1)
    }
    OnAfterShow()
    {
        TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.CloseMe()
        }; this.r1t * CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    OnAfterDestroy()
    {
        this.fzv && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(16, 1);
        this.IsLimitOperation = !1;
        this.fzv = !1
    }
}
exports.TransitionPopupView = TransitionPopupView;
//# sourceMappingURL=TransitionPopupView.js.map
