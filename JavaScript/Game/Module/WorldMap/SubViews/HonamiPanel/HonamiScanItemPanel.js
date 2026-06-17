"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiScanItemPanel = void 0;
const WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class HonamiScanItemPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    OnStart() {
        this.GetVerticalLayout(16)
            .SetActive(!1), this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetVerticalLayout(5)
            .RootUIComp.SetUIActive(!1), this.GetItem(14)
            .SetUIActive(!1), super.OnStart()
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e, this.UpdateEnableFastMoveLayout(), this.UpdateMultiMap(),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateTrackButtonTextWithTrackStyle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIconByServerMarkItem(this
                .LayoutContext), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateAreaTxtByServerMarkItem(this.LayoutContext), this.qEi(), this.sCo(), this
            .UpdateTopRightIconActive()
    }
    UpdateEnableFastMoveLayout() {
        this.LayoutContext?.SetConfirmBtnActive(!1), this.LayoutContext?.SetConfirmBtnEnableClick(!1), this
            .UpdateQuickGotoActive(!0)
    }
    sCo() {
        var e = this.LayoutContext.MarkItem;
        this.LayoutContext.DescriptionText.ShowTextNew(e.GetDescriptionText())
    }
    qEi() {
        var e = this.LayoutContext.MarkItem;
        this.LayoutContext.Title.SetText(e.GetTitleText())
    }
}
exports.HonamiScanItemPanel = HonamiScanItemPanel;
//# sourceMappingURL=HonamiScanItemPanel.js.map
