"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballPlotSpineItem = void 0;
const UE = require("ue"),
    AvgTalkerConfigById_1 = require("../../../../../../../Core/Define/ConfigQuery/AvgTalkerConfigById"),
    SpeakerById_1 = require("../../../../../../../Core/Define/ConfigQuery/SpeakerById"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
class PinballPlotSpineItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LSC = void 0, this.Kmc = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.SpineSkeletonAnimationComponent],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.LSC = this.OpenParam;
        var e, t = SpeakerById_1.configSpeakerById.GetConfig(this.LSC);
        t && (t = AvgTalkerConfigById_1.configAvgTalkerConfigById.GetConfig(t.AvgTalkerConfig)) && (e = t.SpineAtlas, t = t.SpineSkeletonData, await this.SetSpineAssetByPath(e, t, this.GetSpine(0)), this.RefreshArrowStatus())
    }
    PlayAnimation(e, t) {
        this.GetSpine(0).SetAnimation(0, e, t)
    }
    SetAnchorOffsetX(e) {
        this.GetOriginalItem().SetAnchorOffsetX(e)
    }
    SetAnchorOffsetY(e) {
        this.GetOriginalItem().SetAnchorOffsetY(e)
    }
    UpdateSpeakStatus(e) {
        this.Kmc !== e && (this.Kmc = e, this.RefreshArrowStatus())
    }
    RefreshArrowStatus() {
        this.GetItem(1).SetUIActive(this.Kmc)
    }
    async OnEnterAsync() {
        return Promise.resolve()
    }
    SetPosition(e) {
        this.SetAnchorOffsetX(e)
    }
    GetPosition() {
        return this.GetOriginalItem().GetAnchorOffsetX()
    }
    async OnExitAsync() {
        return Promise.resolve()
    }
}
exports.PinballPlotSpineItem = PinballPlotSpineItem;
//# sourceMappingURL=PinballPlotSpineItem.js.map