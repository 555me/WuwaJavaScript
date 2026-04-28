"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Tetromino = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    Mino_1 = require("./Mino"),
    SlidingBlocksDefine_1 = require("./SlidingBlocksDefine"),
    SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal"),
    SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class Tetromino {
    constructor(t, i, e, s, h, o, r) {
        this.TetrominoType = t, this.BoardType = i, this.pip = e, this.vip = s, this.yip = h, this.Ife = o, this.ac = 0, this.OEC = new Map, this.x_p = void 0, this.AnchorCoord = Vector2D_1.Vector2D.Create(), this.AnchorLocalCoord = Vector2D_1.Vector2D.Create(), this.GeometricConfigCoord = Vector2D_1.Vector2D.Create(), this.Sip = 0, this.Mip = 0, this.jEC = 0, this.Eip = 0, this.Iip = 0, this.jsp = !1, this.$EC = Vector2D_1.Vector2D.Create(), this.WEC = new Map, this.jye = Vector_1.Vector.Create(), this.KEC = Vector2D_1.Vector2D.Create(), this.QEC = (t, i, e) => {
            var s = i - this.AnchorLocalCoord.X,
                h = e - this.AnchorLocalCoord.Y,
                o = ModelManager_1.ModelManager.SlidingBlocksModel,
                o = (this.GetMinoCoordInGrid(s, h, this.KEC), SlidingBlocksUtil_1.SlidingBlocksUtil.CreateDynamicCube(t, this.KEC.X, this.KEC.Y, this.OriginTransform, o.BoxMeshCache));
            if (!o?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "Tetromino.AddMino：创建cubeActor失败", ["styleName", t], ["coord", `(${s},${h})`]), !1;
            o.SetActorHiddenInGame(!0);
            t = new Mino_1.Mino(t, Vector2D_1.Vector2D.Create(s, h), o, 1);
            return this.OEC.set(SlidingBlocksUtil_1.SlidingBlocksUtil.GetCoordKey(s, h), t), this.GeometricConfigCoord.X === i && this.GeometricConfigCoord.Y === e && (this.x_p = t), !0
        }, this.jEC = r * TimeUtil_1.TimeUtil.InverseMillisecond, this.Eip = s
    }
    get OriginTransform() {
        return ModelManager_1.ModelManager.SlidingBlocksModel.GameData.OriginTransform
    }
    get RemainAimTime() {
        return this.jEC
    }
    get RotateState() {
        return this.Sip
    }
    get GeometricCenterMino() {
        return this.x_p
    }
    Clear() {
        for (var [, t] of this.OEC) SlidingBlocksUtil_1.SlidingBlocksUtil.DestroyCube(t.CubeActor);
        this.OEC.clear(), this.x_p = void 0
    }
    Init(t, i, e) {
        for (this.B_p(), this.k_p(), this.XEC(i, e), SlidingBlocksUtil_1.SlidingBlocksUtil.FillMinoMapByGridConfig(t.Grids, t.BoardSize.X, this.QEC); this.Sip !== this.pip;) this.Rotate(!1);
        this.agp(), this.vsp();
        for (var [, s] of this.OEC) s.CubeActor.SetActorHiddenInGame(!1);
        this.SetState(this.Ife)
    }
    B_p() {
        switch (this.BoardType) {
            case 2:
                this.AnchorLocalCoord.Set(1, 1);
                break;
            case 3:
                this.AnchorLocalCoord.Set(1.5, 1.5);
                break;
            case 4:
                this.AnchorLocalCoord.Set(2, 2);
                break;
            case 5:
                this.AnchorLocalCoord.Set(2.5, 2.5)
        }
    }
    k_p() {
        switch (this.BoardType) {
            case 2:
                this.GeometricConfigCoord.Set(0, 1);
                break;
            case 3:
            case 4:
                this.GeometricConfigCoord.Set(1, 1);
                break;
            case 5:
                this.GeometricConfigCoord.Set(2, 2)
        }
        this.TetrominoType === SlidingBlocksDefine_1.ETetrominoType.五连V块 && this.GeometricConfigCoord.Set(0, 2), this.GeometricConfigCoord.X = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertConfigCoordToSmooth(this.GeometricConfigCoord.X), this.GeometricConfigCoord.Y = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertConfigCoordToSmooth(this.GeometricConfigCoord.Y)
    }
    XEC(t, i) {
        switch (this.BoardType) {
            case 2:
                this.AnchorCoord.Set(Math.ceil(t), i ? Math.ceil(i) : -1);
                break;
            case 3:
                this.AnchorCoord.Set(t, i ?? -.5);
                break;
            case 4:
                this.AnchorCoord.Set(Math.ceil(t), i ? Math.ceil(i) : 0);
                break;
            case 5:
                this.AnchorCoord.Set(t, i ?? -.5)
        }
    }
    async vsp() {
        var t, i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData,
            e = [],
            s = [];
        for ([, t] of this.OEC) {
            this.GetMinoCoordInGrid(t.Coord.X, t.Coord.Y, this.$EC);
            var h = SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.$EC.X, this.$EC.Y, i.OriginTransform);
            const a = new CustomPromise_1.CustomPromise;
            var o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetTetrominoSpawnEffectPath(i.PlayMode),
                h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(i.OriginTransform.GetRotation().ToUeQuat(), h.ToUeVector(), Vector_1.Vector.OneVectorDouble), o, "CreateAndPlaySpawnEffect", void 0, 3, void 0, () => {
                    a.SetResult()
                });
            e.push(a), s.push(h)
        }
        if (await Promise.all(e), s.length) {
            let t = 0;
            var r = EffectSystem_1.EffectSystem.GetEffectModel(s[0]);
            if (r && (r = r.StartTime, t = Math.max(t, r)), t) {
                const l = new CustomPromise_1.CustomPromise;
                TimerSystem_1.TimerSystem.Delay(() => {
                    l.SetResult()
                }, t * TimeUtil_1.TimeUtil.InverseMillisecond), await l.Promise
            }
            for (const n of s) EffectSystem_1.EffectSystem.StopEffectById(n, "Tetromino.CheckAndSpawnLockEffect", !0)
        }
    }
    CreateTrailEffect() {
        var t = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetMoveTrailEffectPath(ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode);
        this.Iip = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, this.OriginTransform.ToUeTransform(), t, "Tetromino.Init", void 0, 3), EffectSystem_1.EffectSystem.RegisterCustomCheckOwnerFunc(this.Iip, () => 5 <= this.ac)
    }
    OnTick(t, i) {
        this.$sp(t, i)
    }
    $sp(t, i) {
        switch (this.ac) {
            case 1:
                this.YEC(t, i);
                break;
            case 3:
                i.Score += Math.floor(this.jEC * TimeUtil_1.TimeUtil.Millisecond), this.Lip(i, this.AnchorCoord.Y + 1), ControllerHolder_1.ControllerHolder.SlidingBlocksController.OpenAudio(i.AudioData.TetrominoStartFallAudio);
                break;
            case 4:
                this.zEC(t, i);
                break;
            case 5:
                this.iIC(i)
        }
    }
    YEC(t, i) {
        this.JEC(i), i.IsProcessLineClear || (this.jEC -= t, this.jEC <= 0 && (this.jEC = 0, this.SetState(3)))
    }
    JEC(t) {
        var i = SlidingBlocksUtil_1.SlidingBlocksUtil.StandardSmoothCoordToCellCenter(t.PlayerCoord.X),
            e = this.GeometricCenterMino.Coord,
            e = (this.GetMinoCoordInGrid(e.X, e.Y, this.KEC), i - this.KEC.X),
            i = this.AnchorCoord.X + e;
        this.hgp(this.KEC, i, this.AnchorCoord.Y), this.eIC(e + this.KEC.X, this.KEC.Y) && ControllerHolder_1.ControllerHolder.SlidingBlocksController.OpenAudio(t.AudioData.RotateAudio)
    }
    SkipAimingStage() {
        this.SetState(3)
    }
    Lip(t, i) {
        return 0 !== this.oEC(this.AnchorCoord.X, i) ? (this.SetState(5), !1) : (this.Mip = i, this.SetState(4), !0)
    }
    zEC(t, i) {
        var e, s = this.bip(t),
            s = MathCommon_1.MathCommon.Clamp(s * t * TimeUtil_1.TimeUtil.Millisecond, 0, 1),
            s = this.AnchorCoord.Y + s;
        s < this.Mip ? (this.hEC(i.PlayerCoord, this.AnchorCoord.X, this.Mip) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockSqueezePlayer), this.AnchorCoord.Y = s) : (e = this.Mip, this.Lip(i, this.Mip + 1) ? this.AnchorCoord.Y = s : this.AnchorCoord.Y = e), this.tIC(), this.wip(), 5 === this.ac && this.$sp(t, i)
    }
    wip() {
        var t = EffectSystem_1.EffectSystem.GetEffectActor(this.Iip);
        t?.IsValid() && (SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.AnchorCoord.X, this.AnchorCoord.Y, this.OriginTransform, this.jye), t.D_K2_SetActorLocation(this.jye.ToUeVector(), !1, void 0, !1))
    }
    bip(t) {
        return this.yip ? (this.Eip += t * this.yip * TimeUtil_1.TimeUtil.Millisecond, this.Eip) : this.vip
    }
    async iIC(t) {
        if (!this.jsp) {
            this.jsp = !0, EffectSystem_1.EffectSystem.StopEffectById(this.Iip, "Tetromino.OnFallingFinished", !0);
            var i, e = [];
            for ([, i] of this.OEC) {
                this.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y, i.Coord);
                var s = t.AddMinoData(i.Coord.X, i.Coord.Y, i, "TetrominoLock");
                if ("MainLine" !== t.PlayMode && !s && i.Coord.Y < 0) return void ControllerHolder_1.ControllerHolder.SlidingBlocksController.SendGameEnd(5);
                e.push(this.Pip(t, i.Coord.X, i.Coord.Y))
            }
            ModelManager_1.ModelManager.SlidingBlocksModel.SetCurTetromino(void 0), t.NextTetrominoSpawnCd = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.SpawnNextTetrominoInterval * TimeUtil_1.TimeUtil.InverseMillisecond, e.length && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "等待播放锁定特效", ["type", this.TetrominoType]), await Promise.all(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("SlidingBlocks", 18, "锁定特效播放完毕", ["type", this.TetrominoType]), t.RemoveTetromino(this), this.SetState(6)
        }
    }
    async Pip(e, s, h) {
        if (ModelManager_1.ModelManager.SlidingBlocksModel.CheckGridOccupiedUnderCoord(s, h)) {
            var o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetTetrominoLockEffectPath(e.PlayMode),
                s = SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(s, h, e.OriginTransform);
            let t = new CustomPromise_1.CustomPromise;
            h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(e.OriginTransform.GetRotation().ToUeQuat(), s.ToUeVector(), Vector_1.Vector.OneVectorDouble), o, "CheckAndSpawnLockEffect", void 0, 3, void 0, () => {
                t.SetResult()
            });
            await t.Promise;
            let i = 0;
            e = EffectSystem_1.EffectSystem.GetEffectModel(h);
            e && (s = e.StartTime, i = Math.max(i, s)), i && (t = new CustomPromise_1.CustomPromise, TimerSystem_1.TimerSystem.Delay(() => {
                t.SetResult()
            }, i * TimeUtil_1.TimeUtil.InverseMillisecond), await t.Promise), EffectSystem_1.EffectSystem.StopEffectById(h, "Tetromino.CheckAndSpawnLockEffect", !0)
        }
    }
    eIC(t, i) {
        return !!this.Aip(t, i) && (this.AnchorCoord.X += t, this.AnchorCoord.Y += i, this.tIC(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "MoveByStep", ["x", t], ["y", i]), !0)
    }
    Aip(t, i) {
        return !(!t && !i) && 0 === this.oEC(this.AnchorCoord.X + t, this.AnchorCoord.Y + i)
    }
    oEC(t, i) {
        var e, s = ModelManager_1.ModelManager.SlidingBlocksModel;
        for ([, e] of this.OEC) {
            if (this.GetMinoCoordInGrid(e.Coord.X, e.Coord.Y, this.$EC, t, i), s.CheckBeyondGrid(this.$EC.X, this.$EC.Y)) return 1;
            if (s.CheckGridOccupied(this.$EC.X, this.$EC.Y)) return 2
        }
        return 0
    }
    tIC() {
        for (var [, t] of this.OEC) this.GetMinoCoordInGrid(t.Coord.X, t.Coord.Y, this.$EC), this.UpdateMinoWorldLocation(t, this.$EC.X, this.$EC.Y)
    }
    hEC(t, i, e) {
        t = this.idp(t, i, e);
        return ModelManager_1.ModelManager.SlidingBlocksModel.CheckGridOccupiedUnderPlayer() ? void 0 !== t : (!t || !(i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(38)) || 2 !== (e = i.GetTsClimbState()?.攀爬状态 ?? 0) && 1 !== e || (i.ClimbPress(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "Tetromino压住玩家，退出攀爬", ["type", this.TetrominoType])), !1)
    }
    idp(t, i, e) {
        for (var [, s] of this.OEC)
            if (this.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y, this.$EC, i, e), this.$EC.Set(this.$EC.X, this.$EC.Y), t.Equals(this.$EC)) return s
    }
    Rotate(t = !0) {
        var i = this.nIC();
        if (i) {
            this.WEC.clear();
            for (var [, e] of this.OEC) {
                this.GetMinoAfterRotateOffset(e, this.$EC), e.Coord.Set(this.$EC.X, this.$EC.Y);
                var s = SlidingBlocksUtil_1.SlidingBlocksUtil.GetCoordKey(this.$EC.X, this.$EC.Y);
                this.WEC.set(s, e)
            }
            this.OEC.clear();
            for (var [h, o] of this.WEC) this.OEC.set(h, o), this.GetMinoCoordInGrid(o.Coord.X, o.Coord.Y, this.$EC);
            t && this.agp(), this.tIC()
        }
        return this.Sip = (this.Sip + 1) % 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "Rotate", ["TetrominoType", this.TetrominoType], ["RotateState", this.Sip]), i
    }
    nIC() {
        return this.TetrominoType !== SlidingBlocksDefine_1.ETetrominoType.O块
    }
    GetMinoAfterRotateOffset(t, i) {
        var e, s;
        this.TetrominoType === SlidingBlocksDefine_1.ETetrominoType.I块 ? (this.sIC(this.KEC), e = t.Coord.X - this.KEC.X, s = t.Coord.Y - this.KEC.Y, this.aIC(e, s, i), this.aIC(this.KEC.X, this.KEC.Y, this.KEC), i.AdditionEqual(this.KEC)) : this.aIC(t.Coord.X, t.Coord.Y, i)
    }
    sIC(t) {
        switch (this.Sip) {
            case 0:
                t.Set(0, .5);
                break;
            case 1:
                t.Set(-.5, 0);
                break;
            case 2:
                t.Set(0, -.5);
                break;
            case 3:
                t.Set(.5, 0)
        }
    }
    aIC(t, i, e, s = !0) {
        s ? e.Set(-i, t) : e.Set(i, -t)
    }
    hgp(t, e, s) {
        var i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting,
            h = ModelManager_1.ModelManager.SlidingBlocksModel.GameData,
            o = h.GridMinX,
            r = h.GridMaxX;
        let a = h.GridMinY,
            l = i.PrepareAreaMaxY - .5;
        var n, i = "MainLine" === h.PlayMode;
        i && (a = .5, l = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.GridSize.Y - .5);
        let _ = 0,
            c = 0;
        for ([, n] of this.OEC) {
            this.GetMinoCoordInGrid(n.Coord.X, n.Coord.Y, this.$EC, e, s);
            let t = 0,
                i = (this.$EC.X < o ? t = o - this.$EC.X : this.$EC.X > r && (t = r - this.$EC.X), Math.abs(t) > Math.abs(_) && (_ = t), 0);
            this.$EC.Y < a ? i = a - this.$EC.Y : this.$EC.Y > l && (i = l - this.$EC.Y), Math.abs(i) > Math.abs(c) && (c = i)
        }
        t.Set(_, c), i || (h = this.hIC(e, s), t.Y += h)
    }
    hIC(t, i) {
        var e, s = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting;
        let h = s.PrepareAreaMinY + .5;
        for ([, e] of this.OEC) this.GetMinoCoordInGrid(e.Coord.X, e.Coord.Y, this.$EC, t, i), this.$EC.Y > h && (h = this.$EC.Y);
        s = s.PrepareAreaMaxY - .5;
        return h >= s ? 0 : s - h
    }
    agp(t, i) {
        return this.hgp(this.KEC, t, i), this.eIC(this.KEC.X, this.KEC.Y)
    }
    GetMinoCoordInGrid(t, i, e, s, h) {
        s = s ?? this.AnchorCoord.X, h = h ?? this.AnchorCoord.Y;
        e.Set(s + t, h + i)
    }
    UpdateMinoWorldLocation(t, i, e) {
        SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(i, e, this.OriginTransform, this.jye), t.CubeActor?.D_K2_SetActorLocation(this.jye.ToUeVector(), !0, void 0, !1)
    }
    GetState() {
        return this.ac
    }
    SetState(t) {
        this.ac !== t && (this.ac = t)
    }
    GetMinos() {
        return this.OEC
    }
}
exports.Tetromino = Tetromino;
//# sourceMappingURL=Tetromino.js.map