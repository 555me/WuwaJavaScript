"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksController = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    TetrisStyleConfigAll_1 = require("../../../Core/Define/ConfigQuery/TetrisStyleConfigAll"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGeneralCommons_1 = require("../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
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
        Net_1.Net.Register(15193, this.bWC), Net_1.Net.Register(28363, this.wWC)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(15193), Net_1.Net.UnRegister(28363)
    }
    static async StartGame(e, o) {
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "StartGame失败，找不到游戏配置"), !1;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "BeforeStartGame");
        var i = SlidingBlocksController.lEC(e.OriginPosEntityId);
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "StartGame失败，找不到原点位置实体配置"), !1;
        var r = ModelManager_1.ModelManager.SlidingBlocksModel;
        if (!await r.InitGameData(e, i, o)) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "StartGame失败，初始化GameData失败"), !1;
        await SlidingBlocksController._EC(), await SlidingBlocksController.uEC();
        e = r.GameData;
        return "MainLine" === e.PlayMode && await SlidingBlocksController.cEC(e.SequenceEntityPbDataId), await UiManager_1.UiManager.OpenViewAsync("TetrisGameView"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "StartGame", ["Mode", r.GameData.PlayMode]), r.EnterNextStage(), !0
    }
    static SendGameEnd(o) {
        var i = ModelManager_1.ModelManager.SlidingBlocksModel,
            r = (i.SwitchStage(3), i.GameData.Context);
        if (r) {
            let e = !1;
            switch (o) {
                case 2:
                case 1:
                    e = !0;
                    break;
                case 4:
                    e = "Endless" === i.GameData.PlayMode
            }
            var l = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTreeOwnerId(r.TreeIncId),
                t = Protocol_1.Aki.Protocol.NyC.create();
            t.d9n = l ?? 0, t.C9n = MathUtils_1.MathUtils.BigIntToLong(r.TreeIncId), t.b5n = r.NodeId, t.ulu = e, t.SMs = i.GameData.Score, Net_1.Net.Call(20742, t, e => {
                e.BEs !== Protocol_1.Aki.Protocol.Q4n.KRs && (e = ConfigManager_1.ConfigManager.ErrorCodeConfig.GetTextByErrorId(e.BEs), Log_1.Log.CheckError()) && Log_1.Log.Error("GeneralLogicTree", 18, e)
            })
        } else Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SendGameEnd:Context为空", ["reason", o])
    }
    static OnGameEnd(e) {
        ModelManager_1.ModelManager.SlidingBlocksModel.SwitchStage(4)
    }
    static SpawnTetrominoOnMainLineMode(e) {
        var o = ModelManager_1.ModelManager.SlidingBlocksModel;
        return o.IsGameRunning ? "MainLine" !== (o = o.GameData).PlayMode ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SpawnTetrominoOnMainLineMode:玩法不是主线模式"), !1) : SlidingBlocksController.dEC(e, o) : (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SpawnTetrominoOnMainLineMode:玩法不在进行中"), !1)
    }
    static MainLineModeGameComplete(e) {
        var o = ModelManager_1.ModelManager.SlidingBlocksModel;
        return o.IsGameRunning ? "MainLine" !== (o = o.GameData).PlayMode ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "MainLineModeGameComplete:玩法不是主线模式"), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "MainLineModeGameComplete"), o.MainLineGameCompleteTriggered = !0, SlidingBlocksController.mEC(0, o), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "MainLineModeGameComplete:玩法不在进行中"), !1)
    }
    static OnTick(e) {
        var o, i = ModelManager_1.ModelManager.SlidingBlocksModel;
        i && (o = i.GameData, SlidingBlocksController.IJo(o), e = Time_1.Time.TimeDilation * e, i.IsGameRunning) && (SlidingBlocksController.PWC(e, o), SlidingBlocksController.gEC(o), SlidingBlocksController.fEC(e, o), SlidingBlocksController.CEC(e, o), SlidingBlocksController.pEC(e, o), SlidingBlocksController.mEC(e, o))
    }
    static PWC(e, o) {
        "Endless" === o.PlayMode && (SlidingBlocksController.AWC(e, o), SlidingBlocksController.UWC(o))
    }
    static AWC(e, o) {
        o.SpeedUpTime += e * TimeUtil_1.TimeUtil.Millisecond;
        e = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.EndlessModeSpeedUpInterval;
        o.SpeedUpTime >= e && (o.SpeedLevel++, o.SpeedUpTime -= e)
    }
    static UWC(e) {
        var o = e.InitPrepareTime,
            i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.SingleControlTimeReduce;
        e.PrepareTime = Math.max(SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.MinCubeControlTime, o - (e.SpeedLevel - 1) * i)
    }
    static mEC(e, o) {
        switch (o.PlayMode) {
            case "Normal":
                o.Time && (o.Time = Math.max(o.Time - e * TimeUtil_1.TimeUtil.Millisecond, 0), o.Time <= 0) && SlidingBlocksController.SendGameEnd(1);
                break;
            case "MainLine":
                (o.MainLineGameCompleteTriggered || SlidingBlocksController.vEC(o.SequenceEntityPbDataId)) && SlidingBlocksController.SendGameEnd(2)
        }
    }
    static vEC(e) {
        var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        return !(!e || !e.IsInit || !(e = e.Entity?.GetComponent(176)) || e.IsPlaying())
    }
    static gEC(e) {
        var o, i;
        e.OriginTransform && (i = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && (e.OriginTransform.InverseTransformPosition(i, SlidingBlocksController.yEC), i = (SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting?.CubeSize ?? 1.8) * VehicleStreamDefine_1.METER_TO_CENTIMETER, o = SlidingBlocksController.yEC.X / i, i = -SlidingBlocksController.yEC.Z / i, o = SlidingBlocksUtil_1.SlidingBlocksUtil.StandardSmoothCoordToCellCenter(o), i = SlidingBlocksUtil_1.SlidingBlocksUtil.StandardSmoothCoordToCellCenter(i), e.PlayerCoord.Set(o, i))
    }
    static CEC(o, i) {
        for (let e = i.AllTetrominoList.length - 1; 0 <= e; --e) i.AllTetrominoList[e].OnTick(o, i)
    }
    static fEC(e, o) {
        for (var [, i] of o.TickMinos) i.OnTick(e)
    }
    static pEC(e, o) {
        switch (o.PlayMode) {
            case "Normal":
            case "Endless":
                SlidingBlocksController.SEC(e, o)
        }
    }
    static SEC(e, o) {
        var i, r;
        o.CurTetromino || (o.NextTetrominoSpawnCd -= e, 0 < o.NextTetrominoSpawnCd) || (!(e = SlidingBlocksController.MEC(o)) || o.CurSpawnTetrominoListIndex >= e.length ? Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "UpdateBlocksSpawn：找不到可生成的组合方块") : ((i = (e = e[o.CurSpawnTetrominoListIndex]).Board).BoardSize ? (e = new Tetromino_1.Tetromino(e.Type, 0, 0, o.PrepareTime), r = o.PlayerCoord.X, e.Init(i, r), ModelManager_1.ModelManager.SlidingBlocksModel.SetCurTetromino(e)) : Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "UpdateBlocksSpawn：可生成组合方块的BoardSize没配置"), SlidingBlocksController.EEC(o)))
    }
    static EEC(e) {
        e.CurSpawnTetrominoList && (e.CurSpawnTetrominoListIndex++, e.CurSpawnTetrominoListIndex >= e.CurSpawnTetrominoList.length) && (e.CurSpawnTetrominoList = void 0)
    }
    static MEC(e) {
        return e.CurSpawnTetrominoList || (e.CurSpawnTetrominoList = SlidingBlocksController.IEC(e.AvailableTetrominoConfigs), e.CurSpawnTetrominoListIndex = 0), e.CurSpawnTetrominoList
    }
    static IEC(e) {
        var o = [...e];
        for (let e = o.length - 1; 0 < e; e--) {
            var i = Math.floor(Math.random() * (e + 1));
            [o[e], o[i]] = [o[i], o[e]]
        }
        return o
    }
    static dEC(o, e) {
        var i, r = e.AvailableTetrominoConfigs.findIndex(e => e.ShapeName === o.ShapeName);
        return r < 0 ? (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SpawnTetrominoOnMainLineMode:找不到Tetromino配置", ["ShapeName", o.ShapeName]), !1) : (r = e.AvailableTetrominoConfigs[r], i = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertToTetrisRotationState(o.Rotation), i = new Tetromino_1.Tetromino(r.Type, i, 1, e.PrepareTime), e = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertConfigCoordToSmooth(o.PosIndex), i.Init(r.Board, e), ModelManager_1.ModelManager.SlidingBlocksModel.SetCurTetromino(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "SpawnTetromino:MainLineMode", ["x", o.PosIndex]), !0)
    }
    static sCe() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SlidingBlockGameStageChanged, SlidingBlocksController.TEC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SlidingBlockCheckLineClear, SlidingBlocksController.REC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SlidingBlockSqueezePlayer, SlidingBlocksController.LEC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowTypeChange, this.lEa)
    }
    static aCe() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SlidingBlockGameStageChanged, SlidingBlocksController.TEC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SlidingBlockCheckLineClear, SlidingBlocksController.REC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SlidingBlockSqueezePlayer, SlidingBlocksController.LEC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ShowTypeChange, this.lEa)
    }
    static async bEC(e) {
        var o, i = [];
        for ([, o] of e.GridColumns) i.push(o.TryFall());
        await Promise.all(i)
    }
    static lEC(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "InitOriginPos");
        var o, i, r = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(e);
        if (r && r.Transform) return o = Transform_1.Transform.Create(), r = r.Transform, o.SetLocation(Vector_1.Vector.Create(r.Pos?.X ?? 0, r.Pos?.Y ?? 0, r.Pos?.Z ?? 0)), i = Rotator_1.Rotator.Create(r.Rot?.Y ?? 0, r.Rot?.Z ?? 0, r.Rot?.X ?? 0), o.SetRotation(i.Quaternion()), o.SetScale3D(Vector_1.Vector.Create(r.Scale?.X ?? 1, r.Scale?.Y ?? 1, r.Scale?.Z ?? 1)), o;
        Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "获取OriginEntity实体配置失败", ["pbDataId", e])
    }
    static async _EC() {
        var e = ModelManager_1.ModelManager.SlidingBlocksModel,
            o = (e.BoxMeshCache || (e.BoxMeshCache = await SlidingBlocksController.wEC()), e.GameData);
        o.PresetBlocks && o.PresetBlocks.length && (e.BoxMeshCache?.IsValid() ? (SlidingBlocksUtil_1.SlidingBlocksUtil.FillMinoMapByIndexGridConfig(o.PresetBlocks, this.PEC), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "CreatePresetBlocks")) : Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "CreatePresetBlocks：加载BoxMesh失败"))
    }
    static async wEC() {
        const o = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(SlidingBlocksDefine_1.BOX_MESH_PATH, UE.StaticMesh, e => {
            o.SetResult(e)
        }), o.Promise
    }
    static async uEC() {
        var e = TetrisStyleConfigAll_1.configTetrisStyleConfigAll.GetConfigList();
        if (e) {
            var o = [];
            for (const i of e)
                if (!ResourceSystem_1.ResourceSystem.CheckAssetLoaded(i.MaterialPath, UE.MaterialInterface)) {
                    const r = new CustomPromise_1.CustomPromise;
                    o.push(r), ResourceSystem_1.ResourceSystem.LoadAsync(i.MaterialPath, UE.MaterialInterface, e => {
                        r.SetResult()
                    })
                } await Promise.all(o)
        }
    }
    static async cEC(e) {
        var o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "PlaySequenceOnMainLineMode:找不到对应的Entity", ["pbDataId", e]), !1;
        o.IsInit || (SlidingBlocksController.AEC = new CustomPromise_1.CustomPromise, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.GUe), await SlidingBlocksController.AEC.Promise, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe));
        const i = o.Entity?.GetComponent(176);
        if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "PlaySequenceOnMainLineMode:找不到sceneItemReferenceComponent", ["pbDataId", e]), !1;
        const r = new CustomPromise_1.CustomPromise;
        o = TimerSystem_1.TimerSystem.Forever(() => {
            i.AllActorReady && r.SetResult()
        }, 1e3);
        return await r.Promise, TimerSystem_1.TimerSystem.Remove(o), LevelGeneralCommons_1.LevelGeneralCommons.PrechangeStateTag(e, -3775711, "SlidingBlockkController.StartGame"), !0
    }
    static IJo(e) {
        if (ModelManager_1.ModelManager.SlidingBlocksModel.EnableDebug) {
            var o = (Global_1.Global.BaseCharacter?.CharacterActorComponent)?.ActorLocationProxy;
            if (o) {
                var i, r, l, t = new UE.LinearColor(1, 0, 0, 1);
                if (UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, o.ToUeVector(), e.PlayerCoord.X + "," + e.PlayerCoord.Y, void 0, t), e.CurTetromino)
                    for ([, i] of e.CurTetromino.GetMinos()) {
                        var n = Vector2D_1.Vector2D.Create();
                        e.CurTetromino.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y, n), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, i.CubeActor.D_K2_GetActorLocation(), n.X.toFixed(2) + "," + n.Y.toFixed(2), void 0, t)
                    }
                for ([, r] of e.GridColumns) r.DrawDebug(t);
                for ([, l] of e.GridRows) l.DrawDebug(t);
                UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, o.ToUeVector(), 5, 10, t, 1, 5)
            }
        }
    }
}(exports.SlidingBlocksController = SlidingBlocksController).yEC = Vector_1.Vector.Create(), SlidingBlocksController.AEC = void 0, SlidingBlocksController.bWC = e => {
    ModelManager_1.ModelManager.SlidingBlocksModel.GameData.SetServerData(e)
}, SlidingBlocksController.wWC = e => {
    UiManager_1.UiManager.OpenViewAsync("TetrisSettlementView", e)
}, SlidingBlocksController.lEa = (e, o) => {
    UiManager_1.UiManager.IsViewOpen("TetrisGameView") && !Info_1.Info.IsMobilePlatform() && UiManager_1.UiManager.CloseView("TetrisGameView", () => {
        UiManager_1.UiManager.OpenView("TetrisGameView", o)
    })
}, SlidingBlocksController.TEC = () => {
    var e = ModelManager_1.ModelManager.SlidingBlocksModel;
    switch (e.GameStage) {
        case 1:
        case 2:
            break;
        case 4:
            var o = e.GameData;
            "MainLine" === o.PlayMode && LevelGeneralCommons_1.LevelGeneralCommons.PrechangeStateTag(o.SequenceEntityPbDataId, -1152559349, "SlidingBlockkController.StartGame"), UiManager_1.UiManager.CloseViewAsync("TetrisGameView"), e.OnGameOver()
    }
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "OnGameStageChanged", ["stage", e.GameStage])
}, SlidingBlocksController.REC = () => {
    const e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
    let o = 0;
    for (var [, i] of e.GridRows) i.TryExecuteLineClear() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "消除", ["y", i.RowIndex]), o++);
    var r, l;
    o && ((l = (r = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.ScoreRule).Get(o)) ? e.Score += l : 4 <= o && (e.Score += r.Get(4) ?? 800), e.IsFallingOnLineClear = !0, SlidingBlocksController.bEC(e).then(() => {
        e.IsFallingOnLineClear = !1
    }))
}, SlidingBlocksController.LEC = () => {
    SlidingBlocksController.SendGameEnd(3)
}, SlidingBlocksController.PEC = (e, o, i) => {
    ModelManager_1.ModelManager.SlidingBlocksModel.AddMino(e, o, i) || Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "CreatePresetBlocks：创建cubeActor失败", ["coord", `(${o},${i})`])
}, SlidingBlocksController.GUe = (e, o, i) => {
    ModelManager_1.ModelManager.SlidingBlocksModel.GameData.SequenceEntityPbDataId === o.PbDataId && SlidingBlocksController.AEC?.SetResult()
};
//# sourceMappingURL=SlidingBlocksController.js.map