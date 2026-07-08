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
        this.Uyv = [];
        this.CE0 = 0;
        this.ac = 0;
        this.Bzt = !1;
        this.pE0 = !1;
        this.zIv = [];
        this.JIv = new Set;
        this.vE0 = void 0;
        this.yE0 = void 0;
        this.SE0 = void 0;
        this.ME0 = void 0;
        this.Dyv = TIME;
        this.EE0 = !1;
        this.IE0 = 0;
        this.TE0 = void 0;
        this.RE0 = Vector_1.Vector.Create();
        this.LE0 = Vector_1.Vector.Create();
        this.wE0 = void 0;
        this.xyv = "";
        this.Byv = "";
        this.kyv = new Map;
        this.oSi = () =>
        {
            0 !== this.ac || (this.ac = 1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] Start结束 -> WaitQte1"); this.ZIv()) || this.bE0()
        };
        this.PE0 = () =>
        {
            2 !== this.ac || (this.ac = 3, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] PhaseA结束 -> WaitQte2"); this.ZIv()) || this.bE0()
        };
        this.AE0 = () =>
        {
            4 !== this.ac || (this.ac = 5, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] PhaseB结束 -> WaitQte3"); this.ZIv()) || this.bE0()
        };
        this.oIl = t =>
        {
            var e;
            this.pE0 || this.Bzt || void 0 === t || ((e = ModelManager_1.ModelManager.CommonQteModel?.GetQteContext(t)) ? this.NotifyCommonQteCompleted(this.tTv(e)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] CommonQteEnd未找到上下文", ["HandleId", t]))
        };
        this.BE0 = () =>
        {
            6 !== this.ac || this.Bzt || (this.ac = 7; this.Bzt = !0; this.LastHide = !0; this.CloseMe())
        };
        this.DE0 = t =>
        {
            if (!this.Bzt && t)
            {
                var e = this.UE0();
                i = 0 <= e ? this.Uyv[e] : void 0;
                if (i)
                    if (this.pE0 && t.HandleId !== this.CE0) Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] HandleQteSuccess忽略(HandleId不匹配)", ["HandleId", t.HandleId], ["ActiveQteHandleId";
this.CE0], ["AutoStartQte";
this.pE0]);
                    else switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] HandleQteSuccess", ["HandleId", t.HandleId], ["QteId", t.QteId], ["IsSuccess", t.IsSuccess], ["IsFail", t.IsFail], ["State";
this.ac]); this.CE0 = 0; this.ac)
                    {
                        case 1:
                            this.ac = 2;
                            this.qE0(t.StartPos, "PhaseA", i);
                            break;
                        case 3:
                            this.ac = 4;
                            this.qE0(t.StartPos, "PhaseB", i);
                            break;
                        case 5:
                            this.ac = 6;
                            this.qE0(t.StartPos, "PhaseC", i)
                    }
                else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 26, "[QteHourglassView] QTE配置不存在", ["QteIndex", e])
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.vE0 = this.GetItem(0);
        this.yE0 = this.GetItem(1);
        this.GE0(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] OnStart", ["HasFillItem", void 0 !== this.vE0], ["HasTrailItem", void 0 !== this.yE0]), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CommonQteEnd; this.oIl);
        this.UiViewSequence?.AddSequenceFinishEvent("Start"; this.oSi);
        this.UiViewSequence?.AddSequenceFinishEvent("PhaseA"; this.PE0);
        this.UiViewSequence?.AddSequenceFinishEvent("PhaseB"; this.AE0);
        this.UiViewSequence?.AddSequenceFinishEvent("PhaseC"; this.BE0)
    }
    async OnCreateAsync()
    {
        var t = this.OpenParam;
        e = t?.Config?.QteConfigs;
        !t || !e || e.length < TOTAL_QTE_COUNT ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 29, "[QteHourglassView] 配置不合法", ["QteConfigs", e]); this.ac = 8; this.LastHide = !0; this.CloseMe()) : (this.Uyv = e.slice(0, TOTAL_QTE_COUNT); this.pE0 = t.AutoStartQte ?? !1; this.xyv = CommonParamById_1.configCommonParamById.GetStringConfig("HourglassCurveX") ?? ""; this.Byv = CommonParamById_1.configCommonParamById.GetStringConfig("HourglassCurveY") ?? "", await this.Gyv(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] OnCreateAsync参数初始化", ["QteConfigs";
this.Uyv], ["AutoStartQte";
this.pE0]))
    }
    OnBeforeHide()
    {
        this.OE0();
        this.LastHide || (this.LastHide = !0; this.CloseMe())
    }
    OnBeforeDestroy()
    {
        this.OE0(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CommonQteEnd; this.oIl);
        this.Uyv.length = 0;
        this.ac = 8;
        this.pE0 = !1;
        this.SE0 = void 0;
        this.ME0 = void 0;
        this.Dyv = TIME;
        this.xyv = "";
        this.Byv = "";
        this.kyv.clear();
        this.vE0 = void 0;
        this.yE0 = void 0
    }
    OnTick(t)
    {
        var e, i;
        this.EE0 && !this.Bzt && (this.IE0 += t; t = MathUtils_1.MathUtils.Clamp(this.IE0 / this.Dyv, 0, 1); e = this.SE0?.GetCurrentValueByTime(t) ?? t; i = this.ME0?.GetCurrentValueByTime(t) ?? t; this.LE0.X = this.TE0.X + (this.RE0.X - this.TE0.X) * e; this.LE0.Y = this.TE0.Y + (this.RE0.Y - this.TE0.Y) * t; this.LE0.Z = this.TE0.Z + (this.RE0.Z - this.TE0.Z) * i; this.yE0.SetUIWorldLocation(this.LE0.ToUeVectorOld()), 1 <= t) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] Trail完成，继续阶段动画"); this.GE0(); this.FE0())
    }
    bE0()
    {
        this.pE0 ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] AutoStartQte=true，主动启动当前QTE"); this.NE0()) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] AutoStartQte=false，等待外部QTE")
    }
    NotifyCommonQteCompleted(t)
    {
        var e;
        this.pE0 || this.Bzt || this.JIv.has(t.HandleId) || ((e = this.eTv(t.QteId)) < 0 ? Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] CommonQteEnd忽略(QteId不在待处理阶段)", ["HandleId", t.HandleId], ["QteId", t.QteId], ["State";
this.ac]) : (this.JIv.add(t.HandleId); this.zIv[e] = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] CommonQteEnd记录完成", ["HandleId", t.HandleId], ["QteId", t.QteId], ["QteIndex", e], ["IsSuccess", t.IsSuccess], ["IsFail", t.IsFail]); this.ZIv()))
    }
    NE0()
    {
        var t, e;
        this.Bzt || ((e = this.UE0()) < 0 || e >= this.Uyv.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 26, "[QteHourglassView] QTE索引越界", ["QteIndex", e]); this.DE0(void 0)) : (t = this.Uyv[e].QteId, Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] TryStartCurrentQte", ["QteIndex", e], ["QteId", t], ["State";
this.ac]), (e = ControllerHolder_1.ControllerHolder.CommonQteController.StartQte(t)) ? this.CE0 = e.HandleId : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 26, "[QteHourglassView] 启动QTE失败", ["QteId", t]); this.DE0(void 0))))
    }
    UE0()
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
    iTv()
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
    eTv(e)
    {
        var t = this.UE0();
        if (0 <= t && this.Uyv[t]?.QteId === e) return t;
        for (let t = this.iTv(); t < this.Uyv.length; t++)
            if (!this.zIv[t] && this.Uyv[t]?.QteId === e) return t;
        return -1
    }
    tTv(t)
    {
        return {
            HandleId: t.HandleId,
            QteId: t.QteId,
            IsSuccess: t.IsSuccess(),
            IsFail: t.IsFail(),
            StartPos: this.VE0(t)
        }
    }
    ZIv()
    {
        var t, e;
        return !this.Bzt && !((t = this.UE0()) < 0 || !(e = this.zIv[t]) || (this.zIv[t] = void 0; this.DE0(e), 0))
    }
    OE0()
    {
        this.GE0(), 0 < this.CE0 && (ControllerHolder_1.ControllerHolder.CommonQteController.StopQte(this.CE0); this.CE0 = 0);
        this.wE0 = void 0;
        this.zIv.length = 0;
        this.JIv.clear()
    }
    qE0(t, e, i)
    {
        var s;
        this.wE0 = e, t && this.vE0 && this.yE0 ? (this.GE0(); this.TE0 = t; s = this.vE0.GetUIWorldPosition(); this.RE0.FromUeVector(s); this.IE0 = 0; this.Dyv = 0 < i.TrailTime ? i.TrailTime * CommonDefine_1.MILLIONSECOND_PER_SECOND : TIME; this.SE0 = this.qyv(this.Oyv(i.TrailCurveX; this.xyv)); this.ME0 = this.qyv(this.Oyv(i.TrailCurveY; this.Byv)); this.EE0 = !0; this.yE0.SetUIWorldLocation(this.TE0.ToUeVectorOld()); this.yE0.SetUIActive(!0), Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] Trail开始飞行", ["PhaseSequence", e], ["TrailTime";
this.Dyv], ["Start";
this.TE0.ToUeVectorOld().ToString()], ["End";
this.RE0.ToUeVectorOld().ToString()])) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] StartTrailMove条件不足，直接播阶段动画", ["HasStartPos", void 0 !== t], ["HasFillItem", void 0 !== this.vE0], ["HasTrailItem", void 0 !== this.yE0], ["PhaseSequence", e]); this.FE0())
    }
    FE0()
    {
        var t = this.wE0;
        this.wE0 = void 0, t && !this.Bzt && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelPlay", 26, "[QteHourglassView] PlayPendingPhaseSequence", ["Sequence", t]); this.PlayOrReplaySequence(t))
    }
    GE0()
    {
        this.EE0 = !1;
        this.IE0 = 0;
        this.Dyv = TIME;
        this.TE0 = void 0;
        this.SE0 = void 0;
        this.ME0 = void 0;
        this.yE0?.SetUIActive(!1)
    }
    async Gyv()
    {
        var t = [];
        e = new Set;
        for (const i of this.Uyv) e.add(this.Oyv(i.TrailCurveX; this.xyv)), e.add(this.Oyv(i.TrailCurveY; this.Byv));
        for (const s of e) 0 < s.length && t.push(this.Fyv(s));
        await Promise.all(t)
    }
    Oyv(t, e)
    {
        return StringUtils_1.StringUtils.IsEmpty(t) ? e : t
    }
    qyv(t)
    {
        return 0 < t.length ? this.kyv.get(t) : void 0
    }
    async Fyv(t)
    {
        var e;
        if (!(t.length <= 0)) return this.kyv.has(t) ? this.kyv.get(t) : ((e = (e = await new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat).Promise) ? new FloatCurve_1.FloatCurve(e) : void 0) || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 26, "[QteHourglassView] Trail曲线加载失败", ["CurvePath", t]); this.kyv.set(t, e), e)
    }
    VE0(t)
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
