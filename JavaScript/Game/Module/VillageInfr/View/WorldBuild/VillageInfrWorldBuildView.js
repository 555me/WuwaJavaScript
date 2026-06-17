"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrWorldBuildView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    VillageInfrController_1 = require("../../VillageInfrController"),
    VillageInfrBuildPanel_1 = require("../BuildInfo/VillageInfrBuildPanel");
class VillageInfrWorldBuildView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.r_u = 0, this.tJl = 0, this.Qyi = new PopupCaptionItem_1.PopupCaptionItem,
            this.V7C = new VillageInfrBuildPanel_1.VillageInfrBuildPanel, this.$hm = "", this.C9C = () => {
                VillageInfrController_1.VillageInfrController.OpenVillageInfrMainView()
            }, this.uwa = () => {
                ControllerHolder_1.ControllerHolder.PlotController.PlotViewManager.HangPlotViewHud(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.C9C]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished, this.uwa)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAntiqueShopUpgradeSequenceFinished, this
            .uwa)
    }
    async OnBeforeStartAsync() {
        await VillageInfrController_1.VillageInfrController.RequestInfrV2Info(), this.tPf(), await Promise.all([
            this.e7a(), this.Q7C()
        ])
    }
    tPf() {
        var e = this.OpenParam;
        this.tJl = e.SelectType, this.r_u = e.SelectId, this.$hm = e.UiCameraName, 2 === this.tJl && (this.r_u =
            ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel())
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner());
        let e = [];
        var i;
        1 === this.tJl ? (i = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u), e = [
                ...i?.Requirement.keys() ?? []
            ], this.Qyi.SetTitleByTextIdAndArgNew("VillageInfr_Tree_Tag")) : (i = ConfigManager_1.ConfigManager
                .VillageInfrConfig.GetInfrLevel(this.r_u), e = [...i?.Requirement.keys() ?? []], this.Qyi
                .SetTitleByTextIdAndArgNew("VillageInfr_Village_Tag")), await this.Qyi.SetCurrencyItemList(e),
            this.Qyi.SetCloseCallBack(() => {
                this.CloseMe()
            }), 1 === this.tJl ? (this.Qyi.SetTitleByTextIdAndArgNew("VillageInfr_Tree_Tag"), this.Qyi
                .SetTitleIcon(
                    "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/ActivityInfrastructure/SP_IconActivityTree.SP_IconActivityTree"
                    )) : (this.Qyi.SetTitleByTextIdAndArgNew("VillageInfr_Village_Tag"), this.Qyi.SetTitleIcon(
                "/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/ActivityInfrastructure/SP_IconActivityMain.SP_IconActivityMain"
                ))
    }
    async Q7C() {
        await this.V7C.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner(), {
                SelectType: this.tJl,
                SelectId: 1 === this.tJl ? this.r_u : ModelManager_1.ModelManager.VillageInfrModel
                    .GetVillageLevel(),
                IsDelivery: !0
            })
    }
    OnStart() {
        this.Y7C(), 2 === this.tJl ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnGuideTriggerEvent, "VillageInfrWorldBuildVillage") : 1 === this.tJl && EventSystem_1
            .EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "VillageInfrWorldBuildTree")
    }
    OnBeforeShow() {
        2 === this.tJl && UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor()
    }
    OnAfterDestroy() {
        2 === this.tJl && UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor()
    }
    PushCameraHandle(e, i, t) {
        0 < this.$hm.length && ControllerHolder_1.ControllerHolder.UiCameraAnimationController.PushCameraHandle(
            this.$hm, i, t)
    }
    PopCameraHandle(e, i, t, a) {
        0 < this.$hm.length && ControllerHolder_1.ControllerHolder.UiCameraAnimationController.PopCameraHandle(
            this.$hm, i, t, a)
    }
    OnBeforeDestroy() {
        this.r_u = 1
    }
    Y7C() {
        this.V7C.SetBottomBtnClickCb(() => {
            this.p9C()
        })
    }
    async p9C() {
        var e = ModelManager_1.ModelManager.VillageInfrModel,
            i = e.GetVillageLevel(),
            t = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u);
        let a = !1;
        1 === this.tJl ? e.GetTreeIsUnlock(this.r_u) ? e.GetCanTreeLevelUp(this.r_u) && (a =
                await VillageInfrController_1.VillageInfrController.RequestInfrV2TreeBuild(this.r_u)) :
            SkipTaskManager_1.SkipTaskManager.RunByConfigId(t.LockJumpId) : ModelManager_1.ModelManager
            .VillageInfrModel.GetCanVillageLevelUp() && (a = await VillageInfrController_1.VillageInfrController
                .RequestInfrV2LevelUp()), a && (e = ConfigManager_1.ConfigManager.VillageInfrConfig
                .GetInfrMaxLevel(), 2 === this.tJl && (this.r_u = ModelManager_1.ModelManager.VillageInfrModel
                    .GetVillageLevel(), this.r_u !== e) && this.V7C.Refresh({
                    SelectType: this.tJl,
                    SelectId: ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel(),
                    IsDelivery: !0
                }), 1 === this.tJl ? (this.CloseMe(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .VillageDeliverySuccess)) : i + 1 < e ? EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.VillageDeliverySuccess) : (this.CloseMe(), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.VillageCompleteDelivery)))
    }
}
exports.VillageInfrWorldBuildView = VillageInfrWorldBuildView;
//# sourceMappingURL=VillageInfrWorldBuildView.js.map
