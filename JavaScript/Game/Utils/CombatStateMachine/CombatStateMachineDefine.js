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

                this.SkillId = 0
            }
        };
        s.TaskSkillByName = class i
        {

            constructor()
            {

                this.SkillName = ""
            }
        };
        s.TaskRandomMontage = class o
        {

            constructor()
            {

                this.MontageNames = void 0;
                this.HideOnLoading = !1;
                this.BlendInTime = 0;
                this.RandomByClient = !1
            }
        };
        s.TaskLeaveFight = class h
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
                this.ForcePush2Server = !1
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
                this.OpenDebugMode = !1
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
        s.Action = class v
        {

            constructor()
            {

                this.Type = 0;
                this.Name = void 0
            }
        };
        s.ActionAddBuff = class d
        {

            constructor()
            {

                this.BuffId = 0
            }
        };
        s.ActionRemoveBuff = class e
        {

            constructor()
            {

                this.BuffId = 0
            }
        };
        s.ActionCastSkill = class p
        {

            constructor()
            {

                this.SkillId = 0
            }
        };
        s.ActionCancelSkill = class x
        {

            constructor()
            {

                this.SkillId = 0
            }
        };
        s.ActionResetStatus = class m
        {};
        s.ActionEnterFight = class F
        {};
        s.ActionCastSkillByName = class _
        {

            constructor()
            {

                this.SkillName = ""
            }
        };
        s.ActionCancelSkillByName = class b
        {

            constructor()
            {

                this.SkillName = ""
            }
        };
        s.ActionInstChangeStateTag = class f
        {

            constructor()
            {

                this.TagId = 0
            }
        };
        s.ActionResetPart = class j
        {

            constructor()
            {

                this.PartName = "";
                this.ResetActivate = !1;
                this.ResetLife = !1
            }
        };
        s.ActionActivatePart = class M
        {

            constructor()
            {

                this.PartName = "";
                this.Activate = !1
            }
        };
        s.ActionActivateSkillGroup = class O
        {

            constructor()
            {

                this.ConfigId = 0;
                this.Activate = !1
            }
        };
        s.ActionDispatchEvent = class g
        {

            constructor()
            {

                this.Event = ""
            }
        };
        s.ActionCue = class k
        {

            constructor()
            {

                this.CueIds = void 0
            }
        };
        s.ActionStopMontage = class q
        {

            constructor()
            {

                this.BlendOutTime = 0
            }
        };
        s.ActionExitHit = class w
        {};
        s.ActionSendGameplayEvent = class y
        {

            constructor()
            {

                this.TagId = 0
            }
        };
        s.ActionSetRageFullAttribute = class z
        {};
        s.ActionAddTagCount = class A
        {

            constructor()
            {

                this.TagId = 0;
                this.Count = 0
            }
        };
        s.ActionRemoveTagCount = class B
        {

            constructor()
            {

                this.TagId = 0;
                this.Count = 0
            }
        };
        s.ActionDispatchGameEvent = class C
        {};
        s.State = class D
        {

            constructor()
            {

                this.Type = 0;
                this.Name = void 0
            }
        };
        s.BindBuff = class E
        {

            constructor()
            {

                this.BuffId = 0
            }
        };
        s.BindSkill = class G
        {

            constructor()
            {

                this.SkillId = 0
            }
        };
        s.BindTag = class H
        {

            constructor()
            {

                this.TagId = 0
            }
        };
        s.BindSkillByName = class I
        {

            constructor()
            {

                this.SkillName = ""
            }
        };
        s.BindSkillCounter = class J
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
        s.BindDelaySuicide = class K
        {

            constructor()
            {

                this.SuicideDelay = 0;
                this.DestroyDelay = 0
            }
        };
        s.BindActivateSkillGroup = class L
        {

            constructor()
            {

                this.ConfigId = 0
            }
        };
        s.BindAiHateConfig = class N
        {

            constructor()
            {

                this.ConfigId = 0
            }
        };
        s.BindAiSenseEnable = class P
        {

            constructor()
            {

                this.ConfigId = 0
            }
        };
        s.BindCue = class Q
        {

            constructor()
            {

                this.CueIds = void 0;
                this.HideOnLoading = !1
            }
        };
        s.BindDisableActor = class R
        {};
        s.BindLeaveFight = class S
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
        s.BindMontage = class T
        {

            constructor()
            {

                this.MontageName = "";
                this.HideOnLoading = !1
            }
        };
        s.BindBoneVisible = class U
        {

            constructor()
            {

                this.BoneName = "";
                this.Visible = !1
            }
        };
        s.BindMeshVisible = class V
        {

            constructor()
            {

                this.Tag = "";
                this.Visible = !1;
                this.PropagateToChildren = !1
            }
        };
        s.BindBoneCollision = class W
        {

            constructor()
            {

                this.BoneName = "";
                this.IsBlockPawn = !1;
                this.IsBulletDetect = !1;
                this.IsBlockCamera = !1;
                this.IsBlockPawnOnExit = !1;
                this.IsBulletDetectOnExit = !1;
                this.IsBlockCameraOnExit = !1
            }
        };
        s.BindPartPanelVisible = class X
        {

            constructor()
            {

                this.PartName = "";
                this.Visible = !1
            }
        };
        s.BindDeathMontage = class Y
        {

            constructor()
            {

                this.DeathType = 0;
                this.MontageName = ""
            }
        };
        s.BindDeathMontageByTag = class Z
        {

            constructor()
            {

                this.MontageTagIds = void 0;
                this.MontageTagNames = void 0;
                this.TagMontageNames = void 0
            }
        };
        s.BindPalsy = class $
        {

            constructor()
            {

                this.CounterAttackEffect = "";
                this.CounterAttackCamera = ""
            }
        };
        s.BindCollisionChannel = class ss
        {

            constructor()
            {

                this.IgnoreChannels = void 0
            }
        };
        s.BindDisableCollision = class ts
        {};
        s.Condition = class cs
        {

            constructor()
            {

                this.Type = 0;
                this.Reverse = !1;
                this.Index = 0;
                this.Name = void 0
            }
        };
        s.CondAnd = class is
        {

            constructor()
            {

                this.Conditions = void 0
            }
        };
        s.CondOr = class os
        {

            constructor()
            {

                this.Conditions = void 0
            }
        };
        s.CondTrue = class hs
        {};
        s.CondHpLessThan = class rs
        {

            constructor()
            {

                this.HpRatio = 0
            }
        };
        s.CondSkillEnd = class as
        {};
        s.CondTag = class ls
        {

            constructor()
            {

                this.TagId = 0;
                this.TagName = ""
            }
        };
        s.CondBBValueCompare = class us
        {

            constructor()
            {

                this.Key1 = 0;
                this.Key2 = 0;
                this.Compare = 0
            }
        };
        s.CondAttrCompare = class ns
        {

            constructor()
            {

                this.Attr1 = 0;
                this.Attr2 = 0;
                this.Compare = 0
            }
        };
        s.CondAttribute = class vs
        {

            constructor()
            {

                this.AttributeId = 0;
                this.Min = 0;
                this.Max = 0
            }
        };
        s.CondAttributeRate = class ds
        {

            constructor()
            {

                this.AttributeId = 0;
                this.Denominator = 0;
                this.Min = 0;
                this.Max = 0
            }
        };
        s.CondCheckState = class es
        {

            constructor()
            {

                this.TargetState = 0
            }
        };
        s.CondHate = class ps
        {};
        s.CondTimer = class xs
        {

            constructor()
            {

                this.MinTime = 0;
                this.MaxTime = 0
            }
        };
        s.CondWaitClient = class ms
        {};
        s.CondCheckStateByName = class Fs
        {

            constructor()
            {

                this.TargetStateName = ""
            }
        };
        s.CondInstStateChange = class _s
        {

            constructor()
            {

                this.TagId = 0
            }
        };
        s.CondBuffStack = class bs
        {

            constructor()
            {

                this.BuffId = 0;
                this.MinStack = 0;
                this.MaxStack = 0
            }
        };
        s.CondPartLife = class fs
        {

            constructor()
            {

                this.PartName = "";
                this.CheckRate = !1;
                this.Min = 0;
                this.Max = 0
            }
        };
        s.CondCheckPartActivated = class js
        {

            constructor()
            {

                this.PartName = ""
            }
        };
        s.CondListenEvent = class Ms
        {

            constructor()
            {

                this.Event = ""
            }
        };
        s.CondCheckPositionState = class Os
        {

            constructor()
            {

                this.PositionState = 0
            }
        };
        s.CondTaskFinish = class gs
        {};
        s.CondMontageTimeRemaining = class ks
        {

            constructor()
            {

                this.Time = 0
            }
        };
        s.CondListenBeHit = class qs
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
        s.CondHasMoveInput = class ws
        {};
        s.CondCheckGroupPatrol = class ys
        {};
        s.CondMontageTimeElapsing = class zs
        {

            constructor()
            {

                this.Time = 0
            }
        };
        s.CondCheckLastState = class As
        {

            constructor()
            {

                this.TargetStateName = ""
            }
        };
        s.CondCheckDissolveCombine = class Bs
        {};
        s.Transition = class Cs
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
        s.Node = class Ds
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
        s.StateMachineGroup = class Es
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
