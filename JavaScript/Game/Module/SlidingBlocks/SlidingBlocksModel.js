"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SlidingBlocksModel = exports.SlidingBlocksGameData = exports.SlidingBlocksGameServerData = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    AvoidBlockLevelByInstId_1 = require("../../../Core/Define/ConfigQuery/AvoidBlockLevelByInstId"),
    AvoidBlockRewardByRewardId_1 = require("../../../Core/Define/ConfigQuery/AvoidBlockRewardByRewardId"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    IQuest_1 = require("../../../UniverseEditor/Interface/IQuest"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    Mino_1 = require("./Mino"),
    SlidingBlocksDefine_1 = require("./SlidingBlocksDefine"),
    SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil"),
    TetrisGridColumn_1 = require("./TetrisGridColumn"),
    TetrisGridRow_1 = require("./TetrisGridRow");
class SlidingBlocksGameServerData {
    constructor(i, t) {
        this.InstanceId = i, this.HistoryReceivedRewardIds = t, this.MainTitleTextKey = void 0, this.AchieveTextKey = void 0, this.RewardTitleTextKey = void 0;
        t = AvoidBlockLevelByInstId_1.configAvoidBlockLevelByInstId.GetConfig(i);
        t && (this.MainTitleTextKey = t.MainTitleText, this.AchieveTextKey = t.AchieveText, this.RewardTitleTextKey = t.RewardTitleText)
    }
}
exports.SlidingBlocksGameServerData = SlidingBlocksGameServerData;
class SlidingBlocksGameData {
    constructor() {
        this.Context = void 0, this.ServerData = void 0, this.OriginTransform = void 0, this.PlayMode = "Normal", this.Direction = IQuest_1.ETetrisDirection.UpDown, this.AvailableTetrominoConfigs = [], this.SequenceEntityPbDataId = 0, this.Time = 0, this.FallSpeed = 0, this.PrepareTime = 0, this.InitPrepareTime = 0, this.Score = 0, this.SpeedLevel = 1, this.SpeedUpTime = 0, this.GridSize = Vector2D_1.Vector2D.Create(), this.PlayerCoord = Vector2D_1.Vector2D.Create(), this.PresetBlocks = void 0, this.GridColumns = new Map, this.GridRows = new Map, this.AllTetrominoList = [], this.TickMinos = new Map, this.CurSpawnTetrominoList = void 0, this.CurSpawnTetrominoListIndex = 0, this.UEC = void 0, this.NextTetrominoSpawnCd = 0, this.IsFallingOnLineClear = !1, this.MainLineGameCompleteTriggered = !1, this.Targets = void 0, this.RemoveMinoData = (i, t) => {
            var e = this.xEC(i, t),
                i = this.BEC(i, t);
            return e && i
        }
    }
    get CurTetromino() {
        return this.UEC
    }
    set CurTetromino(i) {
        this.UEC = i
    }
    get GridMaxY() {
        return this.GridSize.Y - .5
    }
    get SingleCellMoveTime() {
        return TimeUtil_1.TimeUtil.InverseMillisecond / this.FallSpeed
    }
    Init(i, t, e, s) {
        switch (this.OriginTransform = t, this.PlayMode = i.PlayMode.Type, this.Score = 0, i.PlayMode.Type) {
            case "Normal":
                this.Time = i.PlayMode.Time;
                break;
            case "Endless":
                this.SpeedLevel = i.PlayMode.SpeedLevel ?? 1, this.SpeedUpTime = 0;
                break;
            case "MainLine":
                this.SequenceEntityPbDataId = i.PlayMode.EntityId
        }
        if (this.GridSize.Set(Math.floor(i.PresetBlocks?.BoardSize?.X ?? e.DefaultBoardSize.X), Math.floor(i.PresetBlocks?.BoardSize?.Y ?? e.DefaultBoardSize.Y)), this.PresetBlocks = void 0, i.PresetBlocks && (this.PresetBlocks = i.PresetBlocks.IndexedGrids), this.AllTetrominoList.length = 0, this.Direction = i.Direction, this.FallSpeed = i.FallSpeed ?? SlidingBlocksDefine_1.TETROMINO_FALLING_SPEED, this.InitPrepareTime = i.PrepareTime ?? e.CubeControlTime, this.PrepareTime = this.InitPrepareTime, this.Context = s, this.AvailableTetrominoConfigs.length = 0, i.AvailableCombineBlocks?.length)
            for (const o of i.AvailableCombineBlocks) {
                var r = SlidingBlocksUtil_1.SlidingBlocksUtil.GetTetrominoConfigByShapeName(o);
                r && this.AvailableTetrominoConfigs.push(r)
            }
    }
    Reset() {
        this.TickMinos.clear();
        for (var [, i] of this.GridColumns) i.Clear();
        this.GridColumns.clear();
        for (var [, t] of this.GridRows) t.Clear();
        this.GridRows.clear();
        for (const e of this.AllTetrominoList) e.Clear();
        this.AllTetrominoList.length = 0, this.NextTetrominoSpawnCd = 0, this.UEC = void 0, this.MainLineGameCompleteTriggered = !1
    }
    AddMinoData(i, t, e) {
        var s = this.kEC(i, t, e),
            i = this.qEC(i, t, e);
        return s && i
    }
    kEC(i, t, e) {
        if (i < 0 || i >= this.GridSize.X || t < 0 || t >= this.GridSize.Y) return !1;
        let s = this.GridColumns.get(i);
        return s || (s = new TetrisGridColumn_1.TetrisGridColumn(this, i), this.GridColumns.set(i, s)), s.AddData(t, e)
    }
    xEC(i, t) {
        i = this.GridColumns.get(i);
        return !!i && i.RemoveData(t)
    }
    qEC(i, t, e) {
        if (i < 0 || i >= this.GridSize.X || t < 0 || t >= this.GridSize.Y) return !1;
        let s = this.GridRows.get(t);
        return s || (s = new TetrisGridRow_1.TetrisGridRow(this, t, this.GridSize.X), this.GridRows.set(t, s)), s.AddData(i, e)
    }
    BEC(i, t) {
        t = this.GridRows.get(t);
        return !!t && t.RemoveData(i)
    }
    RemoveTetromino(i) {
        i = this.AllTetrominoList.indexOf(i);
        0 <= i && this.AllTetrominoList.splice(i, 1)
    }
    SetServerData(i) {
        this.ServerData = new SlidingBlocksGameServerData(i.r6n, i.N6n);
        i = this.ServerData.RewardTitleTextKey;
        if (i && !StringUtils_1.StringUtils.IsBlank(i)) {
            this.Targets = [];
            for (const r of i.split(";")) {
                var t = r.split(","),
                    e = Number(t[1]),
                    s = AvoidBlockRewardByRewardId_1.configAvoidBlockRewardByRewardId.GetConfig(e);
                s && (t = {
                    DescribeTextKey: t[0],
                    RewardId: e,
                    Score: s.TargetScore
                }, this.Targets.push(t))
            }
        }
    }
}
exports.SlidingBlocksGameData = SlidingBlocksGameData;
class SlidingBlocksModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.EnableDebug = !1, this.BoxMeshCache = void 0, this.GameData = new SlidingBlocksGameData, this.GameStage = 0
    }
    get IsInGame() {
        return 0 !== this.GameStage
    }
    get IsGameRunning() {
        return 2 === this.GameStage
    }
    OnClear() {
        return !(this.BoxMeshCache = void 0)
    }
    async InitGameData(i, t, e) {
        this.SwitchStage(1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "InitGameData");
        var s = await SlidingBlocksGlobal_1.SlidingBlocksGlobal.LoadSettingData();
        return !!s?.IsValid() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "LoadSettingDataFinished"), this.GameData.Init(i, t, s, e), !(!this.GameData.AvailableTetrominoConfigs || 0 === this.GameData.AvailableTetrominoConfigs.length) || (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "可用的组合方块列表为空"), !1))
    }
    OnGameOver() {
        this.SwitchStage(0, !1), this.GameData.Reset(), SlidingBlocksGlobal_1.SlidingBlocksGlobal.ClearSettingData()
    }
    AddMino(i, t, e) {
        var s = SlidingBlocksUtil_1.SlidingBlocksUtil.CreateDynamicCube(i, t, e, this.GameData.OriginTransform, this.BoxMeshCache);
        return s?.IsValid() ? (s = new Mino_1.Mino(i, Vector2D_1.Vector2D.Create(t, e), s, 0), this.GameData.AddMinoData(t, e, s), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SlidingBlocksModel.AddMino：创建cubeActor失败", ["styleName", i], ["coord", `(${t},${e})`]), !1)
    }
    EnterNextStage() {
        this.GameStage++, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockGameStageChanged)
    }
    SwitchStage(i, t = !0) {
        this.GameStage = i, t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockGameStageChanged)
    }
    SetCurTetromino(i) {
        i ? (this.GameData.CurTetromino = i, this.GameData.AllTetrominoList.push(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "SetCurControlTetromino", ["TetrominoType", i.TetrominoType])) : this.GameData.CurTetromino = void 0
    }
    CheckGridOccupied(i, t) {
        i = this.GameData.GridColumns.get(i);
        return !!i && i.CheckOccupied(t)
    }
    CheckGridOccupiedUnderPlayer() {
        var i = this.GameData.PlayerCoord;
        return i.Y === this.GameData.GridMaxY || this.CheckGridOccupied(i.X, i.Y + 1)
    }
    RegisterMinoTick(i) {
        this.GameData.TickMinos.set(i.Id, i)
    }
    UnRegisterMinoTick(i) {
        this.GameData.TickMinos.delete(i.Id)
    }
}
exports.SlidingBlocksModel = SlidingBlocksModel;
//# sourceMappingURL=SlidingBlocksModel.js.map