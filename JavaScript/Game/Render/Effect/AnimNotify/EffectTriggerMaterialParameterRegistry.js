"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EffectTriggerMaterialParameterRegistry = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
class EffectTriggerActionParameterNames {
    constructor(a, e, t, o, r, i, n, _) {
        this.Trigger = a, this.Duration = e, this.AttackRadius = t, this.AttackMagnitude = o, this.ActorLocation =
            r, this.CurveFloat = i, this.ElapsedTime = n, this.TextureHeight = _
    }
}
class EffectTriggerMaterialParameterRegistry {
    static E20(a) {
        return FNameUtil_1.FNameUtil.GetDynamicFName(a)
    }
    static I20(a) {
        if (!(a < 0 || a > this.MaxSlotIndex)) return a;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("RenderEffect", 104,
            "EffectTriggerMaterialParameterRegistry ResolveSlot index无效 index=" + a)
    }
    static yXC(a) {
        return 0 <= a && a < 3
    }
    static T20(a) {
        if (this.yXC(a)) return this.R20[a]
    }
    static IsValidActionAndIndex(a, e) {
        return this.yXC(a) && void 0 !== this.I20(e)
    }
    static GetTriggerParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.Trigger[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetDurationParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.Duration[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetAttackRadiusParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.AttackRadius[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetAttackMagnitudeParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.AttackMagnitude[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetActorLocationParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.ActorLocation[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetCurveFloatParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.CurveFloat[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetElapsedTimeParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.ElapsedTime[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
    static GetTextureHeightParameterName(a, e) {
        e = this.I20(e);
        return void 0 === e ? FNameUtil_1.FNameUtil.EMPTY : this.T20(a)
            ?.TextureHeight[e] ?? FNameUtil_1.FNameUtil.EMPTY
    }
}
exports.EffectTriggerMaterialParameterRegistry = EffectTriggerMaterialParameterRegistry, (_a =
        EffectTriggerMaterialParameterRegistry)
    .MaxSlotIndex = 4, EffectTriggerMaterialParameterRegistry.R20 = [new EffectTriggerActionParameterNames([_a.E20(
        "GroundPoundTrig0"), _a.E20("GroundPoundTrig1"), _a.E20("GroundPoundTrig2"), _a.E20(
        "GroundPoundTrig3"), _a.E20("GroundPoundTrig4")], [_a.E20("GroundPoundDurat0"), _a.E20(
        "GroundPoundDurat1"), _a.E20("GroundPoundDurat2"), _a.E20("GroundPoundDurat3"), _a.E20(
        "GroundPoundDurat4")], [_a.E20("GroundPoundAtkRad0"), _a.E20("GroundPoundAtkRad1"), _a.E20(
        "GroundPoundAtkRad2"), _a.E20("GroundPoundAtkRad3"), _a.E20("GroundPoundAtkRad4")], [_a.E20(
        "GroundPoundAtkMag0"), _a.E20("GroundPoundAtkMag1"), _a.E20("GroundPoundAtkMag2"), _a.E20(
        "GroundPoundAtkMag3"), _a.E20("GroundPoundAtkMag4")], [_a.E20("GroundPoundActorLoc0"), _a.E20(
        "GroundPoundActorLoc1"), _a.E20("GroundPoundActorLoc2"), _a.E20("GroundPoundActorLoc3"), _a.E20(
        "GroundPoundActorLoc4")], [_a.E20("GroundPoundCurve0"), _a.E20("GroundPoundCurve1"), _a.E20(
        "GroundPoundCurve2"), _a.E20("GroundPoundCurve3"), _a.E20("GroundPoundCurve4")], [_a.E20(
            "GroundPoundElapsedTime0"), _a.E20("GroundPoundElapsedTime1"), _a.E20("GroundPoundElapsedTime2"), _a
        .E20("GroundPoundElapsedTime3"), _a.E20("GroundPoundElapsedTime4")
    ], [_a.E20("GroundPoundTextureHeight0"), _a.E20("GroundPoundTextureHeight1"), _a.E20(
        "GroundPoundTextureHeight2"), _a.E20("GroundPoundTextureHeight3"), _a.E20(
        "GroundPoundTextureHeight4")]), new EffectTriggerActionParameterNames([_a.E20("ShockwaveTrig0"), _a.E20(
        "ShockwaveTrig1"), _a.E20("ShockwaveTrig2"), _a.E20("ShockwaveTrig3"), _a.E20("ShockwaveTrig4")], [_a
        .E20("ShockwaveDurat0"), _a.E20("ShockwaveDurat1"), _a.E20("ShockwaveDurat2"), _a.E20(
        "ShockwaveDurat3"), _a.E20("ShockwaveDurat4")
    ], [_a.E20("ShockwaveAtkRad0"), _a.E20("ShockwaveAtkRad1"), _a.E20("ShockwaveAtkRad2"), _a.E20(
        "ShockwaveAtkRad3"), _a.E20("ShockwaveAtkRad4")], [_a.E20("ShockwaveAtkMag0"), _a.E20(
        "ShockwaveAtkMag1"), _a.E20("ShockwaveAtkMag2"), _a.E20("ShockwaveAtkMag3"), _a.E20(
        "ShockwaveAtkMag4")], [_a.E20("ShockwaveActorLoc0"), _a.E20("ShockwaveActorLoc1"), _a.E20(
        "ShockwaveActorLoc2"), _a.E20("ShockwaveActorLoc3"), _a.E20("ShockwaveActorLoc4")], [_a.E20(
            "ShockwaveCurve0"), _a.E20("ShockwaveCurve1"), _a.E20("ShockwaveCurve2"), _a.E20("ShockwaveCurve3"),
        _a.E20("ShockwaveCurve4")
    ], [_a.E20("ShockwaveElapsedTime0"), _a.E20("ShockwaveElapsedTime1"), _a.E20("ShockwaveElapsedTime2"), _a
        .E20("ShockwaveElapsedTime3"), _a.E20("ShockwaveElapsedTime4")
    ], [_a.E20("ShockwaveTextureHeight0"), _a.E20("ShockwaveTextureHeight1"), _a.E20("ShockwaveTextureHeight2"),
        _a.E20("ShockwaveTextureHeight3"), _a.E20("ShockwaveTextureHeight4")
    ]), new EffectTriggerActionParameterNames([_a.E20("DiagonalTrig0"), _a.E20("DiagonalTrig1"), _a.E20(
        "DiagonalTrig2"), _a.E20("DiagonalTrig3"), _a.E20("DiagonalTrig4")], [_a.E20("DiagonalDurat0"), _a.E20(
        "DiagonalDurat1"), _a.E20("DiagonalDurat2"), _a.E20("DiagonalDurat3"), _a.E20("DiagonalDurat4")], [_a
        .E20("DiagonalAtkRad0"), _a.E20("DiagonalAtkRad1"), _a.E20("DiagonalAtkRad2"), _a.E20(
        "DiagonalAtkRad3"), _a.E20("DiagonalAtkRad4")
    ], [_a.E20("DiagonalAtkMag0"), _a.E20("DiagonalAtkMag1"), _a.E20("DiagonalAtkMag2"), _a.E20(
        "DiagonalAtkMag3"), _a.E20("DiagonalAtkMag4")], [_a.E20("DiagonalActorLoc0"), _a.E20(
        "DiagonalActorLoc1"), _a.E20("DiagonalActorLoc2"), _a.E20("DiagonalActorLoc3"), _a.E20(
        "DiagonalActorLoc4")], [_a.E20("DiagonalCurve0"), _a.E20("DiagonalCurve1"), _a.E20("DiagonalCurve2"), _a
        .E20("DiagonalCurve3"), _a.E20("DiagonalCurve4")
    ], [_a.E20("DiagonalElapsedTime0"), _a.E20("DiagonalElapsedTime1"), _a.E20("DiagonalElapsedTime2"), _a.E20(
        "DiagonalElapsedTime3"), _a.E20("DiagonalElapsedTime4")], [_a.E20("DiagonalTextureHeight0"), _a.E20(
            "DiagonalTextureHeight1"), _a.E20("DiagonalTextureHeight2"), _a.E20("DiagonalTextureHeight3"), _a
        .E20("DiagonalTextureHeight4")
    ])];
//# sourceMappingURL=EffectTriggerMaterialParameterRegistry.js.map
