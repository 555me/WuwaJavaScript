"use strict";
var Fsm;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.Fsm = void 0,
    function (s)
    {
        s.Task = class t
        {
            constructor()
            {
                this.Type = 0;
                this.CanBeInterrupt = !1;
                this.Name = void 0
            }
        };
        s.TaskSkill = class c
        {
            constructor()
            {
                this.SkillId = 0;
                this.ConfigReplaceTagId = 0;
                this.ConfigReplaceTagName = ""
            }
        };
        s.TaskSkillByName = class i
        {
            constructor()
            {
                this.SkillName = "";
                this.ConfigReplaceTagId = 0;
                this.ConfigReplaceTagName = ""
            }
        };
        s.TaskRandomMontage = class h
        {
            constructor()
            {
                this.MontageNames = void 0;
                this.HideOnLoading = !1;
                this.BlendInTime = 0;
                this.RandomByClient = !1
            }
        };
        s.TaskLeaveFight = class o
        {
            constructor()
            {
                this.BlinkTime = 0;
                this.MaxStopTime = 0;
                this.UsePatrolPointPriority = !1
            }
        };
        s.TaskMontage = class r
        {
            constructor()
            {
                this.MontageName = "";
                this.HideOnLoading = !1;
                this.BlendInTime = 0;
                this.ForcePush2Server = !1;
                this.ConfigReplaceTagId = 0;
                this.ConfigReplaceTagName = ""
            }
        };
        s.TaskMoveToTarget = class a
        {
            constructor()
            {
                this.TargetType = 0;
                this.MoveState = 0;
                this.EndDistance = 0;
                this.TurnSpeed = 0;
                this.WalkOff = !1
            }
        };
        s.TaskPatrol = class l
        {
            constructor()
            {
                this.MoveState = 0;
                this.OpenDebugMode = !1;
                this.SplineIndex = -1
            }
        };
        s.TaskBeHitMontage = class u
        {
            constructor()
            {
                this.DefaultMontageName = "";
                this.MontageMap = [];
                this.BlendInTime = 0
            }
        };
        s.TaskGroupPatrol = class n
        {};
        s.TaskGroupPerform = class v
        {};
        s.Action = class d
        {
            constructor()
            {
                this.Type = 0;
                this.Name = void 0
            }
        };
        s.ActionAddBuff = class e
        {
            constructor()
            {
                this.BuffId = 0
            }
        };
        s.ActionRemoveBuff = class p
        {
            constructor()
            {
                this.BuffId = 0
            }
        };
        s.ActionCastSkill = class x
        {
            constructor()
            {
                this.SkillId = 0
            }
        };
        s.ActionCancelSkill = class m
        {
            constructor()
            {
                this.SkillId = 0
            }
        };
        s.ActionResetStatus = class F
        {};
        s.ActionEnterFight = class _
        {};
        s.ActionCastSkillByName = class b
        {
            constructor()
            {
                this.SkillName = ""
            }
        };
        s.ActionCancelSkillByName = class f
        {
            constructor()
            {
                this.SkillName = ""
            }
        };
        s.ActionInstChangeStateTag = class j
        {
            constructor()
            {
                this.TagId = 0
            }
        };
        s.ActionResetPart = class M
        {
            constructor()
            {
                this.PartName = "";
                this.ResetActivate = !1;
                this.ResetLife = !1
            }
        };
        s.ActionActivatePart = class O
        {
            constructor()
            {
                this.PartName = "";
                this.Activate = !1
            }
        };
        s.ActionActivateSkillGroup = class g
        {
            constructor()
            {
                this.ConfigId = 0;
                this.Activate = !1
            }
        };
        s.ActionDispatchEvent = class k
        {
            constructor()
            {
                this.Event = ""
            }
        };
        s.ActionCue = class q
        {
            constructor()
            {
                this.CueIds = void 0;
                this.ConfigReplaceTagId = 0;
                this.ConfigReplaceTagName = ""
            }
        };
        s.ActionStopMontage = class w
        {
            constructor()
            {
                this.BlendOutTime = 0
            }
        };
        s.ActionExitHit = class y
        {};
        s.ActionSendGameplayEvent = class z
        {
            constructor()
            {
                this.TagId = 0
            }
        };
        s.ActionSetRageFullAttribute = class A
        {};
        s.ActionAddTagCount = class B
        {
            constructor()
            {
                this.TagId = 0;
                this.Count = 0
            }
        };
        s.ActionRemoveTagCount = class C
        {
            constructor()
            {
                this.TagId = 0;
                this.Count = 0
            }
        };
        s.ActionDispatchGameEvent = class D
        {};
        s.ActionCameraLockOn = class E
        {
            constructor()
            {
                this.Enable = !1
            }
        };
        s.State = class G
        {
            constructor()
            {
                this.Type = 0;
                this.Name = void 0
            }
        };
        s.BindBuff = class H
        {
            constructor()
            {
                this.BuffId = 0
            }
        };
        s.BindSkill = class I
        {
            constructor()
            {
                this.SkillId = 0
            }
        };
        s.BindTag = class J
        {
            constructor()
            {
                this.TagId = 0
            }
        };
        s.BindSkillByName = class K
        {
            constructor()
            {
                this.SkillName = ""
            }
        };
        s.BindSkillCounter = class L
        {
            constructor()
            {
                this.SkillIds = void 0;
                this.BlackboardKey = "";
                this.AddValueMin = 0;
                this.AddValueMax = 0;
                this.Reset = !1
            }
        };
        s.BindDelaySuicide = class N
        {
            constructor()
            {
                this.SuicideDelay = 0;
                this.DestroyDelay = 0
            }
        };
        s.BindActivateSkillGroup = class P
        {
            constructor()
            {
                this.ConfigId = 0
            }
        };
        s.BindAiHateConfig = class Q
        {
            constructor()
            {
                this.ConfigId = 0
            }
        };
        s.BindAiSenseEnable = class R
        {
            constructor()
            {
                this.ConfigId = 0
            }
        };
        s.BindCue = class S
        {
            constructor()
            {
                this.CueIds = void 0;
                this.HideOnLoading = !1;
                this.ConfigReplaceTagId = 0;
                this.ConfigReplaceTagName = ""
            }
        };
        s.BindDisableActor = class T
        {};
        s.BindLeaveFight = class U
        {
            constructor()
            {
                this.RandomRadius = 0;
                this.MinWanderDistance = 0;
                this.MaxNavigationMillisecond = 0;
                this.MoveStateForWanderOrReset = !1;
                this.MaxStopTime = 0;
                this.BlinkTime = 0;
                this.UsePatrolPointPriority = !1
            }
        };
        s.BindMontage = class V
        {
            constructor()
            {
                this.MontageName = "";
                this.HideOnLoading = !1
            }
        };
        s.BindBoneVisible = class W
        {
            constructor()
            {
                this.BoneName = "";
                this.Visible = !1
            }
        };
        s.BindMeshVisible = class X
        {
            constructor()
            {
                this.Tag = "";
                this.Visible = !1;
                this.PropagateToChildren = !1
            }
        };
        s.BindBoneCollision = class Y
        {
            constructor()
            {
                this.BoneName = "";
                this.IsBlockPawn = !1;
                this.IsBulletDetect = !1;
                this.IsBlockCamera = !1;
                this.IsBlockPawnOnExit = !1;
                this.IsBulletDetectOnExit = !1;
                this.IsBlockCameraOnExit = !1;
                this.IsActiveOcclusionDither = !1;
                this.IsActiveOcclusionDitherOnExit = !1
            }
        };
        s.BindPartPanelVisible = class Z
        {
            constructor()
            {
                this.PartName = "";
                this.Visible = !1
            }
        };
        s.BindDeathMontage = class $
        {
            constructor()
            {
                this.DeathType = 0;
                this.MontageName = ""
            }
        };
        s.BindDeathMontageByTag = class ss
        {
            constructor()
            {
                this.MontageTagIds = void 0;
                this.MontageTagNames = void 0;
                this.TagMontageNames = void 0
            }
        };
        s.BindPalsy = class ts
        {
            constructor()
            {
                this.CounterAttackEffect = "";
                this.CounterAttackCamera = ""
            }
        };
        s.BindCollisionChannel = class cs
        {
            constructor()
            {
                this.IgnoreChannels = void 0
            }
        };
        s.BindDisableCollision = class is
        {};
        s.Condition = class hs
        {
            constructor()
            {
                this.Type = 0;
                this.Reverse = !1;
                this.Index = 0;
                this.Name = void 0
            }
        };
        s.CondAnd = class os
        {
            constructor()
            {
                this.Conditions = void 0
            }
        };
        s.CondOr = class rs
        {
            constructor()
            {
                this.Conditions = void 0
            }
        };
        s.CondTrue = class as
        {};
        s.CondHpLessThan = class ls
        {
            constructor()
            {
                this.HpRatio = 0
            }
        };
        s.CondSkillEnd = class us
        {};
        s.CondTag = class ns
        {
            constructor()
            {
                this.TagId = 0;
                this.TagName = ""
            }
        };
        s.CondBBValueCompare = class vs
        {
            constructor()
            {
                this.Key1 = 0;
                this.Key2 = 0;
                this.Compare = 0
            }
        };
        s.CondAttrCompare = class ds
        {
            constructor()
            {
                this.Attr1 = 0;
                this.Attr2 = 0;
                this.Compare = 0
            }
        };
        s.CondAttribute = class es
        {
            constructor()
            {
                this.AttributeId = 0;
                this.Min = 0;
                this.Max = 0
            }
        };
        s.CondAttributeRate = class ps
        {
            constructor()
            {
                this.AttributeId = 0;
                this.Denominator = 0;
                this.Min = 0;
                this.Max = 0
            }
        };
        s.CondCheckState = class xs
        {
            constructor()
            {
                this.TargetState = 0
            }
        };
        s.CondHate = class ms
        {};
        s.CondTimer = class Fs
        {
            constructor()
            {
                this.MinTime = 0;
                this.MaxTime = 0
            }
        };
        s.CondWaitClient = class _s
        {};
        s.CondCheckStateByName = class bs
        {
            constructor()
            {
                this.TargetStateName = ""
            }
        };
        s.CondInstStateChange = class fs
        {
            constructor()
            {
                this.TagId = 0
            }
        };
        s.CondBuffStack = class js
        {
            constructor()
            {
                this.BuffId = 0;
                this.MinStack = 0;
                this.MaxStack = 0
            }
        };
        s.CondPartLife = class Ms
        {
            constructor()
            {
                this.PartName = "";
                this.CheckRate = !1;
                this.Min = 0;
                this.Max = 0
            }
        };
        s.CondCheckPartActivated = class Os
        {
            constructor()
            {
                this.PartName = ""
            }
        };
        s.CondListenEvent = class gs
        {
            constructor()
            {
                this.Event = ""
            }
        };
        s.CondCheckPositionState = class ks
        {
            constructor()
            {
                this.PositionState = 0
            }
        };
        s.CondTaskFinish = class qs
        {};
        s.CondMontageTimeRemaining = class ws
        {
            constructor()
            {
                this.Time = 0
            }
        };
        s.CondListenBeHit = class ys
        {
            constructor()
            {
                this.NoHitAnimation = !1;
                this.SoftKnock = !1;
                this.HeavyKnock = !1;
                this.KnockUp = !1;
                this.KnockDown = !1;
                this.Parry = !1;
                this.BreakWeakness = !1;
                this.VisionCounterAttackId = 0
            }
        };
        s.CondHasMoveInput = class zs
        {};
        s.CondCheckGroupPatrol = class As
        {};
        s.CondCheckGroupPerform = class Bs
        {};
        s.CondMontageTimeElapsing = class Cs
        {
            constructor()
            {
                this.Time = 0
            }
        };
        s.CondCheckLastState = class Ds
        {
            constructor()
            {
                this.TargetStateName = ""
            }
        };
        s.CondCheckDissolveCombine = class Es
        {};
        s.Transition = class Gs
        {
            constructor()
            {
                this.From = 0;
                this.To = 0;
                this.TransitionPredictionType = void 0;
                this.Weight = 0;
                this.Conditions = void 0
            }
        };
        s.Node = class Hs
        {
            constructor()
            {
                this.Uuid = 0;
                this.ReferenceUuid = void 0;
                this.OverrideCommonUuid = void 0;
                this.IsAnimStateMachine = !1;
                this.IsConduitNode = !1;
                this.IsAnyState = !1;
                this.Name = "";
                this.TakeControlType = 0;
                this.TransitionRule = 0
            }
        };
        s.StateMachineGroup = class Is
        {
            constructor()
            {
                this.Version = void 0;
                this.StateMachines = void 0;
                this.Nodes = void 0
            }
        }
    }(Fsm = exports.Fsm || (exports.Fsm = {}));
//# sourceMappingURL=CombatStateMachineDefine.js.map
