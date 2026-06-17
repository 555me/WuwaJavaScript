"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotographView = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    PhotographView_1 = require("./PhotographView");
class FightPhotographView extends PhotographView_1.PhotographView {
    constructor() {
        super(...arguments), this.mzd = !1, this.fzd = !1, this.PPd = () => {
            this.mzd = !0
        }, this.OnBackButtonClicked = () => {
            ControllerHolder_1.ControllerHolder.PhotographController.IsFightPhotoCanSettle() ? UiManager_1
                .UiManager.OpenView("FightPhotoResultView") : (ControllerHolder_1.ControllerHolder
                    .PhotographController.CloseFightPhotographMode(), ControllerHolder_1.ControllerHolder
                    .FilterSettingController.SetDefaultFilterSetting())
        }
    }
    async OnBeforeStartAsync() {
        ModelManager_1.ModelManager.FightPhotoModel.RefreshTabList(), await super.OnBeforeStartAsync()
    }
    OnAfterShow() {
        super.OnAfterShow(), ModelManager_1.ModelManager.RenderModuleModel?.EnableForceTickCharRenderShell(
            "FightPhotographView OnAfterShow"), AudioSystem_1.AudioSystem.SetState("game_sys_fightphoto",
            "pause"), this.NDc()
    }
    OnAddEventListener() {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .NotifyBtFightPhotoTaskFinish, this.PPd)
    }
    OnAfterTick(e) {
        var o;
        !ControllerHolder_1.ControllerHolder.PhotographController.CurrentBtNode || this.mzd ? this
            .UiViewSequence?.HasSequenceNameInPlaying("Loop") && this.UiViewSequence.StopSequenceByKey("Loop", !
                1, !0) : (o = ControllerHolder_1.ControllerHolder.PhotographController.IsSatisfyAllConditions(),
                this.fzd !== o && ((this.fzd = o) ? (this.UiViewSequence.PlaySequence("ShowChanging"), this
                    .UiViewSequence.PlaySequence("Loop")) : this.UiViewSequence.StopSequenceByKey("Loop", !
                    1, !0)))
    }
    OnRemoveEventListener() {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .NotifyBtFightPhotoTaskFinish, this.PPd)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.RenderModuleModel?.DisableForceTickCharRenderShell(
                "FightPhotographView OnBeforeDestroy"), AudioSystem_1.AudioSystem.SetState(
                "game_sys_fightphoto", "none"), this.VDc(), ControllerHolder_1.ControllerHolder
            .PhotographController.SetFightPhotographSetupOption(3, 0, !0), super.OnBeforeDestroy()
    }
    NDc() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && e.Entity?.Valid && (e = e.Entity.GetComponent(221)) && !e.HasTag(-561064175) && e.AddTag(-
            561064175)
    }
    VDc() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        e?.Valid && e.Entity?.Valid && (e = e.Entity.GetComponent(221)) && e.HasTag(-561064175) && e.RemoveTag(-
            561064175)
    }
}
exports.FightPhotographView = FightPhotographView;
//# sourceMappingURL=FightPhotographView.js.map
