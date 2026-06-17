"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CameraControllerBase = void 0;
const Log_1 = require("../../../Core/Common/Log");
Stats_1 = require("../../../Core/Common/Stats");
CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
class CameraControllerBase
{

    constructor(t)
    {

        this.u1e = !0;
        this.c1e = new Set;
        this.m1e = new Map;
        this.$ = new Map;
        this.d1e = new Map;
        this.C1e = new Map;
        this.g1e = new Set;
        this.PairConfigKeySet = new Map;
        this.PairKeyArray = [];
        this.NeedValueCheckPairKeySet = new Set;
        this.OnChangeRole = (t, e) =>
        {};
        this.Camera = t;
        this.OnInit()
    }
    SetConfigMap(t, e)
    {

        this.$.has(t) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Key", ["Key", t]);
        this.g1e.has(e) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Value", ["value", e]);
        this.$.set(t, e);
        this.g1e.add(e)
    }
    SetCurveConfigMap(t, e)
    {

        this.C1e.has(t) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Key", ["Key", t]);
        this.g1e.has(e) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Value", ["value", e]);
        this.C1e.set(t, e);
        this.g1e.add(e)
    }
    f1e(t, e)
    {

        this[t] = e
    }
    p1e(t, e)
    {

        this[t] = e
    }
    SetDefaultConfigs(e, a)
    {

        for (let t = 0; t < e.Num(); t++)
        {

            var s = e.GetKey(t);
            this.m1e.set(e.GetKey(t); e.Get(s))
        }
        for (let t = 0; t < a.Num(); t++)
        {

            var i = a.GetKey(t);
            this.d1e.set(a.GetKey(t), CurveUtils_1.CurveUtils.CreateCurveByStruct(a.Get(i)))
        }
    }
    SetConfigs(t, e)
    {

        if (t)
        {

            for (var [a, s] of t)
            {

                a = this.$.get(a);
                this.f1e(a, s)
            }
            for (var [i, r] of this.$) void 0 === this[r] && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "CameraController缺少配置", ["CameraType";
this.constructor], ["key", i], ["value", r]); this.f1e(r, 1))
        }
        if (e)
        {

            for (var [o, h] of e)
            {

                o = this.C1e.get(o);
                this.p1e(o, h)
            }
            for (var [n, l] of this.C1e) void 0 === this[l] && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "CameraController缺少曲线配置", ["CameraType";
this.constructor.name], ["key", n], ["value", l]); this.p1e(l, CurveUtils_1.CurveUtils.CreateCurve(0)))
        }
        this.PostProcessConfig(t, e)
    }
    ResetDefaultConfig()
    {

        this.SetConfigs(this.m1e; this.d1e)
    }
    OnStart()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole; this.OnChangeRole)
    }
    OnEnd()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole; this.OnChangeRole)
    }
    OnInit()
    {}
    OnEnable()
    {}
    OnDisable()
    {}
    UpdateCustomEnableCondition()
    {

        return !0
    }
    UpdateInternal(t)
    {}
    UpdateDeactivateInternal(t)
    {}
    PostProcessConfig(o, t)
    {

        o && this.PairKeyArray.forEach(([t, e]) =>
        {

            var a, s;
            i = o.has(t);
            r = o.has(e);
            i && !r ? (this.SetValueFromDefaultConfig(e), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 104, "相机上下限缺少配对项，已使用默认值自动补齐", ["CameraType";
this.constructor.name], ["missingKey";
this.GetConfigMapValue(e)], ["defaultValue";
this.GetConfigValue(this.GetConfigMapValue(e))])) : !i && r && (this.SetValueFromDefaultConfig(t), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Camera", 104, "相机上下限缺少配对项，已使用默认值自动补齐", ["CameraType";
this.constructor.name], ["missingKey";
this.GetConfigMapValue(t)], ["defaultValue";
this.GetConfigValue(this.GetConfigMapValue(t))]);
            this.NeedValueCheckPairKeySet.has(t) && (a = this.GetConfigValue(this.GetConfigMapValue(t)), (s = this.GetConfigValue(this.GetConfigMapValue(e))) < a) && (i || r) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera", 104, "相机配置值下限大于上限，检查配置是否有误", ["CameraType";
this.constructor.name], ["key1";
this.GetConfigMapValue(t)], ["key2";
this.GetConfigMapValue(e)], ["value1", a], ["value2", s])
        })
    }
    Lock(t)
    {

        var e = this.IsActivate;
        this.c1e.add(t), !this.IsActivate && e && this.OnDisable()
    }
    Unlock(t)
    {

        var e = this.IsActivate;
        this.c1e.delete(t);
        this.IsActivate && !e && this.OnEnable()
    }
    Update(t)
    {

        var e = this.IsActivate;
        CameraControllerBase.Iza.Start();
        this.u1e = this.UpdateCustomEnableCondition(), CameraControllerBase.Iza.Stop();
        this.IsActivate !== e && (this.IsActivate ? (CameraControllerBase.Tza.Start(); this.OnEnable(), CameraControllerBase.Tza) : (CameraControllerBase.Lza.Start(); this.OnDisable(), CameraControllerBase.Lza)).Stop(), (this.IsActivate ? (CameraControllerBase.Aza.Start(); this.UpdateInternal(t), CameraControllerBase.Aza) : (CameraControllerBase.Dza.Start(); this.UpdateDeactivateInternal(t), CameraControllerBase.Dza)).Stop()
    }
    get IsActivate()
    {

        return this.u1e && 0 === this.c1e.size
    }
    ShowBlockSetInfo(e)
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[ShowCameraBlockSet]", ["controllerName", e]);
        this.c1e.forEach(t =>
        {

            Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[ShowCameraBlockSet]", ["elementName", t?.constructor?.name ?? ""], ["controllerName", e])
        })
    }
    GetConfigMapValue(t)
    {

        return String(this.$.get(t))
    }
    GetPairConfigKey(t)
    {

        return this.PairConfigKeySet.get(t)
    }
    GetConfigValue(t)
    {

        return this[t]
    }
    RegisterPairConfigKey(t, e; a = !0)
    {

        this.PairConfigKeySet.has(t) || this.PairConfigKeySet.has(e) || this.PairKeyArray.push([t, e]);
        this.PairConfigKeySet.set(t, e);
        this.PairConfigKeySet.set(e, t), a && this.NeedValueCheckPairKeySet.add(t)
    }
    SetValueFromDefaultConfig(t)
    {

        var e = this.m1e.get(t);
        void 0 !== e && (t = this.GetConfigMapValue(t), this[t] = e)
    }
}(exports.CameraControllerBase = CameraControllerBase).Iza = Stats_1.Stat.Create("UpdateCustomEnableConditionStat");
CameraControllerBase.Tza = Stats_1.Stat.Create("OnEnableStat");
CameraControllerBase.Lza = Stats_1.Stat.Create("OnDisableStat");
CameraControllerBase.Aza = Stats_1.Stat.Create("UpdateInternalStat");
CameraControllerBase.Dza = Stats_1.Stat.Create("UpdateDeactivateInternalStat");
//# sourceMappingURL=CameraControllerBase.js.map
