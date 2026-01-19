"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleUiTweenAnimPlayer = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log");
class BattleUiTweenAnimPlayer {
    constructor() {
        this.TweenAnimMap = new Map
    }
    Clear(e = !1) {
        e && this.StopAll(), this.TweenAnimMap.clear()
    }
    InitTweenAnim(e, t, i = !1) {
        if (t) {
            var o = [],
                s = t.GetOwner().K2_GetComponentsByClass(UE.LGUIPlayTweenComponent.StaticClass()),
                n = s.Num();
            for (let e = 0; e < n; e++) o.push(s.Get(e));
            this.TweenAnimMap || (this.TweenAnimMap = new Map), this.TweenAnimMap.set(e, o), i && this.StopTweenAnim(e)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "BattleUiTweenAnimPlayer.InitTweenAnim : 参数item不能为空")
    }
    PlayTweenAnim(e) {
        e = this.TweenAnimMap.get(e);
        if (e)
            for (const t of e) t.Play()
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
    Active(e, t) {
        t ? this.PlayTweenAnim(e) : this.StopTweenAnim(e)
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
            for (const o of e) {
                var i = o.GetPlayTween()?.GetTweener();
                i && i.SetSpeed(t)
            }
    }
}
exports.BattleUiTweenAnimPlayer = BattleUiTweenAnimPlayer;
//# sourceMappingURL=BattleUiTweenAnimPlayer.js.map