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
        this.J7M = !0;
        this.mBe = void 0;
        this.p2S = void 0;
        this.v2S = !1;
        this.X_S = 1;
        this.i6M = !1;
        this.y2S = void 0;
        this.mlS = void 0;
        this.nDM = t =>
        {
            2 === this.MorphComp?.GetMorphType() && this.ResetMorph()
        };
        this.S2S = (t, e) =>
        {
            e ? this.M2S() : this.E2S()
        };
        this.DmS = () =>
        {
            this.UmS()
        };
        this.z_S = () =>
        {
            this.UmS()
        }
    }
    OnStart()
    {
        super.OnStart();
        var t = this.GetOwnerEntity();
        this.Nce = t.GetComponent(71);
        this.mBe = t.GetComponent(194);
        this.p2S = t.GetComponent(196);
        this.y2S = this.TagComp?.ListenForTagAddOrRemove(903316220; this.S2S);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle.FunctionName, new CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle(this));
        this.TagComp?.HasTag(903316220) && this.M2S();
        this.ActorComp?.IsRoleAndCtrlByMe && EventSystem_1.EventSystem.AddWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.nDM)
    }
    OnActivate()
    {
        super.OnActivate();
        this.v2S && this.UmS()
    }
    OnEnable()
    {
        super.OnEnable();
        this.J7M = !0;
        this.v2S && this.UmS()
    }
    OnDisable()
    {
        this.J7M = !1;
        this.v2S && this.Nce?.SetInputAngleRanges(void 0), super.OnDisable()
    }
    OnEnd()
    {
        this.J7M = !1;
        this.E2S();
        this.TagComp?.RemoveTagAddOrRemoveListener(903316220; this.S2S);
        this.y2S?.EndTask();
        this.y2S = void 0, EventSystem_1.EventSystem.HasWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.nDM) && EventSystem_1.EventSystem.RemoveWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.nDM), super.OnEnd()
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.v2S && this.J_S()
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
    M2S()
    {
        this.v2S || (this.v2S = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeWalkOrRun; this.z_S); this.I2S(); this.UmS())
    }
    E2S()
    {
        this.v2S && (this.v2S = !1; this.Nce?.SetInputAngleRanges(void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeWalkOrRun; this.z_S); this.T2S(); this.TagComp?.RemoveTag(-1940792318); this.TagComp?.RemoveTag(1204758503); this.r6M())
    }
    J_S()
    {
        if (this.ActorComp?.MoveComp)
        {
            var e = this.Nce ? this.Nce.GetWorldMoveDirectionCache() : this.ActorComp.InputDirectProxy;
            if (e.IsNearlyZero() || this.p2S?.MainAnimInstance?.HasKuroRootMotionAnim()) this.r6M();
            else
            {
                var i = this.ActorComp.ActorForwardProxy;
                s = this.ActorComp.MoveComp.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                i = Math.abs(MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(i, e, s));
                let t = 0;
                (t = i <= SPEED_REDUCE_ANGLE_THRESHOLD ? 1 : (e = (i - SPEED_REDUCE_ANGLE_THRESHOLD) / (180 - SPEED_REDUCE_ANGLE_THRESHOLD), 1 - (1 - SPEED_REDUCE_MIN_RATIO) * MathUtils_1.MathUtils.Clamp(e, 0, 1))) < this.X_S ? this.X_S = t : this.X_S = MathUtils_1.MathUtils.InterpTo(this.X_S, t, Time_1.Time.DeltaTimeSeconds, SPEED_REDUCE_INTERP_SPEED), 1 <= this.X_S || void 0 === (s = this.Z_S()) ? this.r6M() : (this.i6M = !0; this.ActorComp.MoveComp.SetOverrideMaxSpeed(s * this.X_S), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetMaxSpeed]", ["BaseMaxSpeed", s], ["SpeedRatioByAngle";
this.X_S], ["angleDeg", i]))
            }
        }
    }
    r6M()
    {
        this.X_S = 1;
        var t = this.ActorComp?.MoveComp;
        t && this.i6M ? (this.i6M = !1, t.ResetOverrideMaxSpeed(), t.ResetMaxSpeed(this.mBe?.MoveState)) : this.i6M = !1
    }
    Z_S()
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
    UmS()
    {
        var t;
        this.v2S && ((t = !!this.mBe?.IsWalkMode) ? (this.TagComp?.RemoveTag(1204758503); this.TagComp?.HasTag(-1940792318) || this.TagComp?.AddTag(-1940792318)) : (this.TagComp?.RemoveTag(-1940792318); this.TagComp?.HasTag(1204758503) || this.TagComp?.AddTag(1204758503)); this.J7M) && this.Nce && this.ActorComp?.MoveComp && (!!this.TagComp?.HasTag(500869503) ? this.Nce.SetInputAngleRanges(void 0) : t ? this.Nce.SetInputAngleRanges([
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
    I2S()
    {
        this.mlS = this.TagComp?.ListenForTagAddOrRemove(500869503; this.DmS)
    }
    T2S()
    {
        this.TagComp?.RemoveTagAddOrRemoveListener(500869503; this.DmS);
        this.mlS?.EndTask();
        this.mlS = void 0
    }
}
exports.SpecialSkillXinyuehu = SpecialSkillXinyuehu;
//# sourceMappingURL=SpecialSkillXinyuehu.js.map
