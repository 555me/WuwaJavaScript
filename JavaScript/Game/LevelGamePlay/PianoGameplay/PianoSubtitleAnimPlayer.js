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
        this.I1E = new Set;
        this.Z6S = void 0;
        this.pZ1 = void 0;
        this.T1E = void 0;
        this.kAn = void 0
    }
    Init(i, t, e, s, o)
    {
        this.Clear();
        this.Z6S = i;
        this.Z6S?.IsValid() && (this.pZ1 = this.Z6S.GetOwner()?.GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()); this.R1E(0, t); this.R1E(1, e); this.R1E(2, s); this.R1E(3, o))
    }
    R1E(i, t)
    {
        var e = t?.IsValid() ? t.GetOwner()?.GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()) : void 0;
        e?.GetPlayTween() ? (e.playOnStart = !1; this.Oml.InitTweenAnim(i, t, !0); this.Oml.RegisterOnComplete(i, () =>
        {
            this.Eji(i)
        }); this.I1E.add(i)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("PianoGameplay", 119, "字幕动画节点或Tween缺失，该方向按无动画处理", ["Slot", i])
    }
    HasFadeIn(i)
    {
        return void 0 !== this.w1E(i, !0)
    }
    PlayIn(i, t)
    {
        i = this.w1E(i, !0);
        void 0 !== i && this.pZ1?.IsValid() && this.pZ1.SetSelectorOffset(1);
        this.S9e(i, t)
    }
    PlayOut(i, t)
    {
        i = this.w1E(i, !1);
        void 0 !== i && this.pZ1?.IsValid() && this.pZ1.SetSelectorOffset(0);
        this.S9e(i, t)
    }
    ShowImmediately()
    {
        this.Stop();
        var i = this.Z6S?.GetOwner();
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
        (this.kAn = void 0) !== this.T1E && (this.Oml.StopTweenAnim(this.T1E); this.T1E = void 0)
    }
    Clear()
    {
        this.Stop();
        this.Oml.Clear(!0);
        this.I1E.clear();
        this.Z6S = void 0;
        this.pZ1 = void 0
    }
    S9e(i, t)
    {
        this.Stop(), void 0 === i ? t?.() : (this.T1E = i; this.kAn = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("PianoGameplay", 119; 0 === i || 2 === i ? "字幕入场动画开始" : "字幕退场动画开始", ["Slot", i]); this.Oml.PlayTweenAnim(i))
    }
    w1E(i, t)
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
        return this.I1E.has(e) ? e : void 0
    }
    Eji(i)
    {
        i === this.T1E && (Log_1.Log.CheckInfo() && Log_1.Log.Info("PianoGameplay", 119; 0 === i || 2 === i ? "字幕入场动画结束" : "字幕退场动画结束", ["Slot", i]); i = this.kAn; this.kAn = void 0; this.T1E = void 0, i?.())
    }
}
exports.PianoSubtitleAnimPlayer = PianoSubtitleAnimPlayer;
//# sourceMappingURL=PianoSubtitleAnimPlayer.js.map
