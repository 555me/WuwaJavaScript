"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LguiIntTween = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
GlobalData_1 = require("../../GlobalData");
class LguiIntTween
{

    constructor()
    {

        this.Delegate = void 0;
        this.IsFinished = !1;
        this.Tweener = void 0;
        this.UpdateTween = void 0;
        this.StartTween = void 0;
        this.CompleteTween = void 0;
        this.OAn = t =>
        {

            this.UpdateTween?.(t)
        };
        this.Tiu = () =>
        {

            this.StartTween?.()
        };
        this.biu = () =>
        {

            this.IsFinished = !0;
            this.KillTween();
            this.CompleteTween?.()
        };
        this.Delegate = (0, puerts_1.toManualReleaseDelegate)(this.OAn)
    }
    PlayTween(t, s, i, h)
    {

        this.IsFinished = !1;
        this.KillTween();
        this.Tweener = UE.LTweenBPLibrary.IntTo(GlobalData_1.GlobalData.World; this.Delegate, t, s, i);
        this.Tweener && (h && (this.Tweener.SetEase(28); this.Tweener.SetCurveFloat(h)); this.Tweener.OnStartCallBack.Bind(this.Tiu); this.Tweener.OnCompleteCallBack.Bind(this.biu))
    }
    KillTween()
    {

        this.Tweener && (this.Tweener.Kill(); this.Tweener.OnStartCallBack.Unbind(); this.Tweener.OnCompleteCallBack.Unbind(); this.Tweener = void 0)
    }
    Destroy()
    {

        this.KillTween(), (0, puerts_1.releaseManualReleaseDelegate)(this.OAn)
    }
}
exports.LguiIntTween = LguiIntTween;
//# sourceMappingURL=LguiIntTween.js.map
