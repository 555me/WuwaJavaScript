"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrWorldBuildView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    SkipTaskManager_1 = require("../../../SkipInterface/SkipTaskManager"),
    VillageInfrController_1 = require("../../VillageInfrController"),
    VillageInfrBuildPanel_1 = require("../BuildInfo/VillageInfrBuildPanel");
class VillageInfrWorldBuildView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.r_u = 0, this.tJl = 0, this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.zGC = new VillageInfrBuildPanel_1.VillageInfrBuildPanel, this.$Vm = !1, this.gJc = 0, this.RFC = () => {
            VillageInfrController_1.VillageInfrController.OpenVillageInfrMainView()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.RFC]
        ]
    }
    async OnBeforeStartAsync() {
        await VillageInfrController_1.VillageInfrController.RequestInfrV2Info(), this.tPf(), await Promise.all([this.e7a(), this.rFC()])
    }
    tPf() {
        var i = this.OpenParam;
        this.tJl = i.SelectType, this.r_u = i.SelectId, this.gJc = i.ActionId, 1 === this.tJl ? this.$Vm = ModelManager_1.ModelManager.VillageInfrModel.GetTreeData(this.r_u)?.Status === Protocol_1.Aki.Protocol.DGC.Proto_InfrV2StatusComplete : (this.r_u = ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel(), this.$Vm = this.r_u >= ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrMaxLevel())
    }
    async e7a() {
        await this.Qyi.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
        let i = [];
        var e;
        1 === this.tJl ? (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u), i = [...e?.Requirement.keys() ?? []], this.Qyi.SetTitleByTextIdAndArgNew("VillageInfr_Tree_Tag")) : (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrLevel(this.r_u), i = [...e?.Requirement.keys() ?? []], this.Qyi.SetTitleByTextIdAndArgNew("VillageInfr_Village_Tag")), await this.Qyi.SetCurrencyItemList(i), this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
        }), 1 === this.tJl ? (this.Qyi.SetTitleByTextIdAndArgNew("VillageInfr_Tree_Tag"), this.Qyi.SetTitleIcon("/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/ActivityInfrastructure/SP_IconActivityTree.SP_IconActivityTree")) : (this.Qyi.SetTitleByTextIdAndArgNew("VillageInfr_Village_Tag"), this.Qyi.SetTitleIcon("/Game/Aki/UI/UIResources/UiActivity/Atlas/Activity33/ActivityInfrastructure/SP_IconActivityMain.SP_IconActivityMain"))
    }
    async rFC() {
        await this.zGC.CreateThenShowByActorAsync(this.GetItem(1).GetOwner(), {
            SelectType: this.tJl,
            SelectId: 1 === this.tJl ? this.r_u : ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel(),
            IsDelivery: !0
        })
    }
    OnStart() {
        this.nFC()
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.OpenSystemBoardResultRequest(this.$Vm ? 1 : 0, this.gJc)
    }
    nFC() {
        this.zGC.SetBottomBtnClickCb(() => {
            this.LFC()
        })
    }
    async LFC() {
        var i = ModelManager_1.ModelManager.VillageInfrModel,
            e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrTreeBuild(this.r_u);
        1 === this.tJl ? i.GetTreeIsUnlock(this.r_u) ? i.GetCanTreeLevelUp(this.r_u) && (this.$Vm = await VillageInfrController_1.VillageInfrController.RequestInfrV2TreeBuild(this.r_u)) : SkipTaskManager_1.SkipTaskManager.RunByConfigId(e.LockJumpId) : ModelManager_1.ModelManager.VillageInfrModel.GetCanVillageLevelUp() && (this.$Vm = await VillageInfrController_1.VillageInfrController.RequestInfrV2LevelUp()), this.$Vm && this.CloseMe()
    }
}
exports.VillageInfrWorldBuildView = VillageInfrWorldBuildView;
//# sourceMappingURL=VillageInfrWorldBuildView.js.map