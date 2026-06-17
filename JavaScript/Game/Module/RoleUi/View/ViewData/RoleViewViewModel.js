"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleViewViewModel = void 0;
const EffectContext_1 = require("../../../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../../../Effect/EffectSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    EffectUtil_1 = require("../../../../Utils/EffectUtil"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    RoleController_1 = require("../../RoleController");
class RoleViewViewModel {
    constructor(e, t, i = 0) {
        this.RoleId = 0, this.WeaponIncId = 0, this.IsNeedLoadRole = !1, this.Source = 0, this.TsUiSceneRoleActor =
            void 0, this.RoleStatePlayContextOnShow = void 0, this.RoleStatePlayContextOnHide = void 0, this
            .NeedShowOnViewPlayingStartSequence = !1, this.NeedHideOnViewPlayingCloseSequence = !1, this.hHd = !1,
            this.Nlo = 0, this.FadeInCurveId = "None", this.FadeOutCurveId = "None", this.RoleId = e, this
            .IsNeedLoadRole = t, this.Source = i
    }
    async InitRoleActor() {
        var e, t, i, o;
        this.IsNeedLoadRole ? this.TsUiSceneRoleActor || this.hHd || (this.hHd = !0, this.TsUiSceneRoleActor =
            UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(1), o = ModelManager_1.ModelManager
            .RoleModel.GetRoleInstanceById(this.RoleId), await RoleController_1.RoleController
            .RefreshUiSceneRoleActorAsync(this.TsUiSceneRoleActor, this.RoleId, o.GetRoleSkinId())) : (this
            .TsUiSceneRoleActor = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor(), o = this.RoleId, (
                e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o)) && (t = e.GetRoleSkinId(), (i =
                    this.TsUiSceneRoleActor.Model.GetComponent(13))
                .RoleConfigId === o && i.RoleSkinId === t || RoleController_1.RoleController
                .OnSelectedRoleChange(o, e.GetRoleSkinId())))
    }
    HandleLoadScene(e) {
        this.InitRoleActor()
            .then(() => {
                e?.()
            }), this.EWd(), (this.TsUiSceneRoleActor.Model?.CheckGetComponent(1))
            ?.SetTransformByTag("RoleCase")
    }
    ShowActor() {
        UiSceneManager_1.UiSceneManager.ShowRoleSystemRoleActor(), "None" !== this.FadeOutCurveId && UiModelUtil_1
            .UiModelUtil.ModelFadeOut(this.TsUiSceneRoleActor.Model, this.FadeOutCurveId), this
            .RoleStatePlayContextOnShow && RoleController_1.RoleController.PlayRoleMontage(this
                .RoleStatePlayContextOnShow.RoleState, this.RoleStatePlayContextOnShow.ReLoop, this
                .RoleStatePlayContextOnShow.ReLoopFromLoopToStart, this.RoleStatePlayContextOnShow.WaitLaseStateEnd)
    }
    HideActor() {
        "None" !== this.FadeInCurveId ? UiModelUtil_1.UiModelUtil.ModelFadeIn(this.TsUiSceneRoleActor.Model, this
                .FadeInCurveId, () => {
                    UiSceneManager_1.UiSceneManager.HideRoleSystemRoleActor()
                }) : UiSceneManager_1.UiSceneManager.HideRoleSystemRoleActor(), this.RoleStatePlayContextOnHide &&
            RoleController_1.RoleController.PlayRoleMontage(this.RoleStatePlayContextOnHide.RoleState, this
                .RoleStatePlayContextOnHide.ReLoop, this.RoleStatePlayContextOnHide.ReLoopFromLoopToStart, this
                .RoleStatePlayContextOnHide.WaitLaseStateEnd)
    }
    EWd() {
        var e = UiSceneManager_1.UiSceneManager.GetActorByTag("RoleFloorCase");
        e && (this.Nlo = EffectUtil_1.EffectUtil.SpawnUiEffect("RoleSystemFloorEffect",
            "[RoleRootView.LoadFloorEffect]", e.D_GetTransform(), new EffectContext_1.EffectContext(void 0,
                e)))
    }
    HandleReleaseScene() {
        this.HideActor(), EffectSystem_1.EffectSystem.IsValid(this.Nlo) && EffectSystem_1.EffectSystem
            .StopEffectById(this.Nlo, "[RoleRootView.HandleReleaseScene]", !1), UiSceneManager_1.UiSceneManager
            .DestroyRoleSystemRoleActor(this.TsUiSceneRoleActor), this.TsUiSceneRoleActor = void 0, UiSceneManager_1
            .UiSceneManager.ClearUiSequenceFrame(), this.IsNeedLoadRole = !0, this.hHd = !1
    }
}
exports.RoleViewViewModel = RoleViewViewModel;
//# sourceMappingURL=RoleViewViewModel.js.map
