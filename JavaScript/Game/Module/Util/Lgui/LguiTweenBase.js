"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LguiTweenBase = void 0;
const puerts_1 = require("puerts");
class LguiTweenBase
{

    constructor()
    {

        this.Delegate = void 0;
        this.IsFinished = !1;
        this.Tweener = void 0;
        this.UpdateTween = void 0;
        this.StartTween = void 0;
        this.CompleteTween = void 0;
        this.OAn = s =>
        {

            this.UpdateTween?.(s)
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
    PlayTween(s, t, i, h)
    {

        this.IsFinished = !1;
        this.KillTween();
        this.Tweener = this.CreateTween(s, t, i);
        this.Tweener && (h && (this.Tweener.SetEase(28); this.Tweener.SetCurveFloat(h)); this.Tweener.OnStartCallBack.Bind(this.Tiu); this.Tweener.OnCompleteCallBack.Bind(this.biu))
    }
    SetCurrentEase(s)
    {

        this.Tweener && this.Tweener.SetEase(s)
    }
    PauseTween()
    {

        this.Tweener && this.Tweener.IsValid() && this.Tweener.Pause()
    }
    ResumeTween()
    {

        this.Tweener && this.Tweener.IsValid() && this.Tweener.Resume()
    }
    KillTween()
    {

        this.Tweener && (this.Tweener.Kill(); this.Tweener.OnStartCallBack.Unbind(); this.Tweener.OnCompleteCallBack.Unbind(); this.Tweener = void 0)
    }
    BindStartTween(s)
    {

        this.StartTween = s
    }
    BindUpdateTween(s)
    {

        this.UpdateTween = s
    }
    BindCompleteTween(s)
    {

        this.CompleteTween = s
    }
    Destroy()
    {

        this.KillTween(), (0, puerts_1.releaseManualReleaseDelegate)(this.OAn)
    }
}
exports.LguiTweenBase = LguiTweenBase;
//# sourceMappingURL=LguiTweenBase.js.map
