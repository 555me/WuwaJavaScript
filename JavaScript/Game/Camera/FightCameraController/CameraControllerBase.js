"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CameraControllerBase = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    CurveUtils_1 = require("../../../Core/Utils/Curve/CurveUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem");
class CameraControllerBase {
    constructor(e) {
        this.u1e = !0, this.c1e = new Set, this.m1e = new Map, this.$ = new Map, this.d1e = new Map, this.C1e =
            new Map, this.g1e = new Set, this.PairConfigKeySet = new Map, this.PairKeyArray = [], this
            .NeedValueCheckPairKeySet = new Set, this.OnChangeRole = (e, t) => {}, this.Camera = e, this.OnInit()
    }
    get CameraModel() {
        return this.Camera.CameraModel
    }
    SetConfigMap(e, t) {
        this.$.has(e) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Key", ["Key", e]), this.g1e
            .has(t) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Value", ["value", t]), this.$
            .set(e, t), this.g1e.add(t)
    }
    SetCurveConfigMap(e, t) {
        this.C1e.has(e) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Key", ["Key", e]), this.g1e
            .has(t) && Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6, "重复注册了Value", ["value", t]), this.C1e
            .set(e, t), this.g1e.add(t)
    }
    f1e(e, t) {
        this[e] = t
    }
    p1e(e, t) {
        this[e] = t
    }
    SetDefaultConfigs(t, a) {
        for (let e = 0; e < t.Num(); e++) {
            var s = t.GetKey(e);
            this.m1e.set(t.GetKey(e), t.Get(s))
        }
        for (let e = 0; e < a.Num(); e++) {
            var i = a.GetKey(e);
            this.d1e.set(a.GetKey(e), CurveUtils_1.CurveUtils.CreateCurveByStruct(a.Get(i)))
        }
    }
    SetConfigs(e, t) {
        if (e) {
            for (var [a, s] of e) {
                a = this.$.get(a);
                this.f1e(a, s)
            }
            for (var [i, r] of this.$) void 0 === this[r] && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera", 6,
                    "CameraController缺少配置", ["CameraType", this.constructor], ["key", i], ["value", r]), this
                .f1e(r, 1))
        }
        if (t) {
            for (var [o, h] of t) {
                o = this.C1e.get(o);
                this.p1e(o, h)
            }
            for (var [n, l] of this.C1e) void 0 === this[l] && (Log_1.Log.CheckError() && Log_1.Log.Error("Camera",
                6, "CameraController缺少曲线配置", ["CameraType", this.constructor.name], ["key", n], ["value", l]
                ), this.p1e(l, CurveUtils_1.CurveUtils.CreateCurve(0)))
        }
        this.PostProcessConfig(e, t)
    }
    ResetDefaultConfig() {
        this.SetConfigs(this.m1e, this.d1e)
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.OnChangeRole)
    }
    OnEnd() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.OnChangeRole)
    }
    OnInit() {}
    OnEnable() {}
    OnDisable() {}
    UpdateCustomEnableCondition() {
        return !0
    }
    UpdateInternal(e) {}
    UpdateDeactivateInternal(e) {}
    PostProcessConfig(o, e) {
        o && this.PairKeyArray.forEach(([e, t]) => {
            var a, s, i = o.has(e),
                r = o.has(t);
            i && !r ? (this.SetValueFromDefaultConfig(t), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Camera",
                    104, "相机上下限缺少配对项，已使用默认值自动补齐", ["CameraType", this.constructor.name], ["missingKey",
                        this.GetConfigMapValue(t)
                    ], ["defaultValue", this.GetConfigValue(this.GetConfigMapValue(t))])) : !i && r && (this
                    .SetValueFromDefaultConfig(e), Log_1.Log.CheckWarn()) && Log_1.Log.Warn("Camera", 104,
                    "相机上下限缺少配对项，已使用默认值自动补齐", ["CameraType", this.constructor.name], ["missingKey", this
                        .GetConfigMapValue(e)
                    ], ["defaultValue", this.GetConfigValue(this.GetConfigMapValue(e))]), this
                .NeedValueCheckPairKeySet.has(e) && (a = this.GetConfigValue(this.GetConfigMapValue(e)), (
                    s = this.GetConfigValue(this.GetConfigMapValue(t))) < a) && (i || r) && Log_1.Log
                .CheckWarn() && Log_1.Log.Warn("Camera", 104, "相机配置值下限大于上限，检查配置是否有误", ["CameraType", this
                    .constructor.name
                ], ["key1", this.GetConfigMapValue(e)], ["key2", this.GetConfigMapValue(t)], ["value1",
                    a
                ], ["value2", s])
        })
    }
    Lock(e) {
        var t = this.IsActivate;
        this.c1e.add(e), !this.IsActivate && t && this.OnDisable()
    }
    Unlock(e) {
        var t = this.IsActivate;
        this.c1e.delete(e), this.IsActivate && !t && this.OnEnable()
    }
    Update(e) {
        var t = this.IsActivate;
        CameraControllerBase.Iza.Start(), this.u1e = this.UpdateCustomEnableCondition(), CameraControllerBase.Iza
            .Stop(), this.IsActivate !== t && (this.IsActivate ? (CameraControllerBase.Tza.Start(), this.OnEnable(),
                CameraControllerBase.Tza) : (CameraControllerBase.Lza.Start(), this.OnDisable(),
                CameraControllerBase.Lza))
            .Stop(), (this.IsActivate ? (CameraControllerBase.Aza.Start(), this.UpdateInternal(e),
                CameraControllerBase.Aza) : (CameraControllerBase.Dza.Start(), this.UpdateDeactivateInternal(e),
                CameraControllerBase.Dza))
            .Stop()
    }
    get IsActivate() {
        return this.u1e && 0 === this.c1e.size
    }
    ShowBlockSetInfo(t) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[ShowCameraBlockSet]", ["controllerName", t]), this
            .c1e.forEach(e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Camera", 57, "[ShowCameraBlockSet]", ["elementName", e
                    ?.constructor?.name ?? ""
                ], ["controllerName", t])
            })
    }
    GetConfigMapValue(e) {
        return String(this.$.get(e))
    }
    GetPairConfigKey(e) {
        return this.PairConfigKeySet.get(e)
    }
    GetConfigValue(e) {
        return this[e]
    }
    RegisterPairConfigKey(e, t, a = !0) {
        this.PairConfigKeySet.has(e) || this.PairConfigKeySet.has(t) || this.PairKeyArray.push([e, t]), this
            .PairConfigKeySet.set(e, t), this.PairConfigKeySet.set(t, e), a && this.NeedValueCheckPairKeySet.add(e)
    }
    SetValueFromDefaultConfig(e) {
        var t = this.m1e.get(e);
        void 0 !== t && (e = this.GetConfigMapValue(e), this[e] = t)
    }
}(exports.CameraControllerBase = CameraControllerBase)
.Iza = Stats_1.Stat.Create("UpdateCustomEnableConditionStat"), CameraControllerBase.Tza = Stats_1.Stat.Create(
        "OnEnableStat"), CameraControllerBase.Lza = Stats_1.Stat.Create("OnDisableStat"), CameraControllerBase.Aza =
    Stats_1.Stat.Create("UpdateInternalStat"), CameraControllerBase.Dza = Stats_1.Stat.Create(
        "UpdateDeactivateInternalStat");
//# sourceMappingURL=CameraControllerBase.js.map
