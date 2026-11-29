"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ColorUtils_1 = require("../../../Utils/ColorUtils");
ScreenUtils_1 = require("../../../Utils/ScreenUtils");
TsAiController_1 = require("../../Controller/TsAiController");
OCCUPY_SCREEN_RATIO = .25;
class TsDecoratorCheckInPlayerView extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.VisibleRatio = .5;
        this.DebugDraw = !1;
        this.IsInitTsVariables = !1;
        this.TsVisibleRatio = 0;
        this.TsDebugDraw = !1
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsVisibleRatio = 0;
        this.TsDebugDraw = !1
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsVisibleRatio = this.VisibleRatio; this.TsDebugDraw = this.DebugDraw)
    }
    PerformConditionCheckAI(r, e)
    {
        if (!(r instanceof TsAiController_1.default)) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 118, "错误的Controller类型", ["Type", r?.GetClass().GetName()]), !1;
        this.InitTsVariables();
        r = r.AiController;
        if (!r) return !1;
        r = r.CharActorComp;
        if (!r?.Valid) return !1;
        var t = r.Owner;
        if (!t?.IsValid()) return !1;
        var s = Global_1.Global.CharacterController;
        if (!s) return !1;
        if (!t.WasRecentlyRenderedOnScreen()) return this.DrawDebug(r, 0, 0, 0, !1), !1;
        var t = (0, puerts_1.$ref)(0);
        i = (0, puerts_1.$ref)(0);
        o = (0, puerts_1.$ref)(0);
        l = (0, puerts_1.$ref)(0);
        if (!ScreenUtils_1.ScreenUtils.ProjectActorCapsuleToScreenRect(r, t, i, o, l)) return this.DrawDebug(r, 0, 0, 1, !1), !1;
        var t = (0, puerts_1.$unref)(t);
        i = (0, puerts_1.$unref)(i);
        o = (0, puerts_1.$unref)(o);
        l = (0, puerts_1.$unref)(l);
        a = (0, puerts_1.$ref)(0);
        u = (0, puerts_1.$ref)(0);
        s = (s.GetViewportSize(a, u), (0, puerts_1.$unref)(a));
        a = (0, puerts_1.$unref)(u);
        u = Math.min(o, s) - Math.max(t, 0);
        _ = Math.min(l, a) - Math.max(i, 0);
        u = 0 < u && 0 < _ ? u * _ : 0;
        _ = (o - t) * (l - i);
        let h = !1;
        n = 0;
        return (h = _ <= 0 ? (n = 0) <= t && t <= s && 0 <= i && i <= a : (n = u / _; o = u / (s * a) > OCCUPY_SCREEN_RATIO, n >= this.TsVisibleRatio || o)) ? (this.DrawDebug(r, u, _, n, !0), !0) : (this.DrawDebug(r, u, _, n, !1), !1)
    }
    DrawDebug(r, e, t, s, i)
    {
        var o, l, a, u;
        this.TsDebugDraw && (o = i ? ColorUtils_1.ColorUtils.LinearGreen : ColorUtils_1.ColorUtils.LinearRed; l = r.ActorLocationProxy.ToUeVector(); a = r.ScaledRadius; u = r.ScaledHalfHeight, UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World, l, new UE.VectorDouble(a, a, u), o, r.ActorRotation, 0, 2), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, l, `Ratio=${s.toFixed(2)} Vis=${e.toFixed(0)}/` + t.toFixed(0), void 0, o, 0), Log_1.Log.CheckInfo()) && Log_1.Log.Info("BehaviorTree", 118, "TsDecoratorCheckInPlayerView 判定", ["State", i ? "Passed" : "OutOfScreen"], ["VisibleArea", e], ["TotalArea", t], ["Ratio", s], ["Threshold";
this.TsVisibleRatio])
    }
}
exports.default = TsDecoratorCheckInPlayerView;
//# sourceMappingURL=TsDecoratorCheckInPlayerView.js.map
