"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotographView = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
PhotographView_1 = require("./PhotographView");
class FightPhotographView extends PhotographView_1.PhotographView
{
    constructor()
    {
        super(...arguments);
        this.mzd = !1;
        this.fzd = !1;
        this.k7v = 0;
        this.PPd = () =>
        {
            this.mzd = !0
        };
        this.OnBackButtonClicked = () =>
        {
            ControllerHolder_1.ControllerHolder.PhotographController.IsFightPhotoCanSettle() ? UiManager_1.UiManager.OpenView("FightPhotoResultView") : (ControllerHolder_1.ControllerHolder.PhotographController.CloseFightPhotographMode(), ControllerHolder_1.ControllerHolder.FilterSettingController.ApplyFilterSetting())
        }
    }
    async OnBeforeStartAsync()
    {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.DLSS.EnableFixDof 1"), ModelManager_1.ModelManager.FightPhotoModel.RefreshTabList(), await super.OnBeforeStartAsync()
    }
    OnBeforeShow()
    {
        super.OnBeforeShow(), ModelManager_1.ModelManager.FightPhotoModel.RefreshTabList();
        this.RefreshFightPhotoOptionTab()
    }
    OnAfterShow()
    {
        super.OnAfterShow();
        this.k7v = Date.now(), ModelManager_1.ModelManager.RenderModuleModel?.EnableForceTickCharRenderShell("FightPhotographView OnAfterShow"), AudioSystem_1.AudioSystem.SetState("game_sys_fightphoto", "pause");
        this.NDc()
    }
    OnAfterHide()
    {
        super.OnAfterHide();
        this.G7v()
    }
    G7v()
    {
        0 < this.k7v && (ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController?.AddColorAdjustDuration(Date.now() - this.k7v); this.k7v = 0)
    }
    OnAddEventListener()
    {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.NotifyBtFightPhotoTaskFinish; this.PPd)
    }
    OnAfterTick(e)
    {
        var t;
        this.RefreshFightPhotoMissionState(), !ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode || this.mzd ? this.UiViewSequence?.HasSequenceNameInPlaying("Loop") && this.UiViewSequence.StopSequenceByKey("Loop", !1, !0) : (t = ControllerHolder_1.ControllerHolder.PhotographController.IsSatisfyAllConditions(); this.fzd !== t && ((this.fzd = t) ? (this.UiViewSequence.PlaySequence("ShowChanging"); this.UiViewSequence.PlaySequence("Loop")) : this.UiViewSequence.StopSequenceByKey("Loop", !1, !0)))
    }
    OnRemoveEventListener()
    {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.NotifyBtFightPhotoTaskFinish; this.PPd)
    }
    OnBeforeDestroy()
    {
        this.G7v(), ModelManager_1.ModelManager.RenderModuleModel?.DisableForceTickCharRenderShell("FightPhotographView OnBeforeDestroy"), AudioSystem_1.AudioSystem.SetState("game_sys_fightphoto", "none");
        this.VDc(), ControllerHolder_1.ControllerHolder.PhotographController.SetFightPhotographSetupOption(3, 0, !0), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.DLSS.EnableFixDof 0"), super.OnBeforeDestroy()
    }
    NDc()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && e.Entity?.Valid && (e = e.Entity.GetComponent(227)) && !e.HasTag(-561064175) && e.AddTag(-561064175)
    }
    VDc()
    {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && e.Entity?.Valid && (e = e.Entity.GetComponent(227)) && e.HasTag(-561064175) && e.RemoveTag(-561064175)
    }
}
exports.FightPhotographView = FightPhotographView;
//# sourceMappingURL=FightPhotographView.js.map
