"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiTweenAnimPlayer = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    GlobalData_1 = require("../../../GlobalData");
class BattleUiTweenAnimPlayer {
    constructor() {
        this.TweenAnimMap = new Map, this.TweenCallbackMap = new Map, this.TweenDelegateWrapperMap = new Map, this
            .EOg = !1
    }
    Clear(e = !1) {
        e && this.StopAll(), this.TweenAnimMap.clear();
        for (var [t, i] of this.TweenDelegateWrapperMap) t.UnregisterOnComplete(i);
        this.TweenDelegateWrapperMap.clear();
        for (var [, s] of this.TweenCallbackMap)(0, puerts_1.releaseManualReleaseDelegate)(s);
        this.TweenCallbackMap.clear()
    }
    InitTweenAnim(e, t, i = !1) {
        if (t) {
            var s = [],
                r = t.GetOwner()
                .K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
                o = r.Num();
            for (let e = 0; e < o; e++) s.push(r.Get(e));
            this.TweenAnimMap || (this.TweenAnimMap = new Map), this.TweenAnimMap.set(e, s), i && this
                .StopTweenAnim(e)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17,
            "BattleUiTweenAnimPlayer.InitTweenAnim : 参数item不能为空")
    }
    PlayTweenAnim(e) {
        var t, i = this.TweenAnimMap.get(e);
        if (i && 0 < i.length) {
            for (const s of i) s.Play();
            this.EOg && (t = (i = (i[0]?.GetOwner())
                        ?.GetComponentByClass(UE.UIItem.StaticClass()))
                    ?.GetDisplayName(), i = UE.LGUIBPLibrary.GetRootActorMemoryTag(i), Log_1.Log.CheckDebug()) &&
                Log_1.Log.Debug("Battle", 96, `PlayTweenAnim [${i}][${t}][${e}]`)
        }
    }
    async PlayTweenAnimAsync(e) {
        const t = this.GetDuration(e);
        this.PlayTweenAnim(e), await new Promise(e => {
            TimerSystem_1.TimerSystem.Delay(() => {
                e(!0)
            }, 1e3 * t)
        })
    }
    StopTweenAnim(e) {
        e = this.TweenAnimMap.get(e);
        if (e)
            for (const t of e) t.Stop()
    }
    StopAll() {
        for (var [, e] of this.TweenAnimMap)
            for (const t of e) t.Stop()
    }
    StopAllBut(e) {
        for (var [t, i] of this.TweenAnimMap)
            if (!e || !e.includes(t))
                for (const s of i) s.Stop()
    }
    Active(e, t) {
        t ? this.PlayTweenAnim(e) : this.StopTweenAnim(e)
    }
    CheckIsPlaying(e) {
        e = this.TweenAnimMap.get(e);
        if (e)
            for (const t of e)
                if (UE.LTweenBPLibrary.IsTweening(GlobalData_1.GlobalData.World, t.GetPlayTween()
                        ?.GetTweener())) return !0;
        return !1
    }
    GetDuration(e) {
        let t = 0;
        e = this.TweenAnimMap.get(e);
        if (e)
            for (const i of e) t = Math.max(i.playTween?.duration ?? 0, t);
        return t
    }
    SetTweenTimeScale(e, t) {
        e = this.TweenAnimMap.get(e);
        if (e)
            for (const s of e) {
                var i = s.GetPlayTween()
                    ?.GetTweener();
                i && i.SetSpeed(t)
            }
    }
    RegisterOnComplete(e, t) {
        var i, s = this.TweenAnimMap.get(e);
        s && (s = s[0].GetPlayTween()) && (i = (0, puerts_1.toManualReleaseDelegate)(t), i = s.RegisterOnComplete(
            i), this.TweenCallbackMap.set(e, t), this.TweenDelegateWrapperMap.set(s, i))
    }
}
exports.BattleUiTweenAnimPlayer = BattleUiTweenAnimPlayer;
//# sourceMappingURL=BattleUiTweenAnimPlayer.js.map
