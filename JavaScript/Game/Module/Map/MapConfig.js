"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MapConfig = void 0;
const Log_1 = require("../../../Core/Common/Log");
MapMark_1 = require("../../../Core/Define/Config/MapMark");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
AreaByLevel_1 = require("../../../Core/Define/ConfigQuery/AreaByLevel");
BlockSwitchById_1 = require("../../../Core/Define/ConfigQuery/BlockSwitchById");
CustomMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/CustomMarkByMarkId");
DynamicMapMarkAll_1 = require("../../../Core/Define/ConfigQuery/DynamicMapMarkAll");
DynamicMapMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/DynamicMapMarkByMarkId");
EnrichmentAreaConfigByEnrichmentId_1 = require("../../../Core/Define/ConfigQuery/EnrichmentAreaConfigByEnrichmentId");
EnrichmentAreaConfigByItemId_1 = require("../../../Core/Define/ConfigQuery/EnrichmentAreaConfigByItemId");
FogBlockAll_1 = require("../../../Core/Define/ConfigQuery/FogBlockAll");
FogBlockByBlockAndMapId_1 = require("../../../Core/Define/ConfigQuery/FogBlockByBlockAndMapId");
FogTextureConfigAll_1 = require("../../../Core/Define/ConfigQuery/FogTextureConfigAll");
FogTextureConfigByMapId_1 = require("../../../Core/Define/ConfigQuery/FogTextureConfigByMapId");
InstEntityTeleporterAll_1 = require("../../../Core/Define/ConfigQuery/InstEntityTeleporterAll");
InstEntityTeleporterById_1 = require("../../../Core/Define/ConfigQuery/InstEntityTeleporterById");
LevelEntityConfigByMapIdAndEntityId_1 = require("../../../Core/Define/ConfigQuery/LevelEntityConfigByMapIdAndEntityId");
MapBorderAll_1 = require("../../../Core/Define/ConfigQuery/MapBorderAll");
MapFogByAreaId_1 = require("../../../Core/Define/ConfigQuery/MapFogByAreaId");
MapMarkAll_1 = require("../../../Core/Define/ConfigQuery/MapMarkAll");
MapMarkByEntityConfigId_1 = require("../../../Core/Define/ConfigQuery/MapMarkByEntityConfigId");
MapMarkByInstanceDungeonId_1 = require("../../../Core/Define/ConfigQuery/MapMarkByInstanceDungeonId");
MapMarkByMapId_1 = require("../../../Core/Define/ConfigQuery/MapMarkByMapId");
MapMarkByRelativeId_1 = require("../../../Core/Define/ConfigQuery/MapMarkByRelativeId");
MapMarkRelativeSubTypeAll_1 = require("../../../Core/Define/ConfigQuery/MapMarkRelativeSubTypeAll");
MapMarkRelativeSubTypeByFunctionId_1 = require("../../../Core/Define/ConfigQuery/MapMarkRelativeSubTypeByFunctionId");
MapMarkRelativeSubTypeById_1 = require("../../../Core/Define/ConfigQuery/MapMarkRelativeSubTypeById");
MapPeriodicActivityAll_1 = require("../../../Core/Define/ConfigQuery/MapPeriodicActivityAll");
MapPeriodicActivityById_1 = require("../../../Core/Define/ConfigQuery/MapPeriodicActivityById");
MapRoadWaysByMapId_1 = require("../../../Core/Define/ConfigQuery/MapRoadWaysByMapId");
MonsterDetectionAll_1 = require("../../../Core/Define/ConfigQuery/MonsterDetectionAll");
MultiMapAll_1 = require("../../../Core/Define/ConfigQuery/MultiMapAll");
MultiMapAreaConfigAll_1 = require("../../../Core/Define/ConfigQuery/MultiMapAreaConfigAll");
MultiTextLang_1 = require("../../../Core/Define/ConfigQuery/MultiTextLang");
SoundBoxMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/SoundBoxMarkByMarkId");
TaskMarkAll_1 = require("../../../Core/Define/ConfigQuery/TaskMarkAll");
TaskMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/TaskMarkByMarkId");
TeleporterById_1 = require("../../../Core/Define/ConfigQuery/TeleporterById");
TemporaryTeleportMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/TemporaryTeleportMarkByMarkId");
TreasureBoxDetectorMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/TreasureBoxDetectorMarkByMarkId");
TreasureBoxMarkByMarkId_1 = require("../../../Core/Define/ConfigQuery/TreasureBoxMarkByMarkId");
UiResourceById_1 = require("../../../Core/Define/ConfigQuery/UiResourceById");
ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../Manager/ConfigManager");
ModelManager_1 = require("../../Manager/ModelManager");
MapDefine_1 = require("./MapDefine");
class MapConfig extends ConfigBase_1.ConfigBase
    {
        constructor()
        {
            super(...arguments);
            this.Yt1 = new Map;
            this.pDi = void 0;
            this.vDi = void 0;
            this.aVa = void 0;
            this.vSl = void 0;
            this.MSl = void 0;
            this.rO_ = void 0;
            this.vYa = void 0;
            this.MYa = void 0;
            this.dfc = [];
            this.mlh = new Map;
            this.Qy1 = new Map;
            this.o41 = new Map;
            this.n41 = [];
            this.o_y = new Map;
            this.n_y = new Map;
            this.fIC = new Set
        }
        OnInit()
        {
            this.pDi = new Map;
            this.vDi = new Map;
            var e = MapMarkRelativeSubTypeAll_1.configMapMarkRelativeSubTypeAll.GetConfigList();
            if (e)
                for (const r of e) this.pDi.set(r.FunctionId, !0);
            e = FogBlockAll_1.configFogBlockAll.GetConfigList();
            if (e)
                for (const i of e) this.vDi.set(i.Block + "_" + i.MapId, !0);
            e = TaskMarkAll_1.configTaskMarkAll.GetConfigList();
            if (e)
            {
                this.aVa = new Map;
                for (const t of e) this.aVa.set(t.QuestId, t)
            }
            e = MonsterDetectionAll_1.configMonsterDetectionAll.GetConfigList();
            if (e)
            {
                this.rO_ = new Map;
                for (const a of e) this.rO_.set(a.MarkId, a)
            }
            e = MapMarkAll_1.configMapMarkAll.GetConfigList();
            if (e)
            {
                this.vSl = new Map;
                for (const n of e) this.vSl.set(n.MarkId, n)
            }
            e = DynamicMapMarkAll_1.configDynamicMapMarkAll.GetConfigList();
            if (e)
            {
                this.MSl = new Map;
                for (const o of e) this.MSl.set(o.MarkId, o)
            }
            return this.SYa();
            this.zt1();
            this.Ky1();
            this.s41();
            this.CIC(), !0
        }
        OnClear()
        {
            return this.pDi?.clear();
            this.vDi?.clear();
            this.aVa?.clear();
            this.vSl?.clear();
            this.MSl?.clear();
            this.WorldMapNavigateAreaMap?.clear();
            this.WorldMapNavigateCountryMap?.clear();
            this.rO_?.clear();
            this.mlh.clear();
            this.Yt1?.clear();
            this.pDi = void 0;
            this.vDi = void 0;
            this.Qy1.clear();
            this.o41.clear();
            this.n41.length = 0;
            this.o_y.clear();
            this.n_y.clear();
            this.fIC.clear(), !0
        }
        SYa()
        {
            this.vYa = new Map;
            this.MYa = new Map;
            var e = AreaByLevel_1.configAreaByLevel.GetConfigList(2) ?? [];
            this.yYa(e)
        }
        zt1()
        {
            var e = this.GetAllTileConfig();
            if (e)
                for (const i of e)
                {
                    var r = this.Jt1(i.Block, i.MapId, i.GravityFlip);
                    this.Yt1.set(r, i)
                }
        }
        Ky1()
        {
            var e = this.GetMapBorderConfigList();
            if (e)
                for (const i of e)
                {
                    var r = this.Xy1(i.BorderId, i.MapId);
                    this.Qy1.set(r, i)
                }
        }
        s41()
        {
            var e = MultiMapAll_1.configMultiMapAll.GetConfigList();
            if (e)
                for (const i of e)
                {
                    this.o41.set(i.Id, i);
                    this.n41.push(i);
                    var r = new Set;
                    for (const t of i.Area) this.o_y.has(t) || this.o_y.set(t, i.Id), r.add(t);
                    this.n_y.set(i.Id, r)
                }
        }
        CIC()
        {
            for (const e of InstEntityTeleporterAll_1.configInstEntityTeleporterAll.GetConfigList() ?? []) this.fIC.add(e.Id)
        }
        yYa(e)
        {
            e.forEach(e =>
            {
                var r = {
                    AreaId: e.AreaId,
                    StateId: e.StateId,
                    CountryId: e.CountryId,
                    MarkId: e.DeliveryMarkId,
                    MarkType: e.DeliveryMarkType,
                    SortIndex: e.SortIndex,
                    MapConfigId: e.MapConfigId
                };
                this.vYa.set(e.AreaId, r);
                let i = this.MYa.get(e.CountryId);
                void 0 === i && (i = {
                    StateMap: void 0,
                    AreaNavigateList: []
                }; this.MYa.set(e.CountryId, i); e = {
                    CountryId: e.CountryId,
                    NavigateCountry: i
                }; this.dfc.push(e); this.dfc.sort((e, r) =>
                {
                    return (ConfigManager_1.ConfigManager.InfluenceConfig.GetCountryConfig(e.CountryId)?.SortIndex ?? 0) - (ConfigManager_1.ConfigManager.InfluenceConfig.GetCountryConfig(r.CountryId)?.SortIndex ?? 0)
                }));
                e = r.StateId;
                0 !== e && (void 0 === i.StateMap && (i.StateMap = new Map), i.StateMap.has(e) || i.StateMap.set(e,
                {
                    StateId: e,
                    SortIndex: ConfigManager_1.ConfigManager.ExploreProgressConfig.GetStateConfigByStateId(e).SortIndex,
                    AreaNavigateList: []
                }), i.StateMap.get(e).AreaNavigateList.push(r)), i.AreaNavigateList.push(r)
            });
            const r = (e, r) =>
            {
                var i = e.SortIndex ?? 0;
                t = r.SortIndex ?? 0;
                return i !== t ? i - t : e.AreaId - r.AreaId
            };
            this.MYa.forEach(e =>
            {
                e.AreaNavigateList.sort(r), e.StateMap?.forEach(e =>
                {
                    e.AreaNavigateList.sort(r)
                })
            })
        }
        get WorldMapNavigateAreaMap()
        {
            return this.vYa
        }
        get WorldMapNavigateCountryMap()
        {
            return this.MYa
        }
        get WorldMapNavigateCountryList()
        {
            return this.dfc
        }
        GetFullNavigateBundle()
        {
            var e = new MapDefine_1.WorldMapNavigateBundle;
            return e.CountryList = this.dfc;
            e.CountryMap = this.MYa;
            e.AreaMap = this.vYa, e
        }
        BuildRecallFilteredNavigateBundle(e)
        {
            const r = new Set;
            for (const f of e)
            {
                var i = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetInstanceMapConfigId(f);
                void 0 !== i && r.add(i)
            }
            var t = new MapDefine_1.WorldMapNavigateBundle;
            for (const y of this.dfc)
            {
                var a = y.NavigateCountry;
                n = a.AreaNavigateList.filter(e => r.has(e.MapConfigId));
                if (0 !== n.length)
                {
                    var o = {
                        AreaNavigateList: n,
                        StateMap: void 0
                    };
                    if (a.StateMap)
                        for (var [M, u] of a.StateMap)
                        {
                            var s = u.AreaNavigateList.filter(e => r.has(e.MapConfigId));
                            0 !== s.length && (o.StateMap ??= new Map, o.StateMap.set(M,
                            {
                                StateId: u.StateId,
                                SortIndex: u.SortIndex,
                                AreaNavigateList: s
                            }))
                        }
                    t.CountryList.push(
                    {
                        CountryId: y.CountryId,
                        NavigateCountry: o
                    }), t.CountryMap.set(y.CountryId, o);
                    for (const p of n) t.AreaMap.set(p.AreaId, p)
                }
            }
            return t
        }
        GetTaskMarkConfig(e)
        {
            return TaskMarkByMarkId_1.configTaskMarkByMarkId.GetConfig(e)
        }
        GetTaskMarkConfigByQuestId(e)
        {
            return this.aVa?.get(e)
        }
        GetMonsterDetectionConfig(e)
        {
            return this.rO_?.get(e)
        }
        GetConfigMarks(e)
        {
            var r = MapMarkByMapId_1.configMapMarkByMapId.GetConfigList(e);
            return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 64, "找不到MapMark表", ["mapId", e]), r
        }
        GetConfigMark(e)
        {
            return this.vSl.get(e)
        }
        GetConfigMarkMap()
        {
            return this.vSl
        }
        GetDynamicConfigMark(e)
        {
            var r = DynamicMapMarkByMarkId_1.configDynamicMapMarkByMarkId.GetConfig(e);
            return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 64, "找不到DynamicMapMark表", ["markId", e]), r
        }
        SearchMarkConfig(e)
        {
            return this.vSl.has(e) ? this.vSl.get(e) : this.MSl.has(e) ? this.MSl.get(e) : void 0
        }
        SearchMapConfigByType(e, r)
        {
            var i = this.vSl.get(e);
            return i && i.ObjectType === r || (i = this.MSl.get(e)) && i.ObjectType === r ? i : void 0
        }
        SearchMarkInstanceDungeonId(e, r)
        {
            if (9 !== r) return (e = this.SearchMapConfigByType(e, r)) instanceof MapMark_1.MapMark ? e.RelativeDungeonId : e?.InstanceDungeonId
        }
        GetTeleportConfigById(e)
            {
                var r = TeleporterById_1.configTeleporterById.GetConfig(e);
                return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 19, "找不到Teleporter表的配置;
                        Id = ",["
                        teleportId ",e]),r}GetInstEntityTeleportConfigById(e){var r=InstEntityTeleporterById_1.configInstEntityTeleporterById.GetConfig(e);
                        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 87, "找不到InstEntityTeleporter表的配置;
                            EntityId = ",["
                            InstEntityTeleportId ",e]),r}GetIsInstanceTeleporterExist(e){return this.fIC.has(e)}GetTemporaryTeleportMarkConfigById(e){var r=TemporaryTeleportMarkByMarkId_1.configTemporaryTeleportMarkByMarkId.GetConfig(e);
                            return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 50, "找不到TemporaryTeleportMark表的配置;
                                Id = ",["
                                markId ",e]),r}Jt1(e,r,i){return e+`_${r}_`+i}GetTileConfig(e,r,i){e=this.Jt1(e,r,i);
                                return this.Yt1.get(e)
                            }
                            GetAllTileConfig()
                            {
                                return FogTextureConfigAll_1.configFogTextureConfigAll.GetConfigList()
                            }
                            GetAllTileConfigByMapId(e)
                            {
                                return FogTextureConfigByMapId_1.configFogTextureConfigByMapId.GetConfigList(e)
                            }
                            GetUnlockMapTileConfigById(e)
                            {
                                return BlockSwitchById_1.configBlockSwitchById.GetConfig(e)
                            }
                            GetSubMapConfigByGroupId(e)
                            {
                                var r = [];
                                for (const i of this.n41) i.GroupId === e && r.push(i);
                                return r
                            }
                            GetSubMapConfigById(e)
                            {
                                return this.o41.get(e)
                            }
                            GetAllSubMapConfig()
                            {
                                return this.n41
                            }
                            GetSubMapConfigByAreaId(e)
                            {
                                e = this.o_y.get(e);
                                if (void 0 !== e) return this.o41.get(e)
                            }
                            IsAreaInSubMap(e, r)
                            {
                                return this.n_y.get(e)?.has(r) ?? !1
                            }
                            GetCustomMarkConfig(e)
                            {
                                var r = CustomMarkByMarkId_1.configCustomMarkByMarkId.GetConfig(e);
                                return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 19, "找不到CustomMark表的配置", ["MarkId", e]), r
                            }
                            GetFogBlockConfig(e, r)
                            {
                                if (this.vDi.has(e + "_" + r)) return FogBlockByBlockAndMapId_1.configFogBlockByBlockAndMapId.GetConfig(e, r)
                            }
                            GetLocalText(e)
                            {
                                return MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e) ?? ""
                            }
                            GetEntityConfigByMapIdAndEntityId(e, r)
                            {
                                if (0 !== r)
                                {
                                    var i = (e = ModelManager_1.ModelManager.RecallQuestModel.IsInRecallInstance() ? ModelManager_1.ModelManager.RecallQuestModel.GetMapId(e) : e) + "-" + r;
                                    if (!this.mlh.has(i)) return void 0 === (e = LevelEntityConfigByMapIdAndEntityId_1.configLevelEntityConfigByMapIdAndEntityId.GetConfig(e, r)) && this.mlh.set(i, !0), e
                                }
                            }
                            Xy1(e, r)
                            {
                                return e + "_" + r
                            }
                            GetMapBorderConfig(e, r)
                            {
                                e = this.Xy1(e, r);
                                return this.Qy1.get(e)
                            }
                            GetMapBorderConfigList()
                            {
                                return MapBorderAll_1.configMapBorderAll.GetConfigList()
                            }
                            GetMapDissolveTime()
                            {
                                return CommonParamById_1.configCommonParamById.GetIntConfig("MapDissolveTime")
                            }
                            GetSoundBoxMarkConfig(e)
                            {
                                var r = SoundBoxMarkByMarkId_1.configSoundBoxMarkByMarkId.GetConfig(e);
                                return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 50, "找不到SoundBoxMark表的配置", ["MarkId", e]), r
                            }
                            GetTreasureBoxMarkConfig(e)
                            {
                                var r = TreasureBoxMarkByMarkId_1.configTreasureBoxMarkByMarkId.GetConfig(e);
                                return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 50, "找不到TreasureBoxMark表的配置", ["MarkId", e]), r
                            }
                            GetTreasureBoxDetectorMarkConfig(e)
                            {
                                var r = TreasureBoxDetectorMarkByMarkId_1.configTreasureBoxDetectorMarkByMarkId.GetConfig(e);
                                return r || Log_1.Log.CheckError() && Log_1.Log.Error("Map", 50, "找不到TreasureBoxDetectorMark表的配置", ["MarkId", e]), r
                            }
                            GetMapMarkFuncTypeConfigByFuncId(e)
                            {
                                if (this.pDi.has(e)) return MapMarkRelativeSubTypeByFunctionId_1.configMapMarkRelativeSubTypeByFunctionId.GetConfig(e)
                            }
                            GetMapMarkFuncTypeConfigById(e)
                            {
                                return MapMarkRelativeSubTypeById_1.configMapMarkRelativeSubTypeById.GetConfig(e)
                            }
                            GetUiResourcePathById(e)
                            {
                                var r;
                                return StringUtils_1.StringUtils.IsEmpty(e) ? "" : (r = UiResourceById_1.configUiResourceById.GetConfig(e)) ? r.Path : (Log_1.Log.CheckError() && Log_1.Log.Error("Map", 64, "找不到UiResource表的配置", ["key", e]), "")
                            }
                            GetMultiMapAreaConfigList()
                            {
                                return MultiMapAreaConfigAll_1.configMultiMapAreaConfigAll.GetConfigList()
                            }
                            GetEnrichmentAreaConfigByItemId(e)
                            {
                                return EnrichmentAreaConfigByItemId_1.configEnrichmentAreaConfigByItemId.GetConfigList(e)
                            }
                            GetEnrichmentAreaConfigByEnrichmentId(e)
                            {
                                e = EnrichmentAreaConfigByEnrichmentId_1.configEnrichmentAreaConfigByEnrichmentId.GetConfigList(e);
                                if (e) return e[0]
                            }
                            GetMapMarkByRelativeId(e, r)
                            {
                                return MapMarkByRelativeId_1.configMapMarkByRelativeId.GetConfig(e, r)
                            }
                            GetMapMarkByEntityConfigId(e)
                            {
                                return MapMarkByEntityConfigId_1.configMapMarkByEntityConfigId.GetConfig(e)
                            }
                            GetMapMarkListByInstanceDungeonId(e)
                            {
                                return MapMarkByInstanceDungeonId_1.configMapMarkByInstanceDungeonId.GetConfigList(e)
                            }
                            GetMapPeriodicActivityConfig(e)
                            {
                                return MapPeriodicActivityById_1.configMapPeriodicActivityById.GetConfig(e)
                            }
                            GetMapPeriodicActivityListConfigs()
                            {
                                return MapPeriodicActivityAll_1.configMapPeriodicActivityAll.GetConfigList()
                            }
                            GetMapRoadWaysByMapId(e)
                            {
                                return MapRoadWaysByMapId_1.configMapRoadWaysByMapId.GetConfigList(e)
                            }
                            GetMapFogByAreaId(e)
                            {
                                return MapFogByAreaId_1.configMapFogByAreaId.GetConfigList(e)
                            }
                        }(exports.MapConfig = MapConfig).EnableAsyncMiniMap = !1;
                        //# sourceMappingURL=MapConfig.js.map
