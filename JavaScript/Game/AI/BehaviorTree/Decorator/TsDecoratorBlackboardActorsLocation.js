"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
CURRENT_PLAYER = "_currentPlayer";
class TsDecoratorBlackboardActorsLocation extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.AKey = "";
        this.ARotationKey = "";
        this.ARadiusKey = "";
        this.BKey = "";
        this.BRadiusKey = "";
        this.DistanceRange = void 0;
        this.AngleRange = void 0;
        this.HeightRange = void 0;
        this.IsInitTsVariables = !1;
        this.TsAKey = "";
        this.TsARotationKey = "";
        this.TsARadiusKey = "";
        this.TsBKey = "";
        this.TsBRadiusKey = "";
        this.TsDistanceRange = void 0;
        this.TsAngleRange = void 0;
        this.TsHeightRange = void 0;
        this.LocationCacheA = Vector_1.Vector.Create();
        this.RotationCacheA = Rotator_1.Rotator.Create();
        this.LocationCacheB = Vector_1.Vector.Create();
        this.ResultLocationA = Vector_1.Vector.ZeroVectorProxy;
        this.ResultRotationA = Rotator_1.Rotator.ZeroRotatorProxy;
        this.ResultRadiusA = 0;
        this.ResultLocationB = Vector_1.Vector.ZeroVectorProxy;
        this.ResultRadiusB = 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsAKey = "";
        this.TsARotationKey = "";
        this.TsARadiusKey = "";
        this.TsBKey = "";
        this.TsBRadiusKey = "";
        this.TsDistanceRange = void 0;
        this.TsAngleRange = void 0;
        this.TsHeightRange = void 0;
        this.LocationCacheA = Vector_1.Vector.Create();
        this.RotationCacheA = Rotator_1.Rotator.Create();
        this.LocationCacheB = Vector_1.Vector.Create();
        this.ResultLocationA = Vector_1.Vector.ZeroVectorProxy;
        this.ResultRotationA = Rotator_1.Rotator.ZeroRotatorProxy;
        this.ResultRadiusA = 0;
        this.ResultLocationB = Vector_1.Vector.ZeroVectorProxy;
        this.ResultRadiusB = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsAKey = this.AKey; this.TsARotationKey = this.ARotationKey; this.TsARadiusKey = this.ARadiusKey; this.TsBKey = this.BKey; this.TsBRadiusKey = this.BRadiusKey; this.TsDistanceRange = new MathUtils_1.FastUeFloatRange(this.DistanceRange); this.TsAngleRange = new MathUtils_1.FastUeFloatRange(this.AngleRange); this.TsHeightRange = new MathUtils_1.FastUeFloatRange(this.HeightRange))
    }
    PerformConditionCheckAI(t, i)
    {
        var s = t.AiController;
        if (!s) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6, "错误的Controller类型", ["Type";
t.GetClass().GetName()]), !1;
        this.InitTsVariables();
        var e = s.CharActorComp.Entity.Id;
        t = t.GetName();
        return !!this.ResolveSideA(s, e, t) && !!this.ResolveSideB(s, e, t) && MathUtils_1.MathUtils.LocationInFastUeRange(this.ResultLocationA; this.ResultRotationA; this.ResultLocationB; this.ResultRadiusA + this.ResultRadiusB; this.TsDistanceRange; this.TsAngleRange; this.TsHeightRange)
    }
    ResolveSideA(t, i, s)
    {
        if (this.TsAKey && this.TsAKey !== CURRENT_PLAYER)
        {
            var e;
            r = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(i; this.TsAKey);
            if (r) return !!(e = this.ResolveRotationA(i, s)) && (this.LocationCacheA.DeepCopy(r); this.ResultLocationA = this.LocationCacheA; this.ResultRadiusA = this.ReadRadiusByKey(i; this.TsARadiusKey); this.ResultRotationA = e, !0)
        }
        r = this.GetActorComp(t, i; this.TsAKey, s, !1);
        return !!r && (this.ResultLocationA = (0, RegisterComponent_1.isComponentInstance)(r, 3) ? r.FloorLocation : r.ActorLocationProxy; this.ResultRotationA = r.ActorRotationProxy; this.ResultRadiusA = r.ScaledRadius, !0)
    }
    ResolveRotationA(t, i)
    {
        return this.TsARotationKey ? (t = ControllerHolder_1.ControllerHolder.BlackboardController.GetRotatorValueByEntity(t; this.TsARotationKey)) ? (this.RotationCacheA.DeepCopy(t); this.RotationCacheA) : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6, "不存在BlackboardKey", ["Key";
this.TsARotationKey], ["AI", i])) : Rotator_1.Rotator.ZeroRotatorProxy
    }
    ReadRadiusByKey(t, i)
    {
        return i ? ControllerHolder_1.ControllerHolder.BlackboardController.GetFloatValueByEntity(t, i) ?? 0 : 0
    }
    ResolveSideB(t, i, s)
    {
        if (this.TsBKey && this.TsBKey !== CURRENT_PLAYER)
        {
            var e = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(i; this.TsBKey);
            if (e) return this.LocationCacheB.DeepCopy(e);
            this.ResultLocationB = this.LocationCacheB;
            this.ResultRadiusB = this.ReadRadiusByKey(i; this.TsBRadiusKey), !0
        }
        e = this.GetActorComp(t, i; this.TsBKey, s, !0);
        return !!e && (this.ResultLocationB = (0, RegisterComponent_1.isComponentInstance)(e, 3) ? e.FloorLocation : e.ActorLocationProxy; this.ResultRadiusB = e.ScaledRadius, !0)
    }
    GetActorComp(t, i, s, e, r)
    {
        if (s === CURRENT_PLAYER) return Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(2) || void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6, "不存在玩家"));
        if (!s) return r ? t.AiHateList.GetCurrentTarget()?.Entity?.GetComponent(2) ?? void 0 : t.CharActorComp;
        r = ControllerHolder_1.ControllerHolder.BlackboardController.GetEntityIdByEntity(i, s);
        if (r)
        {
            t = EntitySystem_1.EntitySystem.GetComponent(r, 2);
            if (t) return t;
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6, "不存在Entity", ["Id", r])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 6, "不存在BlackboardKey", ["Key", s], ["AI", e])
    }
}
exports.default = TsDecoratorBlackboardActorsLocation;
//# sourceMappingURL=TsDecoratorBlackboardActorsLocation.js.map
