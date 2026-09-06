"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
SELF_MASK = 1;
ALLY_MASK = 2;
ENEMY_MASK = 4;
NEUTRAL_MASK = 8;
class TsTaskCheckTarget extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.CheckSight = !1;
        this.CheckDistance = 0;
        this.CheckAngle = 0;
        this.CheckHeight = 0;
        this.NeedCheckAutonomous = !1;
        this.CheckCampRelevance = 0;
        this.CheckCamp = 0;
        this.SelectTargetPriority = 2;
        this.CheckTags = void 0;
        this.KeepTarget = !1;
        this.IsInitTsVariables = !1;
        this.TsCheckSight = !1;
        this.TsNeedCheckAutonomous = !1;
        this.TsCheckCampRelevance = 0;
        this.TsCheckCamp = 0;
        this.TsSelectTargetPriority = 2;
        this.TsKeepTarget = !1;
        this.DistanceRange = void 0;
        this.AngleRange = void 0;
        this.HeightRange = void 0;
        this.CheckTagsCopy = void 0;
        this.NeedOneTag = !1
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsCheckSight = !1;
        this.TsNeedCheckAutonomous = !1;
        this.TsCheckCampRelevance = 0;
        this.TsCheckCamp = 0;
        this.TsSelectTargetPriority = 2;
        this.TsKeepTarget = !1;
        this.DistanceRange = void 0;
        this.AngleRange = void 0;
        this.HeightRange = void 0;
        this.CheckTagsCopy = void 0;
        this.NeedOneTag = !1
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsCheckSight = this.CheckSight; this.TsNeedCheckAutonomous = this.NeedCheckAutonomous; this.TsCheckCampRelevance = this.CheckCampRelevance; this.TsCheckCamp = this.CheckCamp; this.TsSelectTargetPriority = this.SelectTargetPriority; this.TsKeepTarget = this.KeepTarget)
    }
    static SwapAndClearTmpTargets()
    {
        var s = TsTaskCheckTarget.TmpTargets;
        TsTaskCheckTarget.TmpTargets = TsTaskCheckTarget.TmpTargets2;
        TsTaskCheckTarget.TmpTargets2 = s, TsTaskCheckTarget.TmpTargets.clear()
    }
    ReceiveExecuteAI(s, t)
    {
        this.InitTsVariables();
        this.DistanceRange || (this.DistanceRange = [-MathUtils_1.MathUtils.LargeNumber;
this.CheckDistance]; this.AngleRange = [-this.CheckAngle;
this.CheckAngle]; this.HeightRange = [-this.CheckHeight;
this.CheckHeight])
    }
    ReceiveTickAI(s, t, e)
    {
        var r = s.AiController;
        if (r)
        {
            var i = r.CharActorComp;
            h = ControllerHolder_1.ControllerHolder.BlackboardController.GetEntityIdByEntity(i.Entity.Id, "Target");
            if (ControllerHolder_1.ControllerHolder.BlackboardController.RemoveValueByEntity(i.Entity.Id, "TargetArray"), ControllerHolder_1.ControllerHolder.BlackboardController.RemoveValueByEntity(i.Entity.Id, "Target"), TsTaskCheckTarget.TmpTargets ? (TsTaskCheckTarget.TmpTargets.clear(), TsTaskCheckTarget.TmpTargets2.clear()) : (TsTaskCheckTarget.TmpTargets = new Set; TsTaskCheckTarget.TmpTargets2 = new Set); this.RelevanceAndCamp(r, i); 0 === TsTaskCheckTarget.TmpTargets.size) this.FinishExecute(!1);
            else if (this.Tags(); 0 === TsTaskCheckTarget.TmpTargets.size) this.FinishExecute(!1);
            else
            {
                if (this.TsCheckSight)
                {
                    TsTaskCheckTarget.SwapAndClearTmpTargets();
                    for (const o of TsTaskCheckTarget.TmpTargets2) MathUtils_1.MathUtils.LocationInRangeArray(i.FloorLocation, i.ActorRotationProxy, o.FloorLocation, i.ScaledRadius + o.ScaledRadius; this.DistanceRange; this.AngleRange; this.HeightRange) && TsTaskCheckTarget.TmpTargets.add(o)
                }
                var a = new Array;
                T = new Array;
                for (const k of TsTaskCheckTarget.TmpTargets) this.TsNeedCheckAutonomous && !k.IsAutonomousProxy || (a.push(k.Entity.Id), T.push(k));
                if (0 === a.length) this.FinishExecute(!1);
                else
                {
                    ControllerHolder_1.ControllerHolder.BlackboardController.SetIntValuesByEntity(i.Entity.Id, "TargetArray", a);
                    let s = h;
                    this.TsKeepTarget && s && a.includes(s) || (s = this.SelectTarget(i, T)), ControllerHolder_1.ControllerHolder.BlackboardController.SetEntityIdByEntity(i.Entity.Id, "Target", s);
                    this.FinishExecute(!0)
                }
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type";
s.GetClass().GetName()]);
        this.FinishExecute(!1)
    }
    SelectTarget(e, s)
    {
        if (2 === this.TsSelectTargetPriority) return MathUtils_1.MathUtils.GetRandomItem(s).Entity.Id;
        if (s.sort((s, t) => Vector_1.Vector.DistSquared(e.FloorLocation, s.FloorLocation) - Vector_1.Vector.DistSquared(e.FloorLocation, t.FloorLocation)); 0 === this.TsSelectTargetPriority)
            for (const t of s)
                if (t.IsAutonomousProxy) return t.Entity.Id;
        return s[0].Entity.Id
    }
    RelevanceAndCamp(s, t)
    {
        if (0 < (this.TsCheckCampRelevance & SELF_MASK) && TsTaskCheckTarget.TmpTargets.add(t), 0 < (this.TsCheckCampRelevance & ALLY_MASK))
        {
            var e;
            r = s.CharAiDesignComp.Entity.Id;
            for (const a of s.AiPerception.Allies) a !== r && (e = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(a)) && TsTaskCheckTarget.TmpTargets.add(e)
        }
        if (0 < (this.TsCheckCampRelevance & ENEMY_MASK))
            for (const T of s.AiPerception.AllEnemies)
            {
                var i = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(T);
                i && TsTaskCheckTarget.TmpTargets.add(i)
            }
        if (0 < (this.TsCheckCampRelevance & NEUTRAL_MASK))
            for (const o of s.AiPerception.Neutrals)
            {
                var h = ControllerHolder_1.ControllerHolder.CharacterController.GetCharacterActorComponentById(o);
                h && TsTaskCheckTarget.TmpTargets.add(h)
            }
        if (13 !== this.TsCheckCamp)
        {
            TsTaskCheckTarget.SwapAndClearTmpTargets();
            for (const k of TsTaskCheckTarget.TmpTargets2) k.Actor.Camp === this.TsCheckCamp && TsTaskCheckTarget.TmpTargets.add(k)
        }
    }
    Tags()
    {
        if (!this.CheckTagsCopy)
        {
            this.NeedOneTag = !1;
            this.CheckTagsCopy = new Array;
            for (let s = this.CheckTags.Num() - 1; 0 <= s;
                --s)
            {
                var t = this.CheckTags.GetKey(s);
                e = this.CheckTags.Get(t);
                this.CheckTagsCopy.push([t, e]), e && (this.NeedOneTag = !0)
            }
        }
        if (this.CheckTagsCopy.length)
        {
            TsTaskCheckTarget.SwapAndClearTmpTargets();
            for (const a of TsTaskCheckTarget.TmpTargets2)
            {
                var r = a.Entity.GetComponent(225);
                if (r?.Valid)
                {
                    let s = !0;
                    for (var [i, h] of this.CheckTagsCopy)
                        if (r.HasTag(i?.TagId) !== h)
                        {
                            s = !1;
                            break
                        } s && TsTaskCheckTarget.TmpTargets.add(a)
                }
                else this.NeedOneTag || TsTaskCheckTarget.TmpTargets.add(a)
            }
        }
    }
}
exports.default = TsTaskCheckTarget;
//# sourceMappingURL=TsTaskCheckTarget.js.map
