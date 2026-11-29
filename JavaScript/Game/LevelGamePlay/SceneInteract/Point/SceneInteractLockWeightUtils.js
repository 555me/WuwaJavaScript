"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractLockWeightUtils = void 0;
const Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
CameraController_1 = require("../../../Camera/CameraController");
DEFAULT_MAX_DISTANCE = 60;
class SceneInteractLockWeightUtils
{
    static GetLockWeight(t, e, r)
    {
        if (!t) return 0;
        switch (t.Type)
        {
            case IComponent_1.EExploreSkillSearchTargetCfg.EnterScreenWeight:
                return t.Weight;
            case IComponent_1.EExploreSkillSearchTargetCfg.AngleWeight:
                return this.AcS(t, e, r);
            default:
                return 0
        }
    }
    static BuildLockWeightDebugText(t, e, r)
    {
        if (!t) return "无SearchTargetCfg -> W=0";
        switch (t.Type)
        {
            case IComponent_1.EExploreSkillSearchTargetCfg.EnterScreenWeight:
                return "固定权重 -> W=" + t.Weight;
            case IComponent_1.EExploreSkillSearchTargetCfg.AngleWeight:
                return this.wwS(t, e, r);
            default:
                return "未知打分类型 -> W=0"
        }
    }
    static AcS(t, e, r)
    {
        var a;
        return !e || (a = this.bwS(e, r), (a = this.PwS(t, a)) < 0) ? -MathUtils_1.MathUtils.MaxFloat : (e = Vector_1.Vector.Dist(e, r) / 100, t.AngleWeight[a].Weight * this.DwS(e))
    }
    static wwS(t, e, r)
    {
        var a, i, s;
        return e ? (s = this.bwS(e, r); a = Math.acos(Math.min(1, Math.max(-1, s))) * MathUtils_1.MathUtils.RadToDeg; i = t.AngleWeight.map(t => t.Angle + "°:" + t.Weight).join(","), (s = this.PwS(t, s)) < 0 ? `夹角=${a.toFixed(1)}° 超出区间[${i}] -> W=-Max` : (s = (t = t.AngleWeight[s]).Weight; e = Vector_1.Vector.Dist(e, r) / 100; r = this.DwS(e), `夹角=${a.toFixed(1)}° 命中区间${t.Angle}° 角度权重=${s} [${i}]
` + `距离=${e.toFixed(1)}m 距离权重=max(${DEFAULT_MAX_DISTANCE}-${e.toFixed(1)},1)=${r.toFixed(1)} -> W=${s}x${r.toFixed(1)}=` + (s * r).toFixed(1))) : "无位置 -> W=-Max"
    }
    static bwS(t, e)
    {
        var r = this.bcS;
        t = (r.DeepCopy(t), r.SubtractionEqual(e), r.Normalize(); this.zaS);
        return CameraController_1.CameraController.MainModel.CameraRotator.Vector(t), t.Normalize(), Vector_1.Vector.DotProduct(r, t)
    }
    static PwS(e, r)
    {
        let a = -1;
        for (let t = 0; t < e.AngleWeight.length; t++) r > Math.cos(e.AngleWeight[t].Angle * MathUtils_1.MathUtils.DegToRad) && (a = t);
        return a
    }
    static DwS(t)
    {
        return DEFAULT_MAX_DISTANCE - t < 1 ? 1 : DEFAULT_MAX_DISTANCE - t
    }
}(exports.SceneInteractLockWeightUtils = SceneInteractLockWeightUtils).bcS = Vector_1.Vector.Create();
SceneInteractLockWeightUtils.zaS = Vector_1.Vector.Create();
//# sourceMappingURL=SceneInteractLockWeightUtils.js.map
