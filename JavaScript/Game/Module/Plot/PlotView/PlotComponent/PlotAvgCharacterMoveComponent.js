"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PlotAvgCharacterMoveComponent = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
LguiFloatTween_1 = require("../../../Util/Lgui/LguiFloatTween");
class PlotAvgCharacterMoveComponent
{

    constructor()
    {

        this.Anp = void 0;
        this._Ke = !1;
        this.Lce = 0;
        this.lwC = 0;
        this._wC = 0;
        this.Jna = new LguiFloatTween_1.LguiFloatTween;
        this.uwC = void 0;
        this.cwC = t =>
        {

            this.Anp.SetPosition(t)
        };
        this.$Lf = () =>
        {

            this.tRC(!0)
        }
    }
    async PlayCharacterMoveAsync(t)
    {

        var s;
        return !this._Ke && (s = new CustomPromise_1.CustomPromise; this.uwC = s; this.Anp = t.AvgCharacter; this.Lce = t.Duration; this.lwC = t.StartPosition; this._wC = t.EndPosition; this._Ke = !0; this.Jna.PlayTween(this.lwC; this._wC; this.Lce); this.Jna.SetCurrentEase(t.Ease); this.Jna.BindUpdateTween(this.cwC); this.Jna.BindCompleteTween(this.$Lf), s.Promise)
    }
    StopCharacterMove()
    {

        this.tRC(!1);
        this.Jna.KillTween()
    }
    tRC(t)
    {

        this._Ke = !1;
        this.Anp = void 0;
        this.Lce = 0;
        this.lwC = 0;
        this._wC = 0;
        this.Jna.KillTween();
        this.uwC?.SetResult(t);
        this.uwC = void 0
    }
    Clear()
    {

        this.tRC(!1);
        this.Jna.Destroy()
    }
    GetIsMoving()
    {

        return this._Ke
    }
}
exports.PlotAvgCharacterMoveComponent = PlotAvgCharacterMoveComponent;
//# sourceMappingURL=PlotAvgCharacterMoveComponent.js.map
