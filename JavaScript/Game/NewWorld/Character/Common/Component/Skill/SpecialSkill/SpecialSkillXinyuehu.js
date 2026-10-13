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
        this.TwM = !0;
        this.mBe = void 0;
        this.UMS = void 0;
        this.xMS = !1;
        this.StS = 1;
        this.mTM = !1;
        this.BMS = void 0;
        this.VJy = void 0;
        this.TcM = t =>
        {
            2 === this.MorphComp?.GetMorphType() && this.ResetMorph()
        };
        this.kMS = (t, e) =>
        {
            e ? this.GMS() : this.OMS()
        };
        this.koS = () =>
        {
            this.GoS()
        };
        this.EtS = () =>
        {
            this.GoS()
        }
    }
    OnStart()
    {
        super.OnStart();
        var t = this.GetOwnerEntity();
        this.Nce = t.GetComponent(70);
        this.mBe = t.GetComponent(193);
        this.UMS = t.GetComponent(195);
        t.GetComponent(17)?.SetFixGetAnimInstance(!0);
        this.BMS = this.TagComp?.ListenForTagAddOrRemove(903316220; this.kMS);
        this.RegisterCodeFunction(CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle.FunctionName, new CodeFunctionAnimalFoxGetInputForwardAngle_1.CodeFunctionAnimalFoxGetInputForwardAngle(this));
        this.TagComp?.HasTag(903316220) && this.GMS();
        this.ActorComp?.IsRoleAndCtrlByMe && EventSystem_1.EventSystem.AddWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.TcM)
    }
    OnActivate()
    {
        super.OnActivate();
        this.xMS && this.GoS()
    }
    OnEnable()
    {
        super.OnEnable();
        this.TwM = !0;
        this.xMS && this.GoS()
    }
    OnDisable()
    {
        this.TwM = !1;
        this.xMS && this.Nce?.SetInputAngleRanges(void 0), super.OnDisable()
    }
    OnEnd()
    {
        this.TwM = !1;
        this.OMS();
        this.TagComp?.RemoveTagAddOrRemoveListener(903316220; this.kMS);
        this.BMS?.EndTask();
        this.BMS = void 0, EventSystem_1.EventSystem.HasWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.TcM) && EventSystem_1.EventSystem.RemoveWithTarget(this.SpecialSkillComponent.Entity, EventDefine_1.EEventName.OnBeforeBeCaughtWithTarget; this.TcM), super.OnEnd()
    }
    OnTick(t)
    {
        super.OnTick(t);
        this.xMS && this.ItS()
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
    GMS()
    {
        this.xMS || (this.xMS = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeWalkOrRun; this.EtS); this.qMS(); this.GoS())
    }
    OMS()
    {
        this.xMS && (this.xMS = !1; this.Nce?.SetInputAngleRanges(void 0), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeWalkOrRun; this.EtS); this.FMS(); this.TagComp?.RemoveTag(-1940792318); this.TagComp?.RemoveTag(1204758503); this.gTM())
    }
    ItS()
    {
        if (this.ActorComp?.MoveComp)
        {
            var e = this.Nce ? this.Nce.GetWorldMoveDirectionCache() : this.ActorComp.InputDirectProxy;
            if (e.IsNearlyZero() || this.UMS?.MainAnimInstance?.HasKuroRootMotionAnim()) this.gTM();
            else
            {
                var i = this.ActorComp.ActorForwardProxy;
                s = this.ActorComp.MoveComp.GravityUp ?? Vector_1.Vector.UpVectorProxy;
                i = Math.abs(MathUtils_1.MathUtils.SignedAngleOnPlaneDeg(i, e, s));
                let t = 0;
                (t = i <= SPEED_REDUCE_ANGLE_THRESHOLD ? 1 : (e = (i - SPEED_REDUCE_ANGLE_THRESHOLD) / (180 - SPEED_REDUCE_ANGLE_THRESHOLD), 1 - (1 - SPEED_REDUCE_MIN_RATIO) * MathUtils_1.MathUtils.Clamp(e, 0, 1))) < this.StS ? this.StS = t : this.StS = MathUtils_1.MathUtils.InterpTo(this.StS, t, Time_1.Time.DeltaTimeSeconds, SPEED_REDUCE_INTERP_SPEED), 1 <= this.StS || void 0 === (s = this.TtS()) ? this.gTM() : (this.mTM = !0; this.ActorComp.MoveComp.SetOverrideMaxSpeed(s * this.StS), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 43, "[FoxSetMaxSpeed]", ["BaseMaxSpeed", s], ["SpeedRatioByAngle";
this.StS], ["angleDeg", i]))
            }
        }
    }
    gTM()
    {
        this.StS = 1;
        var t = this.ActorComp?.MoveComp;
        t && this.mTM ? (this.mTM = !1, t.ResetOverrideMaxSpeed(), t.ResetMaxSpeed(this.mBe?.MoveState)) : this.mTM = !1
    }
    TtS()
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
    GoS()
    {
        var t;
        this.xMS && ((t = !!this.mBe?.IsWalkMode) ? (this.TagComp?.RemoveTag(1204758503); this.TagComp?.HasTag(-1940792318) || this.TagComp?.AddTag(-1940792318)) : (this.TagComp?.RemoveTag(-1940792318); this.TagComp?.HasTag(1204758503) || this.TagComp?.AddTag(1204758503)); this.TwM) && this.Nce && this.ActorComp?.MoveComp && (!!this.TagComp?.HasTag(500869503) ? this.Nce.SetInputAngleRanges(void 0) : t ? this.Nce.SetInputAngleRanges([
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
    qMS()
    {
        this.VJy = this.TagComp?.ListenForTagAddOrRemove(500869503; this.koS)
    }
    FMS()
    {
        this.TagComp?.RemoveTagAddOrRemoveListener(500869503; this.koS);
        this.VJy?.EndTask();
        this.VJy = void 0
    }
}
exports.SpecialSkillXinyuehu = SpecialSkillXinyuehu;
//# sourceMappingURL=SpecialSkillXinyuehu.js.map
