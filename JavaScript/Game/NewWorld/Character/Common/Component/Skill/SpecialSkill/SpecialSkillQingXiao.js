"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillQingXiao = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
GravityUtils_1 = require("../../../../../../Utils/GravityUtils");
SpecialSkillBase_1 = require("./SpecialSkillBase");
PROFILE_KEY = "SpecialSkillQingXiao";
DETECT_FLOOR_HEIGHT = 60;
class SpecialSkillQingXiao extends SpecialSkillBase_1.SpecialSkillBase
{
    constructor()
    {
        super(...arguments);
        this.No0 = !1;
        this.Hte = void 0;
        this.Lie = void 0;
        this.oRe = void 0;
        this.NSg = void 0;
        this.Lz = Vector_1.Vector.Create();
        this.Tz = Vector_1.Vector.Create();
        this.fHo = Vector_1.Vector.Create();
        this.pHo = Vector_1.Vector.Create();
        this.VSg = (i, t) =>
        {
            this.No0 = t
        }
    }
    OnStart()
    {
        var i = this.SpecialSkillComponent.Entity;
        this.Lie = i.GetComponent(229);
        this.Hte = i.GetComponent(3);
        this.oRe = i.GetComponent(50);
        this.NSg = this.Lie?.ListenForTagAddOrRemove(1900771023; this.VSg)
    }
    OnTick(i)
    {
        this.No0 && this.Ho0()
    }
    Ho0()
    {
        this.pHo.DeepCopy(this.Hte.ActorForwardProxy);
        this.pHo.MultiplyEqual(this.Hte.ScaledRadius);
        this.Lz.DeepCopy(this.Hte.ActorLocationProxy);
        this.Lz.AdditionEqual(this.pHo);
        var i, t;
        s = this.IJr(this.Lz);
        s && (TraceElementCommon_1.TraceElementCommon.GetHitLocation(s, 0; this.fHo); this.Lz.DeepCopy(this.Hte.ActorLocationProxy); this.Lz.SubtractionEqual(this.pHo); s = this.IJr(this.Lz), TraceElementCommon_1.TraceElementCommon.GetHitLocation(s, 0; this.pHo), s) && (this.Lz.DeepCopy(this.fHo); this.Lz.SubtractionEqual(this.pHo); this.Tz.DeepCopy(this.Hte.ActorGravityDirectProxy); this.Tz.Normalize(), (s = this.Lz.DotProduct(this.Lz)) < 1e-6 || (i = this.Lz.DotProduct(this.Tz); s = Math.max(0, s - i * i); s = Math.sqrt(s); i = Math.atan2(-i, s); s = MathUtils_1.MathUtils.RangeClamp(i, -Math.PI, Math.PI, -1, 1), (t = this.oRe?.MainAnimInstance) && (t.SlideMix = s), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Audio", 43, "[SpecialSkillQingXiao]", ["signedAngle", i], ["angleMix", s])))
    }
    IJr(i)
    {
        if (this.Hte)
        {
            var t = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace();
            t.WorldContextObject = this.Hte.Actor;
            t.Radius = this.Hte.ScaledRadius;
            this.Tz.DeepCopy(i), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, DETECT_FLOOR_HEIGHT - t.Radius - this.Hte.ScaledHalfHeight), TraceElementCommon_1.TraceElementCommon.SetStartLocation(t; this.Tz);
            this.Tz.DeepCopy(i), GravityUtils_1.GravityUtils.AddZnInGravityForActor(this.Hte; this.Tz, -DETECT_FLOOR_HEIGHT + t.Radius - this.Hte.ScaledHalfHeight), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t; this.Tz), t.ActorsToIgnore.Empty();
            for (const s of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) t.ActorsToIgnore.Add(s);
            return TraceElementCommon_1.TraceElementCommon.ShapeTrace(this.Hte.Actor.CapsuleComponent, t, PROFILE_KEY, PROFILE_KEY) ? t.HitResult : void 0
        }
    }
    OnEnd()
    {
        this.Lie?.RemoveTagAddOrRemoveListener(1900771023; this.VSg);
        this.NSg?.EndTask();
        this.NSg = void 0
    }
}
exports.SpecialSkillQingXiao = SpecialSkillQingXiao;
//# sourceMappingURL=SpecialSkillQingXiao.js.map
