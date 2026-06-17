"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SlidingBlocksModel = exports.SlidingBlocksGameData = exports.SlidingBlocksGameAudioData = exports.SlidingBlocksGameServerData = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
AvoidBlockLevelByInstId_1 = require("../../../Core/Define/ConfigQuery/AvoidBlockLevelByInstId");
AvoidBlockRewardByRewardId_1 = require("../../../Core/Define/ConfigQuery/AvoidBlockRewardByRewardId");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IQuest_1 = require("../../../UniverseEditor/Interface/IQuest");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
EffectSystem_1 = require("../../Effect/EffectSystem");
Mino_1 = require("./Mino");
SlidingBlocksDefine_1 = require("./SlidingBlocksDefine");
SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal");
SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
TetrisGridColumn_1 = require("./TetrisGridColumn");
TetrisGridRow_1 = require("./TetrisGridRow");
class SlidingBlocksGameServerData
{

    constructor()
    {

        this.MainTitleTextKey = void 0;
        this.AchieveTextKey = void 0;
        this.RewardTitleTextKey = void 0;
        this.IsWin = !1;
        this.HistoryScore = 0;
        this.RewardList = [];
        this.InstanceId = 0;
        this.HistoryReceivedRewardIds = []
    }
    Init(i, t, e)
    {

        this.InstanceId = i;
        this.HistoryReceivedRewardIds = e;
        this.HistoryScore = t;
        e = AvoidBlockLevelByInstId_1.configAvoidBlockLevelByInstId.GetConfig(i);
        e && (this.MainTitleTextKey = e.MainTitleText; this.AchieveTextKey = e.AchieveText; this.RewardTitleTextKey = e.RewardTitleText)
    }
    Reset()
    {

        this.InstanceId = 0;
        this.MainTitleTextKey = void 0;
        this.RewardTitleTextKey = void 0;
        this.HistoryScore = 0
    }
}
exports.SlidingBlocksGameServerData = SlidingBlocksGameServerData;
class SlidingBlocksGameAudioData
{

    constructor()
    {

        this.GameSpeedUpAudio = void 0;
        this.TetrominoStartFallAudio = void 0;
        this.SuccessAudio = void 0;
        this.FailAudio = void 0;
        this.RestartAudio = void 0;
        this.RotateAudio = void 0;
        this.AimingMoveAudio = void 0
    }
    Init()
    {

        var i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting;
        this.GameSpeedUpAudio = (0, AudioSystem_1.parseAudioEventPath)(i.AudioGameSpeedUp);
        this.TetrominoStartFallAudio = (0, AudioSystem_1.parseAudioEventPath)(i.AudioTetrominoStartFall);
        this.SuccessAudio = (0, AudioSystem_1.parseAudioEventPath)(i.AudioGameSuccess);
        this.FailAudio = (0, AudioSystem_1.parseAudioEventPath)(i.AudioGameFail);
        this.RestartAudio = (0, AudioSystem_1.parseAudioEventPath)(i.AudioGameRestart);
        this.RotateAudio = (0, AudioSystem_1.parseAudioEventPath)(i.AudioTetrominoRotate);
        this.AimingMoveAudio = (0, AudioSystem_1.parseAudioEventPath)(i.AudioAimingMove)
    }
    Reset()
    {

        this.GameSpeedUpAudio = void 0;
        this.TetrominoStartFallAudio = void 0;
        this.SuccessAudio = void 0;
        this.FailAudio = void 0;
        this.RestartAudio = void 0;
        this.RotateAudio = void 0;
        this.AimingMoveAudio = void 0
    }
}
exports.SlidingBlocksGameAudioData = SlidingBlocksGameAudioData;
class SlidingBlocksGameData
{

    constructor()
    {

        this.Context = void 0;
        this.GameEndReason = 0;
        this.ServerData = new SlidingBlocksGameServerData;
        this.AudioData = new SlidingBlocksGameAudioData;
        this.OriginTransform = void 0;
        this.PlayMode = "Normal";
        this.Direction = IQuest_1.ETetrisDirection.UpDown;
        this.AvailableTetrominoConfigs = [];
        this.SequenceEntityPbDataId = 0;
        this.SequenceEntityInitState = void 0;
        this.Time = 0;
        this.FallSpeed = 0;
        this.PrepareTime = 0;
        this.InitPrepareTime = 0;
        this.Score = 0;
        this.SpeedLevel = 1;
        this.SpeedUpTime = 0;
        this.GridSize = Vector2D_1.Vector2D.Create();
        this.PlayerCoord = Vector2D_1.Vector2D.Create();
        this.PresetBlocks = void 0;
        this.GridColumns = new Map;
        this.GridRows = new Map;
        this.AllTetrominoList = [];
        this.WaitRemoveTetrominoList = [];
        this.TickMinos = new Map;
        this.CurSpawnTetrominoList = void 0;
        this.CurSpawnTetrominoListIndex = 0;
        this.TLC = void 0;
        this.NextTetrominoSpawnCd = 0;
        this.IsProcessLineClear = !1;
        this.MainLineSequenceStart = !1;
        this.MainLineGameCompleteTriggered = !1;
        this.Targets = void 0;
        this.AreaLoopEffectHandle = 0;
        this.AreaLoop2EffectHandle = 0;
        this.CharacterOutlineEffectHandle = 0;
        this.CubeDestroyEffect = void 0;
        this.GridMinX = .5;
        this.RemoveMinoData = (i, t, e) =>
        {

            var s = this.RLC(i, t);
            o = this.LLC(i, t);
            s = s && o;
            return s && Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "RemoveMinoData", ["x", i], ["y", t], ["reason", e]), s
        }
    }
    get CurTetromino()
    {

        return this.TLC
    }
    set CurTetromino(i)
    {

        this.TLC = i
    }
    get GridMaxX()
    {

        return this.GridSize.X - .5
    }
    get GridMinY()
    {

        return "MainLine" === this.PlayMode ? .5 : SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.PrepareAreaMinY + .5
    }
    get GridMaxY()
    {

        return this.GridSize.Y - .5
    }
    get SingleCellMoveTime()
    {

        return TimeUtil_1.TimeUtil.InverseMillisecond / this.FallSpeed
    }
    Init(i, t, e, s)
    {

        switch (this.OriginTransform = t; this.PlayMode = i.PlayMode.Type; this.Score = 0; this.GridSize.Set(Math.floor(i.PresetBlocks?.BoardSize?.X ?? e.DefaultBoardSize.X), Math.floor(i.PresetBlocks?.BoardSize?.Y ?? e.DefaultBoardSize.Y)), i.PlayMode.Type)
        {

            case "Normal":
                this.Time = i.PlayMode.Time;
                break;
            case "Endless":
                this.SpeedLevel = i.PlayMode.SpeedLevel ?? 1;
                this.SpeedUpTime = 0;
                break;
            case "MainLine":
                this.SequenceEntityPbDataId = i.PlayMode.EntityId;
                this.SequenceEntityInitState = i.PlayMode.EntityState, i.PlayMode.FieldHeight && (this.GridSize.Y = i.PlayMode.FieldHeight)
        }
        if (this.PresetBlocks = void 0, i.PresetBlocks && (this.PresetBlocks = i.PresetBlocks.IndexedGrids); this.CurSpawnTetrominoList = void 0; this.AllTetrominoList.length = 0; this.WaitRemoveTetrominoList.length = 0; this.Direction = i.Direction; this.FallSpeed = i.FallSpeed ?? SlidingBlocksDefine_1.TETROMINO_FALLING_SPEED; this.InitPrepareTime = i.PrepareTime ?? e.CubeControlTime; this.PrepareTime = this.InitPrepareTime; this.Context = s; this.AreaLoopEffectHandle = 0; this.AreaLoop2EffectHandle = 0; this.AvailableTetrominoConfigs.length = 0, i.AvailableCombineBlocks?.length)
            for (const r of i.AvailableCombineBlocks)
            {

                var o = SlidingBlocksUtil_1.SlidingBlocksUtil.GetTetrominoConfigByShapeName(r);
                o && this.AvailableTetrominoConfigs.push(o)
            }
        this.AudioData.Init()
    }
    Reset()
    {

        this.AudioData.Reset();
        this.ServerData.Reset();
        this.TickMinos.clear();
        for (var [, i] of this.GridColumns) i.Clear();
        this.GridColumns.clear();
        for (var [, t] of this.GridRows) t.Clear();
        this.GridRows.clear();
        this.NextTetrominoSpawnCd = 0;
        this.TLC = void 0;
        this.MainLineGameCompleteTriggered = !1;
        this.MainLineSequenceStart = !1;
        this.CurSpawnTetrominoList = void 0;
        this.CharacterOutlineEffectHandle = 0;
        this.GameEndReason = 0;
        this.CubeDestroyEffect = void 0
    }
    AddMinoData(i, t, e, s)
    {

        var o = this.bLC(i, t, e);
        e = this.wLC(i, t, e);
        o = o && e;
        return o && Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "AddMinoData", ["x", i], ["y", t], ["reason", s]), o
    }
    bLC(i, t, e)
    {

        if (i < 0 || i >= this.GridSize.X || t < 0 || t >= this.GridSize.Y) return !1;
        let s = this.GridColumns.get(i);
        return s || (s = new TetrisGridColumn_1.TetrisGridColumn(this, i); this.GridColumns.set(i, s)), s.AddData(t, e)
    }
    RLC(i, t)
    {

        i = this.GridColumns.get(i);
        return !!i && i.RemoveData(t)
    }
    wLC(i, t, e)
    {

        if (i < 0 || i >= this.GridSize.X || t < 0 || t >= this.GridSize.Y) return !1;
        let s = this.GridRows.get(t);
        return s || (s = new TetrisGridRow_1.TetrisGridRow(this, t; this.GridSize.X); this.GridRows.set(t, s)), s.AddData(i, e)
    }
    LLC(i, t)
    {

        t = this.GridRows.get(t);
        return !!t && t.RemoveData(i)
    }
    RemoveTetromino(i)
    {

        this.WaitRemoveTetrominoList.push(i)
    }
    SetServerData(i)
    {

        this.ServerData.Init(i.r6n, i.zdf, i.N6n);
        i = this.ServerData.RewardTitleTextKey;
        if (i && !StringUtils_1.StringUtils.IsBlank(i))
        {

            this.Targets = [];
            for (const o of i.split(";
                    ")){

                    var t = o.split(","); e = Number(t[1]); s = AvoidBlockRewardByRewardId_1.configAvoidBlockRewardByRewardId.GetConfig(e); s && (t = {

                        DescribeTextKey: t[0],
                        RewardId: e,
                        Score: s.TargetScore
                    }; this.Targets.push(t))
                }
            }
        }
        SetSettlementData(i)
        {

            if (this.ServerData)
            {

                this.ServerData.IsWin = i.ulu;
                this.ServerData.HistoryScore = i.zdf;
                this.ServerData.RewardList.length = 0;
                for (var [t, e] of Object.entries(i.Lgg)) this.ServerData.RewardList.push([
                {

                    ItemId: Number(t),
                    IncId: 0
}, e])
            }
            else Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "SetSettlementData:ServerData is undefined")
        }
    }
    exports.SlidingBlocksGameData = SlidingBlocksGameData;
    class SlidingBlocksModel extends ModelBase_1.ModelBase
    {

        constructor()
        {

            super(...arguments);
            this.EnableDebug = !1;
            this.BoxMeshCache = void 0;
            this.GameData = new SlidingBlocksGameData;
            this.GameStage = 0
        }
        get IsInGame()
        {

            return 0 < this.GameStage && this.GameStage <= 4
        }
        get IsGameRunning()
        {

            return 2 === this.GameStage
        }
        OnLeaveLevel()
        {

            return EffectSystem_1.EffectSystem.StopEffectById(this.GameData.AreaLoopEffectHandle, "SlidingBlocksModel.OnLeaveLevel", !0), !(this.GameData.AreaLoopEffectHandle = 0)
        }
        OnClear()
        {

            return !(this.BoxMeshCache = void 0)
        }
        async InitGameData(i, t, e)
        {

            this.SwitchStage(1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "InitGameData");
            var s = await SlidingBlocksGlobal_1.SlidingBlocksGlobal.LoadSettingData();
            return !!s?.IsValid() && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "LoadSettingDataFinished"); this.GameData.Init(i, t, s, e), !(!this.GameData.AvailableTetrominoConfigs || 0 === this.GameData.AvailableTetrominoConfigs.length) || (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "可用的组合方块列表为空"), !1))
        }
        OnGameOver()
        {

            this.SwitchStage(0, !1);
            this.GameData.Reset(), SlidingBlocksGlobal_1.SlidingBlocksGlobal.ClearSettingData()
        }
        AddMino(i, t, e, s)
        {

            var o = SlidingBlocksUtil_1.SlidingBlocksUtil.CreateDynamicCube(i, t, e; this.GameData.OriginTransform; this.BoxMeshCache);
            return o?.IsValid() ? (o = new Mino_1.Mino(i, Vector2D_1.Vector2D.Create(t, e), o, 0); this.GameData.AddMinoData(t, e, o, s), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "SlidingBlocksModel.AddMino：创建cubeActor失败", ["styleName", i], ["coord", `(${

t
},${

e
})`]), !1)
        }
        EnterNextStage()
        {

            this.GameStage++, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockGameStageChanged)
        }
        SwitchStage(i; t = !0)
        {

            this.GameStage = i, t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockGameStageChanged)
        }
        SetCurTetromino(i)
        {

            i ? (this.GameData.CurTetromino = i; this.GameData.AllTetrominoList.push(i)) : this.GameData.CurTetromino = void 0, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "SetCurControlTetromino", ["TetrominoType", i?.TetrominoType])
        }
        CheckGridOccupied(i, t)
        {

            i = this.GameData.GridColumns.get(i);
            return !!i && i.CheckOccupied(t)
        }
        FindUnoccupiedGrid(i, t)
        {

            i = this.GameData.GridColumns.get(i);
            return i ? i.FindUnoccupiedGrid(t) : this.GameData.GridMaxY
        }
        CheckGridOccupiedUnderPlayer()
        {

            var i = this.GameData.PlayerCoord;
            return this.CheckGridOccupiedUnderCoord(i.X, i.Y)
        }
        CheckGridOccupiedUnderCoord(i, t)
        {

            return t === this.GameData.GridMaxY || this.CheckGridOccupied(i, t + 1)
        }
        CheckBeyondGrid(i, t)
        {

            var e = this.GameData.GridMinX;
            s = this.GameData.GridMaxY;
            o = this.GameData.GridMinY;
            r = this.GameData.GridMaxY;
            return i < e || s < i || t < o || r < t
        }
        RegisterMinoTick(i)
        {

            this.GameData.TickMinos.set(i.Id, i)
        }
        UnRegisterMinoTick(i)
        {

            this.GameData.TickMinos.delete(i.Id)
        }
    }
    exports.SlidingBlocksModel = SlidingBlocksModel;
    //# sourceMappingURL=SlidingBlocksModel.js.map
