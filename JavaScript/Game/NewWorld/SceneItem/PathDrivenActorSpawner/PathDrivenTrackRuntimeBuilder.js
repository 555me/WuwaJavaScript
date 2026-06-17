"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PathDrivenTrackRuntimeBuilder = exports.PathDrivenTrackRuntimeSet = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    SceneItemSplineMoveTaskUtils_1 = require("../../../LevelGamePlay/SplineMoveTask/SceneItemSplineMoveTaskUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SceneItemMoveComponent_1 = require("../Common/Component/SceneItemMoveComponent");
class PathDrivenTrackRuntimeSet {
    constructor(e) {
        this.Zyp = e, this.TrackList = [], this.k7p = !1
    }
    AddTrack(e) {
        this.k7p ? ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(e.SplineEntityId, this.Zyp, 1) : this
            .TrackList.push(e)
    }
    Release() {
        if (!this.k7p) {
            this.k7p = !0;
            for (const e of this.TrackList) ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(e
                .SplineEntityId, this.Zyp, 1);
            this.TrackList.length = 0
        }
    }
}
exports.PathDrivenTrackRuntimeSet = PathDrivenTrackRuntimeSet;
class PathDrivenTrackRuntimeBuilder {
    constructor() {
        this.q7p = 0, this.G7p = new Map, this.O7p = new Map
    }
    async BuildTrackSetAsync(e, t, i) {
        this.CancelBuild();
        var r = this.q7p,
            i = this.F7p(t, i),
            o = new Set;
        for (const s of i)
            for (const u of s.CurvePaths) o.add(u);
        if (0 < o.size && await Promise.all(Array.from(o, e => this.FJC(e))), r === this.q7p) {
            var n = new PathDrivenTrackRuntimeSet(e);
            for (const v of i) {
                var a = this.N7p(e, t, v);
                a && n.AddTrack(a)
            }
            if (r === this.q7p) {
                if (!(n.TrackList.length <= 0)) return n;
                Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                    "[PathDrivenTrackRuntimeBuilder] 没有可用的样条轨道", ["PbDataId", t])
            }
            n.Release()
        }
    }
    CancelBuild() {
        this.q7p++, this.G7p.clear(), this.V7p()
    }
    F7p(e, t) {
        var i = [];
        for (const o of t) {
            var r = this.H7p(e, o);
            r && i.push(r)
        }
        return i
    }
    H7p(e, t) {
        var i = ModelManager_1.ModelManager.CreatureModel;
        if (i) {
            i = i.GetCompleteEntityData(t), i = (i ? (0, IComponent_1.getComponent)(i.ComponentsData,
                    "SplineComponent") : void 0)
                ?.Option;
            if (i)
                if (i.Type !== IComponent_1.ESplineType.ContinuesVariableSpeedMovement && i.Type !== IComponent_1
                    .ESplineType.Patrol) Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                    "[PathDrivenTrackRuntimeBuilder] 当前仅支持变量速样条和Patrol样条", ["PbDataId", e], ["SplineEntityId",
                        t], ["SplineType", i.Type]);
                else {
                    var r = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
                .CreateDefaultGeneralConfig();
                    if (SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseSplineDataToGeneralConfig(
                            i, r)) {
                        if (r.IsLookDir = !0, 1 === r.MoveCount && !r.IsClosedLoop) return {
                            SplineEntityId: t,
                            SplineMoveConfig: r,
                            CurvePaths: this.j7p(r)
                        };
                        Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                            "[PathDrivenTrackRuntimeBuilder] 当前不支持闭环、往返或重复样条", ["PbDataId", e], [
                                "SplineEntityId", t
                            ], ["MoveCount", r.MoveCount], ["IsClosedLoop", r.IsClosedLoop])
                    } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                        "[PathDrivenTrackRuntimeBuilder] 解析样条配置失败", ["PbDataId", e], ["SplineEntityId", t])
                }
            else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                "[PathDrivenTrackRuntimeBuilder] 找不到样条配置", ["PbDataId", e], ["SplineEntityId", t])
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
            "[PathDrivenTrackRuntimeBuilder] 样条模型未初始化", ["PbDataId", e])
    }
    N7p(e, t, i) {
        var r = ModelManager_1.ModelManager.GameSplineModel;
        if (r) {
            r = r.LoadAndGetSplineComponent(i.SplineEntityId, e, 1);
            if (r?.IsValid()) {
                var o = this.$7p(t, i.CurvePaths);
                if (o) {
                    o = this.W7p(r, i.SplineMoveConfig, o);
                    if (o) {
                        if (!(o.TimeSec <= 0)) return {
                            SplineEntityId: i.SplineEntityId,
                            SplineComponent: r,
                            MoveParamTemplate: o
                        };
                        this.K7p(e, i.SplineEntityId), Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor",
                            100, "[PathDrivenTrackRuntimeBuilder] 样条移动参数非法", ["PbDataId", t], ["SplineEntityId",
                                i.SplineEntityId
                            ], ["TimeSec", o.TimeSec])
                    } else this.K7p(e, i.SplineEntityId), Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor",
                        100, "[PathDrivenTrackRuntimeBuilder] 创建样条移动参数失败", ["PbDataId", t], ["SplineEntityId", i
                            .SplineEntityId
                        ])
                } else this.K7p(e, i.SplineEntityId)
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
                "[PathDrivenTrackRuntimeBuilder] 加载样条失败", ["PbDataId", t], ["SplineEntityId", i.SplineEntityId])
        } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("PathDrivenActor", 100,
            "[PathDrivenTrackRuntimeBuilder] 样条模型未初始化", ["PbDataId", t])
    }
    W7p(e, t, i) {
        var r = SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.CreateDefaultGeneralRuntimeData(),
            o = new SceneItemMoveComponent_1.SceneItemSplineMoveAtConstantTimeParam(e);
        return SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils
            .ParseGeneralConfigAndRuntimeDataToSplineMoveParam(e, t, r, i, o) ? o : void 0
    }
    j7p(e) {
        var t = new Set;
        if (1 === e.GlobalConfig?.Type && e.GlobalConfig.TimeDisCurve && t.add(e.GlobalConfig.TimeDisCurve), e
            .PointConfigs)
            for (const i of e.PointConfigs) 1 === i.Type && i.TimeDisCurve && t.add(i.TimeDisCurve);
        return Array.from(t)
    }
    $7p(t, e) {
        var i = new Map;
        for (const r of e) {
            let e = this.G7p.get(r);
            if (void 0 !== e || this.G7p.has(r) || (e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(r, UE
                    .CurveFloat), this.G7p.set(r, e)), !e?.IsValid()) return void(Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("PathDrivenActor", 100, "[PathDrivenTrackRuntimeBuilder] 加载样条曲线失败", ["PbDataId", t], [
                    "CurvePath", r
                ]));
            i.set(r, e)
        }
        return i
    }
    FJC(t) {
        var e = this.G7p.get(t);
        if (void 0 !== e || this.G7p.has(t)) return Promise.resolve(e);
        if ((e = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.CurveFloat))
            ?.IsValid()) return this.G7p.set(t, e), Promise.resolve(e);
        e = this.O7p.get(t);
        if (e) return e.Promise.Promise;
        const i = {
            HandleId: ResourceSystem_1.ResourceSystem.InvalidId,
            Promise: new CustomPromise_1.CustomPromise
        };
        e = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.CurveFloat, e => {
            this.O7p.get(t) === i && (this.O7p.delete(t), i.HandleId = ResourceSystem_1.ResourceSystem
                .InvalidId, e = e?.IsValid() ? e : void 0, this.G7p.set(t, e), i.Promise.SetResult(e))
        });
        return (i.HandleId = e) === ResourceSystem_1.ResourceSystem.InvalidId ? (this.G7p.set(t, void 0), i.Promise
            .SetResult(void 0)) : this.O7p.set(t, i), i.Promise.Promise
    }
    V7p() {
        var e = Array.from(this.O7p.values());
        this.O7p.clear();
        for (const t of e) t.HandleId !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1
                .ResourceSystem.CancelAsyncLoad(t.HandleId), t.HandleId = ResourceSystem_1.ResourceSystem.InvalidId
                ), t.Promise.SetResult(void 0)
    }
    K7p(e, t) {
        ModelManager_1.ModelManager.GameSplineModel?.ReleaseSpline(t, e, 1)
    }
}
exports.PathDrivenTrackRuntimeBuilder = PathDrivenTrackRuntimeBuilder;
//# sourceMappingURL=PathDrivenTrackRuntimeBuilder.js.map
