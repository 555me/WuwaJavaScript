"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
ConfigManager_1 = require("../Manager/ConfigManager");
ControllerHolder_1 = require("../Manager/ControllerHolder");
SceneInteractionManager_1 = require("../Render/Scene/Interaction/SceneInteractionManager");
class LevelGamePlayBlueprintFunctionLibrary extends UE.BlueprintFunctionLibrary
{
    Constructor()
    {}
    static CanEnterConsciousnessManifest(e)
    {
        throw new Error("Implemented in C#.")
    }
    static IsConsciousnessManifestActive(e)
    {
        throw new Error("Implemented in C#.")
    }
    static EnterConsciousnessManifest(e)
    {
        throw new Error("Implemented in C#.")
    }
    static ExitConsciousnessManifest(e, t)
    {
        throw new Error("Implemented in C#.")
    }
    static CanFireConsciousnessResonance(e)
    {
        throw new Error("Implemented in C#.")
    }
    static GetConsciousnessBubbleShotPlanId(e)
    {
        throw new Error("Implemented in C#.")
    }
    static GetConsciousnessBubbleShotTargetLocation(e)
    {
        throw new Error("Implemented in C#.")
    }
    static GetConsciousnessBubbleColor(e)
    {
        throw new Error("Implemented in C#.")
    }
    static RegisterConsciousnessBubbleBullet(e, t, n)
    {
        throw new Error("Implemented in C#.")
    }
    static GetConsciousnessManifestMode(e)
    {
        throw new Error("Implemented in C#.")
    }
    static GetConsciousnessManifestRadius(e)
    {
        throw new Error("Implemented in C#.")
    }
    static SetConsciousnessManifestProfileSet(e)
    {
        throw new Error("Implemented in C#.")
    }
    static ClearConsciousnessManifestProfileSet()
    {
        throw new Error("Implemented in C#.")
    }
    static GetActiveConsciousnessManifestProfile(e)
    {
        throw new Error("Implemented in C#.")
    }
    static ApplyScanEffect(e, t)
    {
        return ControllerHolder_1.ControllerHolder.LevelGamePlayController.HandleScanResponse(e, t)
    }
    static ClearAllScanEffects()
    {
        ControllerHolder_1.ControllerHolder.LevelGamePlayController.HandleClearAllScanEffect()
    }
    static SceneInteractionBind(e, t, n)
    {
        SceneInteractionManager_1.SceneInteractionManager.Get().EmitActor(e, t, n)
    }
    static GetScanMaxDistance()
    {
        return ConfigManager_1.ConfigManager.LevelGamePlayConfig?.ScanMaxDistance ?? 0
    }
    static GetScanInteractionEffectMaxDistance()
    {
        return ConfigManager_1.ConfigManager.LevelGamePlayConfig?.ScanShowInteractionEffectMaxDistance ?? 0
    }
    static GetPolygonListFromSplines(e)
    {
        var t = UE.NewArray(UE.KuroGeometrySimplePolygon);
        n = (0, puerts_1.$unref)(e);
        for (let e = 0; e < n.Num(); e++)
        {
            var r, s;
            o = n.Get(e);
            o?.IsValid() && (r = new UE.KuroGeometrySimplePolygon; r = (0, puerts_1.$ref)(r), (s = new UE.KuroSplineSamplingOptions).SampleSpacing = 3, UE.KuroSimplePolygonLibrary.SampleSplineToPolygon(o, r, s); o = (0, puerts_1.$unref)(r), t.Add(o))
        }
        return UE.KuroPolygonListLibrary.CreatePolygonListFromSimplePolygons(t)
    }
    static PolygonsOpenPathsDifferenceViaSplines(e, t, n, r, s)
    {
        e = LevelGamePlayBlueprintFunctionLibrary.GetPolygonListFromSplines(e);
        t = LevelGamePlayBlueprintFunctionLibrary.GetPolygonListFromSplines(t);
        return UE.KuroPolygonListLibrary.PolygonsOpenPathsDifference(e, t, n, r, s)
    }
    static DifferenceSelectedActorsSplines()
    {
        var t = UE.VRScoutingInteractor.GetSelectedActors();
        n = UE.NewArray(UE.SplineComponent);
        r = UE.NewArray(UE.SplineComponent);
        for (let e = 0; e < t.Num(); e++)
        {
            var s = t.Get(e);
            s?.IsValid() && (s = s.GetComponentByClass(UE.SplineComponent.StaticClass()), (0 === e ? n : r).Add(s))
        }
        return LevelGamePlayBlueprintFunctionLibrary.PolygonsOpenPathsDifferenceViaSplines((0, puerts_1.$ref)(n), (0, puerts_1.$ref)(r), 3, 1, 1)
    }
    static UseNewScanSystem()
    {
        return ControllerHolder_1.ControllerHolder.LevelGamePlayController.UseNewScanSystem
    }
    static StartScan()
    {
        ControllerHolder_1.ControllerHolder.ScanController.StartScan()
    }
}
exports.default = LevelGamePlayBlueprintFunctionLibrary;
//# sourceMappingURL=LevelGamePlayBlueprintFunctionLibrary.js.map
