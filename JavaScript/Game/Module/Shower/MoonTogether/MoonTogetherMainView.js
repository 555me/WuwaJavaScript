"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoonTogetherMainView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelLoadingController_1 = require("../../LevelLoading/LevelLoadingController"),
    PhotographController_1 = require("../../Photograph/PhotographController"),
    ShowerSkillButton_1 = require("../View/Item/ShowerSkillButton");
class MoonTogetherMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.iz1 = void 0, this.rz1 = void 0, this.oz1 = void 0, this.nz1 = !1, this.sz1 =
            async () => {
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(0, 3, "Moon_Invite",
                        .5), this.nz1 && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnCoBathSwitchFirstPlayerView, !1), UiManager_1.UiManager.CloseAndOpenView(
                        "MoonTogetherMainView", "MoonTogetherInviteView"), await LevelLoadingController_1
                    .LevelLoadingController.WaitCloseLoading(0, "Moon_Invite", .5)
            }, this.az1 = async () => {
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(0, 3,
                    "Moon_ChangeVision", .5);
                var e = !this.nz1;
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCoBathSwitchFirstPlayerView,
                        e), this.rz1.PlaySwitchCd(), this.nz1 = e, AudioSystem_1.AudioSystem.PostEvent(
                        "play_ui_fx_spl_rsnt_weapon_cam_in"), await LevelLoadingController_1
                    .LevelLoadingController.WaitCloseLoading(0, "Moon_ChangeVision", .5)
            }, this.hz1 = () => {
                PhotographController_1.PhotographController.ScreenShot({
                    ScreenShot: !0,
                    PrepareFullScreenShot: !1,
                    IsHiddenBattleView: !0,
                    HandBookPhotoData: void 0,
                    GachaData: void 0,
                    FragmentMemory: void 0,
                    RoleSkinData: void 0
                })
            }, this.dV1 = async () => {
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(0, 3,
                    "Moon_CloseBtn", .5), this.nz1 ? (this.nz1 = !1, EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnCoBathSwitchFirstPlayerView, this.nz1)) : (
                    this.CloseMe(), ModelManager_1.ModelManager.MoonTogetherModel.ExitAndClear()
                    ), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(0,
                    "Moon_CloseBtn", .5)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.dV1]
        ]
    }
    async OnBeforeStartAsync() {
        this.iz1 = new ShowerSkillButton_1.ShowerSkillButton, await this.iz1.CreateThenShowByActorAsync(this
                .GetItem(0)
                .GetOwner()), this.rz1 = new ShowerSkillButton_1.ShowerSkillButton, await this.rz1
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), this.oz1 = new ShowerSkillButton_1.ShowerSkillButton, await this.oz1
            .CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner())
    }
    OnStart() {
        this.GetItem(4)
            .SetUIActive(!1), this.iz1.SetPressCallback(() => {
                this.sz1()
            }), this.rz1.SetPressCallback(() => {
                this.az1()
            }), this.oz1.SetPressCallback(this.hz1);
        ((Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
            ?.GetComponent(221))
        ?.AddTag(-364969802);
        var e = CommonParamById_1.configCommonParamById.GetIntArrayConfig("MoonTogetherCameraRotation");
        ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
            .ResetArmLengthAndRotation(Rotator_1.Rotator.ZeroRotator), ControllerHolder_1.ControllerHolder
            .CameraController.MainModel.FightCamera.LogicComponent.SetRotation(Rotator_1.Rotator.Create(e?.[
                    0] ?? 0, e?.[1] ?? 0, e?.[2] ?? 0)
                .ToUeRotator())
    }
    OnBeforeDestroy() {
        var e = (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
            ?.GetComponent(221);
        e?.RemoveTag(85955131), e?.RemoveTag(-364969802)
    }
    OnBeforeShow() {
        this.nz1 = !1;
        var e = ModelManager_1.ModelManager.MoonTogetherModel.CurInviteRoleId;
        0 < e && ModelManager_1.ModelManager.MoonTogetherModel.IsLinkageRole(e) ? this.OnInviteLinkageRole() :
            this.OnInviteNormalRole()
    }
    OnTick(e) {
        this.rz1.TickSkillCoolDown(e)
    }
    OnInviteLinkageRole() {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconMoonView01");
        this.iz1?.SetSkillIconSprite(e), this.rz1?.SetButtonInteractive(!1), this.rz1?.SetDisabledHint(() => {
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "Perspective_switching_disabled_Tips")
        })
    }
    OnInviteNormalRole() {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("SP_IconMoonView02");
        this.iz1?.SetSkillIconSprite(e), this.rz1?.SetButtonInteractive(!0), this.rz1?.SetDisabledHint(void 0)
    }
}
exports.MoonTogetherMainView = MoonTogetherMainView;
//# sourceMappingURL=MoonTogetherMainView.js.map
