"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BehaviorTreeParseRegistry = exports.BehaviorTreeParamsUtils = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
IAction_1 = require("../../../../UniverseEditor/Interface/IAction");
IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent");
DynamicFlowController_1 = require("../../../NewWorld/Character/Common/Component/Flow/DynamicFlowController");
BehaviorTreeDefines_1 = require("./BehaviorTreeDefines");
class BehaviorTreeParamsUtils
{
    static XYv(e)
    {
        switch (e)
        {
            case "Eq":
                return 0;
            case "Ne":
                return 1;
            case "Lt":
                return 2;
            case "Le":
                return 3;
            case "Gt":
                return 4;
            case "Ge":
                return 5;
            default:
                return
        }
    }
    static Mca(e, a)
    {
        let t = void 0;
        if ("Self" === e.Source ? t = a.CurEntityInfo : "Other" === e.Source && (t = a.LevelEntities.get(e.RefId)), t)
        {
            a = (0, IComponent_1.getComponent)(t.ComponentsData, "VarComponent");
            if (a)
                for (const r of a.Vars)
                    if (e.Name === r.Name && e.Type === r.Type) return !!r.IsClient
        }
        return !1
    }
    static Sca(e)
    {
        switch (e.Type)
        {
            case "Self":
                return -1;
            case "Player":
                return -2;
            case "Target":
                return e.EntityId;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[BehaviorTreeParamsUtils] GetPbDataIdByConfig 未知的目标类型")
        }
        return 0
    }
    static yca(e, a)
    {
        switch (a.Type)
        {
            case "Int":
                e.IntValue = a.Value;
                break;
            case "Float":
                e.FloatValue = a.Value;
                break;
            case "Boolean":
                e.BoolValue = a.Value;
                break;
            case "String":
                e.StringValue = a.Value
        }
    }
    static Eca(e, a)
    {
        var t = {
            Type: e.Type,
            VarRefSource: e.Source
        };
        switch (e.Source)
        {
            case "Constant":
                this.yca(t, e);
                break;
            case "Global":
                t.Key = e.Keyword;
                break;
            case "Other":
                t.Key = e.Name;
                t.RefId = e.RefId;
                t.VarRefType = e.RefType;
                t.IsClientVariable = this.Mca(e, a);
                break;
            case "Self":
                t.Key = e.Name;
                t.IsClientVariable = this.Mca(e, a);
                break;
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[BehaviorTreeParamsUtils] ParseVarRef 未知的变量来源"))
        }
        return t
    }
    static SerializeParsedParams(e)
    {
        return JSON.stringify(e, (e, a) => a instanceof Map ? Object.fromEntries(a) : a, 2)
    }
    static ParseTsTaskLogParams(e, a)
    {
        if (e) return {
            Level: e.Level,
            Content: e.Content
        };
        Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsTaskLogParams] 参数解析错误", ["PbDataId", a.CurEntityInfo?.Id], ["StateId", a.StateId], ["SplineId", a.SplineId], ["PointId", a.SplinePointIndex])
    }
    static ParseTsTaskPatrolParams(e, a)
    {
        return {
            UseActorForward: !0,
            UseLastMoveIndex: !0
        }
    }
    static ParseTsTaskUseSkillDesignatedParams(e, a)
    {
        return {}
    }
    static ParseTsTaskBlackBoardSetStringParams(e, a)
    {
        return {
            StringName: e.StringName,
            StringValue: e.StringValue
        }
    }
    static ParseTsTaskPatrolWithEventsParams(e, a)
    {
        return {
            UseLastMoveIndex: e.UseLastMoveIndex,
            StartWithNearestPoint: !0,
            SplineId: e.SplineId
        }
    }
    static ParseTsTaskBlackboardSetValuesParams(e, a)
    {
        if (e && e.VarLeft.Type === e.VarRight.Type && "Self" === e.VarLeft.Source && "Constant" === e.VarRight.Source)
        {
            if (this.Mca(e.VarLeft, a)) return {
                VarKey: e.VarLeft.Name,
                VarType: e.VarRight.Type,
                VarValue: e.VarRight.Value
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsTaskBlackboardSetValuesParams] SetVar的左值不为客户端变量", ["PbDataId", a.CurEntityInfo?.Id], ["StateId", a.StateId], ["SplineId", a.SplineId], ["PointId", a.SplinePointIndex])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsTaskBlackboardSetValuesParams] SetVar参数类型错误", ["PbDataId", a.CurEntityInfo?.Id], ["StateId", a.StateId], ["SplineId", a.SplineId], ["PointId", a.SplinePointIndex])
    }
    static ParseTsTaskPlayMontageParams(a, t, r)
    {
        if (a)
        {
            let e = void 0;
            if (e = r ? r(a.MontageId, a.IsOverlayMontage ?? !1, a.IsAbpMontage ?? !1) : e) return {
                MontagePath: e.ActionMontage,
                RepeatTimes: a.RepeatTimes ?? 0,
                LoopDuration: a.LoopDuration ?? 0,
                ExpressionId: a.FaceExpressionId ?? 0,
                InitStateName: e.InitState ?? "",
                EndStateName: e.EndState ?? "",
                IsAdditiveMontage: a.IsOverlayMontage ?? !1,
                KeepMontageWhenEnd: a.KeepMontageWhenEnd ?? !1,
                bShowPropertyDetails: !1
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsTaskPlayMontageParams] 注册Montage找不到配置", ["PbDataId", t.CurEntityInfo?.Id], ["StateId", t.StateId], ["SplineId", t.SplineId], ["PointId", t.SplinePointIndex], ["MontageId", a.MontageId], ["IsAbp", a.IsAbpMontage])
        }
    }
    static ParseTsTaskPlayWalkingOverlayMontageParams(e, a)
    {
        if (e) return {
            MontageId: e.OverlapMontageId,
            RepeatTimes: e.RepeatTimes ?? 0,
            LoopDuration: e.LoopDuration ?? 0,
            bShowPropertyDetails: !1
        }
    }
    static ParseTsTaskPatrolStateResetParams(e, a)
    {
        return {
            SplineId: e.SplineId
        }
    }
    static ParseTsTaskPlayBubbleParams(e, a)
    {
        if (e) return {
            FlowListName: e.Flow.FlowListName,
            FlowId: e.Flow.FlowId ?? 0,
            StateId: e.Flow.StateId ?? 0,
            IsRangeFollowEntity: e.IsRangeFollowEntity ?? !1
        }
    }
    static ParseTsTaskAddPlayBubbleParams(e, a)
    {
        var t;
        if (e) return t = DynamicFlowController_1.DynamicFlowController.GetRangeInfoFromConfig(e.EnterRadius ?? 0, e.LeaveRadius ?? 0, e.TriggerCylinderConfig),
        {
            FlowListName: e.Flow.FlowListName,
            FlowId: e.Flow.FlowId ?? 0,
            StateId: e.Flow.StateId ?? 0,
            IsRangeFollowEntity: e.IsRangeFollowEntity ?? !1,
            EnterRadius: t.MinRadius,
            LeaveRadius: t.MaxRadius,
            EnterHeight: t.MinHeight,
            LeaveHeight: t.MaxHeight,
            PbDataIds: [...e.EntityIds],
            WaitTime: e.WaitTime ?? 0
        }
    }
    static ParseTsTaskClearPlayBubbleParams(e, a)
    {
        if (e) return {}
    }
    static ParseTsTaskTurnToPositionParams(e, a)
    {
        if (e) return {
            TurnSpeed: 200,
            TargetPos:
            {
                X: e.Pos.X ?? 0,
                Y: e.Pos.Y ?? 0,
                Z: e.Pos.Z ?? 0
            }
        }
    }
    static ParseTsTaskTurnToEntityParams(e, a)
    {
        var t = e;
        if (t)
        {
            var r = {
                TurnMode: t.Target.Type,
                TurnSpeed: 200,
                UseLookAtForSmallAngle: !0 === t.UseLookAtForSmallAngle
            };
            switch (t.Target.Type)
            {
                case 2:
                    r.TargetEntityId = t.Target.EntityId;
                    break;
                case 3:
                    r.TargetPos = {
                        X: t.Target.Pos.X ?? 0,
                        Y: t.Target.Pos.Y ?? 0,
                        Z: t.Target.Pos.Z ?? 0
                    }
            }
            return r
        }
    }
    static ParseTsTaskNpcSitOnChairParams(a, t, r)
    {
        var s = a;
        if (s && s.Option.Type === IAction_1.ENpcLeisureInteract.SitDown)
        {
            let e = void 0;
            if (e = r ? r(s.Option.MontageId.MontageId, a.Option.MontageId.IsAbp ?? !1) : e) return {
                ChairEntityId: s.Option.PosEntityId,
                MontagePath: e.ActionMontage,
                RepeatTimes: a.RepeatTimes ?? 0,
                LoopDuration: s.Option.Duration ?? 0
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsTaskNpcSitOnChairParams] 坐下Montage找不到配置", ["PbDataId", t.CurEntityInfo?.Id], ["StateId", t.StateId], ["SplineId", t.SplineId], ["PointId", t.SplinePointIndex])
        }
    }
    static ParseTsTaskNpcLeisureInteractParams(e, a, t)
    {
        var r = e;
        if (r) switch (r.Option.Type)
        {
            case IAction_1.ENpcLeisureInteract.ExitCurrentInteract:
                return {
                    ActionType: "Exit"
                };
            case IAction_1.ENpcLeisureInteract.SitDown:
                var s = this.ParseTsTaskNpcSitOnChairParams(e, a, t);
                return s && (s.ActionType = "SitOnChair"; s.UsedBySwitch = r.Option.KeepState ?? !1), s;
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsTaskNpcLeisureInteractParams] 不支持的交互类型", ["PbDataId", a.CurEntityInfo?.Id], ["Type", r.Option.Type], ["StateId", a.StateId], ["SplineId", a.SplineId], ["PointId", a.SplinePointIndex]))
        }
    }
    static ParseTsTaskMoveToTargetParams(e, a)
    {
        var t = e;
        if (t)
        {
            var r = {
                Distance: t.StopDistance ?? 30
            };
            switch (t.Config.Type)
            {
                case "Position":
                    r.MoveMode = 1;
                    r.TargetPos = {
                        X: t.Config.Destination.X ?? 0,
                        Y: t.Config.Destination.Y ?? 0,
                        Z: t.Config.Destination.Z ?? 0
                    };
                    break;
                case "Player":
                    r.MoveMode = 2;
                    break;
                case "Entity":
                    r.MoveMode = 3;
                    r.TargetEntityId = t.Config.EntityId
            }
            return r
        }
    }
    static ParseTsTaskEnterPatrolStateParams(e, a)
    {
        return {
            EntityId: a.CurEntityInfo?.Id ?? 0
        }
    }
    static ParseTsTaskWaitParams(e, a)
    {
        if (e) return {
            TimeMillisecond: e.Time * MathUtils_1.MathUtils.SecondToMillisecond
        }
    }
    static ParseTsTaskChangeNpcAbpStateParams(e, a)
    {
        if (e) return {
            EntityId: e.EntityId,
            TargetState: e.AbpState
        }
    }
    static ParseTsTaskEnableEntityLookAtParams(e, a)
    {
        if (e)
        {
            if (1 === e.DefaultLookAtType.Type)
            {
                var t = [];
                for (const s of e.DefaultLookAtType.LookAtConfigs)
                {
                    var r = {
                        MaxAngle: s.MaxAngle,
                        MaxDistance: s.MaxDistance
                    };
                    "Position" === s.Target.Type ? (r.TargetPbDataId = 0; r.TargetPosition = {
                        X: s.Target.Position.X ?? 0,
                        Y: s.Target.Position.Y ?? 0,
                        Z: s.Target.Position.Z ?? 0
                    }) : "Player" === s.Target.Type ? (r.TargetPbDataId = -1; r.TargetPosition = {
                        X: 0,
                        Y: 0,
                        Z: 0
                    }) : "Entity" === s.Target.Type && (r.TargetPbDataId = s.Target.EntityId; r.TargetPosition = {
                        X: 0,
                        Y: 0,
                        Z: 0
                    }), t.push(r)
                }
                return {
                    SourcePbDataId: [...e.EntityIds],
                    Key: e.Key,
                    LookAtConfigs: t
                }
            }
            Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsTaskEnableEntityLookAtParams] 只支持看向目标的注视类型", ["PbDataId", a.CurEntityInfo?.Id], ["Key", e.Key])
        }
    }
    static ParseTsTaskDisableEntityLookAtParams(e, a)
    {
        if (e) return {
            Key: e.Key
        }
    }
    static ParseTsTaskPlayFlowParams(e, a)
    {
        if (e) return {
            FlowListName: e.FlowListName,
            FlowId: e.FlowId,
            StateId: e.StateId,
            IsAsync: !1
        }
    }
    static ParseTsDecoratorCheckParams(e, a)
    {
        return {
            CheckValue: e.Type.toString()
        }
    }
    static ParseTsDecoratorActorsLocationParams(e, a)
    {
        return {}
    }
    static ParseTsDecoratorBlackboardActorsLocationParams(e, a)
    {
        return {}
    }
    static ParseTsDecoratorBlackboardStringCompareParams(e, a)
    {
        return {
            Positive: e?.Positive ?? !0,
            Exactly: e?.Exactly ?? !0,
            BlackboardKey: e?.BlackboardKey ?? "Undefined",
            CompareValue: e?.CompareValue ?? "Undefined"
        }
    }
    static ParseTsDecoratorBlackboardIntCompareParams(e, a)
    {
        return {
            BlackboardKey: e?.BlackboardKey ?? "Undefined",
            CompareValue: e?.CompareValue ?? 0,
            Operation: 0
        }
    }
    static ParseTsDecoratorBlackboardValuesCompareParams(e, a)
    {
        if (e)
        {
            if ("Eq" === e.Compare && e.Var1.Type === e.Var2.Type && "Self" === e.Var1.Source && "Constant" === e.Var2.Source) return {
                VarKey: e.Var1.Name,
                VarType: e.Var2.Type,
                VarValue: e.Var2.Value
            };
            Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[ParseTsDecoratorBlackboardValuesCompareParams] 参数校验错误", ["PbDataId", a.CurEntityInfo?.Id], ["StateId", a.StateId], ["SplineId", a.SplineId], ["PointId", a.SplinePointIndex])
        }
    }
    static ParseTsDecoratorWeatherStateCheckParams(e, a)
    {
        if (e)
        {
            var t = this.XYv(e.Compare);
            if (void 0 !== t) return {
                CheckType: t,
                WeatherStateId: e.WeatherId
            }
        }
    }
    static ParseTsDecoratorTimeSpanCheckParams(e, a)
    {
        if (e)
        {
            var t = this.XYv(e.Compare);
            if (void 0 !== t) return {
                CheckType: t,
                StartTime:
                {
                    Hours: e.Start.Hour,
                    Minutes: e.Start.Min
                },
                EndTime:
                {
                    Hours: e.End.Hour,
                    Minutes: e.End.Min
                }
            }
        }
    }
    static ParseTsDecoratorTimePeriodCheckParams(e, a)
    {
        if (e)
        {
            var t = this.XYv(e.Compare);
            if (void 0 !== t) return {
                CheckType: t,
                TimePeriod: e.TimePeriod
            }
        }
    }
    static ParseTsDecoratorLevelPlayStateCheckParams(e, a)
    {
        if (e)
        {
            var t = this.XYv(e.Compare);
            if (void 0 !== t) return {
                CheckType: t,
                LevelPlayId: e.LevelId,
                StateId: e.State
            }
        }
    }
    static ParseTsDecoratorEntityStateCheckParams(e, a)
    {
        if (e)
        {
            var t = this.XYv(e.Compare);
            if (void 0 !== t) return {
                CheckType: t,
                StatusEntityId: e.EntityId,
                State: e.State
            }
        }
    }
    static ParseTsDecoratorQuestStateCheckParams(e, a)
    {
        if (e)
        {
            var t = this.XYv(e.Compare);
            if (void 0 !== t) return {
                CheckType: t,
                QuestId: e.QuestId,
                CheckStateId: e.State
            }
        }
    }
    static ParseTsDecoratorQuestStepStateCheckParams(e, a)
    {
        if (e)
        {
            var t = {
                QuestId: e.QuestId,
                ChildQuestId: e.ChildQuestId
            };
            if (e.Compare)
            {
                e = this.XYv(e.Compare);
                if (void 0 === e) return;
                t.CheckType = e
            }
            return t
        }
    }
    static ParseTsDecoratorDistanceCheckParams(e, a)
    {
        if (e)
        {
            var t = this.XYv(e.Compare);
            if (void 0 !== t) return {
                CheckType: t,
                SourcePbDataId: this.Sca(e.TargetA),
                TargetPbDataId: this.Sca(e.TargetB),
                Distance: e.Distance
            }
        }
    }
    static ParseTsDecoratorVarCompareParams(e, a)
    {
        var t = this.XYv(e.Compare);
        if (void 0 !== t)
        {
            var r = this.Eca(e.Var1, a);
            if (r)
            {
                e = this.Eca(e.Var2, a);
                if (e) return {
                    CheckType: t,
                    SourceVarContext: r,
                    TargetVarContext: e,
                    bShowPropertyDetails: !1
                }
            }
        }
    }
    static ParseTsDecoratorDoOnceParams(e, a)
    {
        return {
            BlackBoardKey: BehaviorTreeDefines_1.BehaviorTreeDefines.GetDoOnceBlackBoardKey(a.StateId),
            bShowPropertyDetails: !1
        }
    }
}
exports.BehaviorTreeParamsUtils = BehaviorTreeParamsUtils;
class BehaviorTreeParseRegistry
{
    constructor()
    {
        this.YYv = new Map;
        this.zYv = new Map;
        this.JYv = new Map
    }
    static Instance()
    {
        return this.cj || (this.cj = new BehaviorTreeParseRegistry; this.cj.ZYv());
        this.cj
    }
    RegisterNode(e, a)
    {
        this.YYv.set(e, a)
    }
    RegisterActionMapping(e, a)
    {
        this.zYv.set(e, a)
    }
    RegisterConditionMapping(e, a)
    {
        this.JYv.set(e, a)
    }
    GetNodeEntry(e)
    {
        return this.YYv.get(e)
    }
    GetNodeByAction(e)
    {
        return this.zYv.get(e)
    }
    GetNodeByCondition(e)
    {
        return this.JYv.get(e)
    }
    GetClassPath(e)
    {
        return this.YYv.get(e)?.classPath
    }
    GetActionClassPath(e)
    {
        e = this.zYv.get(e);
        if (void 0 !== e) return this.YYv.get(e)?.classPath
    }
    GetConditionClassPath(e)
    {
        e = this.JYv.get(e);
        if (void 0 !== e) return this.YYv.get(e)?.classPath
    }
    ParseNode(e, a, t, r)
    {
        var s = this.YYv.get(e);
        if (s) return s.parse(a, t, r);
        Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[BehaviorTreeParseRegistry] ParseNode 不支持的节点类型", ["Node", e], ["PbDataId", t.CurEntityInfo?.Id], ["StateId", t.StateId])
    }
    ParseAction(e, a, t, r)
    {
        var s = this.zYv.get(e);
        if (void 0 !== s) return this.ParseNode(s, a, t, r);
        Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[BehaviorTreeParseRegistry] ParseAction 不支持的Action类型", ["Action", e], ["PbDataId", t.CurEntityInfo?.Id], ["StateId", t.StateId])
    }
    ParseCondition(e, a, t)
    {
        var r = this.JYv.get(e);
        if (void 0 !== r) return this.ParseNode(r, a, t);
        Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 51, "[BehaviorTreeParseRegistry] ParseCondition 不支持的Condition类型", ["Condition", e], ["PbDataId", t.CurEntityInfo?.Id], ["StateId", t.StateId])
    }
    ZYv()
    {
        this.ezv();
        this.tzv();
        this.izv()
    }
    ezv()
    {
        const s = BehaviorTreeParamsUtils;
        this.RegisterNode(0,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskLog.TsTaskLog_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskLogParams(e, a)
        });
        this.RegisterNode(1,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/TsTaskPatrol.TsTaskPatrol_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskPatrolParams(e, a)
        });
        this.RegisterNode(2,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/TsTaskUseSkillDesignated.TsTaskUseSkillDesignated_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskUseSkillDesignatedParams(e, a)
        });
        this.RegisterNode(3,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/TsTaskBlackBoardSetString.TsTaskBlackBoardSetString_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskBlackBoardSetStringParams(e, a)
        });
        this.RegisterNode(4,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskPatrolWithEvents.TsTaskPatrolWithEvents_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskPatrolWithEventsParams(e, a)
        });
        this.RegisterNode(5,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/TsTaskBlackBoardSetValues.TsTaskBlackBoardSetValues_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskBlackboardSetValuesParams(e, a)
        });
        this.RegisterNode(6,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/TsTaskPlayMontage.TsTaskPlayMontage_C",
            nodeType: 0,
            parse: (e, a, r) => s.ParseTsTaskPlayMontageParams(e, a, r ? (e, a, t) => r.GetMontageConfig(e, a, t) : void 0)
        });
        this.RegisterNode(7,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/TsTaskPlayWalkingOverlayMontage.TsTaskPlayWalkingOverlayMontage_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskPlayWalkingOverlayMontageParams(e, a)
        });
        this.RegisterNode(8,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskPatrolStateReset.TsTaskPatrolStateReset_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskPatrolStateResetParams(e, a)
        });
        this.RegisterNode(9,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskPlayBubble.TsTaskPlayBubble_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskPlayBubbleParams(e, a)
        });
        this.RegisterNode(10,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskAddPlayBubble.TsTaskAddPlayBubble_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskAddPlayBubbleParams(e, a)
        });
        this.RegisterNode(11,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskClearPlayBubble.TsTaskClearPlayBubble_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskClearPlayBubbleParams(e, a)
        });
        this.RegisterNode(12,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskTurnToPosition.TsTaskTurnToPosition_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskTurnToPositionParams(e, a)
        });
        this.RegisterNode(13,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskTurnToEntity.TsTaskTurnToEntity_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskTurnToEntityParams(e, a)
        });
        this.RegisterNode(14,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskNpcSitOnChair.TsTaskNpcSitOnChair_C",
            nodeType: 0,
            parse: (e, a, t) => s.ParseTsTaskNpcLeisureInteractParams(e, a, t ? (e, a) => t.GetMontageConfig(e, !1, a) : void 0)
        });
        this.RegisterNode(15,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskNpcSitOnChair.TsTaskNpcSitOnChair_C",
            nodeType: 0,
            parse: (e, a, t) => s.ParseTsTaskNpcSitOnChairParams(e, a, t ? (e, a) => t.GetMontageConfig(e, !1, a) : void 0)
        });
        this.RegisterNode(16,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskMoveToTarget.TsTaskMoveToTarget_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskMoveToTargetParams(e, a)
        });
        this.RegisterNode(17,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskEnterPatrolState.TsTaskEnterPatrolState_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskEnterPatrolStateParams(e, a)
        });
        this.RegisterNode(18,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/TsTaskWait.TsTaskWait_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskWaitParams(e, a)
        });
        this.RegisterNode(19,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskChangeNpcAbpState.TsTaskChangeNpcAbpState_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskChangeNpcAbpStateParams(e, a)
        });
        this.RegisterNode(20,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskNpcEnableEntityLookAt.TsTaskNpcEnableEntityLookAt_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskEnableEntityLookAtParams(e, a)
        });
        this.RegisterNode(21,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskNpcDisableEntityLookAt.TsTaskNpcDisableEntityLookAt_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskDisableEntityLookAtParams(e, a)
        });
        this.RegisterNode(22,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Task/NPC/LevelAiTask/TsTaskPlayFlow.TsTaskPlayFlow_C",
            nodeType: 0,
            parse: (e, a) => s.ParseTsTaskPlayFlowParams(e, a)
        });
        this.RegisterNode(23,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorCheck.TsDecoratorCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorCheckParams(e, a)
        });
        this.RegisterNode(24,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/TsDecoratorActorsLocation.TsDecoratorActorsLocation_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorActorsLocationParams(e, a)
        });
        this.RegisterNode(25,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/TsDecoratorBlackboardActorsLocation.TsDecoratorBlackboardActorsLocation_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorBlackboardActorsLocationParams(e, a)
        });
        this.RegisterNode(26,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/TsDecoratorBlackboardStringCompare.TsDecoratorBlackboardStringCompare_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorBlackboardStringCompareParams(e, a)
        });
        this.RegisterNode(27,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/TsDecoratorBlackboardIntCompare.TsDecoratorBlackboardIntCompare_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorBlackboardIntCompareParams(e, a)
        });
        this.RegisterNode(28,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorBlackboardValuesCompare.TsDecoratorBlackboardValuesCompare_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorBlackboardValuesCompareParams(e, a)
        });
        this.RegisterNode(29,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/TsDecoratorWeatherStateCheck.TsDecoratorWeatherStateCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorWeatherStateCheckParams(e, a)
        });
        this.RegisterNode(30,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorTimeSpanCheck.TsDecoratorTimeSpanCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorTimeSpanCheckParams(e, a)
        });
        this.RegisterNode(31,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorTimePeriodCheck.TsDecoratorTimePeriodCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorTimePeriodCheckParams(e, a)
        });
        this.RegisterNode(32,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorLevelPlayStateCheck.TsDecoratorLevelPlayStateCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorLevelPlayStateCheckParams(e, a)
        });
        this.RegisterNode(33,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorEntityStateCheck.TsDecoratorEntityStateCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorEntityStateCheckParams(e, a)
        });
        this.RegisterNode(34,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/TsDecoratorQuestStateCheck.TsDecoratorQuestStateCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorQuestStateCheckParams(e, a)
        });
        this.RegisterNode(35,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorQuestStepStateCheck.TsDecoratorQuestStepStateCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorQuestStepStateCheckParams(e, a)
        });
        this.RegisterNode(36,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorVarCompare.TsDecoratorVarCompare_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorVarCompareParams(e, a)
        });
        this.RegisterNode(37,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorDistanceCheck.TsDecoratorDistanceCheck_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorDistanceCheckParams(e, a)
        });
        this.RegisterNode(38,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Decorator/Npc/LevelAiDecorator/TsDecoratorDoOnce.TsDecoratorDoOnce_C",
            nodeType: 1,
            parse: (e, a) => s.ParseTsDecoratorDoOnceParams(e, a)
        });
        this.RegisterNode(39,
        {
            classPath: "/Game/Aki/TypeScript/Game/AI/BehaviorTree/Service/TsServiceAnimalPerception.TsServiceAnimalPerception_C",
            nodeType: 2,
            parse: () => (
            {})
        })
    }
    tzv()
    {
        this.RegisterActionMapping("Log", 0);
        this.RegisterActionMapping("SetVar", 5);
        this.RegisterActionMapping("PlayRegisteredMontage", 6);
        this.RegisterActionMapping("PlayWalkingOverlayMontage", 7);
        this.RegisterActionMapping("PlayBubble", 9);
        this.RegisterActionMapping("AddPlayBubble", 10);
        this.RegisterActionMapping("ClearPlayBubble", 11);
        this.RegisterActionMapping("EntityLookAt", 12);
        this.RegisterActionMapping("EntityTurnTo", 13);
        this.RegisterActionMapping("NpcLeisureInteract", 14);
        this.RegisterActionMapping("PerformerAiMoveTo", 16);
        this.RegisterActionMapping("EnterPatrolState", 17);
        this.RegisterActionMapping("Wait", 18);
        this.RegisterActionMapping("ChangeNpcAbpState", 19);
        this.RegisterActionMapping("EnableEntityLookAt", 20);
        this.RegisterActionMapping("DisableEntityLookAt", 21);
        this.RegisterActionMapping("PlayFlow", 22)
    }
    izv()
    {
        this.RegisterConditionMapping("CompareVar", 36);
        this.RegisterConditionMapping("CompareQuestState", 34);
        this.RegisterConditionMapping("CompareEntityState", 33);
        this.RegisterConditionMapping("HourToHour", 30);
        this.RegisterConditionMapping("CompareWeather", 29);
        this.RegisterConditionMapping("CompareTimePeriod", 31);
        this.RegisterConditionMapping("CheckLevelPlayState", 32);
        this.RegisterConditionMapping("CheckChildQuestFinished", 35);
        this.RegisterConditionMapping("CheckEntityDistance", 37)
    }
}(exports.BehaviorTreeParseRegistry = BehaviorTreeParseRegistry).cj = void 0;
//# sourceMappingURL=BehaviorTreeParamsParser.js.map
