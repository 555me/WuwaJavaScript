"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiTweenAnimPlayer = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    GlobalData_1 = require("../../../GlobalData");
class BattleUiTweenAnimPlayer {
    constructor() {
        this.TweenAnimMap = new Map, this.TweenCallbackMap = new Map, this.TweenDelegateWrapperMap = new Map, this.EOg = !1
    }
    Clear(t = !1) {
        t && this.StopAll(), this.TweenAnimMap.clear();
        for (var [e, i] of this.TweenDelegateWrapperMap) e.UnregisterOnComplete(i);
        this.TweenDelegateWrapperMap.clear();
        for (var [, o] of this.TweenCallbackMap)(0, puerts_1.releaseManualReleaseDelegate)(o);
        this.TweenCallbackMap.clear()
    }
    InitTweenAnim(t, e, i = !1) {
        if (e) {
            var o = [],
                r = e.GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
                s = r.Num();
            for (let t = 0; t < s; t++) o.push(r.Get(t));
            this.TweenAnimMap || (this.TweenAnimMap = new Map), this.TweenAnimMap.set(t, o), i && this.StopTweenAnim(t)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "BattleUiTweenAnimPlayer.InitTweenAnim : 参数item不能为空")
    }
    PlayTweenAnim(t) {
        var e, i = this.TweenAnimMap.get(t);
        if (i && 0 < i.length) {
            for (const o of i) o.Play();
            this.EOg && (e = (i = i[0]?.GetOwner())?.GetComponentByClass(UE.UIItem.StaticClass())?.GetDisplayName(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 96, `PlayTweenAnim [${i?.GetName()}][${e}][${t}]`)
        }
    }
    StopTweenAnim(t) {
        t = this.TweenAnimMap.get(t);
        if (t)
            for (const e of t) e.Stop()
    }
    StopAll() {
        for (var [, t] of this.TweenAnimMap)
            for (const e of t) e.Stop()
    }
    StopAllBut(t) {
        for (var [e, i] of this.TweenAnimMap)
            if (!t || !t.includes(e))
                for (const o of i) o.Stop()
    }
    Active(t, e) {
        e ? this.PlayTweenAnim(t) : this.StopTweenAnim(t)
    }
    CheckIsPlaying(t) {
        t = this.TweenAnimMap.get(t);
        if (t)
            for (const e of t)
                if (UE.LTweenBPLibrary.IsTweening(GlobalData_1.GlobalData.World, e.GetPlayTween()?.GetTweener())) return !0;
        return !1
    }
    GetDuration(t) {
        let e = 0;
        t = this.TweenAnimMap.get(t);
        if (t)
            for (const i of t) e = Math.max(i.playTween?.duration ?? 0, e);
        return e
    }
    SetTweenTimeScale(t, e) {
        t = this.TweenAnimMap.get(t);
        if (t)
            for (const o of t) {
                var i = o.GetPlayTween()?.GetTweener();
                i && i.SetSpeed(e)
            }
    }
    RegisterOnComplete(t, e) {
        var i, o = this.TweenAnimMap.get(t);
        o && (o = o[0].GetPlayTween()) && (i = (0, puerts_1.toManualReleaseDelegate)(e), i = o.RegisterOnComplete(i), this.TweenCallbackMap.set(t, e), this.TweenDelegateWrapperMap.set(o, i))
    }
}
exports.BattleUiTweenAnimPlayer = BattleUiTweenAnimPlayer;
//# sourceMappingURL=BattleUiTweenAnimPlayer.js.map