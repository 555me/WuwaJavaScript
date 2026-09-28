"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapModel = void 0;
const Json_1 = require("../../../Core/Common/Json");
Log_1 = require("../../../Core/Common/Log");
TrimLru_1 = require("../../../Core/Container/TrimLru");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
TeleporterById_1 = require("../../../Core/Define/ConfigQuery/TeleporterById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
UnopenedAreaController_1 = require("../../LevelGamePlay/UnopenedArea/UnopenedAreaController");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
MapDefine_1 = require("./MapDefine");
MapHelper_1 = require("./MapHelper");
MapUtil_1 = require("./MapUtil");
MapLogger_1 = require("./Misc/MapLogger");
class MapModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.MDi = 0;
        this.EDi = void 0;
        this.SDi = void 0;
        this.yDi = void 0;
        this.IDi = void 0;
        this.TDi = void 0;
        this.LDi = void 0;
        this.Nhl = void 0;
        this.DDi = void 0;
        this.Kpc = void 0;
        this.UDi = void 0;
        this.UvC = new Set;
        this.ADi = void 0;
        this.SSl = void 0;
        this.PDi = void 0;
        this.K4u = [];
        this.UnlockMapBlockIds = [];
        this.LastSafeLocation = Vector_1.Vector.Create();
        this.CacheEnrichmentAreaWorldMapCircle = void 0;
        this.CacheEnrichmentAreaEntityId = 0;
        this.HonamiScanMarkInfo = new Map;
        this.Wcl = void 0;
        this.Qcl = void 0;
        this.uYS = new Map;
        this.MapLifeEventListenerTriggerMap = void 0;
        this.Qcc = [];
        this.Tj1 = new Set;
        this.of1 = new Map;
        this.rQd = void 0;
        this.LastHighLevelAreaInner = void 0;
        this.hAg = void 0;
        this.pI0 = void 0;
        this.J70 = void 0;
        this.yW1 = new Map;
        this.SW1 = new TrimLru_1.TrimLru(3)
    }
    get LastHighLevelArea()
    {
        return this.LastHighLevelAreaInner
    }
    set LastHighLevelArea(e)
    {
        this.LastHighLevelAreaInner = e
    }
    OnInit()
    {
        return this.EDi = new Map;
        this.LDi = new Map;
        this.Nhl = new Map;
        this.DDi = new Map;
        this.ADi = new Map;
        this.SSl = new Set;
        this.UDi = new Map;
        this.TDi = new Map;
        this.SDi = new Map;
        this.yDi = new Map;
        this.IDi = new Map;
        this.PDi = new Map;
        this.MapLifeEventListenerTriggerMap = new Map;
        this.Wcl = new Map;
        this.Qcl = new Map;
        this.UnlockMapBlockIds = [];
        this.of1 = new Map;
        this.rQd = new Map;
        this.hAg = new Map;
        this.pI0 = new Map;
        this.J70 = new Map;
        this.InitTeleportMarkQueryCache(), !0
    }
    OnChangeMode()
    {
        return ModelManager_1.ModelManager.TrackModel.ClearTrackData(), ModelManager_1.ModelManager.MapModel.SetCurTrackMark(void 0), !0
    }
    OnClear()
    {
        return this.EDi.clear();
        this.LDi.clear();
        this.Nhl.clear();
        this.DDi.clear();
        this.ADi.clear();
        this.SSl.clear();
        this.SDi.clear();
        this.yDi.clear();
        this.IDi.clear();
        this.PDi.clear();
        this.Wcl.clear();
        this.Qcl.clear();
        this.uYS.clear();
        this.of1.clear();
        this.rQd.clear();
        this.EDi = void 0;
        this.LDi = void 0;
        this.Nhl = void 0;
        this.DDi = void 0;
        this.ADi = void 0;
        this.SSl = void 0;
        this.Kpc = void 0;
        this.CacheEnrichmentAreaWorldMapCircle = void 0;
        this.CacheEnrichmentAreaEntityId = 0;
        this.hAg = void 0;
        this.pI0 = void 0, !(this.J70 = void 0)
    }
    GetUnlockedTeleportMap()
    {
        return this.LDi
    }
    GetDynamicMark(e)
    {
        return this.TDi?.get(e)
    }
    GetMark(e, t)
    {
        return this.EDi.get(e)?.get(t)
    }
    GetMarkByType(e)
    {
        return this.EDi.get(e)
    }
    GetMarkCountByType(e)
    {
        return this.EDi.get(e)?.size ?? 0
    }
    GetConfigMarkTrackTarget(e)
    {
        e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        if (void 0 !== e)
        {
            if (e.EntityConfigId) return e.EntityConfigId;
            if (e.MarkVector) return Vector_1.Vector.Create(e.MarkVector)
        }
        return 0
    }
    GetMarkByQuestId(e)
    {
        var t = this.GetMarkByType(12);
        if (t)
            for (const a of t.values())
            {
                var r = a;
                if (r.NodeId)
                {
                    var i = r.TreeId;
                    i = ModelManager_1.ModelManager.GeneralLogicTreeModel.GetBehaviorTree(i);
                    if (i && i.TreeConfigId === e) return r
                }
                else if (r.TreeId === e) return r
            }
    }
    GetAllDynamicMarks()
    {
        return this.EDi
    }
    GetDynamicMarkInfoById(t)
    {
        let r = void 0;
        return this.EDi.forEach(e =>
        {
            e.has(t) && (r = e.get(t))
        }), r
    }
    SetCurTrackMark(e)
    {
        this.Kpc = e
    }
    IsEqualToCurTrack(e)
    {
        return e?.MarkId === this.Kpc?.MarkId && e?.MarkType === this.Kpc?.MarkType && e?.Track === this.Kpc?.Track
    }
    GetCurTrackMark()
    {
        return this.Kpc
    }
    CreateServerSaveMark(e)
    {
        this.xDi(e)
    }
    CreateDyMarkByEntity(t, e, r, i)
    {
        var a = this.EDi?.get(e);
        if (a)
        {
            a = Array.from(a.values()).find(e => e.TrackTarget === t);
            if (a) return a.MarkId
        }
        a = new MapDefine_1.DynamicMarkCreateInfo(
        {
            TrackTarget: t,
            MarkConfigId: r,
            MarkType: e,
            DestroyOnUnTrack: !0,
            MapAndDungeonInfo:
            {
                MapConfigId: i
            },
            EntityConfigId: t
        });
        return this.CreateMapMark(a)
    }
    CreateTempMapMark(e)
    {
        this.AddPendingTempMapMarkList(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CreateTempMapMark, e)
    }
    GetPendingAddTempMapMarkList()
    {
        return this.SSl
    }
    ClearPendingAddTempMapMarkList()
    {
        this.SSl.clear()
    }
    AddPendingTempMapMarkList(e)
    {
        this.SSl.add(e)
    }
    CreateMapMark(e)
    {
        return e.MarkId = this.SpawnDynamicMarkId();
        this.xDi(e), e.MarkId
    }
    CacheMapFishingShipMark(e)
    {
        this.Qcc.length = 0;
        for (const t of e) this.Qcc.push(
        {
            InstanceId: t.r6n ?? 0,
            TemplateId: t.IIs ?? 0,
            PositionX: t.P5n?.X ?? 0,
            PositionY: t.P5n?.Y ?? 0,
            PositionZ: t.P5n?.Z ?? 0
        }), MapLogger_1.MapLogger.Debug(64, "标记系统->CacheMapFishingShipMark", ["MarkInfo", t]);
        this.TryRecreateShipMark()
    }
    TryRecreateShipMark()
    {
        var e = ModelManager_1.ModelManager.MapModel.GetMarkCountByType(31);
        if (!(0 < e))
            for (const r of this.Qcc)
            {
                var t = new MapDefine_1.FishingShipMarkCreateInfo(
                {
                    TrackTarget: Vector_1.Vector.Create(r.PositionX, r.PositionY, r.PositionZ),
                    MarkConfigId: MapDefine_1.FISHING_SHIP_MARK_ID,
                    MarkType: 31,
                    TrackSource: 1,
                    EntityConfigId: r.TemplateId,
                    MapAndDungeonInfo:
                    {
                        DungeonId: r.InstanceId
                    }
                });
                this.CreateMapMark(t)
            }
    }
    RemoveFishingShipMarkAndCache()
    {
        this.Qcc.length = 0;
        this.RemoveMapMarkByType(31)
    }
    SyncLocalShipLocationToCacheInfo()
    {
        var e = this.GetMarkByType(31);
        if (e)
            for (const [, i] of e)
            {
                var t = this.Qcc.filter(e => e.TemplateId === i.EntityConfigId && e.InstanceId === i.InstanceDungeonId);
                r = MapUtil_1.MapUtil.GetTrackPositionByTrackTargetConfig(i.TrackTarget, i.MapId);
                if (0 < t?.length)
                    for (const a of t) a.PositionX = r.X;
                a.PositionY = r.Y;
                a.PositionZ = r.Z;
                else this.Qcc.push(
                {
                    InstanceId: i.InstanceDungeonId ?? 0,
                    TemplateId: i.EntityConfigId ?? 0,
                    PositionX: r.X,
                    PositionY: r.Y,
                    PositionZ: r.Z
                })
            }
    }
    wDi(e)
    {
        return !(12 === e.MarkType || 15 === e.MarkType || 17 === e.MarkType || 9 === e.MarkType)
    }
    ResetDynamicMarkData()
    {
        this.UDi.clear();
        this.PDi.clear();
        var e = this.EDi.get(12);
        t = this.EDi.get(7);
        r = this.TCf();
        this.EDi?.clear();
        this.TDi?.clear();
        this.Vlh(12, e);
        this.Vlh(7, t);
        this.bCf(r)
    }
    Vlh(e, t)
    {
        t && (this.EDi?.set(e, t), t.forEach(e =>
        {
            this.TDi?.set(e.MarkId, e)
        }))
    }
    bCf(e)
    {
        for (var [t, r] of e) this.EDi?.set(t, r), r.forEach(e =>
        {
            this.TDi?.set(e.MarkId, e)
        })
    }
    TCf()
    {
        var e = new Map;
        t = this.EDi?.get(36);
        return t && e.set(36, t), (t = this.EDi?.get(37)) && e.set(37, t), (t = this.EDi?.get(38)) && e.set(38, t), e
    }
    xDi(r)
    {
        if (this.EDi)
        {
            MapLogger_1.MapLogger.Debug(64, "标记系统->CreateDynamicMark", ["DynamicMarkCreateInfo", r]);
            let e = this.EDi.get(r.MarkType);
            t = (e || (e = new Map; this.EDi.set(r.MarkType, e)), void 0);
            e.forEach(e =>
            {
                this.wDi(r) && e.TrackTarget instanceof Vector_1.Vector && r.TrackTarget instanceof Vector_1.Vector && e.TrackTarget.Equality(r.TrackTarget) && (t = e);
                e.MarkId === r.MarkId && (t = e)
            }), t && (MapLogger_1.MapLogger.Debug(64, "标记系统->existMarkInfo", ["DynamicMarkCreateInfo", r]); this.RemoveMapMark(t.MarkType, t.MarkId)), e.set(r.MarkId, r);
            this.TDi?.set(r.MarkId, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CreateMapMark, r)
        }
    }
    SetTrackMark(e, t, r)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrackMapMark, e, t, r), r || this.EDi && (r = this.EDi.get(e)) && r.get(t)?.DestroyOnUnTrack && this.RemoveMapMark(e, t)
    }
    IsMarkIdExist(e, t)
    {
        var r;
        return !!(this.EDi && e && t) && ((r = this.EDi.get(e)) ? r.has(t) : void 0 !== (r = ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(t)) && r.ObjectType === e)
    }
    GetMarkTypeByMarkId(e)
    {
        var t = this.GetDynamicMark(e);
        return void 0 !== t ? t.MarkType : ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(e)?.ObjectType
    }
    GetSoundBoxDetectMark()
    {
        var e = this.GetMarkByType(16);
        return e && 0 < e.size || (e = this.GetMarkByType(21)) && 0 < e.size ? [(e = e.values().next().value).MarkId, e.MarkType] : void 0
    }
    GetSoundBoxDetectMarkCalc()
    {
        var e = this.GetMarkByType(16);
        t = this.GetMarkByType(21);
        if (e?.size || t?.size)
        {
            const r = ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId;
            n = [];
            if (e?.forEach(e =>
                {
                    e.MapId === r && n.push(e)
                }), t?.forEach(e =>
                {
                    e.MapId === r && n.push(e)
                }), 0 < n.length)
            {
                let i = n[0];
                a = Number.MAX_VALUE;
                const o = ModelManager_1.ModelManager.WorldMapModel.GetPlayerPosition();
                return n.forEach((e, t) =>
                {
                    var r = Vector_1.Vector.Create(e.TrackTarget);
                    r = Vector_1.Vector.Dist(o, r);
                    r < a && (a = r; i = e)
                }), [i.MarkId, i.MarkType]
            }
            return this.GetSoundBoxDetectMark()
        }
    }
    IsConfigMarkIdUnlock(e)
    {
        var t = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        return !!t && !!ModelManager_1.ModelManager.MapModel.IsMarkIdExist(t.ObjectType, e) && (e = this.BDi(t); t = this.bDi(t), e) && t
    }
    BDi(e)
    {
        return 1 === e.FogShow || this.CheckFogUnlocked(e.FogHide)
    }
    bDi(e)
    {
        var t = e.ShowCondition;
        e = e.MarkId;
        return t < 0 ? this.GetMarkExtraShowState(e).ShowFlag !== Protocol_1.Aki.Protocol.U5s.Proto_Hide : 0 === t || this.IsMarkUnlockedByServer(e)
    }
    RemoveMapMark(e, t)
    {
        var r;
        this.EDi && void 0 !== e && void 0 !== t && (r = this.EDi.get(e)) && (this.RemoveTrackMarkId(t); r = r.delete(t); this.TDi?.delete(t), r) && (MapLogger_1.MapLogger.Debug(64, "标记系统->RemoveMapMark", ["markType", e], ["markId", t]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RemoveMapMark, e, t))
    }
    RemoveMapMarkByType(e)
    {
        var t = this.GetMarkByType(e);
        if (void 0 !== t && 0 < t.size)
        {
            var r = new Set;
            for (const a of t.values())
            {
                var i = a.MarkId;
                r.add(i)
            }
            for (const n of r) this.RemoveMapMark(e, n)
        }
    }
    RemoveMapMarksByConfigId(e, t)
    {
        if (this.EDi && void 0 !== e && void 0 !== t)
        {
            t = this.EDi.get(e);
            if (t)
            {
                var r, i;
                a = [];
                for ([r, i] of t) i.MarkType === e && a.push(r);
                for (const n of a) this.RemoveMapMark(e, n)
            }
        }
    }
    RemoveDynamicMapMark(e)
    {
        var t = this.TDi?.get(e);
        t ? this.RemoveMapMark(t?.MarkType, t?.MarkId) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 64, "找不到mark id:", ["markId", e])
    }
    UpdateCustomMarkInfo(e, t)
    {
        var r;
        this.EDi && ((r = this.EDi.get(9)) ? r.get(e).TrackTarget = t : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 64, "找不到markId"))
    }
    ReplaceCustomMarkIcon(e, t)
    {
        var r;
        this.EDi && (r = this.EDi.get(9)) && (r = r.get(e)) && (r.MarkConfigId = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MapReplaceMarkResponse, 9, e, t))
    }
    SpawnDynamicMarkId()
    {
        return --this.MDi
    }
    UnlockTeleports(e; t = !1)
    {
        if (t && this.LDi.clear(), !(e.length <= 0))
        {
            var r = new Array;
            for (const a of e)
            {
                var i = TeleporterById_1.configTeleporterById.GetConfig(a);
                i && r.push(i)
            }
            for (const n of r) n.TeleportEntityConfigId && ControllerHolder_1.ControllerHolder.CreatureController.ChangeLockTagByTeleportPbDataId(n.TeleportEntityConfigId, 1196894179);
            this.LDi.set(n.Id, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UnlockTeleport, n.Id)
        }
    }
    CheckTeleportUnlocked(e)
    {
        var t = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        return 1 === t?.MarkFuncType ? this.GetMarkExtraShowState(e).ShowFlag === Protocol_1.Aki.Protocol.U5s.Proto_ShowNormal : t && 0 !== t.InstanceDungeonId ? this.IsInstanceTeleportUnlock(e) : this.LDi.get(e)
    }
    IsTeleportLocked(e)
    {
        return ModelManager_1.ModelManager.MapModel.GetMarkExtraShowState(e).ShowFlag === Protocol_1.Aki.Protocol.U5s.Proto_ShowDisable || !ModelManager_1.ModelManager.MapModel.CheckTeleportUnlocked(e)
    }
    IsInstanceTeleportUnlock(e)
    {
        var t = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        return !(!t || 0 === t.InstanceDungeonId || !ConfigManager_1.ConfigManager.MapConfig.GetIsInstanceTeleporterExist(e) || void 0 === (t = ConfigManager_1.ConfigManager.MapConfig.GetInstEntityTeleportConfigById(e)) || !(e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t.EntityConfigId)) || -3775711 !== e.Entity?.GetComponent(150)?.StateTagId)
    }
    GetAllUnlockedFogs()
    {
        return this.Nhl
    }
    GetFogIsUnlocked(e)
    {
        return this.Nhl.get(e) ?? !1
    }
    GetAllUnlockedAreas()
    {
        return this.DDi
    }
    AddUnlockedFogs(e)
    {
        this.Nhl.set(e, !0);
        this.Fhl(e);
        ModelManager_1.ModelManager.HonamiStoryModel.CurrentUnlockFogId = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MapOpenFogChange, e)
    }
    FullUpdateUnlockedFogs(e)
    {
        this.Nhl.clear();
        this.DDi.clear();
        for (const t of e) this.Nhl.set(t, !0);
        this.Fhl(t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MapOpenFogFullUpdate; this.Nhl)
    }
    Fhl(e)
    {
        e = ConfigManager_1.ConfigManager.WorldMapConfig.GetMapFogConfig(e);
        e && this.DDi.set(e.AreaId, !0)
    }
    CheckAreasUnlocked(e; t = !0)
    {
        return !(0 !== e || !t) || (this.DDi.get(e) ?? !1)
    }
    CheckFogUnlocked(e, t)
    {
        return 0 === e || (t && !ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(t) ? ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)?.IsFogFullUnlock ?? !1 : this.Nhl.get(e) ?? !1)
    }
    IsMarkFogUnlock(e)
    {
        e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        return void 0 !== e && (1 === e.FogShow || this.CheckFogUnlocked(e?.FogHide, e.RelativeDungeonId))
    }
    SetUnlockMultiMapIds(e)
    {
        this.K4u = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MultiMapUnlockChanged)
    }
    AddUnlockMultiMapIds(e)
    {
        this.K4u = Array.from(new Set([...this.K4u, ...e])), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MultiMapUnlockChanged)
    }
    SetUnlockMapBlockIds(e)
    {
        this.UnlockMapBlockIds = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MiniMapForceUpdate)
    }
    AddUnlockMapBlockIds(e)
    {
        this.UnlockMapBlockIds = Array.from(new Set([...this.UnlockMapBlockIds, ...e])), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MiniMapForceUpdate)
    }
    CheckUnlockMultiMapIds(e)
    {
        return this.K4u.includes(e)
    }
    CheckUnlockMapBlockIds(e, t, r)
    {
        let i = 0;
        var a = [];
        for (const o of this.UnlockMapBlockIds)
        {
            var n = ConfigManager_1.ConfigManager.MapConfig.GetUnlockMapTileConfigById(o);
            void 0 !== n && n.Block === e && n.GravityFlip === t && n.MapConfigId === r && a.push(n)
        }
        return 0 < a.length && (a.sort((e, t) => t.Priority - e.Priority); i = a[0].Id), i
    }
    CheckIsInMultiMapWithAreaId(e)
    {
        let t = 0;
        for (const r of ConfigManager_1.ConfigManager.MapConfig?.GetAllSubMapConfig())
            if (r.Area.includes(e))
            {
                t = r.Id;
                break
            } return t
    }
    AddEntityIdToPendingList(e, t)
    {
        this.ADi.set(e, t)
    }
    RemoveEntityIdToPendingList(e)
    {
        this.ADi.delete(e)
    }
    GetEntityPendingList()
    {
        return this.ADi
    }
    IsInMapPolygon(e)
    {
        if (!this.CurrentInWorld) return !0;
        this.LastSafeLocation.IsNearlyZero() && this.LastSafeLocation.DeepCopy(e);
        var t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.MapConfigId;
        r = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon.Id;
        t = UnopenedAreaController_1.UnopenedAreaController.OnCheckUnopenedArea(e, t, r);
        return t && this.LastSafeLocation.DeepCopy(e), t
    }
    GetLastSafeLocation()
    {
        return this.LastSafeLocation
    }
    IsInUnopenedAreaPullback()
    {
        return !!ModelManager_1.ModelManager.GameModeModel.WorldDone && !ModelManager_1.ModelManager.GameModeModel.IsTeleport && !!ModelManager_1.ModelManager.MapModel.CurrentInWorld && UnopenedAreaController_1.UnopenedAreaController.CheckInPullback()
    }
    SetMarkExtraShowState(e, t, r)
    {
        return this.UDi.set(e,
        {
            Id: e,
            NeedFocus: t,
            ShowFlag: r
        }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemShowStateChange, e), t
    }
    GetMarkExtraShowState(e)
    {
        let t = this.UDi.get(e);
        void 0 === t && (t = {
            Id: e,
            NeedFocus: !1,
            ShowFlag: Protocol_1.Aki.Protocol.U5s.Proto_Hide
        });
        var r = this.GetMarkTypeByMarkId(e);
        return void 0 !== r && this.IsMarkForbidGravityTeleport(e, r) && (t.ShowFlag = Protocol_1.Aki.Protocol.U5s.Proto_ShowDisable), t
    }
    UpdateCompleteMarks(e)
    {
        this.UvC.clear();
        for (const t of e) this.UvC.add(t)
    }
    SetCompleteMarkState(e)
    {
        for (const t of e) this.UvC.add(t)
    }
    IsCompleteMark(e)
    {
        return this.UvC.has(e)
    }
    IsMarkForbidGravityTeleport(e, t)
    {
        var r = this.GetMarkMapConfigId(e, t);
        return 2 === this.GetMarkMapGravity(e, t) && ModelManager_1.ModelManager.WorldMapModel.IsGravityMap(r) && ModelManager_1.ModelManager.OnlineModel.GetIsTeamModel() && this.MapMarkConfigIsCanTeleport(e)
    }
    MapMarkConfigIsCanTeleport(e)
    {
        e = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
        return 5 === e?.ObjectType || 6 === e?.ObjectType || void 0 !== e && 1 === e.EnableQuickTransfer
    }
    MapMarkIsCanTeleport(e)
    {
        return !!this.MapMarkConfigIsCanTeleport(e) && !this.IsTeleportLocked(e)
    }
    GetCurMapBorderConfig(t, r, i, a)
    {
        var e = this.GetCurMapBorderByFilterFunc(e =>
        {
            var t = e.InstanceDungeonId === r && e.GravityFlip === a;
            return 0 !== e.instanceDungeonIdMapType ? t && e.instanceDungeonIdMapType === i : t
        });
        return void 0 !== e ? e : this.GetCurMapBorderByFilterFunc(e => e.MapId === t && e.GravityFlip === a && 0 === e.InstanceDungeonId) ?? ConfigManager_1.ConfigManager.MapConfig.GetMapBorderConfig(MapDefine_1.DEFAULT_MAP_BORDER_ID, t)
    }
    GetCurMapBorderByFilterFunc(e)
    {
        let t = void 0;
        for (const i of ConfigManager_1.ConfigManager.MapConfig.GetMapBorderConfigList())
        {
            var r = i.ConditionId;
            if (e(i))
            {
                let e = !1;
                if (!(e = 0 === r || ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(r.toString(), void 0, !1))) break;
                t = i
            }
        }
        return t
    }
    ForceSetMarkVisible(e, t, r)
    {
        let i = this.SDi.get(e);
        void 0 === i && (i = new Map; this.SDi.set(e, i)), i.set(t, r)
    }
    GetMarkForceVisible(e, t)
    {
        let r = !0;
        e = this.SDi.get(e);
        return r = e && e.has(t) ? e.get(t) ?? !1 : r
    }
    AddOccupationInfo(e)
    {
        var t = ConfigManager_1.ConfigManager.QuestNewConfig.GetNewOccupationConfig(e.qEs);
        if (t && t.OccupationData && !StringUtils_1.StringUtils.IsEmpty(t.OccupationData) && "Empty" !== t.OccupationData)
        {
            t = Json_1.Json.Parse(t.OccupationData);
            if (t)
            {
                t = t.LevelPlayIds;
                for (const r of t) this.yDi.set(r, MathUtils_1.MathUtils.LongToBigInt(e.w5n));
                this.IDi.set(e.qEs, t)
            }
        }
    }
    RemoveOccupationInfo(e)
    {
        if (this.IDi.has(e))
        {
            var t = this.IDi.get(e);
            this.IDi.delete(e);
            for (const r of t) this.yDi.delete(r)
        }
    }
    IsLevelPlayOccupied(e)
    {
        e = this.yDi.get(e);
        return {
            IsOccupied: !!e,
            QuestId: e
        }
    }
    IsMarkUnlockedByServer(e)
    {
        return this.PDi.get(e) ?? !1
    }
    SetMarkServerOpenState(e, t)
    {
        this.PDi.set(e, t)
    }
    GetMarkAreaText(e, t)
    {
        e = ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(e, t)?.AreaId ?? 0;
        return this.GetMarkAreaTextByAreaId(e)
    }
    GetMarkAreaTextByAreaId(e)
    {
        var t = ConfigManager_1.ConfigManager.AreaConfig.GetParentAreaId(e);
        e = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(e);
        r = e ? ConfigManager_1.ConfigManager.AreaConfig.GetAreaLocalName(e.Title) : "";
        t = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t);
        i = t ? ConfigManager_1.ConfigManager.AreaConfig.GetAreaLocalName(t.Title) : "";
        e = e ? ConfigManager_1.ConfigManager.InfluenceConfig.GetCountryTitle(e.CountryId) : "";
        a = t?.Level ?? 0;
        return 0 === t?.Father || a <= 0 ? e + "-" + r : e + `-${i}-` + r
    }
    UpdateBoxSlotInfo(e)
    {
        this.Wcl.set(e.T7n, e)
    }
    RemoveBoxSlotInfo(e)
    {
        for (var [, t] of this.Wcl)
            if (t.b7n === e)
            {
                this.Wcl.delete(t.T7n);
                break
            }
    }
    FullUpdateBoxSlotInfo(e)
    {
        this.Wcl.clear();
        for (const t of e) this.UpdateBoxSlotInfo(t)
    }
    static cYS(e, t, r)
    {
        return e + `_${t}_` + r
    }
    FullUpdateTreasureChestCount(e)
    {
        this.uYS.clear();
        for (const t of e) this.uYS.set(MapModel.cYS(t.s6n, t.CVn, t.KtS), t);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTreasureChestCountChanged, void 0)
    }
    IncrementTreasureChestCount(e, t, r)
    {
        const i = new Set;
        for (const n of t) i.add(MapModel.cYS(Protocol_1.Aki.Protocol.XtS.Proto_Instance, n, e));
        for (const o of r) i.add(MapModel.cYS(Protocol_1.Aki.Protocol.XtS.Suc, o, e));
        for (const s of i)
        {
            var a = this.uYS.get(s);
            a && a.QtS++
        }
        t = this.GetCurTreasureChestCountList().some(e => i.has(MapModel.cYS(e.s6n, e.CVn, e.KtS)));
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTreasureChestCountChanged, t ? e : void 0)
    }
    GetTreasureChestCount(e, t, r)
    {
        return this.uYS.get(MapModel.cYS(e, t, r))
    }
    GetTreasureChestCountList(e, t)
    {
        var r = [];
        for (const a of MapDefine_1.treasureChestStatTypeDisplayOrder)
        {
            var i = this.GetTreasureChestCount(e, t, a);
            i && r.push(i)
        }
        return r
    }
    GetCurTreasureChestCountList()
    {
        const t = this.dYS();
        return t ? this.GetTreasureChestCountList(t.TargetType, t.TargetId).filter(e => t.StatTypes.includes(e.KtS)) : []
    }
    dYS()
    {
        if (ModelManager_1.ModelManager.WorldMapModel.IsPlayerInInstanceDungeon()) return (e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon) && 0 !== e.Id && 0 !== e.TreasureChestStatTypes.length ?
        {
            TargetType: Protocol_1.Aki.Protocol.XtS.Proto_Instance,
            TargetId: e.Id,
            StatTypes: e.TreasureChestStatTypes
        } : void 0;
        var e = ModelManager_1.ModelManager.AreaModel.AreaInfo;
        if (e)
            for (const r of ModelManager_1.ModelManager.AreaModel.GetAllAreaIdInheritable(e))
            {
                var t = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(r)?.TreasureChestStatTypes ?? [];
                if (0 < t.length) return {
                    TargetType: Protocol_1.Aki.Protocol.XtS.Suc,
                    TargetId: r,
                    StatTypes: t
                }
            }
    }
    GetBoxSlotInfoByMarkId(e)
    {
        for (var [, t] of this.Wcl)
            if (t.T7n === e) return t
    }
    UpdateTemporaryTeleportInfo(e)
    {
        this.Qcl.set(e.T7n, e);
        var t = this.GetDynamicMark(e.T7n);
        t && (t.TeleportId = MathUtils_1.MathUtils.LongToNumber(e.R7n), e.Suc) && (t.AreaId = e.Suc)
    }
    RemoveTemporaryTeleportInfo(e)
    {
        for (var [, t] of this.Qcl)
            if (t.T7n === e)
            {
                this.Qcl.delete(t.T7n);
                break
            }
    }
    FullUpdateTemporaryTeleportInfo(e)
    {
        this.Qcl.clear();
        for (const t of e) this.UpdateTemporaryTeleportInfo(t)
    }
    GetDungeonMapConfigId(e)
    {
        var t;
        return 0 === e || void 0 === (t = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e)) ? e : t.MapConfigId
    }
    GetDungeonLocateWorldMapId(e)
    {
        if (0 !== e)
        {
            e = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e);
            if (void 0 !== e)
            {
                if (12 === e.InstSubType)
                {
                    var t = this.GetDungeonEntranceConfig(e);
                    if (t) return t.MapConfigId
                }
                return e.MapConfigId
            }
        }
    }
    GetDungeonLocateWorldMapLocation(e)
    {
        var t;
        return 0 !== e && void 0 !== (e = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e)) && 12 === e.InstSubType && void 0 !== (t = this.GetDungeonEntranceConfig(e)) ? (e = e.EntranceEntities[0].EntranceEntityId, ModelManager_1.ModelManager.WorldMapModel.GetEntityPosition(e, t.MapConfigId)) : void 0
    }
    GetDungeonExitLocation(e)
    {
        if (0 !== e)
        {
            e = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e);
            if (void 0 !== e)
            {
                var t = e.InstSubType;
                if (12 === t) return t = e.ExitEntities[0], ModelManager_1.ModelManager.WorldMapModel.GetEntityPosition(t, e.MapConfigId)
            }
        }
    }
    GetDungeonEntranceConfig(e)
    {
        var t, r;
        if (!(e.EntranceEntities.length < 1)) return t = e.EntranceEntities[0].DungeonId, void 0 === (r = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(t)) && MapLogger_1.MapLogger.ErrorOnce(e.Id, 64, "世界副本查找入口实体失败->入口副本配置为空", ["副本Id", e.Id], ["entranceDungeonId", t]), r;
        MapLogger_1.MapLogger.ErrorOnce(e.Id, 64, "世界副本查找入口实体失败->实体列表为空", ["副本Id", e.Id])
    }
    GetMarkMapConfigId(e, t)
    {
        t = this.GetMark(t, e);
        return void 0 === t ? ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(e)?.MapId ?? MapDefine_1.BIG_WORLD_MAP_ID : t.MapId ?? MapDefine_1.BIG_WORLD_MAP_ID
    }
    GetMarkAreaId(e, t)
    {
        var r;
        t = this.GetMark(t, e);
        return t ? 0 !== (r = t.AreaId ?? 0) ? r : MapModel.GetEntityConfigAreaId(t.MapId ?? 0, t.EntityConfigId ?? 0) ?? 0 : (r = ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(e)) ? MapModel.GetEntityConfigAreaId(r.MapId, r.EntityConfigId) ?? 0 : 0
    }
    ResolveWorldMapMarkAreaId(e, t, r)
    {
        if (0 !== t) return t;
        if (e !== MapDefine_1.BOX_MAP_ID) return 0;
        let i = void 0;
        return r instanceof Vector_1.Vector ? i = r : r instanceof Vector2D_1.Vector2D && (i = Vector_1.Vector.Create(r.X, r.Y, 0)), i && (t = MapUtil_1.MapUtil.GetTilePosition(i), (r = ConfigManager_1.ConfigManager.MapConfig.GetTileConfig(t.X + "_" + t.Y, e, 1))?.MapTilePath) ? r.TileLoadFilterByArea?.[0] ?? 0 : 0
    }
    GetPlayerMarkAreaId(e)
    {
        return ModelManager_1.ModelManager.CreatureModel.GetScenePlayerData(e)?.GetAreaId() ?? ModelManager_1.ModelManager.OnlineModel.GetOtherScenePlayerDataByPlayerId(e)?.Area
    }
    GetWorldMapMarkAreaId(e, t)
    {
        if (11 === t) return this.GetPlayerMarkAreaId(e) ?? 0;
        var r = this.GetMarkAreaId(e, t);
        if (0 !== r) return r;
        r = this.GetMarkMapConfigId(e, t);
        if (r !== MapDefine_1.BOX_MAP_ID) return 0;
        var t = this.GetMark(t, e);
        let i = t?.TrackTarget;
        return t || 0 === (t = ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(e))?.EntityConfigId && t.MarkVector && (e = t.MarkVector; i = Vector_1.Vector.Create(e.X, e.Y, e.Z));
        this.ResolveWorldMapMarkAreaId(r, 0, i)
    }
    static GetEntityConfigAreaId(e, t)
    {
        return ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(e, t)?.AreaId
    }
    GetMarkMapGravity(e, t)
    {
        t = this.GetMark(t, e);
        return void 0 === t ? ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e)?.GravityFlip ?? 1 : t.MapGravity ?? 1
    }
    get CurrentMapConfigId()
    {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon;
        return 0 !== e.ViewMapId ? e.ViewMapId : e.MapConfigId
    }
    GetDungeonWorldMapConfigId(e)
    {
        var t = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e);
        return void 0 !== t && 0 !== t.ViewMapId ? t.ViewMapId : this.GetDungeonLocateWorldMapId(e) ?? t.MapConfigId
    }
    get CurrentWorldMapConfigId()
    {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon;
        return 0 !== e.ViewMapId ? e.ViewMapId : this.GetDungeonLocateWorldMapId(e.Id) ?? e.MapConfigId
    }
    get CurrentInWorld()
    {
        var e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId();
        return ConfigManager_1.ConfigManager.WorldMapConfig.IsDungeonInWorld(e)
    }
    get CurrentPlayerGravity()
    {
        return (Global_1.Global.BaseCharacter?.CharacterActorComponent)?.MoveComp?.IsStandardGravity ? 1 : 2
    }
    get CurrentPlayerGravityDirection()
    {
        return (Global_1.Global.BaseCharacter?.CharacterActorComponent)?.MoveComp?.GravityDirect
    }
    get IsPlayerInStandardGravity()
    {
        return 1 === this.CurrentPlayerGravity
    }
    GetInstanceIdByWorldMapId(e)
    {
        return e !== ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId && ConfigManager_1.ConfigManager.WorldMapConfig.IsMapInWorld(e) ? e : ModelManager_1.ModelManager.CreatureModel.GetInstanceId()
    }
    AddTrackMarkId(e)
    {
        this.Tj1.has(e) || this.Tj1.add(e)
    }
    RemoveTrackMarkId(e)
    {
        this.Tj1.delete(e)
    }
    ClearTrackMarkId()
    {
        this.Tj1.clear()
    }
    IsMarkTracking(e)
    {
        return this.Tj1.has(e) ?? !1
    }
    UpdateMarkHideInfo(e)
    {
        var t = this.GetMarkHideInfoKey(e.w7n, e.A5n);
        StringUtils_1.StringUtils.IsEmpty(e.vm1) ? this.of1.delete(t) : this.of1.set(t, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnMarkItemUpdateMarkHideInfo)
    }
    ClearMarkHideInfo()
    {
        this.of1.clear()
    }
    GetMarkHideInfoKey(e, t)
    {
        return e + "_" + t
    }
    IsMarkHideByServer(e, t)
    {
        e = this.GetMarkHideInfoKey(e, t);
        return void 0 !== this.of1.get(e)
    }
    GetMarkHideReason(e, t)
    {
        e = this.GetMarkHideInfoKey(e, t);
        t = this.of1.get(e);
        if (void 0 !== t?.vm1) return this.ParseHideReason(t?.vm1)
    }
    ParseHideReason(e)
    {
        if ("d" === e.toLowerCase()) return ConfigManager_1.ConfigManager.TextConfig.GetMultiText("Mark_Occupied_Not_Refresh_Text");
        var e = e.split("_");
        t = e[0].toLowerCase();
        e = Number(e[1]);
        if ("q" === t) return r = ModelManager_1.ModelManager.QuestNewModel.GetQuestName(e), ConfigManager_1.ConfigManager.TextConfig.GetMultiText("Mark_Quest_Occupied_Text", r);
        if ("l" === t)
        {
            var r = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(e);
            if (void 0 !== r) return t = ConfigManager_1.ConfigManager.TextConfig.GetMultiText(r.NameKey), ConfigManager_1.ConfigManager.TextConfig.GetMultiText("Mark_Play_Occupied_Text", t)
        }
    }
    InitTeleportMarkQueryCache()
    {
        var e, t, r;
        for (const i of ConfigManager_1.ConfigManager.MapConfig.GetConfigMarkMap().values()) 15 !== i.ObjectType && 5 !== i.ObjectType && 6 !== i.ObjectType && 10 !== i.ObjectType && 19 !== i.ObjectType && 1 !== i.EnableQuickTransfer || (t = Vector_1.Vector.Create(), MapUtil_1.MapUtil.GetConfigPosition(i.EntityConfigId, t, i.RelativeDungeonId); e = {
            MarkId: i.MarkId,
            MarkType: i.ObjectType,
            MapId: i.MapId,
            InstanceDungeonId: i.RelativeDungeonId,
            Gravity: i.GravityFlip,
            MultiMapId: i.MultiMapFloorId,
            ConnectMultiMapIds: i.ConnetMultiMapFloorId,
            WorldPosition: t
        }; t = MapUtil_1.MapUtil.ConvertWorldPositionToIndex(t), (r = this.yW1.get(t)) ? r.add(e) : (r = (new Set).add(e); this.yW1.set(t, r)))
    }
    QueryNearestTeleporter(a, e, t)
    {
        const n = this.GetMark(e, a)?.InstanceDungeonId ?? ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(a)?.RelativeDungeonId ?? 0;
        o = this.GetMark(e, a)?.MapGravity ?? ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(a)?.GravityFlip ?? 0;
        return this.MW1(a, e, t; e =>
        {
            if (a === e.MarkId) return !1;
            if (MapHelper_1.MapHelper.IsRecallContextMismatched(e.MarkId)) return !1;
            var t = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId);
            if (!(n === e.InstanceDungeonId)) return !1;
            var r = ModelManager_1.ModelManager.MapModel.IsTeleportLocked(e.MarkId);
            i = ModelManager_1.ModelManager.MapModel.IsMarkFogUnlock(e.MarkId);
            if (r || !i) return !1;
            if ((10 === e.MarkType || 19 === e.MarkType) && t)
            {
                r = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayInfo(t.RelativeId);
                if (!r || r.IsClose) return !1;
                if (ModelManager_1.ModelManager.MapModel.IsLevelPlayOccupied(r.Id).IsOccupied) return !1
            }
            return !(15 !== e.MarkType && 5 !== e.MarkType && 6 !== e.MarkType && 10 !== e.MarkType && 19 !== e.MarkType || 0 !== o && 0 !== e.Gravity && e.Gravity !== o)
        })
    }
    EW1(e, t)
    {
        var r = this.GetMark(t, e);
        let i = 0;
        if (void 0 === r)
        {
            var a = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e);
            if (void 0 === a) return MapLogger_1.MapLogger.ErrorOnce(e, 64, "查询标记追踪目标->目标的标记配置和数据都为空", ["trackTargetMarkId", e], ["targetMarkType", t]), i;
            i = a.EntityConfigId ?? Vector_1.Vector.Create(a.MarkVector)
        }
        else i = r.TrackTarget;
        return i
    }
    MW1(e, t, i, a)
    {
        var n = this.EW1(e, t);
        if (0 !== n)
        {
            var o;
            s = this.GetMarkMapConfigId(e, t);
            const M = MapUtil_1.MapUtil.GetTrackPositionByTrackTargetConfig(n, s);
            let r = this.SW1.Get(e);
            if (void 0 === r)
            {
                r = [];
                n = CommonParamById_1.configCommonParamById.GetIntConfig("QuickTransferRange") * MapDefine_1.UNIT;
                s = MapUtil_1.MapUtil.GetQueryNearestIndexSet(M, n);
                const h = n * n;
                for (const _ of s) this.yW1.get(_)?.forEach(e =>
                {
                    var t = Vector_1.Vector.DistSquared(e.WorldPosition, M);
                    t <= h && r.push([e, t])
                });
                this.SW1.Put(e, r);
                n = ConfigManager_1.ConfigManager.MapConfig.GetConfigMarkMap().get(e);
                const d = n ? MapModel.T90(n.MultiMapFloorId, n.ConnetMultiMapFloorId) : 0;
                f = 0 !== d;
                s = CommonParamById_1.configCommonParamById.GetIntConfig("SameLayerQuickTransferRange") * MapDefine_1.UNIT;
                const l = s * s;
                r.sort((e, t) =>
                {
                    if (f)
                    {
                        var r = e[1] <= l && MapModel.T90(e[0].MultiMapId, e[0].ConnectMultiMapIds) === d ? 0 : 1;
                        i = t[1] <= l && MapModel.T90(t[0].MultiMapId, t[0].ConnectMultiMapIds) === d ? 0 : 1;
                        if (r != i) return r - i
                    }
                    return e[1] - t[1]
                })
            }
            for ([o] of r)
                if (a?.(o) ?? !0) return Vector_1.Vector.DistSquared(i, M) <= Vector_1.Vector.DistSquared(o.WorldPosition, M) ?
                {
                    TargetMarkId: e,
                    TargetMarkType: t,
                    FailedReason: 1
                } :
                {
                    TargetMarkId: e,
                    TargetMarkType: t,
                    Info: o
                }
        }
        return {
            TargetMarkId: e,
            TargetMarkType: t,
            FailedReason: 0
        }
    }
    static T90(e, t)
    {
        return 0 === e && 0 < t.length ? t[0] : e
    }
    GetEntityIdToMarkType(e)
    {
        return this.rQd?.get(e)
    }
    AddEntityIdToMarkType(e, t)
    {
        this.rQd?.set(e, t)
    }
    RemoveEntityIdToMarkType(e)
    {
        this.rQd?.delete(e)
    }
    UpdateHonamiScanMarkInfo(e, t)
    {
        this.HonamiScanMarkInfo.set(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnHonamiScanMarkInfoUpdate, e)
    }
    GetHonamiScanMarkInfo(e)
    {
        return this.HonamiScanMarkInfo.get(e) ?? Protocol_1.Aki.Protocol.Tom.Proto_MarkDisable
    }
    ClearHonamiScanMarkInfo()
    {
        this.HonamiScanMarkInfo.clear()
    }
    InitExtraUiMarkType(e)
    {
        this.hAg?.set(e, new Set)
    }
    AddExtraUiMarkType(e, t)
    {
        this.hAg?.has(e) || this.InitExtraUiMarkType(e);
        this.hAg?.get(e)?.add(t)
    }
    HasExtraUiMarkType(e)
    {
        return void 0 !== this.hAg?.get(e)
    }
    IsExtraUiMarkType(e, t)
    {
        return this.hAg?.get(e)?.has(t) ?? !1
    }
    ClearExtraUiMarkType(e)
    {
        this.hAg?.delete(e)
    }
    InitExtraUiMarkId(e)
    {
        this.pI0?.set(e, new Set)
    }
    AddExtraUiMarkId(e, t)
    {
        this.pI0?.has(e) || this.InitExtraUiMarkId(e);
        this.pI0?.get(e)?.add(t)
    }
    HasExtraUiMarkId(e)
    {
        return void 0 !== this.pI0?.get(e)
    }
    IsExtraUiMarkId(e, t)
    {
        return this.pI0?.get(e)?.has(t) ?? !1
    }
    ClearExtraUiMarkId(e)
    {
        this.pI0?.delete(e)
    }
    SetExtraUiTileRange(e, t)
    {
        this.J70?.set(e, t)
    }
    ClearExtraUiTileRange(e)
    {
        this.J70?.delete(e)
    }
    HasExtraUiTileRange(e)
    {
        return this.J70?.has(e) ?? !1
    }
    IsInExtraUiTileRange(e, t)
    {
        var r;
        e = this.J70?.get(e);
        return !e || (r = Math.ceil(t.X / MapDefine_1.DETAIL_TILE_REALSIZE); t = Math.ceil(t.Y / MapDefine_1.DETAIL_TILE_REALSIZE), r >= e.MinX && r <= e.MaxX && t >= e.MinY && t <= e.MaxY)
    }
}
exports.MapModel = MapModel;
//# sourceMappingURL=MapModel.js.map
