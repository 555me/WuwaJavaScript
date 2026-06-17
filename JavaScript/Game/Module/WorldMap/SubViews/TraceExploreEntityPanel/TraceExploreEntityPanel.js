"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TraceExploreEntityPanel = void 0;
const WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class TraceExploreEntityPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetItem(6)
            .SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1), this.hDu(!1)
    }
    hDu(e) {
        this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(e)
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e, this.UpdateEnableFastMoveLayout(), this.UpdateMultiMap(),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this
                .LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateAreaTxtByServerMarkItem(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateDesc(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateTrackButtonTextWithTrackStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateDownStateIcon(this.LayoutContext), this
            .UpdateTopRightIconActive()
    }
}
exports.TraceExploreEntityPanel = TraceExploreEntityPanel;
//# sourceMappingURL=TraceExploreEntityPanel.js.map
