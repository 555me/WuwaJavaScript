"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ResDownLoadTopPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
BattleVisibleChildView_1 = require("../BattleUi/Views/BattleChildView/BattleVisibleChildView");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
GB_BYTES = 1024 ** 3;
class ResDownLoadTopPanel extends BattleVisibleChildView_1.BattleVisibleChildView
{
    constructor()
    {
        super(...arguments);
        this.TDe = void 0;
        this.jF1 = () =>
        {
            var e, i;
            Info_1.Info.IsPcPlatform() ? (e = ModelManager_1.ModelManager.SubPackageDownLoadModel.GetDynamicRecallTotalSize(); e = (Number(e) / GB_BYTES).toFixed(2), (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(559)).FunctionMap.set(2, () =>
            {
                ControllerHolder_1.ControllerHolder.ConfirmBoxController.CloseConfirmBoxView()
            }); i.SetTextArgs(e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance() ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("Download_BanDownloadSystem") : UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadView") || UiManager_1.UiManager.OpenView("SubPackageDownLoadView")
        };
        this.AF1 = () =>
        {
            ModelManager_1.ModelManager.SubPackageDownLoadModel.NeedShowBattleViewButton() ? this.Update() : this.EndShow()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIButtonComponent], [2, UE.UIText]];
        this.BtnBindInfo = [[1;
this.jF1]]
    }
    Initialize(e)
    {
        super.Initialize(e);
        this.InitChildType(4);
        this.SetVisible(1, !1)
    }
    Reset()
    {
        super.Reset()
    }
    LZs()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState; this.AF1), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority; this.AF1)
    }
    DZs()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSubPackDownLoadState; this.AF1), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshSubPackageDownLoadByPriority; this.AF1)
    }
    Update()
    {
        this.Refresh()
    }
    Refresh()
    {
        var e, i;
        0 === ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadingSubPackageId && 0 === ModelManager_1.ModelManager.SubPackageDownLoadModel.PauseSubPackageId ? (this.GetText(2).SetUIActive(!1); this.GetTexture(0).SetFillAmount(0)) : (this.GetText(2).SetUIActive(!0); e = this.GetTexture(0); i = ModelManager_1.ModelManager.SubPackageDownLoadModel.DownLoadPercentage(); e.SetFillAmount(i[0]); 1 === i[1] ? (this.GetTexture(0).SetChangeColor(!1, e.changeColor); this.GetText(2).SetText(ModelManager_1.ModelManager.SubPackageDownLoadModel.ByteConverter(ModelManager_1.ModelManager.SubPackageDownLoadModel.GetSubPackageDownLoadSpeed()) + "/s")) : (this.GetTexture(0).SetChangeColor(!0, e.changeColor); this.GetText(2).SetText(Math.floor(100 * i[0]) + "%")))
    }
    StartShow()
    {
        this.Update();
        this.SetVisible(1, !0);
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe); this.TDe = void 0);
        this.TDe = TimerSystem_1.GameplayTimerSystem.Forever(() =>
        {
            this.Update()
        }, TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    EndShow()
    {
        this.SetVisible(1, !1);
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    SetOtherHide(e)
    {
        this.SetVisible(2, !e)
    }
    OnBeforeDestroy()
    {
        this.TDe && (TimerSystem_1.GameplayTimerSystem.Remove(this.TDe); this.TDe = void 0)
    }
    OnBeforeShow()
    {
        this.LZs()
    }
    OnBeforeHide()
    {
        this.DZs()
    }
}
exports.ResDownLoadTopPanel = ResDownLoadTopPanel;
//# sourceMappingURL=ResDownLoadTopPanel.js.map
