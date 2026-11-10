"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PianoSubtitleAnimPlayer = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
BattleUiTweenAnimPlayer_1 = require("../../Module/BattleUi/Views/BattleUiTweenAnimPlayer");
class PianoSubtitleAnimPlayer
{
    constructor()
    {
        this.Oml = new BattleUiTweenAnimPlayer_1.BattleUiTweenAnimPlayer;
        this.X6M = new Set;
        this.BxS = void 0;
        this.pZ1 = void 0;
        this.Y6M = void 0;
        this.kAn = void 0
    }
    Init(i, t, e, s, o)
    {
        this.Clear();
        this.BxS = i;
        this.BxS?.IsValid() && (this.pZ1 = this.BxS.GetOwner()?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()); this.z6M(0, t); this.z6M(1, e); this.z6M(2, s); this.z6M(3, o))
    }
    z6M(i, t)
    {
        var e = t?.IsValid() ? t.GetOwner()?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()) : void 0;
        e?.GetPlayTween() ? (e.playOnStart = !1; this.Oml.InitTweenAnim(i, t, !0); this.Oml.RegisterOnComplete(i, () =>
        {
            this.Eji(i)
        }); this.X6M.add(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 119, "字幕动画节点或Tween缺失，该方向按无动画处理", ["Slot", i])
    }
    HasFadeIn(i)
    {
        return void 0 !== this.J6M(i, !0)
    }
    PlayIn(i, t)
    {
        i = this.J6M(i, !0);
        void 0 !== i && this.pZ1?.IsValid() && this.pZ1.SetSelectorOffset(1);
        this.S9e(i, t)
    }
    PlayOut(i, t)
    {
        i = this.J6M(i, !1);
        void 0 !== i && this.pZ1?.IsValid() && this.pZ1.SetSelectorOffset(0);
        this.S9e(i, t)
    }
    ShowImmediately()
    {
        this.Stop();
        var i = this.BxS?.GetOwner();
        if (i)
        {
            var t = i.K2_GetComponentsByClass(UE.UIEffectTextAnimation.StaticClass());
            e = t.Num();
            for (let i = 0; i < e; i++)
            {
                var s = t.Get(i);
                s?.IsValid() && s.SetSelectorOffset(0)
            }
        }
    }
    Stop()
    {
        (this.kAn = void 0) !== this.Y6M && (this.Oml.StopTweenAnim(this.Y6M); this.Y6M = void 0)
    }
    Clear()
    {
        this.Stop();
        this.Oml.Clear(!0);
        this.X6M.clear();
        this.BxS = void 0;
        this.pZ1 = void 0
    }
    S9e(i, t)
    {
        this.Stop(), void 0 === i ? t?.() : (this.Y6M = i; this.kAn = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("PianoGameplay", 119; 0 === i || 2 === i ? "字幕入场动画开始" : "字幕退场动画开始", ["Slot", i]); this.Oml.PlayTweenAnim(i))
    }
    J6M(i, t)
    {
        let e;
        switch (i)
        {
            case 0:
                return;
            case 1:
                e = t ? 0 : 1;
                break;
            case 2:
                e = t ? 2 : 3;
                break;
            default:
                return void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 119, "字幕入退场效果配置无效，按无动画处理", ["Effect", i]))
        }
        return this.X6M.has(e) ? e : void 0
    }
    Eji(i)
    {
        i === this.Y6M && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PianoGameplay", 119; 0 === i || 2 === i ? "字幕入场动画结束" : "字幕退场动画结束", ["Slot", i]); i = this.kAn; this.kAn = void 0; this.Y6M = void 0, i?.())
    }
}
exports.PianoSubtitleAnimPlayer = PianoSubtitleAnimPlayer;
//# sourceMappingURL=PianoSubtitleAnimPlayer.js.map
