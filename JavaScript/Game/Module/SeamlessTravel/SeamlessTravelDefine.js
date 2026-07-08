"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SeamlessTravelFloorParams = exports.SeamlessTravelFinishParams = exports.KeepMovementStateFeatures = exports.SeamlessTravelContext = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
Vector_1 = require("../../../Core/Utils/Math/Vector");
DEFAULT_EFFECT_COLLAPSE_TIME = .5;
class SeamlessTravelContext
{
    constructor()
    {
        this.EffectPath = void 0;
        this.EffectExpandTime = 0;
        this.EffectCollapseTime = 0;
        this.LeastTime = 0;
        this.FloorParams = void 0;
        this.IsTeleportInPlace = !1;
        this.TransitionWeatherDaPath = void 0;
        this.SceneEffectDaPath = void 0;
        this.KeepMovementStateFeatures = void 0;
        this.FinishParams = void 0
    }
    ParseParamsByProto(s)
    {
        if (this.EffectPath = s.D$s; this.EffectExpandTime = s.U$s; this.EffectCollapseTime = Math.max(s.P$s, DEFAULT_EFFECT_COLLAPSE_TIME); this.LeastTime = s.A$s; this.IsTeleportInPlace = s.ra1; this.TransitionWeatherDaPath = s.oa1; this.SceneEffectDaPath = s.v0u, s.PG1.length)
        {
            this.KeepMovementStateFeatures = new KeepMovementStateFeatures;
            for (const t of s.PG1) switch (t)
            {
                case Protocol_1.Aki.Protocol.xG1.Proto_Kite:
                    this.KeepMovementStateFeatures.KeepKite = !0;
                    break;
                case Protocol_1.Aki.Protocol.xG1.Proto_Soar:
                    this.KeepMovementStateFeatures.KeepSoar = !0
            }
        }
        s.cta && (this.FloorParams = new SeamlessTravelFloorParams; this.FloorParams.ParseFloorParamsByProto(s.dta)), s.y0u && (this.FinishParams = new SeamlessTravelFinishParams; this.FinishParams.ParseFinishParamsByProto(s.y0u))
    }
    ParseParamsByConfig(s)
    {
        if (this.EffectPath = s.EffectDaPath; this.EffectExpandTime = s.EffectExpandTime; this.EffectCollapseTime = Math.max(s.EffectCollapseTime, DEFAULT_EFFECT_COLLAPSE_TIME); this.LeastTime = s.LeastTime; this.IsTeleportInPlace = s.IsTeleportInPlace ?? !1; this.TransitionWeatherDaPath = s.TransitionWeatherDaPath; this.SceneEffectDaPath = s.SceneEffectDaPath, s.KeepMovementStates && 0 < s.KeepMovementStates.length)
        {
            this.KeepMovementStateFeatures = new KeepMovementStateFeatures;
            for (const t of s.KeepMovementStates) switch (t)
            {
                case "Kite":
                    this.KeepMovementStateFeatures.KeepKite = !0;
                    break;
                case "Soar":
                    this.KeepMovementStateFeatures.KeepSoar = !0
            }
        }
        s.FloorSettings && (this.FloorParams = new SeamlessTravelFloorParams; this.FloorParams.ParseFloorParamsByConfig(s.FloorSettings)), s.SeamlessTeleportFinishConfig && (this.FinishParams = new SeamlessTravelFinishParams; this.FinishParams.ParseFinishParamsByConfig(s.SeamlessTeleportFinishConfig))
    }
}
exports.SeamlessTravelContext = SeamlessTravelContext;
class KeepMovementStateFeatures
{
    constructor()
    {
        this.KeepKite = !1;
        this.KeepSoar = !1
    }
}
exports.KeepMovementStateFeatures = KeepMovementStateFeatures;
class SeamlessTravelFinishParams
{
    constructor()
    {
        this.NotStopScreenEffect = !1;
        this.ScreenEffectExtraState = -1
    }
    ParseFinishParamsByProto(s)
    {
        this.NotStopScreenEffect = s.S0u;
        this.ScreenEffectExtraState = s.hIu
    }
    ParseFinishParamsByConfig(s)
    {
        this.NotStopScreenEffect = s.IsNotStopScreenEffect ?? !1;
        this.ScreenEffectExtraState = s.EffectExtraState ?? -1
    }
}
exports.SeamlessTravelFinishParams = SeamlessTravelFinishParams;
class SeamlessTravelFloorParams
{
    constructor()
    {
        this.FloorMeshPath = void 0;
        this.FloorMaterialPath = void 0;
        this.FloorAppearTime = 0;
        this.FloorDisappearTime = 0;
        this.FloorScale = void 0
    }
    ParseFloorParamsByProto(s)
    {
        "" !== s.mta && (this.FloorMeshPath = s.mta), "" !== s.Cta && (this.FloorMaterialPath = s.Cta);
        this.FloorAppearTime = s.vta;
        this.FloorDisappearTime = s.pta;
        this.FloorScale = Vector_1.Vector.Create(s.gta, s.fta, 1)
    }
    ParseFloorParamsByConfig(s)
    {
        "" !== s.MeshPath && (this.FloorMeshPath = s.MeshPath), "" !== s.MaterialPath && (this.FloorMaterialPath = s.MaterialPath);
        this.FloorAppearTime = s.ShowTime;
        this.FloorDisappearTime = s.DisappearTime;
        this.FloorScale = Vector_1.Vector.Create(s.Scale?.X ?? 1, s.Scale?.Y ?? 1, 1)
    }
}
exports.SeamlessTravelFloorParams = SeamlessTravelFloorParams;
//# sourceMappingURL=SeamlessTravelDefine.js.map
