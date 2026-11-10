"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WoodenBoxProliferateHelper = void 0;
const UE = require("ue");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
PLANT_LAUNCHER_CLASS_NAME = "BP_PlantLauncher_C";
plantTypeMap = {
    SlenderJadeBamboo: 0,
    BroadJadeBamboo: 1,
    Grass: 2,
    Flower: 3,
    Reed: 4,
    Vegetation: 5
};
DEFAULT_PROLIFERATE_DURATION = 1;
class WoodenBoxProliferateHelper
{
    static GetParamsConfig(e)
    {
        var e = e.GetComponent(0)?.GetPbEntityInitData();
        return e && "WoodenBoxProliferate" === (e = (0, IComponent_1.getComponent)(e.ComponentsData, "LevelPrefabPerformComponent")?.PrefabParams)?.Params.Type ? e : void 0
    }
    static ResolvePlantLauncher(e)
    {
        if (e?.IsValid() && e.GetClass().GetName() === PLANT_LAUNCHER_CLASS_NAME) return e
    }
    static GetActorClassName(e)
    {
        return e?.IsValid() ? e.GetClass().GetName() : "Invalid"
    }
    static Launch(e, t)
    {
        t = this.LES(t);
        e.RequestLaunch(t.PlantType, t.Radius, t.Count, t.Positions, t.Duration)
    }
    static Restore(e, t)
    {
        t = this.LES(t);
        e.RestorePlants(t.PlantType, t.Radius, t.Count, t.Positions)
    }
    static LES(e)
    {
        var t = plantTypeMap[e.ProliferateVisualType] ?? 0;
        o = e.ProliferateDuration ?? DEFAULT_PROLIFERATE_DURATION;
        e = e.SpawnConfig;
        if ("PositionList" !== e.Type) return {
            PlantType: t,
            Radius: e.RangeRadius,
            Count: e.Count,
            Positions: UE.NewArray(UE.Vector),
            Duration: o
        };
        var r = UE.NewArray(UE.Vector);
        for (const a of e.Positions) r.Add(new UE.Vector(a.X ?? 0, a.Y ?? 0, a.Z ?? 0));
        return {
            PlantType: t,
            Radius: 0,
            Count: 0,
            Positions: r,
            Duration: o
        }
    }
}
exports.WoodenBoxProliferateHelper = WoodenBoxProliferateHelper;
//# sourceMappingURL=WoodenBoxProliferateHelper.js.map
