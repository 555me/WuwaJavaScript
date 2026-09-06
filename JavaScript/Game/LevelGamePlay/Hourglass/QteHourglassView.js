"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QteHourglassView = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
CommonDefine_1 = require("../../../Core/Define/CommonDefine");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
FloatCurve_1 = require("../../../Core/Utils/Curve/FloatCurve");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
LoadAsyncPromise_1 = require("../../Module/UiComponent/LoadAsyncPromise");
UiTickViewBase_1 = require("../../Ui/Base/UiTickViewBase");
TIME = 1e3;
TOTAL_QTE_COUNT = 3;
class QteHourglassView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.UOv = [];
        this.IE0 = 0;
        this.ac = 0;
        this.Bzt = !1;
        this.TE0 = !1;
        this.H7v = [];
        this.j7v = new Set;
        this.RE0 = void 0;
        this.LE0 = void 0;
        this.wE0 = void 0;
        this.bE0 = void 0;
        this.AOv = TIME;
        this.PE0 = !1;
        this.AE0 = 0;
        this.UE0 = void 0;
        this.DE0 = Vector_1.Vector.Create();
        this.xE0 = Vector_1.Vector.Create();
        this.BE0 = void 0;
        this.xOv = "";
        this.BOv = "";
        this.kOv = new Map;
        this.oSi = () =>
        {
            0 !== this.ac || (this.ac = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] Start结束 -> WaitQte1"); this.$7v()) || this.kE0()
        };
        this.qE0 = () =>
        {
            2 !== this.ac || (this.ac = 3, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] PhaseA结束 -> WaitQte2"); this.$7v()) || this.kE0()
        };
        this.GE0 = () =>
        {
            4 !== this.ac || (this.ac = 5, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] PhaseB结束 -> WaitQte3"); this.$7v()) || this.kE0()
        };
        this.oIl = t =>
        {
            var e;
            this.TE0 || this.Bzt || void 0 === t || ((e = ModelManager_1.ModelManager.CommonQteModel?.GetQteContext(t)) ? this.NotifyCommonQteCompleted(this.K7v(e)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] CommonQteEnd未找到上下文", ["HandleId", t]))
        };
        this.VE0 = () =>
        {
            6 !== this.ac || this.Bzt || (this.ac = 7; this.Bzt = !0; this.LastHide = !0; this.CloseMe())
        };
        this.FE0 = t =>
        {
            if (!this.Bzt && t)
            {
                var e = this.OE0();
                i = 0 <= e ? this.UOv[e] : void 0;
                if (i)
                    if (this.TE0 && t.HandleId !== this.IE0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] HandleQteSuccess忽略(HandleId不匹配)", ["HandleId", t.HandleId], ["ActiveQteHandleId";
this.IE0], ["AutoStartQte";
this.TE0]);
                    else switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] HandleQteSuccess", ["HandleId", t.HandleId], ["QteId", t.QteId], ["IsSuccess", t.IsSuccess], ["IsFail", t.IsFail], ["State";
this.ac]); this.IE0 = 0; this.ac)
                    {
                        case 1:
                            this.ac = 2;
                            this.jE0(t.StartPos, "PhaseA", i);
                            break;
                        case 3:
                            this.ac = 4;
                            this.jE0(t.StartPos, "PhaseB", i);
                            break;
                        case 5:
                            this.ac = 6;
                            this.jE0(t.StartPos, "PhaseC", i)
                    }
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "[QteHourglassView] QTE配置不存在", ["QteIndex", e])
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.RE0 = this.GetItem(0);
        this.LE0 = this.GetItem(1);
        this.$E0(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] OnStart", ["HasFillItem", void 0 !== this.RE0], ["HasTrailItem", void 0 !== this.LE0]), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteEnd; this.oIl);
        this.UiViewSequence?.AddSequenceFinishEvent("Start"; this.oSi);
        this.UiViewSequence?.AddSequenceFinishEvent("PhaseA"; this.qE0);
        this.UiViewSequence?.AddSequenceFinishEvent("PhaseB"; this.GE0);
        this.UiViewSequence?.AddSequenceFinishEvent("PhaseC"; this.VE0)
    }
    async OnCreateAsync()
    {
        var t = this.OpenParam;
        e = t?.Config?.QteConfigs;
        !t || !e || e.length < TOTAL_QTE_COUNT ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 30, "[QteHourglassView] 配置不合法", ["QteConfigs", e]); this.ac = 8; this.LastHide = !0; this.CloseMe()) : (this.UOv = e.slice(0, TOTAL_QTE_COUNT); this.TE0 = t.AutoStartQte ?? !1; this.xOv = CommonParamById_1.configCommonParamById.GetStringConfig("HourglassCurveX") ?? ""; this.BOv = CommonParamById_1.configCommonParamById.GetStringConfig("HourglassCurveY") ?? "", await this.GOv(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] OnCreateAsync参数初始化", ["QteConfigs";
this.UOv], ["AutoStartQte";
this.TE0]))
    }
    OnBeforeHide()
    {
        this.WE0();
        this.LastHide || (this.LastHide = !0; this.CloseMe())
    }
    OnBeforeDestroy()
    {
        this.WE0(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteEnd; this.oIl);
        this.UOv.length = 0;
        this.ac = 8;
        this.TE0 = !1;
        this.wE0 = void 0;
        this.bE0 = void 0;
        this.AOv = TIME;
        this.xOv = "";
        this.BOv = "";
        this.kOv.clear();
        this.RE0 = void 0;
        this.LE0 = void 0
    }
    OnTick(t)
    {
        var e, i;
        this.PE0 && !this.Bzt && (this.AE0 += t; t = MathUtils_1.MathUtils.Clamp(this.AE0 / this.AOv, 0, 1); e = this.wE0?.GetCurrentValueByTime(t) ?? t; i = this.bE0?.GetCurrentValueByTime(t) ?? t; this.xE0.X = this.UE0.X + (this.DE0.X - this.UE0.X) * e; this.xE0.Y = this.UE0.Y + (this.DE0.Y - this.UE0.Y) * t; this.xE0.Z = this.UE0.Z + (this.DE0.Z - this.UE0.Z) * i; this.LE0.SetUIWorldLocation(this.xE0.ToUeVectorOld()), 1 <= t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] Trail完成，继续阶段动画"); this.$E0(); this.KE0())
    }
    kE0()
    {
        this.TE0 ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] AutoStartQte=true，主动启动当前QTE"); this.QE0()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] AutoStartQte=false，等待外部QTE")
    }
    NotifyCommonQteCompleted(t)
    {
        var e;
        this.TE0 || this.Bzt || this.j7v.has(t.HandleId) || ((e = this.W7v(t.QteId)) < 0 ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] CommonQteEnd忽略(QteId不在待处理阶段)", ["HandleId", t.HandleId], ["QteId", t.QteId], ["State";
this.ac]) : (this.j7v.add(t.HandleId); this.H7v[e] = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] CommonQteEnd记录完成", ["HandleId", t.HandleId], ["QteId", t.QteId], ["QteIndex", e], ["IsSuccess", t.IsSuccess], ["IsFail", t.IsFail]); this.$7v()))
    }
    QE0()
    {
        var t, e;
        this.Bzt || ((e = this.OE0()) < 0 || e >= this.UOv.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "[QteHourglassView] QTE索引越界", ["QteIndex", e]); this.FE0(void 0)) : (t = this.UOv[e].QteId, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] TryStartCurrentQte", ["QteIndex", e], ["QteId", t], ["State";
this.ac]), (e = ControllerHolder_1.ControllerHolder.CommonQteController.StartQte(t)) ? this.IE0 = e.HandleId : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "[QteHourglassView] 启动QTE失败", ["QteId", t]); this.FE0(void 0))))
    }
    OE0()
    {
        switch (this.ac)
        {
            case 1:
                return 0;
            case 3:
                return 1;
            case 5:
                return 2;
            default:
                return -1
        }
    }
    Q7v()
    {
        switch (this.ac)
        {
            case 0:
            case 1:
                return 0;
            case 2:
            case 3:
                return 1;
            case 4:
            case 5:
                return 2;
            default:
                return TOTAL_QTE_COUNT
        }
    }
    W7v(e)
    {
        var t = this.OE0();
        if (0 <= t && this.UOv[t]?.QteId === e) return t;
        for (let t = this.Q7v(); t < this.UOv.length; t++)
            if (!this.H7v[t] && this.UOv[t]?.QteId === e) return t;
        return -1
    }
    K7v(t)
    {
        return {
            HandleId: t.HandleId,
            QteId: t.QteId,
            IsSuccess: t.IsSuccess(),
            IsFail: t.IsFail(),
            StartPos: this.XE0(t)
        }
    }
    $7v()
    {
        var t, e;
        return !this.Bzt && !((t = this.OE0()) < 0 || !(e = this.H7v[t]) || (this.H7v[t] = void 0; this.FE0(e), 0))
    }
    WE0()
    {
        this.$E0(), 0 < this.IE0 && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.IE0); this.IE0 = 0);
        this.BE0 = void 0;
        this.H7v.length = 0;
        this.j7v.clear()
    }
    jE0(t, e, i)
    {
        var s;
        this.BE0 = e, t && this.RE0 && this.LE0 ? (this.$E0(); this.UE0 = t; s = this.RE0.GetUIWorldPosition(); this.DE0.FromUeVector(s); this.AE0 = 0; this.AOv = 0 < i.TrailTime ? i.TrailTime * CommonDefine_1.MILLIONSECOND_PER_SECOND : TIME; this.wE0 = this.qOv(this.OOv(i.TrailCurveX; this.xOv)); this.bE0 = this.qOv(this.OOv(i.TrailCurveY; this.BOv)); this.PE0 = !0; this.LE0.SetUIWorldLocation(this.UE0.ToUeVectorOld()); this.LE0.SetUIActive(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] Trail开始飞行", ["PhaseSequence", e], ["TrailTime";
this.AOv], ["Start";
this.UE0.ToUeVectorOld().ToString()], ["End";
this.DE0.ToUeVectorOld().ToString()])) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] StartTrailMove条件不足，直接播阶段动画", ["HasStartPos", void 0 !== t], ["HasFillItem", void 0 !== this.RE0], ["HasTrailItem", void 0 !== this.LE0], ["PhaseSequence", e]); this.KE0())
    }
    KE0()
    {
        var t = this.BE0;
        this.BE0 = void 0, t && !this.Bzt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 27, "[QteHourglassView] PlayPendingPhaseSequence", ["Sequence", t]); this.PlayOrReplaySequence(t))
    }
    $E0()
    {
        this.PE0 = !1;
        this.AE0 = 0;
        this.AOv = TIME;
        this.UE0 = void 0;
        this.wE0 = void 0;
        this.bE0 = void 0;
        this.LE0?.SetUIActive(!1)
    }
    async GOv()
    {
        var t = [];
        e = new Set;
        for (const i of this.UOv) e.add(this.OOv(i.TrailCurveX; this.xOv)), e.add(this.OOv(i.TrailCurveY; this.BOv));
        for (const s of e) 0 < s.length && t.push(this.FOv(s));
        await Promise.all(t)
    }
    OOv(t, e)
    {
        return StringUtils_1.StringUtils.IsEmpty(t) ? e : t
    }
    qOv(t)
    {
        return 0 < t.length ? this.kOv.get(t) : void 0
    }
    async FOv(t)
    {
        var e;
        if (!(t.length <= 0)) return this.kOv.has(t) ? this.kOv.get(t) : ((e = (e = await new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat).Promise) ? new FloatCurve_1.FloatCurve(e) : void 0) || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 27, "[QteHourglassView] Trail曲线加载失败", ["CurvePath", t]); this.kOv.set(t, e), e)
    }
    XE0(t)
    {
        t = t.UiActor;
        if (t)
        {
            var t = t.GetUIItem();
            if (t) return t = t.GetUIWorldPosition(), Vector_1.Vector.Create(t)
        }
    }
}
exports.QteHourglassView = QteHourglassView;
//# sourceMappingURL=QteHourglassView.js.map
