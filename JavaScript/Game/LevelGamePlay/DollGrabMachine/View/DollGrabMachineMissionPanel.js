"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DollGrabMachineMissionPanel = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
LguiUtil_1 = require("../../../Module/Util/LguiUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class DollGrabMachineMissionPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.mD0 = void 0;
        this.gD0 = void 0;
        this.fD0 = (e, t) =>
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.gD0, "KClaw_Remaining_Prize_Count", e)
        };
        this.cEv = (e, t) =>
        {
            var i = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData;
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.gD0, "KClaw_Total_Score_Value", i?.CurrentAccumulatedScore.toString() ?? "0", i?.TargetAccumulatedScore.toString() ?? "0")
        };
        this.QG0 = () =>
        {
            var e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData;
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.gD0, "KClaw_Total_Score_Value", e?.CurrentAccumulatedScore.toString() ?? "0", e?.TargetAccumulatedScore.toString() ?? "0")
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UIText]]
    }
    OnBeforeCreate()
    {
        this.RootItem?.SetUIActive(!1), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (this.mD0 = this.GetText(1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.mD0, "KClaw_Total_Score_Title"); this.gD0 = this.GetText(2), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.cEv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.QG0)) : (this.mD0 = this.GetText(1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.mD0, "KClaw_Gameplay_Name"); this.gD0 = this.GetText(2), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.fD0))
    }
    OnBeforeDestroy()
    {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.fD0) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineGrabDoll; this.fD0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.cEv) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineEndlessScoreChanged; this.cEv), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.QG0) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDollGrabMachineRestart; this.QG0)
    }
    RefreshPanel()
    {
        var e;
        this.RootItem?.SetUIActive(!0), ControllerHolder_1.ControllerHolder.DollGrabMachineController.IsEndlessMode ? (e = ControllerHolder_1.ControllerHolder.DollGrabMachineController.EndlessRewardData; this.cEv(e?.CurrentAccumulatedScore ?? 0, e?.TargetAccumulatedScore ?? 0)) : this.fD0(ControllerHolder_1.ControllerHolder.DollGrabMachineController.LeaveDollCount, [])
    }
}
exports.DollGrabMachineMissionPanel = DollGrabMachineMissionPanel;
//# sourceMappingURL=DollGrabMachineMissionPanel.js.map
