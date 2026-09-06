"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.EffectTriggerMaterialParameterRegistry = void 0;
const Log_1 = require("../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
class EffectTriggerActionParameterNames
{
    constructor(a, e, t, o, r, i, n, _)
    {
        this.Trigger = a;
        this.Duration = e;
        this.AttackRadius = t;
        this.AttackMagnitude = o;
        this.ActorLocation = r;
        this.CurveFloat = i;
        this.ElapsedTime = n;
        this.TextureHeight = _
    }
}
class EffectTriggerMaterialParameterRegistry
{
    static oq0(a)
    {
        return FNameUtil_1.FNameUtil.GetDynamicFName(a)
    }
    static nq0(a)
    {
        if (!(a < 0 || a > this.MaxSlotIndex)) return a;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 106, "EffectTriggerMaterialParameterRegistry ResolveSlot index无效 index=" + a)
    }
    static yXC(a)
    {
        return 0 <= a && a < 3
    }
    static sq0(a)
    {
        if (this.yXC(a)) return this.aq0[a]
    }
    static IsValidActionAndIndex(a, e)
    {
        return this.yXC(a) && void 0 !== this.nq0(e)
    }
    static GetTriggerParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.Trigger[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetDurationParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.Duration[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetAttackRadiusParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.AttackRadius[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetAttackMagnitudeParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.AttackMagnitude[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetActorLocationParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.ActorLocation[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetCurveFloatParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.CurveFloat[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetElapsedTimeParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.ElapsedTime[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetTextureHeightParameterName(a, e)
    {
        e = this.nq0(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.sq0(a)?.TextureHeight[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
}
exports.EffectTriggerMaterialParameterRegistry = EffectTriggerMaterialParameterRegistry, (_a = EffectTriggerMaterialParameterRegistry).MaxSlotIndex = 4;
EffectTriggerMaterialParameterRegistry.aq0 = [new EffectTriggerActionParameterNames([_a.oq0("GroundPoundTrig0"), _a.oq0("GroundPoundTrig1"), _a.oq0("GroundPoundTrig2"), _a.oq0("GroundPoundTrig3"), _a.oq0("GroundPoundTrig4")], [_a.oq0("GroundPoundDurat0"), _a.oq0("GroundPoundDurat1"), _a.oq0("GroundPoundDurat2"), _a.oq0("GroundPoundDurat3"), _a.oq0("GroundPoundDurat4")], [_a.oq0("GroundPoundAtkRad0"), _a.oq0("GroundPoundAtkRad1"), _a.oq0("GroundPoundAtkRad2"), _a.oq0("GroundPoundAtkRad3"), _a.oq0("GroundPoundAtkRad4")], [_a.oq0("GroundPoundAtkMag0"), _a.oq0("GroundPoundAtkMag1"), _a.oq0("GroundPoundAtkMag2"), _a.oq0("GroundPoundAtkMag3"), _a.oq0("GroundPoundAtkMag4")], [_a.oq0("GroundPoundActorLoc0"), _a.oq0("GroundPoundActorLoc1"), _a.oq0("GroundPoundActorLoc2"), _a.oq0("GroundPoundActorLoc3"), _a.oq0("GroundPoundActorLoc4")], [_a.oq0("GroundPoundCurve0"), _a.oq0("GroundPoundCurve1"), _a.oq0("GroundPoundCurve2"), _a.oq0("GroundPoundCurve3"), _a.oq0("GroundPoundCurve4")], [_a.oq0("GroundPoundElapsedTime0"), _a.oq0("GroundPoundElapsedTime1"), _a.oq0("GroundPoundElapsedTime2"), _a.oq0("GroundPoundElapsedTime3"), _a.oq0("GroundPoundElapsedTime4")], [_a.oq0("GroundPoundTextureHeight0"), _a.oq0("GroundPoundTextureHeight1"), _a.oq0("GroundPoundTextureHeight2"), _a.oq0("GroundPoundTextureHeight3"), _a.oq0("GroundPoundTextureHeight4")]), new EffectTriggerActionParameterNames([_a.oq0("ShockwaveTrig0"), _a.oq0("ShockwaveTrig1"), _a.oq0("ShockwaveTrig2"), _a.oq0("ShockwaveTrig3"), _a.oq0("ShockwaveTrig4")], [_a.oq0("ShockwaveDurat0"), _a.oq0("ShockwaveDurat1"), _a.oq0("ShockwaveDurat2"), _a.oq0("ShockwaveDurat3"), _a.oq0("ShockwaveDurat4")], [_a.oq0("ShockwaveAtkRad0"), _a.oq0("ShockwaveAtkRad1"), _a.oq0("ShockwaveAtkRad2"), _a.oq0("ShockwaveAtkRad3"), _a.oq0("ShockwaveAtkRad4")], [_a.oq0("ShockwaveAtkMag0"), _a.oq0("ShockwaveAtkMag1"), _a.oq0("ShockwaveAtkMag2"), _a.oq0("ShockwaveAtkMag3"), _a.oq0("ShockwaveAtkMag4")], [_a.oq0("ShockwaveActorLoc0"), _a.oq0("ShockwaveActorLoc1"), _a.oq0("ShockwaveActorLoc2"), _a.oq0("ShockwaveActorLoc3"), _a.oq0("ShockwaveActorLoc4")], [_a.oq0("ShockwaveCurve0"), _a.oq0("ShockwaveCurve1"), _a.oq0("ShockwaveCurve2"), _a.oq0("ShockwaveCurve3"), _a.oq0("ShockwaveCurve4")], [_a.oq0("ShockwaveElapsedTime0"), _a.oq0("ShockwaveElapsedTime1"), _a.oq0("ShockwaveElapsedTime2"), _a.oq0("ShockwaveElapsedTime3"), _a.oq0("ShockwaveElapsedTime4")], [_a.oq0("ShockwaveTextureHeight0"), _a.oq0("ShockwaveTextureHeight1"), _a.oq0("ShockwaveTextureHeight2"), _a.oq0("ShockwaveTextureHeight3"), _a.oq0("ShockwaveTextureHeight4")]), new EffectTriggerActionParameterNames([_a.oq0("DiagonalTrig0"), _a.oq0("DiagonalTrig1"), _a.oq0("DiagonalTrig2"), _a.oq0("DiagonalTrig3"), _a.oq0("DiagonalTrig4")], [_a.oq0("DiagonalDurat0"), _a.oq0("DiagonalDurat1"), _a.oq0("DiagonalDurat2"), _a.oq0("DiagonalDurat3"), _a.oq0("DiagonalDurat4")], [_a.oq0("DiagonalAtkRad0"), _a.oq0("DiagonalAtkRad1"), _a.oq0("DiagonalAtkRad2"), _a.oq0("DiagonalAtkRad3"), _a.oq0("DiagonalAtkRad4")], [_a.oq0("DiagonalAtkMag0"), _a.oq0("DiagonalAtkMag1"), _a.oq0("DiagonalAtkMag2"), _a.oq0("DiagonalAtkMag3"), _a.oq0("DiagonalAtkMag4")], [_a.oq0("DiagonalActorLoc0"), _a.oq0("DiagonalActorLoc1"), _a.oq0("DiagonalActorLoc2"), _a.oq0("DiagonalActorLoc3"), _a.oq0("DiagonalActorLoc4")], [_a.oq0("DiagonalCurve0"), _a.oq0("DiagonalCurve1"), _a.oq0("DiagonalCurve2"), _a.oq0("DiagonalCurve3"), _a.oq0("DiagonalCurve4")], [_a.oq0("DiagonalElapsedTime0"), _a.oq0("DiagonalElapsedTime1"), _a.oq0("DiagonalElapsedTime2"), _a.oq0("DiagonalElapsedTime3"), _a.oq0("DiagonalElapsedTime4")], [_a.oq0("DiagonalTextureHeight0"), _a.oq0("DiagonalTextureHeight1"), _a.oq0("DiagonalTextureHeight2"), _a.oq0("DiagonalTextureHeight3"), _a.oq0("DiagonalTextureHeight4")])];
//# sourceMappingURL=EffectTriggerMaterialParameterRegistry.js.map
