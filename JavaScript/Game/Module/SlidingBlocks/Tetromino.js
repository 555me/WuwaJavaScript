"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Tetromino = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    Mino_1 = require("./Mino"),
    SlidingBlocksDefine_1 = require("./SlidingBlocksDefine"),
    SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class Tetromino {
    constructor(i, t, s, e) {
        switch (this.TetrominoType = i, this.InitRotateState = t, this.ac = 0, this.MinoDataMap = new Map, this.AnchorCoord = Vector2D_1.Vector2D.Create(), this.AnchorLocalCoord = Vector2D_1.Vector2D.Create(), this.HEC = 0, this.ZMC = Vector2D_1.Vector2D.Create(), this.jEC = 0, this.eEC = 0, this._Ke = !1, this.$EC = Vector2D_1.Vector2D.Create(), this.WEC = new Map, this.jye = Vector_1.Vector.Create(), this.KEC = Vector2D_1.Vector2D.Create(), this.QEC = (i, t, s) => {
                var t = t - this.AnchorLocalCoord.X,
                    s = s - this.AnchorLocalCoord.Y,
                    e = ModelManager_1.ModelManager.SlidingBlocksModel,
                    e = (this.GetMinoCoordInGrid(t, s, this.KEC), SlidingBlocksUtil_1.SlidingBlocksUtil.CreateDynamicCube(i, this.KEC.X, this.KEC.Y, this.OriginTransform, e.BoxMeshCache));
                return e?.IsValid() ? (e = new Mino_1.Mino(i, Vector2D_1.Vector2D.Create(t, s), e, 1), this.MinoDataMap.set(SlidingBlocksUtil_1.SlidingBlocksUtil.GetCoordKey(t, s), e), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "Tetromino.AddMino：创建cubeActor失败", ["styleName", i], ["coord", `(${t},${s})`]), !1)
            }, i) {
            case SlidingBlocksDefine_1.ETetrominoType.O块:
                this.AnchorLocalCoord.Set(1, 1);
                break;
            case SlidingBlocksDefine_1.ETetrominoType.I块:
                this.AnchorLocalCoord.Set(2, 2);
                break;
            default:
                this.AnchorLocalCoord.Set(1.5, 1.5)
        }
        this.ac = s, this.jEC = e * TimeUtil_1.TimeUtil.InverseMillisecond
    }
    get OriginTransform() {
        return ModelManager_1.ModelManager.SlidingBlocksModel.GameData.OriginTransform
    }
    get RemainAimTime() {
        return this.jEC
    }
    Clear() {
        for (var [, i] of this.MinoDataMap) SlidingBlocksUtil_1.SlidingBlocksUtil.DestroyCube(i.CubeActor);
        this.MinoDataMap.clear()
    }
    Init(i, t) {
        for (this.XEC(t), SlidingBlocksUtil_1.SlidingBlocksUtil.FillMinoMapByGridConfig(i.Grids, i.BoardSize.X, this.QEC); this.HEC !== this.InitRotateState;) this.Rotate(!1);
        this.KickWall()
    }
    XEC(i) {
        switch (this.TetrominoType) {
            case SlidingBlocksDefine_1.ETetrominoType.O块:
                this.AnchorCoord.Set(Math.ceil(i), -1);
                break;
            case SlidingBlocksDefine_1.ETetrominoType.I块:
                this.AnchorCoord.Set(Math.ceil(i), 0);
                break;
            default:
                this.AnchorCoord.Set(i, -.5)
        }
    }
    OnTick(i, t) {
        switch (this.ac) {
            case 0:
                this.YEC(i, t);
                break;
            case 1:
                this.zEC(i, t)
        }
    }
    YEC(i, t) {
        this.JEC(t.PlayerCoord), t.IsFallingOnLineClear || (this.jEC -= i, this.jEC <= 0 && this.ZEC())
    }
    JEC(i) {
        i = SlidingBlocksUtil_1.SlidingBlocksUtil.StandardSmoothCoordToCellCenter(i.X);
        let t = this.AnchorCoord.X;
        switch (this.TetrominoType) {
            case SlidingBlocksDefine_1.ETetrominoType.I块:
            case SlidingBlocksDefine_1.ETetrominoType.O块:
                t = this.AnchorCoord.X - .5
        }
        this.eIC(i - t, 0)
    }
    SkipAimingStage() {
        this.jEC = 0
    }
    ZEC() {
        this.ac = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "StartFalling", ["StartAnchorCoord", this.AnchorCoord.X + "," + this.AnchorCoord.Y])
    }
    zEC(i, t) {
        var s;
        this._Ke ? this.hEC(this.ZMC.X, this.ZMC.Y + 1, t) ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockSqueezePlayer) : (this.eEC += i, i = MathCommon_1.MathCommon.Clamp(this.eEC / t.SingleCellMoveTime, 0, 1), s = MathCommon_1.MathCommon.Lerp(0, 1, i), this.AnchorCoord.Y = this.ZMC.Y + s, this.tIC(), 1 <= i && (this._Ke = !1)) : this.oEC(0, 1) ? (this.ZMC.Set(this.AnchorCoord.X, this.AnchorCoord.Y), this.eEC = MathCommon_1.MathCommon.Clamp(this.eEC - t.SingleCellMoveTime, 0, t.SingleCellMoveTime), this._Ke = !0) : this.iIC(t)
    }
    iIC(i) {
        this.ac = 2;
        for (var [, t] of this.MinoDataMap)
            if (this.GetMinoCoordInGrid(t.Coord.X, t.Coord.Y, this.$EC), t.Coord.Set(this.$EC.X, this.$EC.Y), !i.AddMinoData(this.$EC.X, this.$EC.Y, t) && this.$EC.Y < 0) return void ControllerHolder_1.ControllerHolder.SlidingBlocksController.SendGameEnd(4);
        i.RemoveTetromino(this), ModelManager_1.ModelManager.SlidingBlocksModel.SetCurTetromino(void 0), i.NextTetrominoSpawnCd = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.SpawnNextTetrominoInterval * TimeUtil_1.TimeUtil.InverseMillisecond, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockCheckLineClear)
    }
    eIC(i, t) {
        this.oEC(i, t) && (this.AnchorCoord.X += i, this.AnchorCoord.Y += t, this.tIC(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("SlidingBlocks", 18, "MoveByStep", ["x", i], ["y", t])
    }
    oEC(i, t) {
        return !(!i && !t || this.rIC(i, t) || this.oIC(i, t))
    }
    rIC(i, t) {
        var s, e = ModelManager_1.ModelManager.SlidingBlocksModel;
        for ([, s] of this.MinoDataMap)
            if (this.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y, this.$EC), this.$EC.Set(this.$EC.X + i, this.$EC.Y + t), SlidingBlocksUtil_1.SlidingBlocksUtil.CheckBeyondGrid(this.$EC.X, this.$EC.Y, e.GameData.GridSize)) return !0;
        return !1
    }
    oIC(i, t) {
        for (var [, s] of this.MinoDataMap)
            if (this.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y, this.$EC), this.$EC.Set(this.$EC.X + i, this.$EC.Y + t), ModelManager_1.ModelManager.SlidingBlocksModel.CheckGridOccupied(this.$EC.X, this.$EC.Y)) return !0;
        return !1
    }
    tIC() {
        for (var [, i] of this.MinoDataMap) this.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y, this.$EC), this.UpdateMinoWorldLocation(i, this.$EC.X, this.$EC.Y)
    }
    hEC(i, t, s) {
        if (ModelManager_1.ModelManager.SlidingBlocksModel.CheckGridOccupiedUnderPlayer()) {
            var e, h = s.PlayerCoord;
            for ([, e] of this.MinoDataMap)
                if (this.GetMinoCoordInGrid(e.Coord.X, e.Coord.Y, this.$EC, i, t), this.$EC.Set(this.$EC.X, this.$EC.Y), h.Equals(this.$EC)) return !0
        }
        return !1
    }
    Rotate(i = !0) {
        if (this.nIC()) {
            this.WEC.clear();
            var t, s, e, h = this.$EC;
            for ([, t] of this.MinoDataMap) {
                this.GetMinoAfterRotateOffset(t, h), t.Coord.Set(h.X, h.Y);
                var o = SlidingBlocksUtil_1.SlidingBlocksUtil.GetCoordKey(h.X, h.Y);
                this.WEC.set(o, t)
            }
            this.MinoDataMap.clear();
            for ([s, e] of this.WEC) this.MinoDataMap.set(s, e), this.GetMinoCoordInGrid(e.Coord.X, e.Coord.Y, this.$EC), this.UpdateMinoWorldLocation(e, this.$EC.X, this.$EC.Y);
            i && this.KickWall()
        }
        this.HEC = (this.HEC + 1) % 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "Rotate", ["TetrominoType", this.TetrominoType], ["RotateState", this.HEC])
    }
    nIC() {
        let i = !1;
        switch (this.TetrominoType) {
            case SlidingBlocksDefine_1.ETetrominoType.I块:
            case SlidingBlocksDefine_1.ETetrominoType.J块:
            case SlidingBlocksDefine_1.ETetrominoType.L块:
            case SlidingBlocksDefine_1.ETetrominoType.S块:
            case SlidingBlocksDefine_1.ETetrominoType.T块:
            case SlidingBlocksDefine_1.ETetrominoType.Z块:
                i = !0
        }
        return i
    }
    GetMinoAfterRotateOffset(i, t) {
        switch (this.TetrominoType) {
            case SlidingBlocksDefine_1.ETetrominoType.I块:
                this.sIC(this.KEC);
                var s = i.Coord.X - this.KEC.X,
                    e = i.Coord.Y - this.KEC.Y;
                this.aIC(s, e, t), this.aIC(this.KEC.X, this.KEC.Y, this.KEC), t.AdditionEqual(this.KEC);
                break;
            case SlidingBlocksDefine_1.ETetrominoType.J块:
            case SlidingBlocksDefine_1.ETetrominoType.L块:
            case SlidingBlocksDefine_1.ETetrominoType.S块:
            case SlidingBlocksDefine_1.ETetrominoType.T块:
            case SlidingBlocksDefine_1.ETetrominoType.Z块:
                this.aIC(i.Coord.X, i.Coord.Y, t);
                break;
            default:
                t.Set(i.Coord.X, i.Coord.Y)
        }
    }
    sIC(i) {
        switch (this.HEC) {
            case 0:
                i.Set(0, .5);
                break;
            case 1:
                i.Set(-.5, 0);
                break;
            case 2:
                i.Set(0, -.5);
                break;
            case 3:
                i.Set(.5, 0)
        }
    }
    aIC(i, t, s, e = !0) {
        e ? s.Set(-t, i) : s.Set(t, -i)
    }
    KickWall() {
        var s, i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting,
            e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.GridSize.X - .5,
            h = i.PrepareAreaMinY + .5,
            o = i.PrepareAreaMaxY - .5;
        let r = 0,
            n = 0;
        for ([, s] of this.MinoDataMap) {
            this.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y, this.$EC);
            let i = 0,
                t = (this.$EC.X < .5 ? i = -this.$EC.X : this.$EC.X > e && (i = e - this.$EC.X), Math.abs(i) > Math.abs(r) && (r = i), 0);
            this.$EC.Y < h ? t = h - this.$EC.Y : this.$EC.Y > o && (t = o - this.$EC.Y), Math.abs(t) > Math.abs(n) && (n = t)
        }
        this.eIC(r, n), this.hIC()
    }
    hIC() {
        var i, t = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting;
        let s = t.PrepareAreaMinY + .5;
        for ([, i] of this.MinoDataMap) this.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y, this.$EC), this.$EC.Y > s && (s = this.$EC.Y);
        t = t.PrepareAreaMaxY - .5;
        s >= t || this.eIC(0, t - s)
    }
    GetMinoCoordInGrid(i, t, s, e, h) {
        e = e ?? this.AnchorCoord.X, h = h ?? this.AnchorCoord.Y;
        s.Set(e + i, h + t)
    }
    UpdateMinoWorldLocation(i, t, s) {
        SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(t, s, this.OriginTransform, this.jye), i.CubeActor?.D_K2_SetActorLocation(this.jye.ToUeVector(), !0, void 0, !1)
    }
    GetState() {
        return this.ac
    }
    GetMinos() {
        return this.MinoDataMap
    }
    GetMaxyInMinos(i) {
        let t = Number.MIN_SAFE_INTEGER,
            s = !1;
        for (var [, e] of this.MinoDataMap) this.GetMinoCoordInGrid(e.Coord.X, e.Coord.Y, this.$EC), this.$EC.X === i && (s = !0, this.$EC.Y > t) && (t = this.$EC.Y);
        return s ? t : void 0
    }
}
exports.Tetromino = Tetromino;
//# sourceMappingURL=Tetromino.js.map