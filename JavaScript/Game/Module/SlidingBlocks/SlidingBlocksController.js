"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    TetrisStyleConfigAll_1 = require("../../../Core/Define/ConfigQuery/TetrisStyleConfigAll"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    GenericPromptDefine_1 = require("../GenericPrompt/GenericPromptDefine"),
    LogReportDefine_1 = require("../LogReport/LogReportDefine"),
    VehicleStreamDefine_1 = require("../VehicleStream/VehicleStreamDefine"),
    SlidingBlocksDefine_1 = require("./SlidingBlocksDefine"),
    SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil"),
    Tetromino_1 = require("./Tetromino");
class SlidingBlocksController extends ControllerBase_1.ControllerBase {
    static Init() {
        var e = super.Init();
        return this.sCe(), this.OnRegisterNetEvent(), e
    }
    static Clear() {
        return this.aCe(), this.OnUnRegisterNetEvent(), super.Clear()
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(25852, this.NJC), Net_1.Net.Register(22234, this.VJC)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25852), Net_1.Net.UnRegister(22234)
    }
    static zCp(o) {
        var e, i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.Context;
        i ? (e = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeOwnerId(i.TreeIncId), e =
            Protocol_1.Aki.Protocol.Bfp.create({
                d9n: e ?? 0,
                C9n: MathUtils_1.MathUtils.BigIntToLong(i.TreeIncId),
                b5n: i.NodeId
            }), Net_1.Net.Call(22503, e, e => {
                o?.()
            })) : Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
            "RequestToPlayMainLineSequence:Context为空")
    }
    static async StartGame(e, o) {
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "StartGame失败，找不到游戏配置"), !
        1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "BeforeStartGame");
        var i = SlidingBlocksController.tLC(e.OriginPosEntityId);
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
            "StartGame失败，找不到原点位置实体配置"), !1;
        const t = ModelManager_1.ModelManager.SlidingBlocksModel;
        if (!await t.InitGameData(e, i, o)) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks",
            18, "StartGame失败，初始化GameData失败"), !1;
        SlidingBlocksController.Wpp(o.TreeConfigId);
        e = t.GameData;
        if (await SlidingBlocksController.iLC(), await SlidingBlocksController.rLC(),
            await SlidingBlocksController.Pup(e), e.CubeDestroyEffect = await SlidingBlocksController
            .PreloadCubeDestroyEffect(SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetMinoDestroyEffectPath(e
                .PlayMode)), await SlidingBlocksController.fxp(e), "MainLine" !== e.PlayMode) {
            const t = ModelManager_1.ModelManager.SlidingBlocksModel;
            await UiManager_1.UiManager.OpenViewAsync("TetrisGameView"), await ControllerHolder_1
                .ControllerHolder.LevelLoadingController.WaitCloseLoading(24), Log_1.Log.CheckDebug() && Log_1
                .Log.Debug("SlidingBlocks", 18, "AfterLoading，倒计时开始", ["Mode", t.GameData.PlayMode]),
                await SlidingBlocksController.JTp(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks",
                    18, "倒计时结束", ["Mode", t.GameData.PlayMode])
        } else await UiManager_1.UiManager.OpenViewAsync("TetrisGameView"), await ControllerHolder_1
            .ControllerHolder.LevelLoadingController.WaitCloseLoading(24), await SlidingBlocksController.oLC(e);
        return t.EnterNextStage(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "StartGame", [
            "Mode", t.GameData.PlayMode
        ]), !0
    }
    static async JTp() {
        await UiManager_1.UiManager.OpenViewAsync("LevelGamePlayPrepareCountDown", {
            CountDownNum: 3,
            TidText: "TeddyBear_Start"
        }), this.x3p = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.Add(EventDefine_1
            .EEventName.CloseView, this.B3p), await this.x3p.Promise, EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.CloseView, this.B3p)
    }
    static SendGameEnd(i) {
        var t = ModelManager_1.ModelManager.SlidingBlocksModel;
        if (t.IsGameRunning) {
            t.SwitchStage(3);
            var l, r, n, a = t.GameData;
            a.GameEndReason = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "SendGameEnd", [
                "reason", i
            ]);
            let e = !1,
                o = !0;
            switch (i) {
                case 3:
                case 2:
                    e = !0;
                    break;
                case 6:
                    o = !1;
                    break;
                case 4:
                    SlidingBlocksController.Cxp(a), SlidingBlocksController.pxp(a)
            }
            "Endless" === a.PlayMode && (e = !a.Targets?.length || (l = a.Targets[0].Score, a.Score >= l)), o ?
                (l = a.Context) ? (r = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeOwnerId(
                        l.TreeIncId), (n = Protocol_1.Aki.Protocol.kIC.create())
                    .d9n = r ?? 0, n.C9n = MathUtils_1.MathUtils.BigIntToLong(l.TreeIncId), n.b5n = l.NodeId, n
                    .ulu = e, n.SMs = t.GameData.Score, Net_1.Net.Call(28682, n, e => {
                        e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && (e = ConfigManager_1.ConfigManager
                                .ErrorCodeConfig.GetTextByErrorId(e.BEs), Log_1.Log.CheckError()) && Log_1
                            .Log.Error("GeneralLogicTree", 18, e)
                    })) : Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
                    "SendGameEnd:Context为空", ["reason", i]) : (a.ServerData.IsWin = !1, t.SwitchStage(4))
        }
    }
    static async Cxp(i) {
        if (Global_1.Global.BaseCharacter) {
            i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetDeadFailEffectPath(i.PlayMode);
            let e = new CustomPromise_1.CustomPromise;
            i = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, Global_1.Global
                .BaseCharacter.CharacterActorComponent?.ActorTransform, i, "PlayDeadEffect", void 0, 3,
                void 0, () => {
                    e.SetResult()
                });
            await e.Promise;
            let o = 0;
            var t = EffectSystem_1.EffectSystem.GetEffectModel(i);
            t && (t = t.StartTime, o = Math.max(o, t)), o && (e = new CustomPromise_1.CustomPromise,
                    TimerSystem_1.TimerSystem.Delay(() => {
                        e.SetResult()
                    }, o * TimeUtil_1.TimeUtil.InverseMillisecond), await e.Promise), EffectSystem_1
                .EffectSystem.StopEffectById(i, "SlidingBlocksController.PlayFailEffect", !0)
        }
    }
    static async pxp(e) {
        var o;
        Global_1.Global.BaseCharacter && (o = Global_1.Global.BaseCharacter.CharRenderingComponent, this.vxp =
            new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.AddWithTarget(o, EventDefine_1
                .EEventName.OnRemoveMaterialController, this.var), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("SlidingBlocks", 18, "开始溶解"), o.RemoveMaterialControllerDataWithEnding(e
                .CharacterOutlineEffectHandle), await this.vxp.Promise, EventSystem_1.EventSystem
            .RemoveWithTarget(o, EventDefine_1.EEventName.OnRemoveMaterialController, this.var), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "结束溶解"), Global_1.Global.BaseCharacter
            .SetActorHiddenInGame(!0))
    }
    static OnGameEnd(e) {
        "MainLine" === ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode && ModelManager_1
            .ModelManager.SlidingBlocksModel.SwitchStage(4)
    }
    static DestroyGameplay() {
        ModelManager_1.ModelManager.SlidingBlocksModel.SwitchStage(6)
    }
    static SpawnTetrominoOnMainLineMode(e) {
        var o = ModelManager_1.ModelManager.SlidingBlocksModel;
        return o.IsGameRunning ? "MainLine" !== (o = o.GameData)
            .PlayMode ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
                "SpawnTetrominoOnMainLineMode:玩法不是主线模式"), !1) : SlidingBlocksController.nLC(e, o) : (Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("SlidingBlocks", 18, "SpawnTetrominoOnMainLineMode:玩法不在进行中"), !1)
    }
    static MainLineModeTriggerDelayFall(e) {
        var o = ModelManager_1.ModelManager.SlidingBlocksModel;
        if (o.IsGameRunning) {
            o = o.GameData;
            if ("MainLine" !== o.PlayMode) Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
                "MainLineModeTriggerDelayFall:玩法不是主线模式");
            else
                for (const i of o.AllTetrominoList) 2 === i.GetState() && i.SetState(3)
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("SlidingBlocks", 18,
            "MainLineModeTriggerDelayFall:玩法不在进行中")
    }
    static MainLineModeGameComplete(e) {
        var o = ModelManager_1.ModelManager.SlidingBlocksModel;
        return o.IsGameRunning ? "MainLine" !== (o = o.GameData)
            .PlayMode ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
                "MainLineModeGameComplete:玩法不是主线模式"), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "SlidingBlocks", 18, "MainLineModeGameComplete"), o.MainLineGameCompleteTriggered = !0,
                SlidingBlocksController.sLC(0, o), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                "SlidingBlocks", 18, "MainLineModeGameComplete:玩法不在进行中"), !1)
    }
    static OnTick(e) {
        var o, i = ModelManager_1.ModelManager.SlidingBlocksModel;
        i && (o = i.GameData, SlidingBlocksController.IJo(o), i.GameStage < 2 || (e = Time_1.Time.TimeDilation *
            e, 2 === i.GameStage && (SlidingBlocksController.sLC(e, o), SlidingBlocksController.aLC(o),
                SlidingBlocksController._LC(e, o), SlidingBlocksController.Uup(o),
                SlidingBlocksController.pLC(o)), SlidingBlocksController.hLC(e, o),
            SlidingBlocksController.lLC(e, o)))
    }
    static jJC(e, o) {
        o.SpeedUpTime += e * TimeUtil_1.TimeUtil.Millisecond;
        e = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.EndlessModeSpeedUpInterval;
        o.SpeedUpTime >= e && (o.SpeedLevel++, o.SpeedUpTime -= e, SlidingBlocksController.OpenAudio(o.AudioData
            .GameSpeedUpAudio), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .SlidingBlockCheckLineClear))
    }
    static $JC(e) {
        var o = e.InitPrepareTime,
            i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.SingleControlTimeReduce;
        e.PrepareTime = Math.max(SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.MinCubeControlTime, o - (e
            .SpeedLevel - 1) * i)
    }
    static sLC(e, o) {
        switch (o.PlayMode) {
            case "Normal":
                o.Time && (o.Time = Math.max(o.Time - e * TimeUtil_1.TimeUtil.Millisecond, 0), o.Time <= 0) &&
                    SlidingBlocksController.SendGameEnd(2);
                break;
            case "MainLine":
                o.MainLineSequenceStart ? (o.MainLineGameCompleteTriggered || SlidingBlocksController.uLC(o
                        .SequenceEntityPbDataId)) && SlidingBlocksController.SendGameEnd(3) :
                    SlidingBlocksController.uLC(o.SequenceEntityPbDataId) || (o.MainLineSequenceStart = !0);
                break;
            case "Endless":
                SlidingBlocksController.jJC(e, o), SlidingBlocksController.$JC(o)
        }
    }
    static uLC(e) {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        return !(!e || !e.IsInit || !(e = e.Entity?.GetComponent(177)) || e.IsPlaying())
    }
    static aLC(e) {
        var o, i;
        e.OriginTransform && (i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) &&
            (e.OriginTransform.InverseTransformPosition(i, SlidingBlocksController.cLC), i = (
                    SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting?.CubeSize ?? 1.8) * VehicleStreamDefine_1
                .METER_TO_CENTIMETER, o = SlidingBlocksController.cLC.X / i, i = -SlidingBlocksController.cLC
                .Z / i, o = SlidingBlocksUtil_1.SlidingBlocksUtil.StandardSmoothCoordToCellCenter(o), i =
                SlidingBlocksUtil_1.SlidingBlocksUtil.StandardSmoothCoordToCellCenter(i), e.PlayerCoord.Set(o,
                    i), e.IsProcessLineClear || ModelManager_1.ModelManager.SlidingBlocksModel
                .CheckGridOccupied(e.PlayerCoord.X, e.PlayerCoord.Y) && SlidingBlocksController.vLC())
    }
    static lLC(e, o) {
        for (const i of o.AllTetrominoList) 6 !== i.GetState() && i.OnTick(e, o)
    }
    static hLC(e, o) {
        for (var [, i] of o.TickMinos) i.OnTick(e)
    }
    static Uup(i) {
        if ("MainLine" !== i.PlayMode) {
            let o = !1;
            for (let e = .5; e < 2.5; e++) {
                var t = i.GridRows.get(e);
                if (t && !t.CheckEmpty()) {
                    o = !0;
                    break
                }
            }
            var e, l;
            o ? i.AreaLoop2EffectHandle || (e = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting
                .NormalModeAreaLoopEffect2.ToAssetPathName(), l = SlidingBlocksUtil_1.SlidingBlocksUtil
                .GetWorldLocationByCoord(i.GridSize.X / 2, i.GridSize.Y / 2, i.OriginTransform), i
                .AreaLoop2EffectHandle = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData
                    .World, new UE.TransformDouble(i.OriginTransform.GetRotation()
                        .ToUeQuat(), l.ToUeVector(), Vector_1.Vector.OneVectorDouble), e,
                    "SlidingBlocksController.UpdateMinoTriggerTopEffect", void 0, 3)) : (EffectSystem_1
                .EffectSystem.StopEffectById(i.AreaLoop2EffectHandle,
                    "SlidingBlocksController.UpdateMinoTriggerTopEffect", !0), i.AreaLoop2EffectHandle = 0)
        }
    }
    static _LC(e, o) {
        switch (o.PlayMode) {
            case "Normal":
            case "Endless":
                SlidingBlocksController.dLC(e, o)
        }
    }
    static dLC(e, o) {
        var i, t;
        o.CurTetromino || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "开始生成Tetromino"), o
            .NextTetrominoSpawnCd -= e, 0 < o.NextTetrominoSpawnCd) || (!(e = SlidingBlocksController.mLC(
            o)) || o.CurSpawnTetrominoListIndex >= e.length ? Log_1.Log.CheckError() && Log_1.Log.Error(
            "SlidingBlocks", 18, "UpdateBlocksSpawn：找不到可生成的组合方块") : ((i = (e = e[o
                    .CurSpawnTetrominoListIndex])
                .Board)
            .BoardSize ? (e = new Tetromino_1.Tetromino(e.Type, i.BoardSize.X, 0, o.FallSpeed, 0, 1, o
                    .PrepareTime), t = o.PlayerCoord.X, e.Init(i, t), ModelManager_1.ModelManager
                .SlidingBlocksModel.SetCurTetromino(e)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "SlidingBlocks", 18, "UpdateBlocksSpawn：可生成组合方块的BoardSize没配置"), SlidingBlocksController
            .gLC(o)))
    }
    static gLC(e) {
        e.CurSpawnTetrominoList && (e.CurSpawnTetrominoListIndex++, e.CurSpawnTetrominoListIndex >= e
            .CurSpawnTetrominoList.length) && (e.CurSpawnTetrominoList = void 0, this.mLC(e))
    }
    static mLC(e) {
        return e.CurSpawnTetrominoList || (e.CurSpawnTetrominoList = SlidingBlocksController.fLC(e
            .AvailableTetrominoConfigs), e.CurSpawnTetrominoListIndex = 0), e.CurSpawnTetrominoList
    }
    static fLC(e) {
        var o = [...e];
        for (let e = o.length - 1; 0 < e; e--) {
            var i = Math.floor(Math.random() * (e + 1));
            [o[e], o[i]] = [o[i], o[e]]
        }
        return o
    }
    static nLC(o, e) {
        var i, t, l = e.AvailableTetrominoConfigs.findIndex(e => e.ShapeName === o.ShapeName);
        return l < 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
            "SpawnTetrominoOnMainLineMode:找不到Tetromino配置", ["ShapeName", o.ShapeName]), !1) : (l = e
            .AvailableTetrominoConfigs[l], i = SlidingBlocksUtil_1.SlidingBlocksUtil
            .ConvertToTetrisRotationState(o.Rotation), i = new Tetromino_1.Tetromino(l.Type, l.Board
                .BoardSize.X, i, o.FallSpeed ?? e.FallSpeed, o.FallAcceleration ?? 0, o.IsDelayFall ? 2 : 3,
                e.PrepareTime), e = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertConfigCoordToSmooth(o
                .PosIndex), t = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertConfigCoordToSmooth(o
                .HeightIndex), i.Init(l.Board, e, t), ModelManager_1.ModelManager.SlidingBlocksModel
            .SetCurTetromino(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18,
                "SpawnTetromino:MainLineMode", ["ConfigPos", `(${o.PosIndex},${o.HeightIndex})`], ["Pos",
                    `(${e},${t})`
                ]), !0)
    }
    static sCe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SlidingBlockGameStageChanged,
            SlidingBlocksController.CLC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .SlidingBlockSqueezePlayer, SlidingBlocksController.vLC), EventSystem_1.EventSystem.Add(
            EventDefine_1.EEventName.ShowTypeChange, this.lEa)
    }
    static aCe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SlidingBlockGameStageChanged,
            SlidingBlocksController.CLC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .SlidingBlockSqueezePlayer, SlidingBlocksController.vLC), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.ShowTypeChange, this.lEa)
    }
    static async zTp(e) {
        let o = !0;
        switch (e.PlayMode) {
            case "MainLine":
                await UiManager_1.UiManager.CloseViewAsync("TetrisGameView");
                break;
            case "Normal":
            case "Endless":
                o = await SlidingBlocksController.hbp(e)
        }
        o && SlidingBlocksController.GameplayFinishLogReport(e), TimerSystem_1.TimerSystem.Next(() => {
            ModelManager_1.ModelManager.SlidingBlocksModel.SwitchStage(o ? 5 : 2)
        })
    }
    static yxp(e) {
        for (const o of e.AllTetrominoList) o.Clear();
        e.AllTetrominoList.length = 0
    }
    static async hbp(e) {
        var o = e.ServerData,
            i = 6 === e.GameEndReason;
        if (i || (ControllerHolder_1.ControllerHolder.SlidingBlocksController.OpenAudio(o.IsWin ? e.AudioData
                    .SuccessAudio : e.AudioData.FailAudio), l = o.IsWin ? 5 : 4, ControllerHolder_1
                .ControllerHolder.GenericPromptController.ShowPromptByItsType(l), this.k3p =
                GenericPromptDefine_1.genericPromptView[l], this.q3p = new CustomPromise_1.CustomPromise,
                EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnViewShow, this.G3p), await this.q3p
                .Promise), o.IsWin) return await UiManager_1.UiManager.OpenViewAsync("TetrisSettlementView"), !
        0;
        const t = new CustomPromise_1.CustomPromise;
        var l = () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon(),
                    t.SetResult(!0), ControllerHolder_1.ControllerHolder.SlidingBlocksController.OpenAudio(e
                        .AudioData.RestartAudio)
            },
            o = () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon(), t
                    .SetResult(!0)
            };
        return i ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(491))
            .FunctionMap.set(0, () => {
                t.SetResult(!1)
            }), i.FunctionMap.set(1, o), i.FunctionMap.set(2, l), i.IsEscViewTriggerCallBack = !1,
            ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : ((i =
                new ConfirmBoxDefine_1.ConfirmBoxDataNew(485))
            .FunctionMap.set(0, o), i.FunctionMap.set(1, o), i.FunctionMap.set(2, l), ControllerHolder_1
            .ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)), t.Promise
    }
    static async pLC(e) {
        !e.WaitRemoveTetrominoList.length || e.IsProcessLineClear || (e.IsProcessLineClear = !0,
            await SlidingBlocksController.Dup(e), SlidingBlocksController.Sxp(e), e.IsProcessLineClear = !1)
    }
    static Sxp(e) {
        if (e.WaitRemoveTetrominoList.length) {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "开始清理待删除的Tetromino");
            for (const i of e.WaitRemoveTetrominoList) {
                var o = e.AllTetrominoList.indexOf(i);
                0 <= o && e.AllTetrominoList.splice(o, 1)
            }
            e.WaitRemoveTetrominoList.length = 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18,
                "待删除的Tetromino清理完成")
        }
    }
    static async Dup(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "LineClear.开始消除检查"), this.Kfp.length = 0;
        var o, i, t, l = [];
        for ([, o] of e.GridRows) o.CheckCanLineClear() && (l.push(o.TryExecuteLineClear(e)), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "消除", ["y", o.RowIndex]), this.Kfp.push(o
                .RowIndex));
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "LineClear.消除检查完毕"), this.Kfp.length ? (
            await Promise.all(l), (t = (i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.ScoreRule)
                .Get(this.Kfp.length)) ? e.Score += t : 4 <= this.Kfp.length && (e.Score += i.Get(4) ??
            800), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "LineClear.消除后开始掉落"),
            await SlidingBlocksController.yLC(e, this.Kfp), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "SlidingBlocks", 18, "LineClear.消除后掉落完成")) : e.IsProcessLineClear = !1
    }
    static async yLC(e, o) {
        var i, t = [];
        for ([, i] of e.GridColumns) t.push(i.TryFall(o));
        await Promise.all(t)
    }
    static tLC(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "InitOriginPos");
        var o, i, t = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(e);
        if (t && t.Transform) return o = Transform_1.Transform.Create(), t = t.Transform, o.SetLocation(Vector_1
            .Vector.Create(t.Pos?.X ?? 0, t.Pos?.Y ?? 0, t.Pos?.Z ?? 0)), i = Rotator_1.Rotator.Create(t
            .Rot?.Y ?? 0, t.Rot?.Z ?? 0, t.Rot?.X ?? 0), o.SetRotation(i.Quaternion()), o.SetScale3D(
            Vector_1.Vector.Create(t.Scale?.X ?? 1, t.Scale?.Y ?? 1, t.Scale?.Z ?? 1)), o;
        Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "获取OriginEntity实体配置失败", ["pbDataId", e])
    }
    static async iLC() {
        var e = ModelManager_1.ModelManager.SlidingBlocksModel,
            o = (e.BoxMeshCache || (e.BoxMeshCache = await SlidingBlocksController.SLC()), e.GameData);
        o.PresetBlocks && o.PresetBlocks.length && (e.BoxMeshCache?.IsValid() ? (SlidingBlocksUtil_1
                .SlidingBlocksUtil.FillMinoMapByIndexGridConfig(o.GridSize, o.PresetBlocks, this.MLC), Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "CreatePresetBlocks")) : Log_1.Log
            .CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "CreatePresetBlocks：加载BoxMesh失败"))
    }
    static async SLC() {
        const o = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(SlidingBlocksDefine_1.BOX_MESH_PATH, UE.StaticMesh,
            e => {
                o.SetResult(e)
            }), o.Promise
    }
    static async rLC() {
        var e = TetrisStyleConfigAll_1.configTetrisStyleConfigAll.GetConfigList();
        if (e) {
            var o = [];
            for (const i of e)
                if (!ResourceSystem_1.ResourceSystem.CheckAssetLoaded(i.MaterialPath, UE.MaterialInterface)) {
                    const t = new CustomPromise_1.CustomPromise;
                    o.push(t), ResourceSystem_1.ResourceSystem.LoadAsync(i.MaterialPath, UE.MaterialInterface,
                        e => {
                            t.SetResult()
                        })
                } await Promise.all(o)
        }
    }
    static async Pup(e) {
        e = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetLineClearEffectPath(e.PlayMode);
        const o = new CustomPromise_1.CustomPromise;
        var i = "PreloadLineClearEffect",
            e = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble,
                e, i, void 0, 3, void 0, () => {
                    o.SetResult()
                }, void 0, !0);
        EffectSystem_1.EffectSystem.StopEffectById(e, i, !0), await o.Promise
    }
    static async PreloadCubeDestroyEffect(e) {
        if (e && !StringUtils_1.StringUtils.IsBlank(e)) {
            const i = new CustomPromise_1.CustomPromise;
            return ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.ItemMaterialControllerActorData_C, (e,
            o) => {
                i.SetResult(e)
            }), i.Promise
        }
    }
    static async fxp(e) {
        if (Global_1.Global.BaseCharacter) {
            var o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetPlayerOutlineEffectPath(e.PlayMode);
            if (o && !StringUtils_1.StringUtils.IsBlank(o)) {
                const i = new CustomPromise_1.CustomPromise;
                ResourceSystem_1.ResourceSystem.LoadAsync(o, UE.PD_CharacterControllerData_C, (e, o) => {
                    i.SetResult(e)
                });
                o = await i.Promise;
                e.CharacterOutlineEffectHandle = Global_1.Global.BaseCharacter.CharRenderingComponent
                    .AddMaterialControllerData(o)
            }
        }
    }
    static async PlayAreaLoopEffect(e) {
        var o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.NormalModeAreaLoopEffect.ToAssetPathName();
        const i = new CustomPromise_1.CustomPromise;
        var t = SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(e.GridSize.X / 2, e.GridSize.Y /
            2, e.OriginTransform);
        e.AreaLoopEffectHandle = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE
            .TransformDouble(e.OriginTransform.GetRotation()
                .ToUeQuat(), t.ToUeVector(), Vector_1.Vector.OneVectorDouble), o,
            "SlidingBlocksController.PlayAreaLoopEffect", void 0, 3, void 0, () => {
                i.SetResult()
            }), EffectSystem_1.EffectSystem.RegisterCustomCheckOwnerFunc(e.AreaLoopEffectHandle, () => 0 !==
            e.AreaLoopEffectHandle), await i.Promise
    }
    static async oLC(e) {
        if (!e.SequenceEntityInitState || StringUtils_1.StringUtils.IsBlank(e.SequenceEntityInitState))
        return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
                "PlaySequenceOnMainLineMode:找不到对应的Entity的初始状态", ["pbDataId", e.SequenceEntityPbDataId]), !1;
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e.SequenceEntityPbDataId);
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
            "PlaySequenceOnMainLineMode:找不到对应的Entity", ["pbDataId", e.SequenceEntityPbDataId]), !1;
        o.IsInit || (SlidingBlocksController.ELC = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.AddEntity, this.GUe), await SlidingBlocksController.ELC.Promise,
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe));
        const i = o.Entity?.GetComponent(177);
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
            "PlaySequenceOnMainLineMode:找不到sceneItemReferenceComponent", ["pbDataId", e
                .SequenceEntityPbDataId
            ]), !1;
        const t = new CustomPromise_1.CustomPromise;
        var l = TimerSystem_1.TimerSystem.Forever(() => {
            i.AllActorReady && t.SetResult()
        }, 1e3);
        await t.Promise, TimerSystem_1.TimerSystem.Remove(l);
        const r = o.Entity?.GetComponent(221);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18,
            "PlaySequenceOnMainLineMode:找不到sceneItemTagComponent", ["pbDataId", e
                .SequenceEntityPbDataId]), !1;
        SlidingBlocksController.zCp();
        const n = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e.SequenceEntityInitState),
            a = new CustomPromise_1.CustomPromise;
        l = TimerSystem_1.TimerSystem.Forever(() => {
            r.HasTag(n) && a.SetResult()
        }, 100);
        return await a.Promise, TimerSystem_1.TimerSystem.Remove(l), !0
    }
    static Wpp(e) {
        var o = new LogReportDefine_1.TetrisGameTriggerLogEvent;
        o.i_config_id = e, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(o), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "玩法触发埋点上报", ["treeConfigId", e])
    }
    static GameplayFinishLogReport(o) {
        if ("MainLine" !== o.PlayMode) {
            let e = 0;
            switch (o.PlayMode) {
                case "Normal":
                    e = o.ServerData?.IsWin ? 1 : 2, 6 === o.GameEndReason && (e = 3);
                    break;
                case "Endless":
                    e = 6 === o.GameEndReason ? 3 : 4
            }
            var i = new LogReportDefine_1.TetrisGameFinishLogEvent;
            i.i_config_id = o.Context.TreeConfigId, i.i_result_type = e, i.i_score = "Endless" === o.PlayMode ?
                o.Score : 0, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(i), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "玩法完成埋点上报", ["treeConfigId", i
                    .i_config_id], ["result", i.i_result_type], ["score", i.i_score])
        }
    }
    static OpenAudio(e) {
        return e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "OpenAudio", ["event", e]),
            AudioSystem_1.AudioSystem.PostEvent(e)) : -1
    }
    static StopAudio(e) {
        e && AudioSystem_1.AudioSystem.ExecuteAction(e, 0)
    }
    static IJo(e) {
        if (ModelManager_1.ModelManager.SlidingBlocksModel.EnableDebug && ModelManager_1.ModelManager
            .SlidingBlocksModel.IsInGame) {
            var o, i = (Global_1.Global.BaseCharacter?.CharacterActorComponent)
                ?.ActorLocationProxy;
            if (i) {
                const n = new UE.LinearColor(0, 1, 0, 1);
                UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, i.ToUeVector(),
                    `(${e.PlayerCoord.X},${e.PlayerCoord.Y})`, void 0, n);
                for (const a of e.AllTetrominoList) {
                    const n = new UE.LinearColor(1, 0, 0, 1);
                    for ([, o] of a.GetMinos()) {
                        var t = Vector2D_1.Vector2D.Create();
                        a.GetMinoCoordInGrid(o.Coord.X, o.Coord.Y, t), UE.KismetSystemLibrary.D_DrawDebugString(
                            GlobalData_1.GlobalData.World, o.CubeActor.D_K2_GetActorLocation(), t.X.toFixed(
                                2) + "," + t.Y.toFixed(2), void 0, n)
                    }
                }
                for (var [, l] of e.GridColumns) l.DrawDebug(n);
                for (var [, r] of e.GridRows) r.DrawDebug(n)
            }
        }
    }
}
exports.SlidingBlocksController = SlidingBlocksController, (_a = SlidingBlocksController)
    .cLC = Vector_1.Vector.Create(), SlidingBlocksController.ELC = void 0, SlidingBlocksController.Kfp = [],
    SlidingBlocksController.vxp = void 0, SlidingBlocksController.k3p = void 0, SlidingBlocksController.q3p = void 0,
    SlidingBlocksController.x3p = void 0, SlidingBlocksController.NJC = e => {
        ModelManager_1.ModelManager.SlidingBlocksModel.GameData.SetServerData(e)
    }, SlidingBlocksController.VJC = e => {
        ModelManager_1.ModelManager.SlidingBlocksModel.GameData.SetSettlementData(e), ModelManager_1.ModelManager
            .SlidingBlocksModel.SwitchStage(4)
    }, SlidingBlocksController.B3p = e => {
        "LevelGamePlayPrepareCountDown" === e && _a.x3p?.SetResult()
    }, SlidingBlocksController.var = e => {
        ModelManager_1.ModelManager.SlidingBlocksModel.GameData.CharacterOutlineEffectHandle === e && (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "溶解播完"), _a.vxp?.SetResult())
    }, SlidingBlocksController.lEa = (e, o) => {
        UiManager_1.UiManager.IsViewOpen("TetrisGameView") && UiManager_1.UiManager.CloseView("TetrisGameView", () => {
            UiManager_1.UiManager.OpenView("TetrisGameView", o)
        })
    }, SlidingBlocksController.CLC = () => {
        var e = ModelManager_1.ModelManager.SlidingBlocksModel,
            o = e.GameData;
        switch (e.GameStage) {
            case 1:
            case 2:
                break;
            case 4:
                SlidingBlocksController.zTp(o);
                break;
            case 5:
                o.ServerData.IsWin && (_a.yxp(o), SlidingBlocksController.Sxp(o));
                var i = Global_1.Global.BaseCharacter?.CharRenderingComponent;
                i && (i.RemoveMaterialControllerData(o.CharacterOutlineEffectHandle), o.CharacterOutlineEffectHandle =
                    0), Global_1.Global.BaseCharacter?.SetActorHiddenInGame(!1);
                break;
            case 6:
                i = Global_1.Global.BaseCharacter?.CharRenderingComponent;
                i && EventSystem_1.EventSystem.HasWithTarget(i, EventDefine_1.EEventName.OnRemoveMaterialController, _a
                        .var) && EventSystem_1.EventSystem.RemoveWithTarget(i, EventDefine_1.EEventName
                        .OnRemoveMaterialController, _a.var), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName
                        .OnViewShow, _a.G3p) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnViewShow, _a
                        .G3p), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CloseView, _a.B3p) &&
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, _a.B3p), o
                    .AreaLoop2EffectHandle && (EffectSystem_1.EffectSystem.StopEffectById(o.AreaLoop2EffectHandle,
                        "SlidingBlocksController.GameEnd", !0), o.AreaLoop2EffectHandle = 0), _a.yxp(o),
                    SlidingBlocksController.Sxp(o), e.OnGameOver()
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "OnGameStageChanged", ["stage", e.GameStage])
    }, SlidingBlocksController.G3p = e => {
        e === _a.k3p && _a.q3p?.SetResult()
    }, SlidingBlocksController.vLC = () => {
        SlidingBlocksController.SendGameEnd(4)
    }, SlidingBlocksController.MLC = (e, o, i) => {
        ModelManager_1.ModelManager.SlidingBlocksModel.AddMino(e, o, i, "CreatePresetMino") || Log_1.Log.CheckError() &&
            Log_1.Log.Error("SlidingBlocks", 18, "CreatePresetBlocks：创建cubeActor失败", ["coord", `(${o},${i})`])
    }, SlidingBlocksController.GUe = (e, o, i) => {
        ModelManager_1.ModelManager.SlidingBlocksModel.GameData.SequenceEntityPbDataId === o.PbDataId &&
            SlidingBlocksController.ELC?.SetResult()
    };
//# sourceMappingURL=SlidingBlocksController.js.map
