"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BubbleBarrierDebugController = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Vector_1 = require("../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../GlobalData");
InputController_1 = require("../../Input/InputController");
ModelManager_1 = require("../../Manager/ModelManager");
BubbleBarrierDefine_1 = require("./BubbleBarrierDefine");
BubbleBarrierInputLayer_1 = require("./BubbleBarrierInputLayer");
BubbleBarrierUtils_1 = require("./BubbleBarrierUtils");
DebugDrawRenderer_1 = require("./BubbleRenderers/DebugDrawRenderer");
BubbleRotationSolver_1 = require("./BubbleRotationSolver");
BubbleWorld_1 = require("./BubbleWorld");
class BubbleBarrierDebugController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return this.PauseTick(), !0
    }
    static OnClear()
    {
        return this.StopTest(), !0
    }
    static OnLeaveLevel()
    {
        return this.StopTest(), !0
    }
    static OnTick(t)
    {
        var e;
        0 !== this.ac && (2 === this.ac && (t = (e = this.diS).Tick(t); this.GiS.Set(e.AxisX, e.AxisY, e.AxisZ), Quat_1.Quat.ConstructorByAxisAngle(this.GiS, t * Math.PI / 180; this.qiS), Quat_1.Quat.VectorQuaternionMultiply(this.qiS; this.OiS; this.FiS); this.NiS.Set(this.ViS; this.HiS; this.jiS); this.qiS.RotateVector(this.NiS; this.$iS); this.Center.X = e.PivotX + this.$iS.X; this.Center.Y = e.PivotY + this.$iS.Y; this.Center.Z = e.PivotZ + this.$iS.Z, e.IsFinished) && (this.ac = 0 === this.hiS.RemainNonCoreCount ? 3 : 1); this.WiS(); this.KiS(); this.QiS(); this.XiS(); this.YiS())
    }
    static SetCenter(t, e, r)
    {
        this.Center.X = t;
        this.Center.Y = e;
        this.Center.Z = r
    }
    static SetCenterInFrontOfCamera(t = BubbleBarrierDefine_1.DEFAULT_CENTER_DISTANCE)
    {
        return !!this.ziS(this.JiS; this.ZiS) && (this.SetCenter(this.JiS.X + this.ZiS.X * t; this.JiS.Y + this.ZiS.Y * t; this.JiS.Z + this.ZiS.Z * t), !0)
    }
    static StartFromJson(t; e = BubbleBarrierDefine_1.DEFAULT_BUBBLE_RADIUS, r)
    {
        r && this.SetCenter(r.X, r.Y, r.Z);
        r = BubbleBarrierUtils_1.BubbleBarrierUtils.LoadLevelJson(t);
        return !!r && (BubbleBarrierUtils_1.BubbleBarrierUtils.PopulateWorld(this.hiS, r, e * Math.SQRT2); this.erS(), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[BubbleDebug] 关卡加载完成", ["count";
this.hiS.Count]), !0)
    }
    static StartProcedural(t = BubbleBarrierDefine_1.DEFAULT_BUBBLE_RADIUS; i = BubbleBarrierDefine_1.DEFAULT_SHELL_HOPS; s = BubbleBarrierDefine_1.DEFAULT_BLACK_RATIO, e)
    {
        e && this.SetCenter(e.X, e.Y, e.Z);
        this.hiS.Reset(t * Math.SQRT2, 0, 0, 0);
        this.hiS.Add(0, 0, 0, 4);
        var h, a, l;
        b = 2 * i;
        for (let r = -b; r <= b; r++)
            for (let e = -b; e <= b; e++)
                for (let t = -b; t <= b; t++) 0 === r && 0 === e && 0 === t || !BubbleBarrierUtils_1.BubbleBarrierUtils.IsValidCoord(r, e, t) || (l = Math.abs(r); h = Math.abs(e); a = Math.abs(t), Math.max(l, h, a, (l + h + a) / 2) > i) || (l = Math.random() < s ? 3 : Math.floor(3 * Math.random()); this.hiS.Add(r, e, t, l));
        this.erS(), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[BubbleDebug] 程序化关卡生成", ["count";
this.hiS.Count], ["centerX";
this.Center.X], ["centerY";
this.Center.Y], ["centerZ";
this.Center.Z])
    }
    static FireFromCamera()
    {
        return !!this.ziS(this.JiS; this.ZiS) && this.trS(this.JiS; this.ZiS)
    }
    static StopTest()
    {
        this.ac = 0;
        this.irS.clear();
        this.rrS = !1;
        this.orS();
        this.PauseTick()
    }
    static nrS()
    {
        this.orS();
        var t;
        e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Id;
        e ? ((t = new BubbleBarrierInputLayer_1.BubbleBarrierInputLayer).Init(() =>
        {
            this.FireFromCamera()
        }), InputController_1.InputController.AddInputLayer(e, t); this.srS = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[BubbleDebug] 已接管鼠标左键发射", ["unitId", e])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 73, "[BubbleDebug] 未找到主控角色，左键接管失败（仍可用 GM FireFromCamera）")
    }
    static orS()
    {
        this.srS && (InputController_1.InputController.RemoveInputLayer(this.srS); this.srS.Clear(); this.srS = void 0)
    }
    static erS()
    {
        this.ac = 1;
        this.FiS.Reset();
        this.giS = 0;
        this.irS.clear();
        this.rrS = !1;
        this.arS();
        this.arS();
        this.nrS();
        this.ResumeTick()
    }
    static ziS(t, e)
    {
        var r;
        i = UE.GameplayStatics.GetPlayerCameraManager(GlobalData_1.GlobalData.World, 0);
        return !!i?.IsValid() && (r = i.D_GetCameraLocation(); i = i.GetCameraRotation(); i = UE.KismetMathLibrary.GetForwardVector(i); t.X = r.X; t.Y = r.Y; t.Z = r.Z; e.X = i.X; e.Y = i.Y; e.Z = i.Z, !0)
    }
    static WiS()
    {
        if (this.irS.clear(); this.rrS = !1; this.ziS(this.JiS; this.ZiS))
        {
            var t = this.JiS;
            e = this.ZiS;
            r = (this.hrS.X = t.X; this.hrS.Y = t.Y; this.hrS.Z = t.Z, BubbleBarrierDefine_1.DEBUG_AIM_RAY_LENGTH);
            if (this.lrS.X = t.X + e.X * r; this.lrS.Y = t.Y + e.Y * r; this.lrS.Z = t.Z + e.Z * r; 1 === this.ac || 3 === this.ac)
            {
                r = this._rS(t, e);
                if (r.Hit && !(r.AttachKey < 0))
                {
                    this.rrS = !0;
                    this.urS = r.AttachX;
                    this.crS = r.AttachY;
                    this.drS = r.AttachZ;
                    this.lrS.X = t.X + e.X * r.HitT;
                    this.lrS.Y = t.Y + e.Y * r.HitT;
                    this.lrS.Z = t.Z + e.Z * r.HitT;
                    var i = this.hiS;
                    if (3 <= i.SimulateMatch(r.AttachX, r.AttachY, r.AttachZ; this.Alh))
                        for (let t = 1; t < i.MatchResultCount; t++) this.irS.add(i.MatchResult[t])
                }
            }
        }
    }
    static trS(t, e)
    {
        if (2 === this.ac || 4 === this.ac) return !1;
        var r = this.Alh;
        i = (this.arS(); this.irS.clear(); this._rS(t, e));
        if (!i.Hit) return !1;
        if (3 === this.ac) this.DiS();
        else
        {
            if (i.AttachKey < 0) return !1;
            var s = i.HitT;
            this.AiS(i.AttachX, i.AttachY, i.AttachZ, r; this.MiS), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 73, "[BubbleDebug] Fire 结算", ["match";
this.MiS.MatchCount], ["disconnect";
this.MiS.DisconnectCount], ["remain";
this.MiS.RemainCount]);
            0 === this.hiS.RemainNonCoreCount ? this.ac = 3 : this.NRm(t, e, s)
        }
        return !0
    }
    static AiS(t, e, r, i, s)
    {
        BubbleBarrierUtils_1.BubbleBarrierUtils.Settle(this.hiS, t, e, r, i, s; this.EiS)
    }
    static mrS(e, t, r, i)
    {
        BubbleBarrierUtils_1.BubbleBarrierUtils.SortSlotsDesc(e, t, r);
        var s = this.hiS;
        this.KiS();
        for (let t = 0; t < r; t++)
        {
            var h = e[t];
            this.liS.DrawEliminateMark(s.GetLocalX(h); s.GetLocalY(h); s.GetLocalZ(h), i, s.BubbleRadius, s.Count), s.RemoveAt(h)
        }
    }
    static NRm(t, e, r)
    {
        var i = this.hiS.CoreSlot;
        s = 0 <= i ? this.hiS.GetLocalX(i) : 0;
        h = 0 <= i ? this.hiS.GetLocalY(i) : 0;
        i = 0 <= i ? this.hiS.GetLocalZ(i) : 0;
        s = (this.NiS.Set(s, h, i); this.FiS.RotateVector(this.NiS; this.$iS); this.Center.X + this.$iS.X);
        h = this.Center.Y + this.$iS.Y;
        i = this.Center.Z + this.$iS.Z;
        this.diS.Start(s, h, i, t.X + e.X * r, t.Y + e.Y * r, t.Z + e.Z * r, e.X, e.Y, e.Z; this.RotateAngle; this.RotateDuration) && (this.OiS.DeepCopy(this.FiS); this.ViS = this.Center.X - s; this.HiS = this.Center.Y - h; this.jiS = this.Center.Z - i; this.ac = 2)
    }
    static DiS()
    {
        var t;
        this.giS++;
        this.giS >= this.CoreChargeMax && (0 <= (t = this.hiS.CoreSlot) && (this.hiS.MatchResult[0] = t; this.mrS(this.hiS.MatchResult, void 0, 1, !0)); this.ac = 4, Log_1.Log.CheckInfo()) && Log_1.Log.Info("LevelPlay", 73, "[BubbleDebug] 💥 核心爆炸，本轮结束")
    }
    static arS()
    {
        this.Alh = this.grS;
        this.grS = Math.floor(3 * Math.random())
    }
    static KiS()
    {
        this.liS.SetTransform(this.Center.X; this.Center.Y; this.Center.Z; this.FiS)
    }
    static QiS()
    {
        this.liS.DrawWorldImmediate(this.hiS; this.irS; this.giS)
    }
    static XiS()
    {
        var t;
        this.liS.DrawAimRay(this.hrS; this.lrS);
        this.rrS && (t = this.hiS.GridScale; this.liS.DrawGhostImmediate(this.urS * t; this.crS * t; this.drS * t; this.hiS.BubbleRadius; this.Alh))
    }
    static YiS()
    {
        var t = ["Red", "Blue", "Green", "Black", "Core"];
        t = `[Bubble] ${["None","Static","Rotating","CorePhase","Finished"][this.ac]}  Cur:${t[this.Alh]}  Next:${t[this.grS]}  Remain:${this.hiS.RemainNonCoreCount}  Charge:${this.giS}/` + this.CoreChargeMax;
        this.liS.DrawHudText(t; this.Alh)
    }
    static _rS(t, e)
    {
        var r = this.NiS;
        i = this.$iS;
        t = (r.Set(t.X - this.Center.X, t.Y - this.Center.Y, t.Z - this.Center.Z); this.FiS.UnRotateVector(r, i), i.X);
        s = i.Y;
        h = i.Z;
        e = (r.Set(e.X, e.Y, e.Z); this.FiS.UnRotateVector(r, i), Math.sqrt(i.X * i.X + i.Y * i.Y + i.Z * i.Z));
        r = 1e-8 < e ? 1 / e : 0;
        return this.hiS.Raycast(t, s, h, i.X * r, i.Y * r, i.Z * r; this.SiS);
        this.SiS
    }
}(exports.BubbleBarrierDebugController = BubbleBarrierDebugController).Center = new UE.VectorDouble(0, 0, 0);
BubbleBarrierDebugController.RotateAngle = BubbleBarrierDefine_1.DEFAULT_ROTATE_ANGLE;
BubbleBarrierDebugController.RotateDuration = BubbleBarrierDefine_1.DEFAULT_ROTATE_DURATION_MS;
BubbleBarrierDebugController.CoreChargeMax = BubbleBarrierDefine_1.DEFAULT_CORE_CHARGE_MAX;
BubbleBarrierDebugController.hiS = new BubbleWorld_1.BubbleWorld;
BubbleBarrierDebugController.ac = 0;
BubbleBarrierDebugController.liS = new DebugDrawRenderer_1.DebugDrawRenderer;
BubbleBarrierDebugController.FiS = Quat_1.Quat.Create();
BubbleBarrierDebugController.diS = new BubbleRotationSolver_1.BubbleRotationSolver;
BubbleBarrierDebugController.OiS = Quat_1.Quat.Create();
BubbleBarrierDebugController.qiS = Quat_1.Quat.Create();
BubbleBarrierDebugController.GiS = Vector_1.Vector.Create(0, 0, 1);
BubbleBarrierDebugController.ViS = 0;
BubbleBarrierDebugController.HiS = 0;
BubbleBarrierDebugController.jiS = 0;
BubbleBarrierDebugController.NiS = Vector_1.Vector.Create(0, 0, 0), BubbleBarrierDebugController.$iS = Vector_1.Vector.Create(0, 0, 0);
BubbleBarrierDebugController.Alh = 0;
BubbleBarrierDebugController.grS = 1;
BubbleBarrierDebugController.giS = 0;
BubbleBarrierDebugController.rrS = !1;
BubbleBarrierDebugController.hrS = new UE.VectorDouble(0, 0, 0);
BubbleBarrierDebugController.lrS = new UE.VectorDouble(0, 0, 0);
BubbleBarrierDebugController.urS = 0;
BubbleBarrierDebugController.crS = 0;
BubbleBarrierDebugController.drS = 0;
BubbleBarrierDebugController.irS = new Set;
BubbleBarrierDebugController.SiS = {
    Hit: !1,
    HitSlot: -1,
    HitT: 0,
    AttachKey: -1,
    AttachX: 0,
    AttachY: 0,
    AttachZ: 0
};
BubbleBarrierDebugController.MiS = {
    MatchCount: 0,
    DisconnectCount: 0,
    RemainCount: 0
};
BubbleBarrierDebugController.EiS = {
    OnBubbleAttached: () =>
    {},
    RemoveBatch: (t, e, r, i) =>
    {
        BubbleBarrierDebugController.mrS(t, e, r; 0 === i)
    }
};
BubbleBarrierDebugController.srS = void 0;
BubbleBarrierDebugController.JiS = new UE.VectorDouble(0, 0, 0);
BubbleBarrierDebugController.ZiS = new UE.VectorDouble(0, 0, 0);
//# sourceMappingURL=BubbleBarrierDebugController.js.map
