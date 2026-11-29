"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o)
{
    var a;
    s = arguments.length;
    r = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, o);
    else
        for (var n = t.length - 1; 0 <= n; n--)(a = t[n]) && (r = (s < 3 ? a(r) : 3 < s ? a(e, i, r) : a(e, i)) || r);
    return 3 < s && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityDangoMonopolyData = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Rotator_1 = require("../../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
LocalStorage_1 = require("../../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../../Common/TimeUtil");
GlobalData_1 = require("../../../../GlobalData");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiLayer_1 = require("../../../../Ui/UiLayer");
UiManager_1 = require("../../../../Ui/UiManager");
DangoManager_1 = require("../../../Dango/DangoLogic/DangoManager");
ItemRewardController_1 = require("../../../ItemReward/ItemRewardController");
RewardItemData_1 = require("../../../ItemReward/RewardData/RewardItemData");
NormalLoadingViewGlobalData_1 = require("../../../Loading/Data/NormalLoadingViewGlobalData");
ActivityData_1 = require("../../ActivityData");
ActivityManager_1 = require("../../ActivityManager");
DangoMonopolyBoardData_1 = require("./DangoMonopolyBoardData");
DangoMonopolyDefine_1 = require("./DangoMonopolyDefine");
DangoMonopolyGridInfoPanel_1 = require("./DangoMonopolyGridInfoPanel");
DangoMonopolyTaskData_1 = require("./DangoMonopolyTaskData");
RollDice_1 = require("./RollDice");
class ActivityDangoMonopolyData extends ActivityData_1.ActivityBaseData
{
    constructor()
    {
        super(...arguments);
        this.DiceItemId = ConfigManager_1.ConfigManager.CommonConfig.GetDiceItemId();
        this.DangoMonopolyRangeSpeed = ConfigManager_1.ConfigManager.CommonConfig.GetDangoMonopolyRangeSpeed();
        this.BoardList = [];
        this.BoardMap = new Map;
        this.CurrentBoardData = void 0;
        this.CurrentGridData = void 0;
        this.RunningGridData = void 0;
        this.TargetGridData = void 0;
        this.RewardedGridId = 0;
        this.TaskTypeMap = new Map;
        this.TaskIdMap = new Map;
        this.TaskLookedSet = new Set;
        this.Dango = void 0;
        this.DangoMonopolyInstanceId = 0;
        this.GridToEntityIdMap = new Map;
        this.Speed = 1;
        this.LastEnterBoardId = 0;
        this.MainRoleDangoEntityId = 0;
        this.IsBoardEntityInit = !1;
        this.BoardInitPromise = void 0;
        this.IsCanApplySpeed = !1;
        this.BoardGridUiInfoMap = new Map;
        this.BoardGridUiInfoPromise = void 0;
        this.ChessPointParamsMap = new Map;
        this.Fa1 = 90;
        this.DangoTipsList = [];
        this.DangoTipsPromise = void 0;
        this.DangoWelcomePromise = void 0;
        this.MoveCameraPromise = void 0;
        this.IsDangoMoveProcess = !1;
        this.KismetSettingOutline = void 0;
        this.Na1 = void 0
    }
    get RollDice()
    {
        return this.Na1 || (this.Na1 = RollDice_1.RollDice.Create(
        {
            DicePoints: [],
            AniNum: 0,
            CameraMode: 1,
            BpDiceCase: "DiceBp"
        }));
        this.Na1
    }
    GetExDataRedPointShowState()
    {
        return !!this.IsRedDotDiceTask() || !!this.IsRoundReward() || !!this.IsCanUseDice()
    }
    OnInit(t)
    {
        this.gVc();
        this.CVc();
        this.pVc();
        this.InitLocalData()
    }
    gVc()
    {
        var t = this.GetDangoMonopolyInfo();
        t && (this.DangoMonopolyInstanceId = t.InstId)
    }
    CVc()
    {
        this.GetDangoMonopolyBoardList().forEach((t, e) =>
        {
            e = DangoMonopolyBoardData_1.DangoMonopolyBoardData.Create(t, e);
            e.SetActivityData(this);
            this.BoardList.push(e);
            this.BoardMap.set(t.BoardId, e)
        })
    }
    pVc()
    {
        var t = this.GetDangoMonopolyInfo();
        t && (t = 0 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? t.FeMaleDangoId : t.MaleDangoId; this.Dango = DangoManager_1.DangoManager.GetDangoData(t))
    }
    GetDangoId()
    {
        return this.Dango?.Id ?? 0
    }
    GetMoveDangoId()
    {
        var t;
        e = this.GetDangoId();
        return this.CurrentBoardData && this.RunningGridData && (t = this.RunningGridData.GetPosition(); t = this.CurrentBoardData.GridList.slice(0, t).reverse().find(t => t.IsExistDango())) ? t.Id : e
    }
    PhraseEx(t)
    {
        t = t.fPc;
        if (t)
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "Data PhraseEx", ["", t]);
            this.UpdateRewardGridId(t.p6c);
            this.UpdateCurrentBoard(t.cS_);
            this.CurrentBoardData?.UpdateUnlockTime(t.O11);
            this.IsDangoMoveProcess || this.UpdateCurrentGrid(t.gPc);
            this.AllUpdateTask(t.CJ_);
            this.UpdateTaskEndTime(t.WUc);
            this.UpdateBoardReward(t.CPc);
            for (var [e, i] of Object.entries(t.fv1 ?? []))
            {
                var o, a;
                s = this.BoardMap.get(Number(e));
                s?.UpdateRollDiceTimes(Number(i.B11)), s?.ClearRecordTriggerBuff();
                for ([o, a] of Object.entries(i.k11 ?? [])) s?.UpdateRecordTriggerBuff(Number(o), Number(a));
                s?.ClearOwnedBuffIdList(), s?.OwnedBuffIdList.push(...i.Z3c ?? [])
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyNum), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyRound), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyTask)
        }
    }
    IsRedDotDiceTask()
    {
        return !(this.IsFinishAllRound() || !this.IsDiceTaskReward() && !this.IsDiceTaskNewTask())
    }
    IsDiceTaskReward()
    {
        for (var [, t] of this.TaskIdMap)
            if (t.TaskState === Protocol_1.Aki.Protocol.IPc.MVS) return !0;
        return !1
    }
    IsDiceTaskNewTask()
    {
        return this.TaskIdMap.size > this.TaskLookedSet.size
    }
    IsCanUseDice()
    {
        return !this.IsRunningBoardLock() && !this.IsFinishAllRound() && this.IsDiceNum()
    }
    IsDiceNum()
    {
        return 0 < this.GetDiceNum()
    }
    IsRunningBoardLock()
    {
        return !!this.CurrentBoardData?.IsLock()
    }
    GetBoardUnlockRemainTime()
    {
        return this.CurrentBoardData?.GetUnlockRemainTime() ?? 0
    }
    IsRoundReward()
    {
        return this.BoardList.some(t => t.IsCanReceiveReward())
    }
    IsAllGetRoundReward()
    {
        return this.BoardList.every(t => t.IsRewarded)
    }
    IsExistGridReward()
    {
        return this.RewardedGridId < this.GetCurrentGridId()
    }
    UpdateRewardGridId(t)
    {
        this.RewardedGridId = t
    }
    GetDiceNum()
    {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.DiceItemId)
    }
    GetDangoMonopolyInfo()
    {
        return ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.GetInfo(this.Id)
    }
    GetDangoMonopolyBoardList()
    {
        var t = this.GetDangoMonopolyInfo()?.BoardGroupId;
        return t ? ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig.GetBoardList(t) : []
    }
    UpdateCurrentBoard(t)
    {
        this.CurrentBoardData = this.BoardMap.get(t)
    }
    UpdateCurrentGrid(t)
    {
        this.CurrentGridData = this.CurrentBoardData?.GridMap.get(t);
        this.UpdateRunningGrid(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "更新当前格子", ["id", t], ["position";
this.CurrentGridData?.GetPosition()])
    }
    UpdateRunningGrid(t)
    {
        this.RunningGridData = this.CurrentBoardData?.GridMap.get(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "更新进行中格子", ["id", t], ["position";
this.RunningGridData?.GetPosition()]);
        this.RunningGridData?.LogInfo()
    }
    UpdateTargetGrid(t)
    {
        this.TargetGridData = this.CurrentBoardData?.GridMap.get(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "更新目标格子", ["id", t], ["position";
this.TargetGridData?.GetPosition()])
    }
    async MoveDangoEnd()
    {
        this.UpdateCurrentGrid(this.TargetGridData?.Id ?? 0), await this.RequestReceiveGrid();
        this.IsCanApplySpeed = !1;
        this.SetIsDangoMoveProcess(!1), ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.SetPushHintState(!1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyMoveEnd), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyMoveStepStartOrEnd, !1)
    }
    GetTotalRoundNum()
    {
        return this.BoardList.length
    }
    GetFinishedRoundNum()
    {
        return this.BoardList.filter(t => t.IsFinish()).length
    }
    IsFinishAllRound()
    {
        return this.GetFinishedRoundNum() >= this.GetTotalRoundNum()
    }
    GetCurrentBoardPosition()
    {
        return this.CurrentBoardData?.GetPosition() ?? 0
    }
    GetCurrentGridPosition()
    {
        return this.CurrentGridData?.GetPosition() ?? 0
    }
    GetCurrentGridId()
    {
        return this.CurrentGridData?.Id ?? 0
    }
    GetRunningGridId()
    {
        return this.RunningGridData?.Id ?? 0
    }
    UU_()
    {
        return ActivityManager_1.ActivityManager.GetActivityController(this.Type)
    }
    AllUpdateTask(t)
    {
        this.TaskIdMap.forEach(t =>
        {
            t.Recycle()
        });
        this.TaskIdMap.clear();
        this.TaskTypeMap.clear(), t.forEach(t =>
        {
            this.CreateTaskData(t.gps)?.ProtoUpdateData(t)
        });
        this.SortTaskList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyTaskUpdate, 0)
    }
    CreateTaskData(t)
    {
        return this.TaskIdMap.has(t) ? this.TaskIdMap.get(t) : (t = ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.GetTask(t)) ? (t = DangoMonopolyTaskData_1.DangoMonopolyTaskData.Create(t); this.TaskTypeMap.has(t.TaskType) ? this.TaskTypeMap.get(t.TaskType).push(t) : this.TaskTypeMap.set(t.TaskType, [t]); this.TaskIdMap.set(t.Id, t), t) : void 0
    }
    SortTaskList()
    {
        this.TaskTypeMap.forEach(t =>
        {
            t.sort((t, e) => t.GetSortResult(e))
        })
    }
    UpdateTask(t)
    {
        t.forEach(t =>
        {
            this.TaskIdMap.get(t.gps)?.ProtoUpdateData(t)
        });
        this.SortTaskList()
    }
    UpdateTaskEndTime(t)
    {
        for (var [e, i] of Object.entries(t))
        {
            e = this.TaskTypeMap.get(Number(e));
            const o = MathUtils_1.MathUtils.LongToNumber(i);
            e && e.forEach(t =>
            {
                t.SetEndTime(o)
            })
        }
    }
    UpdateBoardReward(t)
    {
        t.forEach(t =>
        {
            this.BoardMap.get(t)?.SetRewarded(!0)
        })
    }
    ProtoDiceResponse(t)
    {
        this.IsCanApplySpeed = !0;
        this.ApplySpeed();
        var e;
        i = t.Mqc?.Eqc ?? 0, [o, a, s] = this.GetMoveStepByData(t.Mqc, t.Sqc);
        a = this.CurrentBoardData?.InitStartMoveDango(a) ?? 0;
        this.BuffIsWhenMoveFire(i) && this.CurrentGridData && (e = this.CurrentGridData.Index + s; e = this.CurrentBoardData?.GridList[e]) && e.UpdateMoveFinishBuffId(i);
        this.CurrentBoardData?.AddRecordTriggerBuff(i);
        this.CurrentBoardData?.AddRollDiceTimes(), UiManager_1.UiManager.OpenView("DangoMonopolyRollDiceView",
        {
            BoardId: this.CurrentBoardData.Id,
            DiceResult: s,
            TriggerBuffId: i,
            TriggerBuffResult: o
        }), a !== t.q11 && Log_1.Log.CheckError() && Log_1.Log.Error("DangoMonopoly", 70, "掷骰子结果不一致", ["client", a], ["server", t.q11], ["response", t])
    }
    GetMoveStepByData(t; e = 0)
    {
        var i = t?.Mqc;
        if (!i?.length) return [0, e, e];
        var t = t.Eqc;
        o = ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.GetProperty(t);
        if (!o) return [0, e, e];
        var o = o.PropertyInfo[0];
        a = i[0] ?? 0;
        switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "投掷结果特性", ["Id", t], ["Type", o]), o)
        {
            case 4:
                return [a, a, e];
            case 6:
                return [e * Math.max(0, a - 1), e * a, e];
            case 5:
            case 7:
                return [0, a, a];
            default:
                return [a, e + a, e]
        }
    }
    ProtoTaskUpdateNotify(t)
    {
        this.UpdateTask(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyTask);
        this.UU_().RefreshActivityRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyTaskUpdate, 0)
    }
    ProtoTaskAddNotify(t)
    {
        t.forEach(t =>
        {
            this.CreateTaskData(t.gps)?.ProtoUpdateData(t)
        });
        this.SortTaskList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyTask);
        this.UU_().RefreshActivityRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyTaskUpdate, 1)
    }
    ProtoTaskRemoveNotify(t)
    {
        t.forEach(e =>
        {
            var t, i;
            o = this.TaskIdMap.get(e);
            o && (this.TaskIdMap.delete(e); this.TaskLookedSet.delete(e), void 0 === (i = (t = this.TaskTypeMap.get(o.TaskType))?.findIndex(t => t.Id === e)) || -1 === i || (t.splice(i, 1), t.length) || this.TaskTypeMap.delete(o.TaskType))
        });
        this.SortTaskList(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyTask);
        this.UU_().RefreshActivityRedDot(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyTaskUpdate, 2)
    }
    ProtoSceneGridInfoNotify(t)
    {
        this.GridToEntityIdMap.clear();
        this.MainRoleDangoEntityId = MathUtils_1.MathUtils.LongToNumber(t.y6c);
        var e, i;
        t = t.wBc;
        for ([e, i] of Object.entries(t))
        {
            var o = Number(e);
            a = MathUtils_1.MathUtils.LongToNumber(i);
            this.GridToEntityIdMap.set(o, a)
        }
        this.InitBoardEntity()
    }
    async InitBoardEntity()
    {
        this.IsBoardEntityInit = !1, await this.BoardInitPromise?.Promise;
        this.BoardInitPromise = new CustomPromise_1.CustomPromise;
        const t = new CustomPromise_1.CustomPromise;
        var e = ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig.GetBattleConfigPath();
        e = (ControllerHolder_1.ControllerHolder.DangoGlobalController.InitGlobalConfig(e, () =>
        {
            t.SetResult()
        }), await t.Promise; this.GetBoardDangoChessList());
        const i = [];
        this.ChessPointParamsMap.clear(), ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig.GetGridPoint(this.Id).forEach(t =>
        {
            var e = this.GetChessBoardPointParams(t);
            i.push(e);
            this.ChessPointParamsMap.set(t.Id, e)
        }), await ControllerHolder_1.ControllerHolder.ChessController.InitChessGameAsync(i, e; this.CurrentBoardData.GetEndGridId()), await NormalLoadingViewGlobalData_1.NormalLoadingViewGlobalData.FinishPromise?.Promise, await this.InitBoardGridUiInfoMap();
        this.BoardInitPromise?.SetResult();
        this.BoardInitPromise = void 0;
        this.IsBoardEntityInit = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyEnterNextRound)
    }
    async DelayUpdateCameraMove()
    {
        await TimerSystem_1.GameplayTimerSystem.Wait(TimerSystem_1.MIN_TIME);
        this.IsShowRoundWelcome(!1) || this.LookAtDango()
    }
    GetBoardDangoChessList()
    {
        const e = [];
        (this.CurrentBoardData?.GridList.filter(t => t.IsExistDango()))?.reverse()?.forEach(t =>
        {
            t = {
                Id: t.Id,
                CreatureDataId: this.GridToEntityIdMap.get(t.Id) ?? 0,
                InitPointId: t.GetDangoRunningGridId()
            };
            e.push(t)
        });
        var t = this.GetDangoId();
        i = this.MainRoleDangoEntityId;
        return e.push(
        {
            Id: t,
            CreatureDataId: i,
            InitPointId: this.GetRunningGridId()
        }), e
    }
    GetChessBoardPointParams(t)
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t.EntityId)?.Transform;
        i = e?.Pos.X ?? 0;
        o = e?.Pos.Y ?? 0;
        a = e?.Pos.Z ?? 0;
        s = e?.Rot?.Y ?? 0;
        r = e?.Rot?.Z ?? 0;
        e = e?.Rot?.X ?? 0;
        return {
            Id: t.Id,
            Location: Vector_1.Vector.Create(i, o, a),
            Rotation: Rotator_1.Rotator.Create(s, r, e),
            SortIndex: t.SortId
        }
    }
    async InitBoardGridUiInfoMap()
    {
        await this.BoardGridUiInfoPromise;
        this.ClearBoardGridUiInfoMap();
        var t = this.CurrentBoardData?.GridList;
        if (t)
        {
            t = t.filter(t => t.IsExistItem());
            const i = [];
            t.forEach(t =>
            {
                var e = new DangoMonopolyGridInfoPanel_1.DangoMonopolyGridInfoPanel;
                i.push(e.Init(t, this));
                this.BoardGridUiInfoMap.set(t.Id, e)
            });
            this.BoardGridUiInfoPromise = Promise.all(i), (await this.BoardGridUiInfoPromise).forEach(t =>
            {
                t.UpdateHeight()
            });
            this.BoardGridUiInfoPromise = void 0
        }
    }
    async UpdateBoardGridUiInfoShow(e)
    {
        await this.BoardGridUiInfoPromise;
        this.BoardGridUiInfoMap.forEach(t =>
        {
            t.SetActive(e)
        })
    }
    GetGridEntityInfoAddHeight(t, e)
    {
        return this.GetRunningGridId() === t && 0 < (t = this.GetMainRoleDangoHeight()) ? t : this.Fa1 + e
    }
    GetMainRoleDangoHeight()
    {
        var t;
        e = this.MainRoleDangoEntityId;
        e = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
        return e?.Valid && e.IsInit && e.Entity ? (t = (e = e.Entity.GetComponent(1)?.SkeletalMesh?.Bounds)?.BoxExtent.Z ?? 0, (e?.Origin.Z ?? 0) + 2 * t) : 0
    }
    ClearBoardGridUiInfoMap()
    {
        this.BoardGridUiInfoMap.forEach(t =>
        {
            t.Destroy()
        });
        this.BoardGridUiInfoMap.clear()
    }
    LookAtDango(t; e = 0)
    {
        var i;
        o = ModelManager_1.ModelManager.DangoGlobalModel.Config;
        o && 5 === ModelManager_1.ModelManager.CameraModel.MainModel.CameraMode && (t = t ?? this.GetMoveDangoId(); t = this.GridToEntityIdMap.get(t) ?? this.MainRoleDangoEntityId, (t = ModelManager_1.ModelManager.CreatureModel.GetEntity(t))?.Valid) && t.IsInit && t.Entity && (t = t.Entity.GetComponent(2)?.ActorLocationProxy) && (i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FreeCamera.DisplayComponent.CameraActor)?.IsValid() && (Vector_1.Vector.Create().FromUeVector(i.D_K2_GetActorLocation()); i = o.BeforeMoveCameraArmLength, ControllerHolder_1.ControllerHolder.CameraController.MainModel.FreeCamera.LogicComponent.ApplyCameraBlend(t, void 0, i, e, o.BeforeMoveCameraCurve, o.BeforeMoveCameraFov, void 0))
    }
    SetIsDangoMoveProcess(t)
    {
        this.IsDangoMoveProcess = t
    }
    RequestUseDice()
    {
        return !!this.IsCanUseDice() && (this.SetIsDangoMoveProcess(!0), ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.SetPushHintState(!0); this.UU_().RequestDice(), !0)
    }
    RequestReceiveTask(t; e = !1)
    {
        var i = this.TaskIdMap.get(t);
        if (i?.IsCanReceive())
        {
            const o = [];
            e ? this.TaskTypeMap.get(i.TaskType)?.filter(t => t.IsCanReceive()).forEach(t => o.push(t.Id)) : o.push(t);
            this.UU_().RequestReceiveTaskReward(o)
        }
    }
    RequestReceiveBoard(t; e = !1)
    {
        const i = [];
        e ? this.BoardList.filter(t => t.IsCanReceiveReward()).forEach(t => i.push(t.Id)) : i.push(t);
        this.UU_().RequestReceiveBoardReward(i)
    }
    ProtoReceiveBoardRewardResponse(t)
    {
        this.UpdateBoardReward(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyBoardRewardUpdate)
    }
    async RequestReceiveGrid()
    {
        await this.UU_().RequestReceiveGridReward()
    }
    ProtoReceiveGridRewardResponse()
    {
        this.UpdateRewardGridId(this.GetCurrentGridId()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyGridRewardUpdate)
    }
    RequestEnterDangoMonopoly()
    {
        var t = Protocol_1.Aki.Protocol.nBc.create();
        t = (t.w6n = this.Id; ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.nBc = t; this.DangoMonopolyInstanceId);
        e = ModelManager_1.ModelManager.RoleModel.GetRoleSystemRoleList().slice(0, 3);
        ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(t, e, 0, 0)
    }
    async CheckEnterNextRound()
    {
        return !!this.CurrentBoardData?.IsFinish() && !this.IsFinishAllRound() && (await this.RequestEnterNextRound(), !0)
    }
    async RequestEnterNextRound()
    {
        ModelManager_1.ModelManager.ChessModel.ClearAll(), await this.UU_().RequestEnterNextBoard()
    }
    ProtoEnterNextBoardResponse(t)
    {
        this.UpdateCurrentBoard(t.cS_);
        this.CurrentBoardData?.UpdateUnlockTime(t.O11);
        t = this.CurrentBoardData?.GetStartGridId() ?? 0;
        this.UpdateCurrentGrid(t);
        this.UpdateRewardGridId(0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyNum), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyRound), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyTask)
    }
    OpenViewDiceTask()
    {
        UiManager_1.UiManager.OpenView("DangoMonopolyTaskView",
        {
            TaskList: this.vVc()
        })
    }
    OpenViewDangoMonopolyMain()
    {
        UiManager_1.UiManager.OpenView("DangoMonopolyMainView")
    }
    OpenViewDangoMonopolyTransition(t)
    {
        UiManager_1.UiManager.OpenView("DangoMonopolyTransitionView",
        {
            TransitionCallback: t
        })
    }
    OpenViewDangoTips(t; e = 0)
    {
        var i = ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.GetProperty(t);
        o = i?.Title ?? t.toString();
        o = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(o, o);
        a = DangoMonopolyDefine_1.dangoMonopolyTextKey.DangoMonopolyBuffTips;
        a = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(a, o);
        o = (this.BoardMap.get(e) ?? this.CurrentBoardData)?.GetDangoIdByBuffId(t) ?? 0;
        o = DangoManager_1.DangoManager.GetDangoData(o)?.IconAttack;
        this.CheckOpenDangoTips(
        {
            Text: a,
            Icon: o
        }), Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "添加展示特性", ["Id", t], ["Type", i?.PropertyInfo[0]], ["BoardId", e])
    }
    async CheckOpenDangoTips(t)
    {
        this.DangoTipsList.push(t), await this.DangoTipsPromise?.Promise, UiManager_1.UiManager.IsViewOpen("DangoMonopolyTipsView") || (this.DangoTipsPromise = new CustomPromise_1.CustomPromise, UiManager_1.UiManager.OpenView("DangoMonopolyTipsView",
        {
            TipsTextList: this.DangoTipsList,
            ShowTime: DangoMonopolyDefine_1.DANGO_MONOPOLY_TIPS_SHOW_TIME
        }, () =>
        {
            this.DangoTipsPromise?.SetResult()
        }), await this.DangoTipsPromise?.Promise; this.DangoTipsPromise = void 0)
    }
    yVc(t)
    {
        switch (t)
        {
            case 0:
                return ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(DangoMonopolyDefine_1.dangoMonopolyTextKey.DailyTask, DangoMonopolyDefine_1.dangoMonopolyTextKey.DailyTask);
            case 1:
                return ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(DangoMonopolyDefine_1.dangoMonopolyTextKey.WeeklyTask, DangoMonopolyDefine_1.dangoMonopolyTextKey.WeeklyTask);
            default:
                return ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(DangoMonopolyDefine_1.dangoMonopolyTextKey.OnceTask, DangoMonopolyDefine_1.dangoMonopolyTextKey.OnceTask)
        }
    }
    vVc()
    {
        var t, e;
        i = [];
        for ([t, e] of this.TaskTypeMap) i.push(
        {
            TaskType: t,
            TaskList: e,
            TaskTypeName: this.yVc(t),
            EndTime: e[0]?.EndTime ?? 0
        });
        return i
    }
    ln1(t)
    {
        UE.GameplayStatics.SetGlobalTimeDilation(GlobalData_1.GlobalData.World, t ?? this.Speed)
    }
    ResetSpeed()
    {
        this.ln1(1)
    }
    ApplySpeed()
    {
        return !!this.IsCanApplySpeed && (this.ln1(), !0)
    }
    SetActivitySpeed(t)
    {
        t = t ? this.SVc(t) : this.MVc();
        this.Speed = t;
        this.ApplySpeed()
    }
    SaveSpeedToLocal(t)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolySpeed, t ?? this.Speed)
    }
    SaveLastEnterBoardIdToLocal(t)
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolyLastEnterBoard, t ?? this.LastEnterBoardId)
    }
    ReadLocalSpeed()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolySpeed) ?? 1
    }
    ReadLocalLastEnterBoardId()
    {
        return LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolyLastEnterBoard) ?? 0
    }
    InitLocalData()
    {
        LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolyActivityId) !== this.Id ? (LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolyActivityId; this.Id); this.Speed = 1; this.LastEnterBoardId = 0; this.SaveSpeedToLocal(this.Speed); this.SaveLastEnterBoardIdToLocal(this.LastEnterBoardId); this.SaveNewTaskToLocal()) : (this.Speed = this.ReadLocalSpeed(); this.LastEnterBoardId = this.ReadLocalLastEnterBoardId(); this.ReadNewTaskFromLocal())
    }
    SaveLocalData()
    {
        this.SaveSpeedToLocal();
        this.SaveLastEnterBoardIdToLocal()
    }
    SaveNewTaskToLocal()
    {
        LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolyNewTask; this.TaskLookedSet)
    }
    ReadNewTaskFromLocal()
    {
        this.TaskLookedSet = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.DangoMonopolyNewTask) ?? new Set
    }
    AddNewTaskIdList(t)
    {
        t = t.filter(t => !this.TaskLookedSet.has(t));
        if (t.length <= 0) return !1;
        for (const e of t) this.TaskLookedSet.add(e);
        return this.SaveNewTaskToLocal(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RedDotUpdateDangoMonopolyTask);
        this.UU_().RefreshActivityRedDot(), !0
    }
    SVc(e)
    {
        return this.DangoMonopolyRangeSpeed.find(t => t === e) ?? 1
    }
    MVc()
    {
        var t = this.DangoMonopolyRangeSpeed.findIndex(t => t === this.Speed);
        return -1 === t ? 1 : t + 1 >= this.DangoMonopolyRangeSpeed.length ? this.DangoMonopolyRangeSpeed[0] : this.DangoMonopolyRangeSpeed[t + 1]
    }
    GetSumGridProgress()
    {
        const e = {
            Finish: 0,
            Total: 0
        };
        return this.BoardList.forEach(t =>
        {
            e.Finish += t.GetFinishGridNum(), e.Total += t.GridList.length
        }), e.Finish / e.Total
    }
    GetSpeedStr()
    {
        return "X" + this.Speed.toFixed(1)
    }
    async CheckShowRoundWelcomeProcess()
    {
        return !!this.IsShowRoundWelcome() && (await this.ShowRoundWelcomeProcess(), !0)
    }
    async ShowRoundWelcomeProcess()
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyStartShowProcess), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FreeCamera?.LogicComponent?.ResetToInit(), await this.ShowRoundWelcome(), AudioSystem_1.AudioSystem.PostEvent("play_ui_fx_spl_rsnt_weapon_cam_in"), await this.MoveCameraToMainDango(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.DangoMonopolyEndShowProcess)
    }
    IsShowRoundWelcome(t = !0)
    {
        return !(1 < this.GetCurrentGridPosition() || this.LastEnterBoardId === this.CurrentBoardData.Id || (t && (this.LastEnterBoardId = this.CurrentBoardData.Id), 0))
    }
    async ShowRoundWelcome()
    {
        await this.DangoWelcomePromise?.Promise;
        var t = this.CurrentBoardData.Id;
        e = DangoMonopolyDefine_1.dangoMonopolyTextKey.DangoMonopolyRoundSum;
        i = this.GetCurrentBoardPosition();
        e = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(e, i.toString());
        this.DangoWelcomePromise = new CustomPromise_1.CustomPromise, UiManager_1.UiManager.OpenView("DangoMonopolyRoundShowView",
        {
            BoardId: t,
            TipsText: e,
            ShowTime: 5e3,
            Promise: this.DangoWelcomePromise
        }), await this.DangoWelcomePromise?.Promise
    }
    async MoveCameraToMainDango()
    {
        await this.MoveCameraPromise?.Promise;
        var t = this.GetMoveDangoId();
        t = this.GridToEntityIdMap.get(t) ?? this.MainRoleDangoEntityId;
        t = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t)?.Entity?.GetComponent(1)?.ActorLocationProxy;
        t && (UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0); this.MoveCameraPromise = new CustomPromise_1.CustomPromise, ControllerHolder_1.ControllerHolder.DangoGlobalController.ApplyDangoBeforeMoveCamera(t, () =>
        {
            this.MoveCameraPromise?.SetResult()
        }), await this.MoveCameraPromise?.Promise; this.MoveCameraPromise = void 0, UiLayer_1.UiLayer.SetShowNormalMaskLayer(!1))
    }
    async MoveCameraToOverview()
    {
        var t;
        e = ModelManager_1.ModelManager.DangoGlobalModel.Config;
        e && (await this.MoveCameraPromise?.Promise; this.MoveCameraPromise = new CustomPromise_1.CustomPromise; t = e.BeforeMoveCameraBlendTimeFar; e = e.BeforeMoveCameraCurve, UiLayer_1.UiLayer.SetShowNormalMaskLayer(!0), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FreeCamera?.LogicComponent?.ResetToInit(t, e, () =>
        {
            this.MoveCameraPromise?.SetResult()
        }), await this.MoveCameraPromise.Promise; this.MoveCameraPromise = void 0, UiLayer_1.UiLayer.SetShowNormalMaskLayer(!1))
    }
    GetBuffShowType(t)
    {
        if (t <= 0) return 0;
        var e = ConfigManager_1.ConfigManager.ActivityDangoMonopolyConfig?.GetProperty(t);
        t = e?.PropertyInfo[0];
        if (!t) return 0;
        switch (t)
        {
            case 3:
                return e?.PropertyInfo[4] ?? 1;
            case 7:
            case 5:
                return 0;
            case 2:
                return 2
        }
        return 1
    }
    BuffIsWhenMoveFire(t)
    {
        return 2 === this.GetBuffShowType(t)
    }
    BuffIsAfterRollDiceFire(t)
    {
        return 1 === this.GetBuffShowType(t)
    }
    BuffIsImplicit(t)
    {
        return 0 === this.GetBuffShowType(t)
    }
    GetItemShowList(t)
    {
        var e = [];
        const i = new Map;
        o = new Map;
        return t.forEach(t =>
        {
            t.IsDouble && (i.has(t.Id) ? i.get(t.Id).Count += t.Num : i.set(t.Id, new RewardItemData_1.RewardItemData(t.Id, t.Num, t.UniqueId, 2))), o.has(t.Id) ? o.get(t.Id).Count += t.Num : o.set(t.Id, new RewardItemData_1.RewardItemData(t.Id, t.Num, t.UniqueId))
        }), e.push(...i.values(), ...o.values()), e.sort((t, e) =>
        {
            var i = t.GetDropItemType();
            o = e.GetDropItemType();
            return i !== o ? o - i : t.ConfigId - e.ConfigId
        }), e
    }
    ProtoRewardNotify(t)
    {
        var e = t.x9n;
        ControllerHolder_1.ControllerHolder.ItemRewardController.GetRewardViewReasonArray().includes(e) && (t = t.Jp1.map(t => (
        {
            Id: t.L8n,
            Num: t.UVn,
            IsDouble: 1 < t.zp1,
            UniqueId: 0
        })); t = this.GetItemShowList(t); e = ConfigManager_1.ConfigManager.ItemRewardConfig.GetRewardViewFromSourceConfig(e)?.RewardViewId ?? 0, ItemRewardController_1.ItemRewardController.OpenCommonRewardView(e, t))
    }
    IsInTheDungeon()
    {
        var t = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return 35 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)?.InstSubType
    }
    GetBoardRemainTimeStr()
    {
        var t = DangoMonopolyDefine_1.dangoMonopolyTextKey.DangoMonopolyBoardLockTips;
        e = this.GetBoardUnlockRemainTime();
        e = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(e);
        return ConfigManager_1.ConfigManager.TextConfig.GetMultiText(t, e.CountDownText)
    }
    RecordKismetSetting()
    {
        this.KismetSettingOutline = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.NGX.DLSS.Enable"), 0 !== this.KismetSettingOutline && UE.KuroSequencePerformanceManager.SimpleExecuteCommand("r.NGX.DLSS.Enable 0")
    }
    ResetKismetSetting()
    {
        this.KismetSettingOutline && UE.KuroSequencePerformanceManager.SimpleExecuteCommand("r.NGX.DLSS.Enable " + this.KismetSettingOutline)
    }
    GameplayExit()
    {
        this.ResetSpeed();
        this.ClearBoardGridUiInfoMap();
        this.SaveLocalData();
        this.ResetKismetSetting();
        this.BoardInitPromise?.SetResult();
        this.DangoTipsPromise?.SetResult();
        this.DangoWelcomePromise?.SetResult();
        this.MoveCameraPromise?.SetResult();
        this.IsCanApplySpeed = !1;
        this.IsDangoMoveProcess && (this.SetIsDangoMoveProcess(!1); this.UpdateCurrentGrid(this.TargetGridData?.Id ?? 0))
    }
    LogInfo()
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoMonopoly", 70, "团子大富翁Data信息", ["活动Id";
this.Id], ["当前棋盘Id";
this.CurrentBoardData?.Id], ["上次进入的棋盘Id";
this.LastEnterBoardId], ["格子Id";
this.RunningGridData?.Id], ["格子位置";
this.RunningGridData?.GetPosition()], ["主角团子Id";
this.Dango?.Id], ["主角团子实体id";
this.MainRoleDangoEntityId], ["移动的团子Id";
this.GetMoveDangoId()], ["副本Id";
this.DangoMonopolyInstanceId], ["活动倍速";
this.Speed], ["当前轮次";
this.GetCurrentBoardPosition()], ["总轮次";
this.GetTotalRoundNum()], ["完成轮次";
this.GetFinishedRoundNum()], ["是否完成所有轮次";
this.IsFinishAllRound()], ["棋盘是否锁定";
this.IsRunningBoardLock()], ["棋盘剩余时间";
this.GetBoardUnlockRemainTime()], ["是否可以加速";
this.IsCanApplySpeed], ["是否可以投掷";
this.IsCanUseDice()], ["骰子数量";
this.GetDiceNum()], ["已领取的格子Id";
this.RewardedGridId], ["是否可以领取格子奖励";
this.IsExistGridReward()], ["是否可以领取轮次奖励";
this.IsRoundReward()], ["轮次奖励是否都领取完毕";
this.IsAllGetRoundReward()], ["是否可以领取任务奖励";
this.IsDiceTaskReward()], ["骰子任务是否有新任务未查看";
this.IsDiceTaskNewTask()], ["本地记录的任务Id列表", Array.from(this.TaskLookedSet)], ["是否需要展示轮次欢迎";
this.IsShowRoundWelcome(!1)])
    }
}
__decorate([Macro_1.MethodPruner], ActivityDangoMonopolyData.prototype, "LogInfo", null);
exports.ActivityDangoMonopolyData = ActivityDangoMonopolyData;
//# sourceMappingURL=ActivityDangoMonopolyData.js.map
