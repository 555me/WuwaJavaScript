"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapExtraUiPanel = void 0;
const UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class WorldMapExtraUiPanel extends UiPanelBase_1.UiPanelBase {
    constructor(e, a) {
        super(), this.PanelName = e, this.ExtraUiPanelComponent = a, this.OpenParam = void 0
    }
    GetScaleSlider() {}
    OnHandleShowParam(e) {}
    OnClickEmpty(e) {}
    OnClickMarkItem(e) {}
    OnClickMarks(e, a) {}
    GetIsEnableMapScale() {
        return !0
    }
    GetIsEnableMapCursorButton() {
        return !0
    }
    OnPointerDrag(e) {}
    CloseMe() {
        this.ExtraUiPanelComponent.CloseUi(this)
    }
    GetDefaultMapScale(e) {
        return 0
    }
    GetMaxMapScale(e) {
        return 0
    }
    GetMinMapScale(e) {
        return 0
    }
    GetTileNum(e) {}
    GetIsShowPlayerMark() {
        return !1
    }
}
exports.WorldMapExtraUiPanel = WorldMapExtraUiPanel;
//# sourceMappingURL=WorldMapExtraUiPanel.js.map