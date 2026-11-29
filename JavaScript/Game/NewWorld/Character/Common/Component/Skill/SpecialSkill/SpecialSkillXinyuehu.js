"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialSkillXinyuehu = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Time_1 = require("../../../../../../../Core/Common/Time");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
CharacterUnifiedStateTypes_1 = require("../../Abilities/CharacterUnifiedStateTypes");
CodeFunctionAnimalFoxGetInputForwardAngle_1 = require("./CodeFunction/AnimalFox/CodeFunctionAnimalFoxGetInputForwardAngle");
SpecialSkillMorphBase_1 = require("./SpecialSkillMorphBase");
SPEED_REDUCE_ANGLE_THRESHOLD = 60;
SPEED_REDUCE_MIN_RATIO = .3;
SPEED_REDUCE_INTERP_SPEED = 5;
MORPH_RING_CUE_ID = 1311200001;
class SpecialSkillXinyuehu extends SpecialSkillMorphBase_1.SpecialSkillMorphBase
{
    constructor()
    {
        super(...arguments);
        this.Nce = void 0;
        this.E_E = !0;
        this.mBe = void 0;
        this.w7S = void 0;
        this.b7S = !1;
        this.PmS = 1;
        this.$aE = !1;
        this.P7S = void 0;
        this.DuS = void 0;
        this.V6M = t =>
        {
            2 === this.MorphComp?.GetMorphType() && this.ResetMorph()
        };
        this.D7S = (t, e) =>
        {
            e ? this.A7S() : this.U7S()
        };
        this.npS = () =>
        {
            this.spS()
        };
        this.AmS = () =>
        {
            this.spS()
        }
    }
    OnStart()
    {
        super.OnStart();
        var t = this.GetOwnerEntity();
        this.Nce = t.GetComponent(71);
        this.mBe = t.GetComponent(194);
        this.w7S = t.GetComponent(196);
        this.P7S = this.TagComp?.ListenForTagAddOrRemove(903316220; this.D7S);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle.FunctionName, new CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle(this));
        this.TagComp?.HasTag(903316220) && this.A7S();
        this.ActorComp?.IsRoleAndCtrlByMe && EventSystem_1.EventSystem.AddWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.V6M)
    }
    OnActivate()
    {
        super.OnActivate();
        this.b7S && this.spS()
    }
    OnEnable()
    {
        super.OnEnable();
        this.E_E = !0;
        this.b7S && this.spS()
    }
    OnDisable()
    {
        this.E_E = !1;
        this.b7S && this.Nce?.SetInputAngleRanges(void 0), super.OnDisable()
    }
    OnEnd()
    {
        this.E_E = !1;
        this.U7S();
        this.TagComp?.RemoveTagAddOrRemoveListener(903316220; this.D7S);
        this.P7S?.EndTask();
        this.P7S = void 0, EventSystem_1.EventSystem.HasWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.V6M) && EventSystem_1.EventSystem.RemoveWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.V6M), super.OnEnd()
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.b7S && this.UmS()
    }
    OnBeforeResetMorph()
    {
        var t;
        1 === this.MorphComp?.GetMorphType() && (t = this.CueComp?.GetCueByCueId(MORPH_RING_CUE_ID)) && (t.IsForceRecycle = !0)
    }
    get MorphBuffsConfigKey()
    {
        return "XinyuehuMorphBuffs"
    }
    get MorphCueIdConfigKey()
    {
        return "XinyuehuMorphCues"
    }
    get ResetMorphSkillsConfigKey()
    {
        return "XinyuehuResetMorphSkills"
    }
    get NotResetMorphSkillsConfigKey()
    {
        return "XinyuehuNotResetMorphSkills"
    }
    get ChangeRoleResetMorphTagsConfigKey()
    {
        return "XinyuehuChangeRoleResetMorphTags"
    }
    GetSubMeshConfigKey(t)
    {
        switch (t)
        {
            case 0:
                return "XinyuehuMorph0SubMeshList";
            case 1:
                return "XinyuehuMorph1SubMeshList";
            default:
                return ""
        }
    }
    A7S()
    {
        this.b7S || (this.b7S = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeWalkOrRun; this.AmS); this.x7S(); this.spS())
    }
    U7S()
    {
        this.b7S && (this.b7S = !1; this.Nce?.SetInputAngleRanges(void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeWalkOrRun; this.AmS); this.B7S(); this.TagComp?.RemoveTag(-1940792318); this.TagComp?.RemoveTag(1204758503); this.WaE())
    }
    UmS()
    {
        if (this.ActorComp?.MoveComp)
        {
            var e = this.Nce ? this.Nce.GetWorldMoveDirectionCache() : this.ActorComp.InputDirectProxy;
            if (e.IsNearlyZero() || this.w7S?.MainAnimInstance?.HasKuroRootMotionAnim()) this.WaE();
            else
            {
                var i = this.ActorComp.ActorForwardProxy;
                s = this.ActorComp.MoveComp.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                i = Math.abs(MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(i, e, s));
                let t = 0;
                (t = i <= SPEED_REDUCE_ANGLE_THRESHOLD ? 1 : (e = (i - SPEED_REDUCE_ANGLE_THRESHOLD) / (180 - SPEED_REDUCE_ANGLE_THRESHOLD), 1 - (1 - SPEED_REDUCE_MIN_RATIO) * MathUtils_1.MathUtils.Clamp(e, 0, 1))) < this.PmS ? this.PmS = t : this.PmS = MathUtils_1.MathUtils.InterpTo(this.PmS, t, Time_1.Time.DeltaTimeSeconds, SPEED_REDUCE_INTERP_SPEED), 1 <= this.PmS || void 0 === (s = this.xmS()) ? this.WaE() : (this.$aE = !0; this.ActorComp.MoveComp.SetOverrideMaxSpeed(s * this.PmS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetMaxSpeed]", ["BaseMaxSpeed", s], ["SpeedRatioByAngle";
this.PmS], ["angleDeg", i]))
            }
        }
    }
    WaE()
    {
        this.PmS = 1;
        var t = this.ActorComp?.MoveComp;
        t && this.$aE ? (this.$aE = !1, t.ResetOverrideMaxSpeed(), t.ResetMaxSpeed(this.mBe?.MoveState)) : this.$aE = !1
    }
    xmS()
    {
        var t = this.ActorComp?.MoveComp?.CurrentMovementSettings;
        if (t && this.mBe) switch (this.mBe.MoveState)
        {
            case CharacterUnifiedStateTypes_1.ECharMoveState.Walk:
                return t.WalkSpeed;
            case CharacterUnifiedStateTypes_1.ECharMoveState.Sprint:
                return t.SprintSpeed;
            default:
                return t.RunSpeed
        }
    }
    spS()
    {
        var t;
        this.b7S && ((t = !!this.mBe?.IsWalkMode) ? (this.TagComp?.RemoveTag(1204758503); this.TagComp?.HasTag(-1940792318) || this.TagComp?.AddTag(-1940792318)) : (this.TagComp?.RemoveTag(-1940792318); this.TagComp?.HasTag(1204758503) || this.TagComp?.AddTag(1204758503)); this.E_E) && this.Nce && this.ActorComp?.MoveComp && (!!this.TagComp?.HasTag(500869503) ? this.Nce.SetInputAngleRanges(void 0) : t ? this.Nce.SetInputAngleRanges([
        {
            PassRange: [0, 360],
            ClampRange: [285, 75]
        }]) : (this.ActorComp.MoveComp.ResetTurnRate(); this.Nce.SetInputAngleRanges([
        {
            PassRange: [210, 150],
            ClampRange: [285, 75]
        },
        {
            PassRange: [150, 210],
            ClampRange: [160, 200]
        }])))
    }
    x7S()
    {
        this.DuS = this.TagComp?.ListenForTagAddOrRemove(500869503; this.npS)
    }
    B7S()
    {
        this.TagComp?.RemoveTagAddOrRemoveListener(500869503; this.npS);
        this.DuS?.EndTask();
        this.DuS = void 0
    }
}
exports.SpecialSkillXinyuehu = SpecialSkillXinyuehu;
//# sourceMappingURL=SpecialSkillXinyuehu.js.map
