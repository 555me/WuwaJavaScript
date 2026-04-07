"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotAvgCharacterMoveComponent = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    LguiFloatTween_1 = require("../../../Util/Lgui/LguiFloatTween");
class PlotAvgCharacterMoveComponent {
    constructor() {
        this.CJC = void 0, this._Ke = !1, this.Lce = 0, this.CTC = 0, this.pTC = 0, this.Jna = new LguiFloatTween_1.LguiFloatTween, this.vTC = void 0, this.yTC = t => {
            this.CJC.SetPosition(t)
        }, this.$Lf = () => {
            this.lMC(!0)
        }
    }
    async PlayCharacterMoveAsync(t) {
        var s;
        return !this._Ke && (s = new CustomPromise_1.CustomPromise, this.vTC = s, this.CJC = t.AvgCharacter, this.Lce = t.Duration, this.CTC = t.StartPosition, this.pTC = t.EndPosition, this._Ke = !0, this.Jna.PlayTween(this.CTC, this.pTC, this.Lce), this.Jna.SetCurrentEase(t.Ease), this.Jna.BindUpdateTween(this.yTC), this.Jna.BindCompleteTween(this.$Lf), s.Promise)
    }
    StopCharacterMove() {
        this.lMC(!1), this.Jna.KillTween()
    }
    lMC(t) {
        this._Ke = !1, this.CJC = void 0, this.Lce = 0, this.CTC = 0, this.pTC = 0, this.Jna.KillTween(), this.vTC?.SetResult(t), this.vTC = void 0
    }
    Clear() {
        this.lMC(!1), this.Jna.Destroy()
    }
    GetIsMoving() {
        return this._Ke
    }
}
exports.PlotAvgCharacterMoveComponent = PlotAvgCharacterMoveComponent;
//# sourceMappingURL=PlotAvgCharacterMoveComponent.js.map