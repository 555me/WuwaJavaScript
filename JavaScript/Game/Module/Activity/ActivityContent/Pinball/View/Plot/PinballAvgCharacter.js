"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballAvgCharacter = void 0;
const AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    PlotAvgCharacterMoveComponent_1 = require(
        "../../../../../Plot/PlotView/PlotComponent/PlotAvgCharacterMoveComponent"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    PinballAvgUtils_1 = require("./PinballAvgUtils");
class PinballAvgCharacter {
    constructor() {
        this.HOi = void 0, this.Kmc = !1, this.MoveComponent = new PlotAvgCharacterMoveComponent_1
            .PlotAvgCharacterMoveComponent
    }
    Init(t) {
        this.HOi = t
    }
    PlayEnterPerform(t, i, s, e) {
        this.HOi && (this.HOi.SetUiActive(!0), this.HOi.SetAnchorOffsetX(i.GetAnchorOffsetX()), this.HOi
            .SetAnchorOffsetY(i.GetAnchorOffsetY()), this.PlayAnimation(t, s, e))
    }
    async PlayMovePerformAsync(t, i) {
        this.HOi && (t = {
            AvgCharacter: this.HOi,
            StartPosition: this.HOi.GetOriginalItem()
                .GetAnchorOffsetX(),
            EndPosition: t.GetAnchorOffsetX(),
            Ease: LguiUtil_1.LguiUtil.CoverEaseTypeToTweenEase(i.Type),
            Duration: i.Duration
        }, await this.MoveComponent.PlayCharacterMoveAsync(t))
    }
    PlayExitPerform() {
        this.HOi && this.HOi.SetUiActive(!1)
    }
    PlayAnimation(t, i, s) {
        this.HOi && (t = PinballAvgUtils_1.PinballAvgUtils.GetSpineAnimation(t, i), this.HOi.PlayAnimation(t, s),
                i = PinballAvgUtils_1.PinballAvgUtils.GetSpineAnimationAkEvent(t)) && "" !== i && AudioSystem_1
            .AudioSystem.PostEvent(i)
    }
    SetPosition(t) {
        this.HOi && this.HOi.SetPosition(t)
    }
    GetPosition() {
        return this.HOi ? this.HOi.GetPosition() : 0
    }
    UpdateSpeakStatus(t) {
        this.Kmc = t, this.HOi?.UpdateSpeakStatus(t)
    }
    Destroy() {
        this.MoveComponent.Clear()
    }
    GetIsSpeaking() {
        return this.Kmc
    }
}
exports.PinballAvgCharacter = PinballAvgCharacter;
//# sourceMappingURL=PinballAvgCharacter.js.map
