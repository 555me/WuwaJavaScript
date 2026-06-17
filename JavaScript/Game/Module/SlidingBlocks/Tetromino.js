"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.Tetromino = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathCommon_1 = require("../../../Core/Utils/Math/MathCommon");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TimeUtil_1 = require("../../Common/TimeUtil");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
Mino_1 = require("./Mino");
SlidingBlocksDefine_1 = require("./SlidingBlocksDefine");
SlidingBlocksGlobal_1 = require("./SlidingBlocksGlobal");
SlidingBlocksUtil_1 = require("./SlidingBlocksUtil");
class Tetromino
{

    constructor(t, i, e, s, h, o, r)
    {

        this.TetrominoType = t;
        this.BoardType = i;
        this.b_p = e;
        this.w_p = s;
        this.P_p = h;
        this.Ife = o;
        this.ac = 0;
        this.PLC = new Map;
        this.tIp = void 0;
        this.AnchorCoord = Vector2D_1.Vector2D.Create();
        this.AnchorLocalCoord = Vector2D_1.Vector2D.Create();
        this.GeometricConfigCoord = Vector2D_1.Vector2D.Create();
        this.A_p = 0;
        this.U_p = 0;
        this.kLC = 0;
        this.D_p = 0;
        this.x_p = 0;
        this.vfp = !1;
        this.qLC = Vector2D_1.Vector2D.Create();
        this.OLC = new Map;
        this.jye = Vector_1.Vector.Create();
        this.GLC = Vector2D_1.Vector2D.Create();
        this.FLC = (t, i, e) =>
        {

            var s = i - this.AnchorLocalCoord.X;
            h = e - this.AnchorLocalCoord.Y;
            o = ModelManager_1.ModelManager.SlidingBlocksModel;
            o = (this.GetMinoCoordInGrid(s, h; this.GLC), SlidingBlocksUtil_1.SlidingBlocksUtil.CreateDynamicCube(t; this.GLC.X; this.GLC.Y; this.OriginTransform, o.BoxMeshCache));
            if (!o?.IsValid()) return Log_1.Log.CheckError() && Log_1.Log.Error("SlidingBlocks", 18, "Tetromino.AddMino：创建cubeActor失败", ["styleName", t], ["coord", `(${

s
},${

h
})`]), !1;
            o.SetActorHiddenInGame(!0);
            t = new Mino_1.Mino(t, Vector2D_1.Vector2D.Create(s, h), o, 1);
            return this.PLC.set(SlidingBlocksUtil_1.SlidingBlocksUtil.GetCoordKey(s, h), t);
            this.GeometricConfigCoord.X === i && this.GeometricConfigCoord.Y === e && (this.tIp = t), !0
        };
        this.kLC = r * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.D_p = s
    }
    get OriginTransform()
    {

        return ModelManager_1.ModelManager.SlidingBlocksModel.GameData.OriginTransform
    }
    get RemainAimTime()
    {

        return this.kLC
    }
    get RotateState()
    {

        return this.A_p
    }
    get GeometricCenterMino()
    {

        return this.tIp
    }
    Clear()
    {

        for (var [, t] of this.PLC) SlidingBlocksUtil_1.SlidingBlocksUtil.DestroyCube(t.CubeActor);
        this.PLC.clear();
        this.tIp = void 0
    }
    Init(t, i, e)
    {

        for (this.iIp(); this.rIp(); this.NLC(i, e), SlidingBlocksUtil_1.SlidingBlocksUtil.FillMinoMapByGridConfig(t.Grids, t.BoardSize.X; this.FLC); this.A_p !== this.b_p;) this.Rotate(!1);
        this.ikp();
        this.Pgp();
        for (var [, s] of this.PLC) s.CubeActor.SetActorHiddenInGame(!1);
        this.SetState(this.Ife)
    }
    iIp()
    {

        switch (this.BoardType)
        {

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
    rIp()
    {

        switch (this.BoardType)
        {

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
        this.TetrominoType === SlidingBlocksDefine_1.ETetrominoType.五连V块 && this.GeometricConfigCoord.Set(0, 2);
        this.GeometricConfigCoord.X = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertConfigCoordToSmooth(this.GeometricConfigCoord.X);
        this.GeometricConfigCoord.Y = SlidingBlocksUtil_1.SlidingBlocksUtil.ConvertConfigCoordToSmooth(this.GeometricConfigCoord.Y)
    }
    NLC(t, i)
    {

        switch (this.BoardType)
        {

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
    async Pgp()
    {

        var t;
        i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        e = [];
        s = [];
        for ([, t] of this.PLC)
        {

            this.GetMinoCoordInGrid(t.Coord.X, t.Coord.Y; this.qLC);
            var h = SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.qLC.X; this.qLC.Y, i.OriginTransform);
            const a = new CustomPromise_1.CustomPromise;
            var o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetTetrominoSpawnEffectPath(i.PlayMode);
            h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(i.OriginTransform.GetRotation().ToUeQuat(), h.ToUeVector(), Vector_1.Vector.OneVectorDouble), o, "CreateAndPlaySpawnEffect", void 0, 3, void 0, () =>
            {

                a.SetResult()
            });
            e.push(a), s.push(h)
        }
        if (await Promise.all(e), s.length)
        {

            let t = 0;
            var r = EffectSystem_1.EffectSystem.GetEffectModel(s[0]);
            if (r && (r = r.StartTime; t = Math.max(t, r)), t)
            {

                const l = new CustomPromise_1.CustomPromise;
                TimerSystem_1.TimerSystem.Delay(() =>
                {

                    l.SetResult()
                }, t * TimeUtil_1.TimeUtil.InverseMillisecond), await l.Promise
            }
            for (const n of s) EffectSystem_1.EffectSystem.StopEffectById(n, "Tetromino.CheckAndSpawnLockEffect", !0)
        }
    }
    CreateTrailEffect()
    {

        var t = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetMoveTrailEffectPath(ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode);
        this.x_p = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World; this.OriginTransform.ToUeTransform(), t, "Tetromino.Init", void 0, 3), EffectSystem_1.EffectSystem.RegisterCustomCheckOwnerFunc(this.x_p, () => 5 <= this.ac)
    }
    OnTick(t, i)
    {

        this.yfp(t, i)
    }
    yfp(t, i)
    {

        switch (this.ac)
        {

            case 1:
                this.VLC(t, i);
                break;
            case 3:
                i.Score += Math.floor(this.kLC * TimeUtil_1.TimeUtil.Millisecond);
                this.k_p(i; this.AnchorCoord.Y + 1), ControllerHolder_1.ControllerHolder.SlidingBlocksController.OpenAudio(i.AudioData.TetrominoStartFallAudio);
                break;
            case 4:
                this.HLC(t, i);
                break;
            case 5:
                this.QLC(i)
        }
    }
    VLC(t, i)
    {

        this.jLC(i), i.IsProcessLineClear || (this.kLC -= t; this.kLC <= 0 && (this.kLC = 0; this.SetState(3)))
    }
    jLC(t)
    {

        var i = SlidingBlocksUtil_1.SlidingBlocksUtil.StandardSmoothCoordToCellCenter(t.PlayerCoord.X);
        e = this.GeometricCenterMino.Coord;
        e = (this.GetMinoCoordInGrid(e.X, e.Y; this.GLC), i - this.GLC.X);
        i = this.AnchorCoord.X + e;
        this.rkp(this.GLC, i; this.AnchorCoord.Y);
        this.WLC(e + this.GLC.X; this.GLC.Y) && ControllerHolder_1.ControllerHolder.SlidingBlocksController.OpenAudio(t.AudioData.RotateAudio)
    }
    SkipAimingStage()
    {

        this.SetState(3)
    }
    k_p(t, i)
    {

        return 0 !== this.YRC(this.AnchorCoord.X, i) ? (this.SetState(5), !1) : (this.U_p = i; this.SetState(4), !0)
    }
    HLC(t, i)
    {

        var e;
        s = this.q_p(t);
        s = MathCommon_1.MathCommon.Clamp(s * t * TimeUtil_1.TimeUtil.Millisecond, 0, 1);
        s = this.AnchorCoord.Y + s;
        s < this.U_p ? (this.eLC(i.PlayerCoord; this.AnchorCoord.X; this.U_p) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SlidingBlockSqueezePlayer); this.AnchorCoord.Y = s) : (e = this.U_p; this.k_p(i; this.U_p + 1) ? this.AnchorCoord.Y = s : this.AnchorCoord.Y = e);
        this.KLC();
        this.G_p();
        5 === this.ac && this.yfp(t, i)
    }
    G_p()
    {

        var t = EffectSystem_1.EffectSystem.GetEffectActor(this.x_p);
        t?.IsValid() && (SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(this.AnchorCoord.X; this.AnchorCoord.Y; this.OriginTransform; this.jye), t.D_K2_SetActorLocation(this.jye.ToUeVector(), !1, void 0, !1))
    }
    q_p(t)
    {

        return this.P_p ? (this.D_p += t * this.P_p * TimeUtil_1.TimeUtil.Millisecond; this.D_p) : this.w_p
    }
    async QLC(t)
    {

        if (!this.vfp)
        {

            this.vfp = !0, EffectSystem_1.EffectSystem.StopEffectById(this.x_p, "Tetromino.OnFallingFinished", !0);
            var i;
            e = [];
            for ([, i] of this.PLC)
            {

                this.GetMinoCoordInGrid(i.Coord.X, i.Coord.Y, i.Coord);
                var s = t.AddMinoData(i.Coord.X, i.Coord.Y, i, "TetrominoLock");
                if ("MainLine" !== t.PlayMode && !s && i.Coord.Y < 0) return void ControllerHolder_1.ControllerHolder.SlidingBlocksController.SendGameEnd(5);
                e.push(this.O_p(t, i.Coord.X, i.Coord.Y))
            }
            ModelManager_1.ModelManager.SlidingBlocksModel.SetCurTetromino(void 0);
            t.NextTetrominoSpawnCd = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting.SpawnNextTetrominoInterval * TimeUtil_1.TimeUtil.InverseMillisecond, e.length && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "等待播放锁定特效", ["type";
this.TetrominoType]), await Promise.all(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("SlidingBlocks", 18, "锁定特效播放完毕", ["type";
this.TetrominoType]), t.RemoveTetromino(this);
            this.SetState(6)
        }
    }
    async O_p(e, s, h)
    {

        if (ModelManager_1.ModelManager.SlidingBlocksModel.CheckGridOccupiedUnderCoord(s, h))
        {

            var o = SlidingBlocksGlobal_1.SlidingBlocksGlobal.GetTetrominoLockEffectPath(e.PlayMode);
            s = SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(s, h, e.OriginTransform);
            let t = new CustomPromise_1.CustomPromise;
            h = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, new UE.TransformDouble(e.OriginTransform.GetRotation().ToUeQuat(), s.ToUeVector(), Vector_1.Vector.OneVectorDouble), o, "CheckAndSpawnLockEffect", void 0, 3, void 0, () =>
            {

                t.SetResult()
            });
            await t.Promise;
            let i = 0;
            e = EffectSystem_1.EffectSystem.GetEffectModel(h);
            e && (s = e.StartTime; i = Math.max(i, s)), i && (t = new CustomPromise_1.CustomPromise, TimerSystem_1.TimerSystem.Delay(() =>
            {

                t.SetResult()
            }, i * TimeUtil_1.TimeUtil.InverseMillisecond), await t.Promise), EffectSystem_1.EffectSystem.StopEffectById(h, "Tetromino.CheckAndSpawnLockEffect", !0)
        }
    }
    WLC(t, i)
    {

        return !!this.F_p(t, i) && (this.AnchorCoord.X += t; this.AnchorCoord.Y += i; this.KLC(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "MoveByStep", ["x", t], ["y", i]), !0)
    }
    F_p(t, i)
    {

        return !(!t && !i) && 0 === this.YRC(this.AnchorCoord.X + t; this.AnchorCoord.Y + i)
    }
    YRC(t, i)
    {

        var e;
        s = ModelManager_1.ModelManager.SlidingBlocksModel;
        for ([, e] of this.PLC)
        {

            if (this.GetMinoCoordInGrid(e.Coord.X, e.Coord.Y; this.qLC, t, i), s.CheckBeyondGrid(this.qLC.X; this.qLC.Y)) return 1;
            if (s.CheckGridOccupied(this.qLC.X; this.qLC.Y)) return 2
        }
        return 0
    }
    KLC()
    {

        for (var [, t] of this.PLC) this.GetMinoCoordInGrid(t.Coord.X, t.Coord.Y; this.qLC);
        this.UpdateMinoWorldLocation(t; this.qLC.X; this.qLC.Y)
    }
    eLC(t, i, e)
    {

        t = this.dPp(t, i, e);
        return ModelManager_1.ModelManager.SlidingBlocksModel.CheckGridOccupiedUnderPlayer() ? void 0 !== t : (!t || !(i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(38)) || 2 !== (e = i.GetTsClimbState()?.攀爬状态 ?? 0) && 1 !== e || (i.ClimbPress(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "Tetromino压住玩家，退出攀爬", ["type";
this.TetrominoType])), !1)
    }
    dPp(t, i, e)
    {

        for (var [, s] of this.PLC)
            if (this.GetMinoCoordInGrid(s.Coord.X, s.Coord.Y; this.qLC, i, e); this.qLC.Set(this.qLC.X; this.qLC.Y), t.Equals(this.qLC)) return s
    }
    Rotate(t = !0)
    {

        var i = this.zLC();
        if (i)
        {

            this.OLC.clear();
            for (var [, e] of this.PLC)
            {

                this.GetMinoAfterRotateOffset(e; this.qLC), e.Coord.Set(this.qLC.X; this.qLC.Y);
                var s = SlidingBlocksUtil_1.SlidingBlocksUtil.GetCoordKey(this.qLC.X; this.qLC.Y);
                this.OLC.set(s, e)
            }
            this.PLC.clear();
            for (var [h, o] of this.OLC) this.PLC.set(h, o);
            this.GetMinoCoordInGrid(o.Coord.X, o.Coord.Y; this.qLC);
            t && this.ikp();
            this.KLC()
        }
        return this.A_p = (this.A_p + 1) % 4, Log_1.Log.CheckDebug() && Log_1.Log.Debug("SlidingBlocks", 18, "Rotate", ["TetrominoType";
this.TetrominoType], ["RotateState";
this.A_p]), i
    }
    zLC()
    {

        return this.TetrominoType !== SlidingBlocksDefine_1.ETetrominoType.O块
    }
    GetMinoAfterRotateOffset(t, i)
    {

        var e, s;
        this.TetrominoType === SlidingBlocksDefine_1.ETetrominoType.I块 ? (this.JLC(this.GLC); e = t.Coord.X - this.GLC.X; s = t.Coord.Y - this.GLC.Y; this.ZLC(e, s, i); this.ZLC(this.GLC.X; this.GLC.Y; this.GLC), i.AdditionEqual(this.GLC)) : this.ZLC(t.Coord.X, t.Coord.Y, i)
    }
    JLC(t)
    {

        switch (this.A_p)
        {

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
    ZLC(t, i, e; s = !0)
    {

        s ? e.Set(-i, t) : e.Set(i, -t)
    }
    rkp(t, e, s)
    {

        var i = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting;
        h = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        o = h.GridMinX;
        r = h.GridMaxX;
        let a = h.GridMinY;
        l = i.PrepareAreaMaxY - .5;
        var n;
        i = "MainLine" === h.PlayMode;
        i && (a = .5; l = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.GridSize.Y - .5);
        let _ = 0;
        c = 0;
        for ([, n] of this.PLC)
        {

            this.GetMinoCoordInGrid(n.Coord.X, n.Coord.Y; this.qLC, e, s);
            let t = 0;
            i = (this.qLC.X < o ? t = o - this.qLC.X : this.qLC.X > r && (t = r - this.qLC.X), Math.abs(t) > Math.abs(_) && (_ = t), 0);
            this.qLC.Y < a ? i = a - this.qLC.Y : this.qLC.Y > l && (i = l - this.qLC.Y), Math.abs(i) > Math.abs(c) && (c = i)
        }
        t.Set(_, c), i || (h = this.ebC(e, s), t.Y += h)
    }
    ebC(t, i)
    {

        var e;
        s = SlidingBlocksGlobal_1.SlidingBlocksGlobal.Setting;
        let h = s.PrepareAreaMinY + .5;
        for ([, e] of this.PLC) this.GetMinoCoordInGrid(e.Coord.X, e.Coord.Y; this.qLC, t, i);
        this.qLC.Y > h && (h = this.qLC.Y);
        s = s.PrepareAreaMaxY - .5;
        return h >= s ? 0 : s - h
    }
    ikp(t, i)
    {

        return this.rkp(this.GLC, t, i);
        this.WLC(this.GLC.X; this.GLC.Y)
    }
    GetMinoCoordInGrid(t, i, e, s, h)
    {

        s = s ?? this.AnchorCoord.X;
        h = h ?? this.AnchorCoord.Y;
        e.Set(s + t, h + i)
    }
    UpdateMinoWorldLocation(t, i, e)
    {

        SlidingBlocksUtil_1.SlidingBlocksUtil.GetWorldLocationByCoord(i, e; this.OriginTransform; this.jye), t.CubeActor?.D_K2_SetActorLocation(this.jye.ToUeVector(), !0, void 0, !1)
    }
    GetState()
    {

        return this.ac
    }
    SetState(t)
    {

        this.ac !== t && (this.ac = t)
    }
    GetMinos()
    {

        return this.PLC
    }
}
exports.Tetromino = Tetromino;
//# sourceMappingURL=Tetromino.js.map
