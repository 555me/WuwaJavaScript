"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DamageBornPositionHandle = void 0;
const Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
GROUP_INFO_LIFETIME = 5e3;
GROUP_INFO_CLEANUP_INTERVAL = 1e4;
class DamageViewOffsetInfo
{
    constructor()
    {
        this.LastUpdateTime = 0;
        this.OffsetX = 0;
        this.OffsetY = 0;
        this.Index = 0;
        this.DamageTextAreaId = 0;
        this.DistanceScale = 0
    }
    Reset()
    {
        this.LastUpdateTime = 0;
        this.OffsetX = 0;
        this.OffsetY = 0;
        this.Index = 0;
        this.DamageTextAreaId = 0;
        this.DistanceScale = 0
    }
}
class DamageBornPositionHandle
{
    constructor()
    {
        this.lYl = 0;
        this.w5v = 0;
        this.P5v = 0;
        this.D5v = 0;
        this.A5v = 0;
        this.U5v = 0;
        this.x5v = 0;
        this.B5v = 0;
        this.Dzm = new Map;
        this.MSv = [];
        this.ESv = [];
        this.j3 = void 0;
        this.SOm = new Map;
        this.q7e = t =>
        {
            this.Pzm()
        }
    }
    ISv()
    {
        return this.ESv.pop() ?? new DamageViewOffsetInfo
    }
    TSv(t)
    {
        t.Reset();
        this.ESv.push(t)
    }
    Init()
    {
        this.lYl = CommonParamById_1.configCommonParamById.GetFloatConfig("DamageUiGridWidth") ?? 100;
        this.w5v = CommonParamById_1.configCommonParamById.GetFloatConfig("DamageUiGridHeight") ?? 50;
        this.D5v = CommonParamById_1.configCommonParamById.GetFloatConfig("DamageUiGridRandomOffsetMax") ?? 1;
        this.A5v = CommonParamById_1.configCommonParamById.GetFloatConfig("DamageUiGroupUpdateTime") ?? 2e3;
        var t = CommonParamById_1.configCommonParamById.GetFloatConfig("DamageUiScaleMinDist") ?? 1e3;
        t = (this.U5v = t * t, CommonParamById_1.configCommonParamById.GetFloatConfig("DamageUiScaleMaxDist") ?? 3e3);
        t = (this.x5v = t * t; this.B5v = CommonParamById_1.configCommonParamById.GetFloatConfig("DamageUiMinScaleByDist") ?? .5; this.AEy(); this.j3 = TimerSystem_1.FlowTimeTimerSystem.Forever(this.q7e, GROUP_INFO_CLEANUP_INTERVAL), ConfigManager_1.ConfigManager.DamageUiConfig.GetAllDamageTextArea());
        for (const i of t) this.SOm.set(i.Id, i)
    }
    Clear()
    {
        for (const t of this.Dzm.values()) this.TSv(t);
        this.Dzm.clear();
        this.j3 && TimerSystem_1.FlowTimeTimerSystem.Has(this.j3) && (TimerSystem_1.FlowTimeTimerSystem.Remove(this.j3); this.j3 = void 0)
    }
    AEy()
    {
        this.MSv.length = 0;
        var i = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("DamageUiGridPos");
        if (i && 0 !== i.length)
            for (let t = 1; t < i.length; t += 2) this.MSv.push([i[t - 1], i[t]]);
        else
        {
            var e = CommonParamById_1.configCommonParamById.GetIntConfig("DamageUiGridCount") ?? 3;
            s = .5 * -(e - 1);
            for (let i = 0; i < e; i++)
                for (let t = 0; t < e; t++) this.MSv.push([i - s, t - s])
        }
        if (this.P5v = this.MSv.length, CommonParamById_1.configCommonParamById.GetBoolConfig("DamageUiRandomGridIndex"))
            for (let t = this.MSv.length - 1; 0 < t; t--)
            {
                var a = Math.floor(Math.random() * (t + 1));
                o = this.MSv[t];
                this.MSv[t] = this.MSv[a];
                this.MSv[a] = o
            }
    }
    Pzm()
    {
        var t, i;
        e = Time_1.Time.FlowTime - GROUP_INFO_LIFETIME;
        s = [];
        for ([t, i] of this.Dzm.entries()) i.LastUpdateTime < e && (s.push(t); this.TSv(i));
        for (const a of s) this.Dzm.delete(a)
    }
    GetDamageTextAreaById(t)
    {
        return this.SOm.get(t)
    }
    GetRandomOffset(t, i, e, s, a)
    {
        let o = this.Dzm.get(t);
        o || (o = this.ISv(); this.Dzm.set(t, o)), (Time_1.Time.FlowTime - o.LastUpdateTime > this.A5v || i !== o.DamageTextAreaId) && (o.DamageTextAreaId = i, (i = this.GetDamageTextAreaById(i)) ? (o.OffsetX = MathUtils_1.MathUtils.GetRandomFloatNumber(i.MinDeviationX, i.MaxDeviationX); o.OffsetY = MathUtils_1.MathUtils.GetRandomFloatNumber(i.MinDeviationY, i.MaxDeviationY)) : (o.OffsetX = MathUtils_1.MathUtils.GetRandomFloatNumber(e.MinRandomOffsetX, e.MaxRandomOffsetX); o.OffsetY = MathUtils_1.MathUtils.GetRandomFloatNumber(e.MinRandomOffsetY, e.MaxRandomOffsetY)); i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraLocation, (e = Vector_1.Vector.DistSquared(i, s)) <= this.U5v ? o.DistanceScale = 1 : e >= this.x5v ? o.DistanceScale = this.B5v : o.DistanceScale = 1 - (e - this.U5v) / (this.x5v - this.U5v) * (1 - this.B5v); o.LastUpdateTime = Time_1.Time.FlowTime), .5 < Math.random() ? o.Index += 1 : o.Index += 2, o.Index %= this.P5v;
        i = this.MSv[o.Index];
        a.X = (i[0] + Math.random() * this.D5v) * this.lYl + o.OffsetX;
        a.Y = (i[1] + Math.random() * this.D5v) * this.w5v + o.OffsetY, a.X *= o.DistanceScale, a.Y *= o.DistanceScale, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[DamageBornPos]", ["", a.X.toFixed(2)], ["", a.Y.toFixed(2)], ["", t], ["scale", o.DistanceScale])
    }
}
exports.DamageBornPositionHandle = DamageBornPositionHandle;
//# sourceMappingURL=DamageBornPositionHandle.js.map
