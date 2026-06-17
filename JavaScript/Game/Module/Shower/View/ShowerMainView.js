"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShowerMainView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelLoadingController_1 = require("../../LevelLoading/LevelLoadingController"),
    PhotographController_1 = require("../../Photograph/PhotographController"),
    ShowerSkillButton_1 = require("./Item/ShowerSkillButton");
class ShowerMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.iz1 = void 0, this.rz1 = void 0, this.oz1 = void 0, this.nz1 = !1, this.sz1 =
            async () => {
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(0, 3, "Shower_Invite",
                        .5), this.nz1 && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .OnCoBathSwitchFirstPlayerView, !1), UiManager_1.UiManager.CloseAndOpenView(
                        "ShowerMainView", "ShowerInviteView"), await LevelLoadingController_1
                    .LevelLoadingController.WaitCloseLoading(0, "Shower_Invite", .5)
            }, this.az1 = async () => {
                await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(0, 3,
                    "Shower_ChangeVision", .5);
                var e = !this.nz1;
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCoBathSwitchFirstPlayerView,
                        e), this.rz1.PlaySwitchCd(), this.nz1 = e, AudioSystem_1.AudioSystem.PostEvent(
                        "play_ui_fx_spl_rsnt_weapon_cam_in"), await LevelLoadingController_1
                    .LevelLoadingController.WaitCloseLoading(0, "Shower_ChangeVision", .5)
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
                        "Shower_Close", .5), this.nz1 ? (this.nz1 = !1, EventSystem_1.EventSystem
                        .Emit(EventDefine_1.EEventName.OnCoBathSwitchFirstPlayerView, this.nz1)) : (
                        this.CloseMe(), ModelManager_1.ModelManager.ShowerModel.ExitAndClear()),
                    await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(0,
                        "Shower_Close", .5)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [3, () => {
                this.dV1()
            }]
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
    OnBeforeShow() {
        this.nz1 = !1
    }
    OnStart() {
        this.iz1.SetPressCallback(() => {
            this.sz1()
        }), this.rz1.SetPressCallback(() => {
            this.az1()
        }), this.oz1.SetPressCallback(this.hz1)
    }
    OnTick(e) {
        this.rz1.TickSkillCoolDown(e)
    }
}
exports.ShowerMainView = ShowerMainView;
//# sourceMappingURL=ShowerMainView.js.map
