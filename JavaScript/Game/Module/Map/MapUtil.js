"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MapUtil = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ue_1 = require("ue"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    Global_1 = require("../../Global"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    GeneralLogicTreeUtil_1 = require("../GeneralLogicTree/GeneralLogicTreeUtil"),
    MapDefine_1 = require("./MapDefine"),
    MapLogger_1 = require("./Misc/MapLogger");
class MapUtil {
    static WorldPosition2UiPosition(e, t) {
        t = t ?? Vector_1.Vector.Create();
        return e.Multiply(MapDefine_1.world2UiUnit, t), t
    }
    static WorldPosition2UiPosition2D(e, t) {
        t = t ?? Vector2D_1.Vector2D.Create();
        return e.Multiply(MapDefine_1.worldToScreenScale, t)
    }
    static UiPosition2WorldPosition(e, t) {
        t = t ?? Vector_1.Vector.Create();
        return e.Division(MapDefine_1.world2UiUnit, t)
    }
    static WorldToScreenPosition(e) {
        var t = Global_1.Global.CharacterController;
        if (UE.GameplayStatics.D_ProjectWorldToScreen(t, e, this.Swl, !1)) {
            t = (0, puerts_1.$unref)(this.Swl);
            if (t) {
                var e = t.X,
                    r = t.Y;
                if (!isNaN(e) && !isNaN(r) && isFinite(e) && isFinite(r)) return t
            }
        }
    }
    static GetTilePosition(e, t = 0) {
        var e = Vector2D_1.Vector2D.Create(e),
            r = (e.DivisionEqual(100 * MapDefine_1.DETAIL_TILE_REALSIZE), Math.ceil(e.X + t));
        return {
            X: r,
            Y: Math.ceil(-e.Y + t)
        }
    }
    static GetTilePositionByUiPosition(e) {
        var e = Vector2D_1.Vector2D.Create(e),
            t = (e.DivisionEqual(MapDefine_1.DETAIL_TILE_REALSIZE), Math.ceil(e.X));
        return {
            X: t,
            Y: Math.ceil(e.Y)
        }
    }
    static UiConvertToWorldMapLocalPosition(e) {
        var t = ModelManager_1.ModelManager.WorldMapModel.MapScale;
        return e.UnaryNegation(e), e.MultiplyEqual(t), e
    }
    static GetTrackPositionByTrackTarget(e, t, r, a, i = !0) {
        var [r, n] = this.PDl(e, r);
        return r || MapUtil.GetEntityPosition(e, t, a, n, i), n
    }
    static GetTrackDistanceByMarkId(e) {
        var t = GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation();
        if (!t) return 0;
        const r = ModelManager_1.ModelManager.MapModel.GetDynamicMarkInfoById(e);
        if (!r || !r.TrackSource) return 0;
        let a = 0,
            i = void 0;
        var n = ModelManager_1.ModelManager.TrackModel.GetTrackData(r.TrackSource, e);
        if (n) a = n.TrackInstanceId ?? 0, i = n.TrackTarget;
        else {
            const r = ModelManager_1.ModelManager.MapModel.GetDynamicMarkInfoById(e);
            a = r?.InstanceDungeonId ?? 0, i = r?.TrackTarget
        }
        n = MapUtil.GetTrackPositionByTrackTarget(i, !0, void 0, a);
        return n ? Math.round(.01 * Vector_1.Vector.Distance(n, t)) : 0
    }
    static GetTrackUiPositionByTrackTargetConfig(e, t) {
        e = MapUtil.GetTrackPositionByTrackTargetConfig(e, t);
        return MapUtil.WorldPosition2UiPosition(e)
    }
    static GetTrackPositionByTrackTargetConfig(e, t, r) {
        var a = ConfigManager_1.ConfigManager.WorldMapConfig.IsDungeonInWorld(t),
            i = ModelManager_1.ModelManager.WorldMapModel.CurrentWorldMapConfigId,
            i = ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(i);
        if (!a && !i) {
            const [M, n] = MapUtil.PDl(e, r);
            return M ? n : MapUtil.GetEntityPositionByConfig(e, t, n)
        }
        if (a && i) {
            const [_, n] = MapUtil.PDl(e, r);
            return _ ? n : MapUtil.GetEntityPosition(e, !1, t, n)
        }
        const n = r ?? Vector_1.Vector.Create();
        let o = void 0;
        return (o = i ? ModelManager_1.ModelManager.MapModel.GetDungeonLocateWorldMapLocation(t) : ModelManager_1
            .ModelManager.MapModel.GetDungeonExitLocation(ModelManager_1.ModelManager.CreatureModel
                .GetInstanceId())) && n.FromUeVector(o), n.Division(100, n), n
    }
    static PDl(e, t) {
        return e ? (t = t ?? Vector_1.Vector.Create(), e instanceof Vector_1.Vector ? (t.DeepCopy(e), [!0, t]) :
            e instanceof Vector2D_1.Vector2D ? (t.Set(e.X, e.Y, 0), [!0, t]) : e instanceof ue_1.Actor ? (e
                .IsValid() && t.FromUeVector(e.D_K2_GetActorLocation()), [!0, t]) : [!1, t]) : [!0, Vector_1
            .Vector.ZeroVectorProxy
        ]
    }
    static GetEntityPosition(t, r, a = 0, i, n = !1) {
        var o, i = i ?? Vector_1.Vector.Create();
        if (1 !== MapUtil.GetDungeonsRelation(a, ModelManager_1.ModelManager.CreatureModel.GetInstanceId())) MapUtil
            .GetConfigPosition(t, i, a);
        else {
            let e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            if (!(e = e || ModelManager_1.ModelManager.CreatureModel.GetEntityById(t)) || !e?.IsInit) return o =
                a === ModelManager_1.ModelManager.CreatureModel.GetInstanceId() ? a : ModelManager_1
                .ModelManager.WorldMapModel.CurrentWorldMapInstanceId, ControllerHolder_1.ControllerHolder
                .GeneralLogicTreeController.RequestEntityPosition(o, t, i), i?.Equality(Vector_1.Vector
                    .ZeroVectorProxy) && MapUtil.GetConfigPosition(t, i, a), n && i?.Equality(Vector_1.Vector
                    .ZeroVectorProxy) && MapLogger_1.MapLogger.ErrorOnce(t, 63, "获取实体位置失败, 可能会导致地图或者主界面追踪追到原点",
                    ["pbDataOrEntityId:", t], ["addHalfCapsule", r], ["传入的参数副本Id:", a], ["最终使用的副本Id:", o], [
                        "当前玩家所处副本Id:", ModelManager_1.ModelManager.CreatureModel.GetInstanceId()
                    ], ["CurrentWorldMapConfigId:", ModelManager_1.ModelManager.WorldMapModel
                        .CurrentWorldMapConfigId
                    ]), i ?? Vector_1.Vector.ZeroVectorProxy;
            ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.GetEntityPos(e, r, i)
        }
        return i
    }
    static GetEntityPositionByConfig(e, t, r) {
        r = r ?? Vector_1.Vector.Create();
        return MapUtil.GetConfigPosition(e, r, t), r ?? Vector_1.Vector.ZeroVectorProxy
    }
    static GetWorldMapLevelOneAreaId() {
        var e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId(2);
        return 0 !== e ? e : (e = ModelManager_1.ModelManager.MapModel.LastHighLevelArea) && 0 !== e ?
            ConfigManager_1.ConfigManager.AreaConfig.GetLevelOneAreaId(e) : ModelManager_1.ModelManager.AreaModel
            .GetCurrentAreaId(2)
    }
    static GetMapNameByInstanceId(e, t) {
        var r = MapUtil.GetInstanceDungeonBelongWorldId(e) ?? e,
            a = ConfigManager_1.ConfigManager.WorldMapConfig.GetAllMapRangeConfigByMapId(r);
        if (a)
            for (const _ of a.map(e => e)
                    .sort((e, t) => t.AreaRange.length - e.AreaRange.length)) {
                if (!(4 <= _.AreaRange.length)) return ConfigManager_1.ConfigManager.MapConfig.GetLocalText(_
                    .MapName);
                var i = _.AreaRange[0],
                    n = _.AreaRange[1],
                    o = _.AreaRange[2],
                    M = _.AreaRange[3];
                if (i <= t.X && t.X <= o && n <= t.Y && t.Y <= M) return ConfigManager_1.ConfigManager.MapConfig
                    .GetLocalText(_.MapName)
            }
        a = ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(r);
        return a ? ConfigManager_1.ConfigManager.MapConfig.GetLocalText(a.MapName) : (MapLogger_1.MapLogger.Error(
                63, "[地图系统]找不到副本Id对应的地图配置->", ["instanceId", e], ["mapId", r], ["worldPosition", t]),
            ConfigManager_1.ConfigManager.MapConfig.GetLocalText("Country_1_Title"))
    }
    static GetConfigPosition(e, t, r) {
        0 !== r && (r = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(r)) && ((e = ModelManager_1
                .ModelManager.WorldMapModel.GetEntityPosition(e, r.MapConfigId)) && t.FromUeVector(e), t
            .Division(100, t))
    }
    static CrossingTest(t, r) {
        let a = !1;
        var i;
        let n = !1;
        var o;
        let M = t[t.length - 1],
            _ = t[0],
            l = (a = M.Y >= r.Y, n = !1, 0);
        var s = t.length;
        for (let e = 0; e < s; e++) i = _.Y >= r.Y, a !== i && ((o = M.X >= r.X) == _.X >= r.X ? o && (n = !n) : _
            .X - (_.Y - r.Y) * (M.X - _.X) / (M.Y - _.Y) >= r.X && (n = !n), a = i), M = _, l += 1, _ = t[l];
        return n
    }
    static IsTemporaryTeleportEntity(e) {
        e = e.ComponentsData;
        return void 0 !== (0, IComponent_1.getComponent)(e, "DynamicTeleportComponent")
    }
    static IsTreasureBox(e) {
        e = e.ComponentsData;
        return void 0 !== (0, IComponent_1.getComponent)(e, "TreasureBoxComponent")
    }
    static FindMinCircle(t) {
        if (t.length < 1) return new MapDefine_1.Circle(0, 0, 0);
        if (1 === t.length) return new MapDefine_1.Circle(t[0].X, t[0].Y, 0);
        let r = t[0].X,
            a = t[0].Y,
            i = t[0].X,
            n = t[0].Y;
        for (let e = 1; e < t.length; e++) {
            var o = t[e];
            r = Math.min(r, o.X), a = Math.min(a, o.Y), i = Math.max(i, o.X), n = Math.max(n, o.Y)
        }
        var e = .5 * (r + i),
            M = .5 * (a + n),
            _ = new Vector2D_1.Vector2D(e, M);
        let l = 0;
        var s = new Vector2D_1.Vector2D(e, M);
        for (const g of t) {
            var c = Vector2D_1.Vector2D.DistSquared(g, _);
            c > l && (l = c, s.X = g.X, s.Y = g.Y)
        }
        var f = Math.sqrt(l);
        return new MapDefine_1.Circle(e, M, f)
    }
    static IsDungeonDiffWorld(r, a) {
        if (0 !== r && 0 !== a) {
            r = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(r), a = ConfigManager_1.ConfigManager
                .WorldMapConfig.GetDungeonConfig(a);
            if (void 0 !== r && void 0 !== a) {
                var i = r.InstSubType,
                    n = a.InstSubType;
                let e = r.MapConfigId,
                    t = a.MapConfigId;
                return 12 === i && 1 <= r.EntranceEntities.length && (i = MapUtil.slh(r)) && (e = i.MapConfigId),
                    12 === n && 1 <= a.EntranceEntities.length && (r = MapUtil.slh(a)) && (t = r.MapConfigId), e !==
                    t
            }
        }
    }
    static GetDungeonsRelation(e, t) {
        if (!t || !e) return 0;
        if (t === e) return 1;
        var r = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e),
            a = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(t);
        if (!r || !a) return 0;
        var i = r.InstSubType,
            n = a.InstSubType;
        let o = e,
            M = t;
        return 12 === i && r.EntranceEntities?.length && (o = r.EntranceEntities[0].DungeonId), 12 === n && a
            .EntranceEntities?.length && (M = a.EntranceEntities[0].DungeonId), o === M ? 2 : 3
    }
    static GetInstanceDungeonBelongWorldId(e) {
        var t;
        return 0 !== e && void 0 !== (t = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e)) &&
            12 === t.InstSubType ? MapUtil.slh(t)
            .Id : e
    }
    static slh(e) {
        var t, r;
        if (!(e.EntranceEntities.length < 1)) return t = e.EntranceEntities[0].DungeonId, void 0 === (r =
                ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(t)) && MapLogger_1.MapLogger
            .Error(63, "[地图系统]世界副本查找入口实体失败->入口副本配置为空", ["config", e], ["entranceDungeonId", t]), r;
        MapLogger_1.MapLogger.Error(63, "[地图系统]世界副本查找入口实体失败->实体列表为空", ["config", e])
    }
    static GetLastBigScenePlayerUiPosition() {
        var e = this.GetLastBigScenePlayerPosition();
        return this.WorldPosition2UiPosition2D(Vector2D_1.Vector2D.Create(e.X, e.Y))
    }
    static GetLastBigScenePlayerPosition() {
        var e = ModelManager_1.ModelManager.WorldMapModel.LastBigSceneMiniMapInfo;
        return e ? e.Position : (e = ModelManager_1.ModelManager.MapModel.GetDungeonLocateWorldMapLocation(
                ModelManager_1.ModelManager.CreatureModel.GetInstanceId())) ? e.Division(100, e) : (e =
                GeneralLogicTreeUtil_1.GeneralLogicTreeUtil.GetPlayerLocation()) ? Vector_1.Vector.Create(e) :
            Vector_1.Vector.Create()
    }
    static GetGamePlayKey(e, t) {
        return e + "_" + t
    }
    static IsStandardGravity(e) {
        return MathUtils_1.MathUtils.IsNearlyEqual(e, -1)
    }
    static ConvertWorldPositionToIndex(e) {
        var t = Math.floor(Math.round(e.X * MapDefine_1.MARK_WORLD_TO_HASH_SCALE) / MapDefine_1.MARK_SCOPE),
            e = Math.floor(Math.round(e.Y * MapDefine_1.MARK_WORLD_TO_HASH_SCALE) / MapDefine_1.MARK_SCOPE);
        return t * MapDefine_1.MARK_HASH_XY_PANDING + e
    }
    static GetAroundIndex(e) {
        return new Set([e, e + MapDefine_1.MARK_HASH_XY_PANDING, e - MapDefine_1.MARK_HASH_XY_PANDING, e + 1, e - 1,
            e + MapDefine_1.MARK_HASH_XY_PANDING - 1, e + MapDefine_1.MARK_HASH_XY_PANDING + 1, e -
            MapDefine_1.MARK_HASH_XY_PANDING - 1, e - MapDefine_1.MARK_HASH_XY_PANDING + 1
        ])
    }
    static GetUpdateAroundIndex(e) {
        return new Set([...this.GetAroundIndex(e), e - 2 * MapDefine_1.MARK_HASH_XY_PANDING - 2, e - 2 * MapDefine_1
            .MARK_HASH_XY_PANDING - 1, e - 2 * MapDefine_1.MARK_HASH_XY_PANDING, e - 2 * MapDefine_1
            .MARK_HASH_XY_PANDING + 1, e - 2 * MapDefine_1.MARK_HASH_XY_PANDING + 2, e - MapDefine_1
            .MARK_HASH_XY_PANDING - 2, e - MapDefine_1.MARK_HASH_XY_PANDING + 2, e - 2, e + 2, e +
            MapDefine_1.MARK_HASH_XY_PANDING - 2, e + MapDefine_1.MARK_HASH_XY_PANDING + 2, e + 2 *
            MapDefine_1.MARK_HASH_XY_PANDING - 2, e + 2 * MapDefine_1.MARK_HASH_XY_PANDING - 1, e + 2 *
            MapDefine_1.MARK_HASH_XY_PANDING, e + 2 * MapDefine_1.MARK_HASH_XY_PANDING + 1, e + 2 *
            MapDefine_1.MARK_HASH_XY_PANDING + 2
        ])
    }
    static GetQueryNearestIndexSet(e, t) {
        var e = MapUtil.ConvertWorldPositionToIndex(e),
            r = Math.ceil(Math.round(t * MapDefine_1.MARK_WORLD_TO_HASH_SCALE) / MapDefine_1.MARK_SCOPE),
            t = MapUtil.GetAroundIndex(e);
        let a = Array.from(t.values());
        var i = new Set;
        i.add(e);
        for (let e = 0; e <= r; ++e) {
            var n = [];
            for (const o of a)
                if (!i.has(o)) {
                    for (const M of MapUtil.GetAroundIndex(o)) i.has(M) || n.push(M);
                    i.add(o)
                } a = n
        }
        return i
    }
}(exports.MapUtil = MapUtil)
.Swl = (0, puerts_1.$ref)(void 0);
//# sourceMappingURL=MapUtil.js.map
