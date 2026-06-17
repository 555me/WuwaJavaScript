"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindSunSpiritPerformManager = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../../World/Define/WaitEntityTask"),
    FindSunSpiritGuideLine_1 = require("./Level/FindSunSpiritGuideLine"),
    FindSunSpiritLevelFloor_1 = require("./Level/FindSunSpiritLevelFloor"),
    FindSunSpiritLevelModifier_1 = require("./Level/FindSunSpiritLevelModifier"),
    FindSunSpiritShootEffect_1 = require("./Level/FindSunSpiritShootEffect"),
    SunSpiritActionManager_1 = require("./SunSpiritMove/SunSpiritActionManager"),
    NIAGARA_SCALE_SIZE = .185;
class FindSunSpiritPerformManager {
    constructor() {
        this.gJf = !1, this.CJf = "", this.pJf = "", this.I9f = "", this.T9f = "", this.b9f = 0, this.vJf = 0, this
            .yJf = 0, this.v4f = void 0, this.y4f = new Map, this.R9f = new Map, this.v4g = void 0, this
            .SunSpiritEntityHandleList = [], this.S4f = void 0, this.M4f = [], this.E4f = new Map, this.dMg =
            new Set, this.L9f = []
    }
    async RefreshPerformAsync(i, t) {
        t && await this.mMg(!0), this.fMg(), this.v4g || (this.v4g = new FindSunSpiritShootEffect_1
                .FindSunSpiritShootEffect), this.Vi(), await this.T4f(), await this.tKf(i), this.w9f(), await this
            .R4f(), await this.L4f(), t && await this.mMg(!1)
    }
    async mMg(i) {
        const t = new CustomPromise_1.CustomPromise;
        var e = () => {
            t.SetResult()
        };
        i ? ControllerHolder_1.ControllerHolder.LevelLoadingController.OpenLoading(23, 3, "FindSunSpirit", e) :
            ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(23, "FindSunSpirit", e), await t
            .Promise
    }
    fMg() {
        var i = this.S4f;
        if (i)
            for (const e of this.dMg) {
                var t = this.E4f.get(e);
                t?.IsInit && i.ExecuteSunSpiritStopEndMontage(t)
            }
        this.dMg.clear()
    }
    Vi() {
        var i, t;
        this.gJf || (i = ModelManager_1.ModelManager.FindSunSpiritModel.GlobalConfig)
            ?.IsValid() && (this.gJf = !0, this.b9f = i.导航线持续时间, this.I9f = i.成功导航线特效.ToAssetPathName(), this.T9f =
                i.失败导航线特效.ToAssetPathName(), this.vJf = i.关卡地板单位大小, this.yJf = i.扩散触发持续时间, this.CJf = i.关卡地板Niagara
                .ToAssetPathName(), t = i.扩散装置路径, this.v4g?.InitConfig(i.射击轨迹特效.ToAssetPathName(), i.射击终点特效
                    .ToAssetPathName()), ObjectUtils_1.ObjectUtils.SoftObjectPathIsValid(t)) && (this.pJf = t
                .AssetPathName.toString())
    }
    async T4f() {
        var i, t, e;
        this.v4f ? (this.v4f.RefreshFloor(), this.v4f.RefreshOutline()) : (i = ModelManager_1.ModelManager
            .FindSunSpiritModel, this.v4f = new FindSunSpiritLevelFloor_1.FindSunSpiritLevelFloor, (t =
                Rotator_1.Rotator.Create(0, 0, 90))
            .AdditionEqual(i.LevelRotator), (e = Vector_1.Vector.Create())
            .Y += this.vJf / 2, i.LevelQuat.RotateVector(e, e), e.AdditionEqual(i.LevelPosition), await this.v4f
            .SpawnFloorAsync(this.CJf, Transform_1.Transform.Create(t.Quaternion(), e, Vector_1.Vector.Create(
                NIAGARA_SCALE_SIZE, NIAGARA_SCALE_SIZE, NIAGARA_SCALE_SIZE))))
    }
    async R4f() {
        const r = ModelManager_1.ModelManager.FindSunSpiritModel.Config;
        if (r) {
            const o = new CustomPromise_1.CustomPromise,
                s = r.SunSpiritEntityIds;
            WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("虚影找日灵", s, i => {
                i || Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48, "虚影找日灵，等待日灵实体失败", [
                    "pbDataIdList", s
                ]);
                for (const e of r.SunSpiritEntityIds) {
                    var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
                    if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48,
                        "虚影找日灵，找不到日灵实体", ["pbDataId", e]));
                    this.SunSpiritEntityHandleList.push(t)
                }
                o.SetResult()
            }), await o.Promise
        }
    }
    async L4f() {
        var i = ModelManager_1.ModelManager.FindSunSpiritModel,
            t = i.LevelConfig,
            e = i.LevelRotator,
            r = this.SunSpiritEntityHandleList;
        this.E4f.clear();
        let o = this.S4f,
            s = !1;
        o || (s = !0, o = new SunSpiritActionManager_1.SunSpiritActionManager, this.S4f = o, (i = ModelManager_1
                .ModelManager.FindSunSpiritModel.GlobalConfig)
            ?.IsValid() && o.InitByConfig(i)), o.Interrupt();
        var a = [];
        let n = 0;
        for (const d of t.SunSpiritStartGridIndices) {
            var h = r[n];
            if (!h.IsInit) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 48,
            "虚影找日灵初始化获取实体失败"));
            var _, f = h.Entity,
                l = f.GetComponent(1),
                v = l.ScaledHalfHeight,
                S = Vector_1.Vector.Create();
            this.w4f(d, v, S), s ? (v = Transform_1.Transform.Create(l.Owner.D_GetTransform()), _ = f.GetComponent(
                        50)
                    ?.Disable("虚影找日灵固定位置") ?? 0, f = f.GetComponent(127)
                    ?.Disable("虚影找日灵固定位置") ?? 0, this.M4f.push({
                        EntityHandle: h,
                        Transform: v,
                        DisableMoveHandle: _,
                        DisableMoveTickHandle: f
                    }), a.push({
                        MoveTarget: h,
                        PerformType: 0,
                        TargetLocation: S,
                        TargetRotator: e
                    })) : l.SetActorLocationAndRotation(S.ToUeVector(), e.ToUeRotator(), "RefreshSunSpirit"), this
                .E4f.set(d, h), n++
        }
        if (0 < a.length) {
            const c = new CustomPromise_1.CustomPromise;
            o.ExecuteSunSpiritMove(a, () => {
                c.SetResult()
            }), await c.Promise
        }
    }
    async tKf(i) {
        var t = ModelManager_1.ModelManager.FindSunSpiritModel,
            e = t.LevelConfig,
            r = t.LevelPlay;
        if (i) {
            var o = this.pJf,
                s = t.LevelRotator,
                a = e.ModifierList,
                n = a.length;
            const g = a[r.SelectedModifierIndex].GridIndex;
            var h, _ = new Map,
                f = [],
                l = Vector_1.Vector.Create(),
                v = [];
            for (let i = 0; i < n; i++) {
                var S = a[i].GridIndex,
                    d = this.y4f.get(S);
                d ? (this.P4f(S, l), v.push(d.RefreshAsync(o, S === g, l, s)), _.set(S, d), this.y4f.delete(S)) : f
                    .push(i)
            }
            for (const L of this.y4f.values()) f.length <= 0 ? L.Clear() : (h = a[f.pop()].GridIndex, this.P4f(h,
                l), v.push(L.RefreshAsync(o, h === g, l, s)), _.set(h, L));
            for (const m of f) {
                var c = a[m].GridIndex,
                    M = new FindSunSpiritLevelModifier_1.FindSunSpiritLevelModifier;
                this.P4f(c, l), v.push(M.RefreshAsync(o, c === g, l, s)), _.set(c, M)
            }
            this.y4f = _, await Promise.all(v)
        } else {
            const g = e.ModifierList[r.SelectedModifierIndex].GridIndex;
            for (var [u, p] of this.y4f) p.ResetState(u === g)
        }
    }
    w9f() {
        var i = ModelManager_1.ModelManager.FindSunSpiritModel,
            t = i.LevelConfig,
            e = i.LevelQuat,
            r = Vector_1.Vector.Create(),
            o = Transform_1.Transform.Create();
        for (const a of t.SunSpiritStartGridIndices) {
            var s = this.R9f.get(a);
            s || (s = new FindSunSpiritGuideLine_1.FindSunSpiritGuideLine, this.R9f.set(a, s), this.P9f(a, 0, 0, r),
                o.SetLocation(r), o.SetRotation(e), o.SetScale3D(Vector_1.Vector.OneVectorProxy), s.Init(o))
        }
    }
    SelectModifier(i, t) {
        this.y4f.get(i)
            ?.UpdateSelect(!1), this.y4f.get(t)
            ?.UpdateSelect(!0), this.v4f?.RefreshOutline()
    }
    TriggerModifier(i) {
        this.y4f.get(i)
            ?.Trigger(this.yJf);
        let t = void 0;
        0 < this.L9f.length ? t = this.L9f[0] : (t = Vector_1.Vector.Create(), this.L9f.push(t)), this.P4f(i, t),
            this.v4g?.SpawnEffect(t), this.v4f?.RefreshFloor()
    }
    ShowGuideLine(o, i) {
        var t = o[0],
            t = this.R9f.get(t);
        if (t) {
            var s = ModelManager_1.ModelManager.FindSunSpiritModel.LevelConfig.LevelWidth,
                a = this.L9f.length,
                n = [],
                h = o.length - 1;
            for (let r = 0; r <= h; r++) {
                var _ = o[r],
                    f = r === h ? _ : o[r + 1];
                let i = void 0,
                    t = (r < a ? i = this.L9f[r] : (i = Vector_1.Vector.Create(), this.L9f.push(i)), 0),
                    e = 0;
                f = f - _;
                s < f ? e = .25 : f < 0 && Math.abs(f) > s - 1 && (t = .5), this.P9f(_, t, e, i), n.push(i)
            }
            t.SpawnGuideLine(i ? this.I9f : this.T9f, n, this.b9f)
        }
    }
    async PlaySunSpiritPerformAsync(t) {
        var e = this.S4f;
        if (e) {
            var i, r, o = [],
                s = ModelManager_1.ModelManager.FindSunSpiritModel,
                a = s.LevelRotator,
                n = s.LevelConfig.LevelWidth,
                h = s.LevelPlay;
            if (t && 0 < t.length) {
                var _ = s.LevelEndTargetList,
                    f = _.length;
                let i = h.SunSpiritNum - h.SunSpiritIndexSet.size - t.length;
                for (const L of t) {
                    var l = L[0],
                        v = this.E4f.get(l);
                    if (v?.IsInit) {
                        var S, d, c = [],
                            M = v.Entity.GetComponent(1)
                            .ScaledHalfHeight;
                        for (let i = 1; i < L.length; i++) {
                            var u = L[i - 1],
                                p = L[i],
                                u = Math.floor(u / n) === Math.floor(p / n) ? 1 : 0,
                                g = Vector_1.Vector.Create();
                            this.w4f(p, M, g), c.push({
                                MoveTarget: v,
                                PerformType: u,
                                TargetLocation: g,
                                TargetRotator: a
                            })
                        }
                        if (i < f && (S = _[i], (d = Vector_1.Vector.Create())
                                .DeepCopy(S.TargetLocation), d.Z += M, c.push({
                                    MoveTarget: v,
                                    PerformType: 0,
                                    TargetLocation: d,
                                    TargetRotator: S.TargetRotator,
                                    SuccessPerform: !0
                                }), this.dMg.add(l), i++), 0 < c.length) {
                            const m = new CustomPromise_1.CustomPromise;
                            e.ExecuteSunSpiritMove(c, () => {
                                m.SetResult()
                            }), o.push(m.Promise)
                        }
                    }
                }
            }
            for ([i, r] of this.E4f)
                if (!this.dMg.has(i)) {
                    const w = new CustomPromise_1.CustomPromise;
                    e.ExecuteSunSpiritFail(r, () => {
                        w.SetResult()
                    }), o.push(w.Promise)
                } await Promise.all(o)
        }
    }
    ClearPerform(i) {
        if (i && this.fMg(), this.v4f?.ClearFloor(), this.v4f = void 0, this.S4f?.Clear(), this.S4f = void 0, !i)
            for (const e of this.M4f) {
                var t = e.EntityHandle;
                t.Valid && ((t = t.Entity)
                    .GetComponent(50)
                    ?.Enable(e.DisableMoveHandle, "虚影找日灵固定位置"), t.GetComponent(127)
                    ?.Enable(e.DisableMoveTickHandle, "虚影找日灵固定位置"))
            }
        for (const r of this.R9f.values()) r.Clear();
        for (const o of this.y4f.values()) o.Clear();
        this.y4f.clear(), this.R9f.clear(), this.E4f.clear(), this.dMg.clear(), this.M4f.length = 0
    }
    w4f(i, t, e) {
        var r = this.vJf,
            o = ModelManager_1.ModelManager.FindSunSpiritModel,
            s = o.LevelConfig.LevelWidth,
            a = i % s,
            i = Math.floor(i / s);
        e.Set(a * r, 0, i * r - r / 2 + t), o.LevelQuat.RotateVector(e, e), e.AdditionEqual(o.LevelPosition)
    }
    P4f(i, t) {
        var e = this.vJf,
            r = ModelManager_1.ModelManager.FindSunSpiritModel,
            o = r.LevelConfig.LevelWidth,
            s = i % o,
            i = Math.floor(i / o);
        t.Set(s * e, e, i * e), r.LevelQuat.RotateVector(t, t), t.AdditionEqual(r.LevelPosition)
    }
    P9f(i, t, e, r) {
        var o = this.vJf,
            s = ModelManager_1.ModelManager.FindSunSpiritModel,
            a = s.LevelConfig.LevelWidth,
            t = i % a + t,
            i = Math.floor(i / a) + e;
        r.Set(t * o, 0, i * o), s.LevelQuat.RotateVector(r, r), r.AdditionEqual(s.LevelPosition)
    }
}
exports.FindSunSpiritPerformManager = FindSunSpiritPerformManager;
//# sourceMappingURL=FindSunSpiritPerformManager.js.map
