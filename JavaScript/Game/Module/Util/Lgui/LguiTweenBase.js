"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LguiTweenBase = void 0;
const puerts_1 = require("puerts");
class LguiTweenBase {
    constructor() {
        this.Delegate = void 0, this.IsFinished = !1, this.Tweener = void 0, this.UpdateTween = void 0, this.StartTween = void 0, this.CompleteTween = void 0, this.OAn = t => {
            this.UpdateTween?.(t)
        }, this.Tiu = () => {
            this.StartTween?.()
        }, this.biu = () => {
            this.IsFinished = !0, this.KillTween(), this.CompleteTween?.()
        }, this.Delegate = (0, puerts_1.toManualReleaseDelegate)(this.OAn)
    }
    PlayTween(t, s, i, h) {
        this.IsFinished = !1, this.KillTween(), this.Tweener = this.CreateTween(t, s, i), this.Tweener && (h && (this.Tweener.SetEase(28), this.Tweener.SetCurveFloat(h)), this.Tweener.OnStartCallBack.Bind(this.Tiu), this.Tweener.OnCompleteCallBack.Bind(this.biu))
    }
    SetCurrentEase(t) {
        this.Tweener && this.Tweener.SetEase(t)
    }
    KillTween() {
        this.Tweener && (this.Tweener.Kill(), this.Tweener.OnStartCallBack.Unbind(), this.Tweener.OnCompleteCallBack.Unbind(), this.Tweener = void 0)
    }
    BindStartTween(t) {
        this.StartTween = t
    }
    BindUpdateTween(t) {
        this.UpdateTween = t
    }
    BindCompleteTween(t) {
        this.CompleteTween = t
    }
    Destroy() {
        this.KillTween(), (0, puerts_1.releaseManualReleaseDelegate)(this.OAn)
    }
}
exports.LguiTweenBase = LguiTweenBase;
//# sourceMappingURL=LguiTweenBase.js.map