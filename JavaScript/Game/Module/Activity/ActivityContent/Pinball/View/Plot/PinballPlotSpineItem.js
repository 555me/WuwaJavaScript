"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballPlotSpineItem = void 0;
const UE = require("ue"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    PlotAvgUtils_1 = require("../../../../../Plot/Avg/PlotAvgUtils");
class PinballPlotSpineItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.pTC = void 0, this.Kmc = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.pTC = this.OpenParam;
        var t, s = PlotAvgUtils_1.PlotAvgUtils.GetAvgTalkerConfigByTalkerId(this.pTC);
        s && (t = s.SpineAtlas, s = s.SpineSkeletonData, await this.SetSpineAssetByPath(t, s, this.GetSpine(0)),
            this.RefreshArrowStatus())
    }
    PlayAnimation(t, s) {
        this.GetSpine(0)
            .SetAnimation(0, t, s)
    }
    SetAnchorOffsetX(t) {
        this.GetOriginalItem()
            .SetAnchorOffsetX(t)
    }
    SetAnchorOffsetY(t) {
        this.GetOriginalItem()
            .SetAnchorOffsetY(t)
    }
    UpdateSpeakStatus(t) {
        this.Kmc !== t && (this.Kmc = t, this.RefreshArrowStatus())
    }
    RefreshArrowStatus() {
        this.GetItem(1)
            .SetUIActive(this.Kmc)
    }
    async OnEnterAsync() {
        return Promise.resolve()
    }
    SetPosition(t) {
        this.SetAnchorOffsetX(t)
    }
    GetPosition() {
        return this.GetOriginalItem()
            .GetAnchorOffsetX()
    }
    async OnExitAsync() {
        return Promise.resolve()
    }
}
exports.PinballPlotSpineItem = PinballPlotSpineItem;
//# sourceMappingURL=PinballPlotSpineItem.js.map
