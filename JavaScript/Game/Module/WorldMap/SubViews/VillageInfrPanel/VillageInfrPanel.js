"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VillageInfrPanel = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MapVerticalLayoutItem_1 = require("../MapVerticalLayoutItem"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class VillageInfrPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    constructor() {
        super(...arguments), this.q_o = void 0
    }
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync(), this.q_o = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(5), () => new MapVerticalLayoutItem_1.MapVerticalLayoutItem)
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetVerticalLayout(7).RootUIComp.SetUIActive(!1), this.GetItem(6).SetUIActive(!1), this.GetItem(14).SetUIActive(!0), this.GetVerticalLayout(5).RootUIComp.SetUIActive(!0)
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e, this.Gxm(), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this.LayoutContext), this.GetText(4).ShowTextNew(e.GetLocaleDesc()), this.UpdateMultiMap(), this.UpdateTopRightIconByTeleportState();
        e = this.UpdateQuickGoto();
        this.LayoutContext.SetConfirmBtnActive(!e), this.wHm(), this.q_o.RefreshByData(this.LHm())
    }
    Gxm() {
        var e = this.LayoutContext.MarkItem;
        this.LayoutContext.SetConfirmBtnEnableClick(!e.IsLocked)
    }
    wHm() {
        ModelManager_1.ModelManager.VillageInfrModel.GetCanVillageLevelUp() ? (this.GetItem(25).SetUIActive(!0), this.GetText(30).ShowTextNew("当前可升级")) : this.GetItem(25).SetUIActive(!1)
    }
    LHm() {
        return [{
            LeftTextId: "当前等级",
            RightText: ConfigManager_1.ConfigManager.VillageInfrConfig.GetInfrLevel(ModelManager_1.ModelManager.VillageInfrModel.GetVillageLevel()).Name,
            ShowBtnHelp: !1,
            ShowIcon: !1,
            ShowSprite: !1,
            ShowScaleIcon: !1
        }]
    }
}
exports.VillageInfrPanel = VillageInfrPanel;
//# sourceMappingURL=VillageInfrPanel.js.map