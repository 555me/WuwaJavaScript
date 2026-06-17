"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiScanMachinePanel = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    HonamiStoryController_1 = require("../../../HonamiStory/HonamiStoryController"),
    MapLogger_1 = require("../../../Map/Misc/MapLogger"),
    WorldMapController_1 = require("../../WorldMapController"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class HonamiScanMachinePanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetVerticalLayout(5)
            .RootUIComp.SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1)
    }
    OnShowWorldMapSecondaryUi(r) {
        this.LayoutContext.MarkItem = r, this.Gxm(), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(this
                .LayoutContext), this.GetText(4)
            .ShowTextNew(r.GetLocaleDesc()), this.UpdateMultiMap(), this.UpdateTopRightIconByTeleportState();
        r = this.UpdateQuickGoto();
        this.LayoutContext.SetConfirmBtnActive(!r)
    }
    Gxm() {
        var r = this.LayoutContext.MarkItem;
        this.LayoutContext.SetConfirmBtnEnableClick(!r.IsLocked)
    }
    HandleTeleportAndTrack() {
        this.HandleTeleport() || this.HandleTrack()
    }
    HandleTeleport() {
        var r, e = this.LayoutContext.MarkItem;
        return !(!e || e.IsLocked || ((r = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetScanMachineById(e
            .MarkConfig.EntityConfigId)) ? (MapLogger_1.MapLogger.Debug(86, "[地图系统]->传送", ["markId",
                e.MarkId
            ], ["IsTracked", e.IsTracked]), HonamiStoryController_1.HonamiStoryController
            .SetHonamiStoryLoadingInfoByTimingOnly(8), WorldMapController_1.WorldMapController
            .TryTeleportByEntityId(r.InstEntityTeleportId), 0) : (MapLogger_1.MapLogger.Debug(86,
            "[地图系统]->传送失败,找不到传送配置", ["markId", e.MarkId], ["IsTracked", e.IsTracked]), 1)))
    }
}
exports.HonamiScanMachinePanel = HonamiScanMachinePanel;
//# sourceMappingURL=HonamiScanMachinePanel.js.map
