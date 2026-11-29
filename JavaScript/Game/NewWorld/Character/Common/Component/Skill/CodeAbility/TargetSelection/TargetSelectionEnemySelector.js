"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TargetSelectionEnemySelector = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Protocol_1 = require("../../../../../../../../Core/Define/Net/Protocol");
QueryTypeDefine_1 = require("../../../../../../../../Core/Define/QueryTypeDefine");
Vector2D_1 = require("../../../../../../../../Core/Utils/Math/Vector2D");
TraceElementCommon_1 = require("../../../../../../../../Core/Utils/TraceElementCommon");
Global_1 = require("../../../../../../../Global");
ModelManager_1 = require("../../../../../../../Manager/ModelManager");
LockOnUtils_1 = require("../../../LockOn/LockOnUtils");
PROFILE_KEY = "TargetSelectionEnemySelector_IsBlock";
class TargetSelectionEnemySelector
{
    constructor(e)
    {
        this.jma = new Vector2D_1.Vector2D;
        this.S$e = (0, puerts_1.$ref)(void 0);
        this.yFM = [];
        this.hoi = void 0;
        this.vJa = e
    }
    SelectBestEnemy(r)
    {
        var i = this.vJa.GetComponent(1)?.Owner;
        if (i?.IsValid())
        {
            let e = Number.MIN_VALUE;
            t = void 0;
            var o, s, n, a;
            l = i.D_K2_GetActorLocation();
            this.yFM.length = 0, ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(r.Distance, 511; this.yFM);
            for (const c of this.yFM) !LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(c, r.TargetRequiredTags, r.TargetIgnoredTags) || c.Entity === this.vJa || (s = c.Entity.GetComponent(0), !(o = c.Entity.GetComponent(1)?.Owner)?.IsValid()) || (s = s?.GetEntityType()) !== Protocol_1.Aki.Protocol.kks.Proto_Monster && s !== Protocol_1.Aki.Protocol.kks.Proto_Animal || (s = c.Entity.GetComponent(2)) && LockOnUtils_1.LockOnUtils.CheckFriendCamp(s.Actor.Camp) || (s = LockOnUtils_1.LockOnUtils.GetLockOnTargetLocation(o)) && (a = this.elt(s; this.jma); n = this.jma.Size(), !a || n > r.ScreenRadius || this.UEf(i, l, s, o) || (a = (1 - l.op_Subtraction(s).Size() / r.Distance) * r.DistanceWeight + (1 - n / r.ScreenRadius) * r.ScreenRadiusWeight) < e || (e = a; t = o));
            return t
        }
    }
    ValidateSelectedTarget(e, t, r, i)
    {
        var o, s;
        return t?.IsValid() ? LockOnUtils_1.LockOnUtils.IsValidLockOnTarget(r, e.TargetRequiredTags, e.TargetIgnoredTags) ? (r = r?.Entity?.GetComponent(2)) && LockOnUtils_1.LockOnUtils.CheckFriendCamp(r.Actor.Camp) ? "TargetCampChanged" : (r = this.vJa.GetComponent(1)?.Owner)?.IsValid() ? (o = LockOnUtils_1.LockOnUtils.GetLockOnTargetLocation(t)) ? (s = r.D_K2_GetActorLocation()).op_Subtraction(o).Size() > e.Distance ? "TargetOutOfDistance" : !this.elt(o; this.jma) || this.jma.Size() > e.ScreenRadius ? "TargetOutOfScreen" : this.UEf(r, s, o, t) ? "TargetBlocked" : (i.X = o.X; i.Y = o.Y, void(i.Z = o.Z)) : "TargetLocationInvalid" : "OwnerActorInvalid" : "TargetInvalidOrTagChanged" : "TargetActorInvalid"
    }
    Clear()
    {
        this.yFM.length = 0;
        this.hoi = void 0
    }
    elt(e, t)
    {
        return !!UE.GameplayStatics.D_ProjectWorldToScreen(Global_1.Global.CharacterController, e; this.S$e) && (e = (0, puerts_1.$unref)(this.S$e); t.Set(e.X, e.Y); e = ModelManager_1.ModelManager.BattleUiModel, t.MultiplyEqual(e.ScreenPositionScale).AdditionEqual(e.ScreenPositionOffset); t.Y = -t.Y, !0)
    }
    UEf(e, t, r, i)
    {
        e = this.Coi(e, t, r);
        return !!e?.bBlockingHit && (t = e.Actors.Get(0); r = ModelManager_1.ModelManager.CreatureModel.GetEntityActorByChildActor(t), i !== t) && i !== r
    }
    Coi(e, t, r)
    {
        if (this.hoi || (this.hoi = UE.NewObject(UE.TraceLineElement.StaticClass()); this.hoi.bIsSingle = !0; this.hoi.bIgnoreSelf = !0; this.hoi.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.IkGround)); this.hoi.WorldContextObject = e, TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.hoi, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.hoi, r), TraceElementCommon_1.TraceElementCommon.LineTrace(this.hoi, PROFILE_KEY)) return this.hoi.HitResult
    }
}
exports.TargetSelectionEnemySelector = TargetSelectionEnemySelector;
//# sourceMappingURL=TargetSelectionEnemySelector.js.map
