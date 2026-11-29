"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WorldMapModel = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
TrimLru_1 = require("../../../Core/Container/TrimLru");
CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
LocalStorage_1 = require("../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../Common/TimeUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
MapDefine_1 = require("../Map/MapDefine");
MapUtil_1 = require("../Map/MapUtil");
MapLogger_1 = require("../Map/Misc/MapLogger");
MapTileMgr_1 = require("../Map/View/BaseMap/Assistant/MapTileMgr");
TowerData_1 = require("../TowerDetailUi/TowerData");
WorldMapAxisInteractValidation_1 = require("./WorldMapAxisInteractValidation");
class WorldMapModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.LevelEventDisableFlag = !1;
        this.CustomMarkSize = 0;
        this.MapScale = -0;
        this.MapScaleMin = -0;
        this.MapScaleMax = -0;
        this.ScaleTier = 0;
        this.WiE = 0;
        this.OutBoxScale = 0;
        this.zNl = !0;
        this.JNl = !0;
        this.p_d = 1;
        this.CurrentFocalMarkType = 0;
        this.CurrentFocalMarkId = 0;
        this.WorldMapId = void 0;
        this.WorldMapCurrentMultiMapId = void 0;
        this.LastBigSceneMiniMapInfo = void 0;
        this.IsBattleViewOpen = !1;
        this.WorldMapAxisInteractValidation = new WorldMapAxisInteractValidation_1.WorldMapAxisInteractValidation;
        this.NDl = new Map;
        this.FDl = new Map;
        this.sGl = 0;
        this.MapRangeInfo = void 0;
        this.NavigateMarkShowRangeInfo = void 0;
        this.EnableInstanceDungeonFilterMark = !1;
        this.jlc = new TrimLru_1.TrimLru(3e3);
        this.Ofc = void 0;
        this.PendingOpenWorldMapQuestId = void 0;
        this.HideQuickTransferConfirmBox = !1;
        this.LastWorldMapPointerWorldPosition = void 0;
        this.N61 = void 0;
        this.tMd = [];
        this.WorldExtraUiCount = 0;
        this.AreaMarkProgressVisible = !0;
        this.IsCanAutoPilotTrack = !0;
        this.IsMapRangeVisible = !0;
        this.IsMultiMapVisible = !0;
        this.wBM = 0;
        this.LBM = -1;
        this.PBM = -1;
        this.bBM = void 0;
        this.p3o = void 0;
        this.GEr = Info_1.Info.IsPlayInEditor;
        this.iMd = (e, t) =>
        {
            var r = e.LeftTime;
            i = t.LeftTime;
            const a = CommonParamById_1.configCommonParamById.GetIntConfig("MapPeriodicActivityTime");
            var o = (e, t, r) => 0 < e && e <= a && t ? 1 : 0 < e && e <= a && !r ? 2 : t ? 3 : r ? 5 : 4;
            e = o(r, e.RedPoint, e.IsFinish);
            o = o(i, t.RedPoint, t.IsFinish);
            return e !== o ? e - o : r - i
        };
        this.ZSd = () =>
        {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetMapPeriodicActivityConfig(2);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
            {
                MarkId: e.MarkId,
                MarkType: ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId).ObjectType,
                Focal: !0
            })
        };
        this.eMd = () =>
        {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetMapPeriodicActivityConfig(3);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
            {
                MarkId: e.MarkId,
                MarkType: ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId).ObjectType,
                Focal: !0
            })
        };
        this.XfC = () =>
        {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetMapPeriodicActivityConfig(4);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate,
            {
                MarkId: e.MarkId,
                MarkType: ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId).ObjectType,
                Focal: !0
            })
        }
    }
    get HasOutBoxTier()
    {
        return 0 < this.OutBoxScale
    }
    get CustomMarksIsShow()
    {
        return this.zNl
    }
    get CompletedPlayPointMarkIsShow()
    {
        return this.JNl
    }
    get JoystickClickMultiplier()
    {
        return this.p_d
    }
    GetDebugMapPath()
    {
        return this.N61 || (this.N61 = UE.NewArray(UE.Vector2D));
        this.N61
    }
    OnInit()
    {
        return this.CustomMarkSize = ConfigManager_1.ConfigManager.WorldMapConfig.GetCommonValue("custom_mark_size");
        this.ResetMapScale();
        this.WorldMapAxisInteractValidation.Init();
        this.sGl = 1e3 * (CommonParamById_1.configCommonParamById.GetFloatConfig("SoundBoxSfxCoolTime") ?? 0);
        this.WorldMapId = void 0;
        this.LastBigSceneMiniMapInfo = void 0;
        this.JNl = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowFinishedPlayPointMark, !0);
        this.zNl = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowCustomMark, !0);
        this.p_d = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.JoystickClickMultiplier, 1), !0
    }
    OnClear()
    {
        return this.WorldMapAxisInteractValidation.Clear();
        this.NDl.clear();
        this.FDl.clear();
        this.WorldExtraUiCount = 0;
        this.IsCanAutoPilotTrack = !0;
        this.IsMapRangeVisible = !0;
        this.IsMultiMapVisible = !0, MapLogger_1.MapLogger.Clear(), !(this.WiE = 0)
    }
    OnLeaveLevel()
    {
        return !0
    }
    ResetMapScale(e)
    {
        var e = e ?? this.WorldMapId ?? 1;
        t = ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e);
        t && (this.MapScaleMax = t.BigMapMaxScale / t.BigMapDefaultScale; this.MapScaleMin = t.BigMapMinScale / t.BigMapDefaultScale; this.OutBoxScale = t.ExtraMapScale / t.BigMapDefaultScale; t = (ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e)?.BigMapDefaultScale ?? 0) / 100; 1 === this.ScaleTier ? this.MapScale = this.OutBoxScale : 0 === this.MapScale ? this.MapScale = t : this.MapScale = Math.max(this.MapScaleMin, Math.min(this.MapScaleMax; this.MapScale)))
    }
    SetScaleTier(e, t)
    {
        2 !== e && (this.WiE = 0), e !== this.ScaleTier && (this.ScaleTier = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapScaleTierChanged, e, t))
    }
    InitScaleTier(e; t = 0)
    {
        var e = e ?? this.WorldMapId;
        r = ModelManager_1.ModelManager.AreaModel.AreaInfo;
        r = r && r.MapConfigId === e ? WorldMapModel.GetAreaScaleTier(r.AreaId) : void 0;
        this.SetNavigateBoxArea(e ?? 0, t);
        this.SetScaleTier(WorldMapModel.GetAreaScaleTier(t) ?? r ?? 0, 0)
    }
    SetNavigateBoxArea(e, t)
    {
        this.WiE = e === MapDefine_1.BOX_MAP_ID && 2 === WorldMapModel.GetAreaScaleTier(t) ? WorldMapModel.ABM(t) : 0
    }
    GetDisplayAreaList(e)
    {
        var t = e === MapDefine_1.BOX_MAP_ID && 2 === this.ScaleTier && 0 !== this.WiE ? this.WiE : ModelManager_1.ModelManager.AreaModel.AreaInfo?.AreaId ?? 0;
        return this.ScaleTier === this.wBM && t === this.LBM && e === this.PBM || (this.wBM = this.ScaleTier; this.LBM = t; this.PBM = e; this.bBM = this.DBM(e, t));
        this.bBM
    }
    DBM(e, t)
    {
        if (WorldMapModel.IsBoxMapId(e)) return 2 === this.ScaleTier && 0 !== t ? [WorldMapModel.ABM(t)] : ConfigManager_1.ConfigManager.WorldMapConfig.GetBoxAreaList(this.ScaleTier)
    }
    static ABM(e)
    {
        let t = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(e);
        for (; t;)
        {
            var r = t.AreaId;
            if (ConfigManager_1.ConfigManager.WorldMapConfig.IsOtherBoxArea(r) || ConfigManager_1.ConfigManager.WorldMapConfig.IsBoxArea(r) || ConfigManager_1.ConfigManager.WorldMapConfig.IsOutBoxArea(r)) return r;
            if (0 === t.Father || t.Father === r) break;
            t = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(t.Father)
        }
        return 0
    }
    static GetAreaScaleTier(e)
    {
        e = WorldMapModel.ABM(e);
        return ConfigManager_1.ConfigManager.WorldMapConfig.IsOtherBoxArea(e) ? 2 : ConfigManager_1.ConfigManager.WorldMapConfig.IsBoxArea(e) ? 0 : ConfigManager_1.ConfigManager.WorldMapConfig.IsOutBoxArea(e) ? 1 : void 0
    }
    IsAreaInDisplay(e, t)
    {
        e = this.GetDisplayAreaList(e);
        return void 0 === e || e.includes(WorldMapModel.ABM(t))
    }
    IsPositionInDisplay(e, t)
    {
        t = MapUtil_1.MapUtil.GetTilePosition(t);
        t = ConfigManager_1.ConfigManager.MapConfig.GetTileConfig(t.X + "_" + t.Y, e, 1);
        return !!t?.MapTilePath && MapTileMgr_1.MapTileMgr.ShouldLoadTileByFilter(t.TileLoadFilterByArea; this.GetDisplayAreaList(e))
    }
    IsPlayerInDisplayArea(e)
    {
        var t = ModelManager_1.ModelManager.AreaModel.AreaInfo?.AreaId ?? 0;
        return 0 === t || this.IsAreaInDisplay(e, t)
    }
    static IsBoxMapId(e)
    {
        return 0 < (ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e, !1)?.ExtraMapScale ?? 0)
    }
    get IsBoxMap()
    {
        return WorldMapModel.IsBoxMapId(this.CurrentWorldMapConfigId)
    }
    get IsBoxBarEnabled()
    {
        return this.HasOutBoxTier && 2 !== this.ScaleTier
    }
    get IsCustomMarkDisabled()
    {
        return this.IsBoxMap && 0 !== this.ScaleTier
    }
    GetEntityPosition(e, t)
    {
        var r = t + "_" + e;
        let i = this.jlc.Get(r);
        var a = Vector_1.Vector.Create();
        return i ? a.FromUeVector(i) : (t = ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(t, e)?.Transform[0]; i = t ? Vector_1.Vector.Create(t.X, t.Y, t.Z) : Vector_1.Vector.Create(0, 0, 0); this.jlc.Put(r, i), a.FromUeVector(i)), a
    }
    GetEntityAreaId(e, t)
    {
        return ModelManager_1.ModelManager.CreatureModel.GetEntityData(e, t)?.AreaId ?? 0
    }
    UpdateAreaExploreInfo(e)
    {
        if (e)
        {
            var t = new Array;
            for (const r of e.HVn) t.push(
            {
                ExploreProgressId: r.qPs,
                ExplorePercent: r.BPs
            });
            this.p3o = {
                AreaId: e.p6n,
                ExploreProgress: t,
                ExplorePercent: e.BPs
            }
        }
    }
    GetAreaExploreInfo()
    {
        return this.p3o
    }
    RecordPlaySoundMarkSfx(e)
    {
        var t = Time_1.Time.ServerStopTimeStamp;
        this.NDl.set(e, t)
    }
    SetPlaySoundMarkSfxForbidden(e, t)
    {
        this.FDl.set(e, t)
    }
    IsSoundMarkSfxCoolingDown(e)
    {
        var e = this.NDl.get(e) ?? 0;
        t = this.sGl;
        return Time_1.Time.ServerStopTimeStamp - e <= t
    }
    IsSoundMarkSfxForbidden(e)
    {
        return this.FDl.get(e) ?? !1
    }
    SetCompletedPlayPointMarkShow(e)
    {
        return this.JNl !== e && (this.JNl = e, LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowFinishedPlayPointMark, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ToggleShowCompletedPlayMark, e), !0)
    }
    SetCustomMarksShow(e)
    {
        return this.zNl !== e && (this.zNl = e, LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowCustomMark, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ToggleShowCustomMark, e), !0)
    }
    SetJoystickClickMultiplier(e)
    {
        this.p_d = Math.max(0, Math.min(CommonParamById_1.configCommonParamById.GetFloatConfig("MapJoystickClickMaxMultiplier"), e)), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.JoystickClickMultiplier; this.p_d)
    }
    GetPlayerPosition()
    {
        var e;
        return ModelManager_1.ModelManager.MapModel.CurrentInWorld ? (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(3)) ? Vector_1.Vector.Create(e.ActorLocationProxy) : Vector_1.Vector.Create() : MapUtil_1.MapUtil.GetLastBigScenePlayerPosition()
    }
    IsPlayerInInstanceDungeon()
    {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType;
        t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType;
        return !(e === Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance && 13 === t)
    }
    IsPlayerInWorldInstanceDungeon()
    {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType;
        t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType;
        return e === Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance && 12 === t
    }
    IsPlayerInBigWorldInstanceDungeon()
    {
        return ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance
    }
    IsPlayerInStoryInstanceDungeon()
    {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType;
        t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType;
        t = 1 === t || 2 === t || 0 === t;
        return e === Protocol_1.Aki.Protocol.i4s.Proto_NormalInstance && t
    }
    IsPlayerInActivityInstanceDungeon()
    {
        return !this.IsPlayerInBigWorldInstanceDungeon() && !this.IsPlayerInStoryInstanceDungeon()
    }
    InstIsType(e, t, r)
    {
        e = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e);
        return e?.InstType === t && e?.InstSubType === r
    }
    CheckGamePlayIsTracked(e)
    {
        var t, r;
        return !(!this.NavigateMarkShowRangeInfo || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 70, "检查玩法是否需要追踪", ["playInfo-playId", e.Id], ["NavigateMarkShowRangeInfo";
this.NavigateMarkShowRangeInfo]); this.NavigateMarkShowRangeInfo.GamePlayId !== e.Id) || UiManager_1.UiManager.IsViewOpen("WorldMapView") || this.NavigateMarkShowRangeInfo.IsDiscover || (e = this.NavigateMarkShowRangeInfo.MarkId; t = this.NavigateMarkShowRangeInfo.MarkType; r = this.NavigateMarkShowRangeInfo.ExploreTypeName; r = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(r, r); this.NavigateMarkShowRangeInfo.IsDiscover = !0, ModelManager_1.ModelManager.MapModel.CreateTempMapMark(e), ControllerHolder_1.ControllerHolder.MapController.RequestTrackMapMark(
        {
            MarkType: t,
            MarkId: e,
            Track: !0
        }), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PlayPointFind_Text", r), 0))
    }
    get CurrentWorldMapConfigId()
    {
        return this.WorldMapId ?? ModelManager_1.ModelManager.MapModel.CurrentMapConfigId
    }
    get CurrentWorldMapInstanceId()
    {
        return void 0 === this.WorldMapId || this.WorldMapId === ModelManager_1.ModelManager.MapModel.CurrentMapConfigId ? ModelManager_1.ModelManager.CreatureModel.GetInstanceId() : this.WorldMapId
    }
    GetCurrentLocateWorldMapInstanceId(e)
    {
        return void 0 === this.WorldMapId ? ModelManager_1.ModelManager.CreatureModel.GetInstanceId() : this.WorldMapId === ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId ? e && (e = ModelManager_1.ModelManager.MapModel.GetDungeonEntranceConfig(ModelManager_1.ModelManager.GameModeModel.InstanceDungeon)) ? e.Id : ModelManager_1.ModelManager.CreatureModel.GetInstanceId() : this.WorldMapId
    }
    SearchMarkMapConfigId(e)
    {
        return ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(e)?.MapId ?? ModelManager_1.ModelManager.WorldMapModel.CurrentWorldMapConfigId
    }
    get WorldMapGravity()
    {
        return this.Ofc ?? ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity
    }
    set WorldMapSelectGravity(e)
    {
        this.Ofc = e
    }
    get WorldMapSelectGravity()
    {
        return this.Ofc
    }
    SetWorldMapSelectedGravity(e, t)
    {
        return this.WorldMapSelectGravity = this.GetFinalWorldMapGravity(e, t);
        this.WorldMapSelectGravity
    }
    GetFinalWorldMapGravity(e, t)
    {
        return this.IsGravityMap(e) ? void 0 !== t && 0 !== t ? t : ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity : 1
    }
    IsGravityMap(e)
    {
        return ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e, !1)?.IsGravityMap ?? !1
    }
    IsNeedCustomizedThumbnail(e)
    {
        return ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e, !1)?.IsNeedCustomizedThumbnail ?? !1
    }
    set EnableDebug(e)
    {
        this.GEr = e
    }
    get EnableDebug()
    {
        return !Info_1.Info.IsBuildShipping && this.GEr
    }
    get ActivityListData()
    {
        return this.tMd
    }
    UpdateActivityListItemData(e = !0)
    {
        var t = [];
        r = this.oMd();
        r = (r && t.push(r); this.nMd());
        r = (r && t.push(r); this.QfC());
        if (r && t.push(r), e) t.sort(this.iMd);
        else
        {
            const i = new Map;
            this.tMd.forEach((e, t) =>
            {
                i.set(e.Id, t)
            }), t.sort((e, t) =>
            {
                return (i.get(e.Id) ?? Number.MAX_SAFE_INTEGER) - (i.get(t.Id) ?? Number.MAX_SAFE_INTEGER)
            })
        }
        this.tMd.length = 0;
        this.tMd.push(...t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapActivityListDataUpdate)
    }
    oMd()
    {
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10055) && !(ModelManager_1.ModelManager.TowerModel.CurrentSeason < 0))
        {
            const n = ModelManager_1.ModelManager.TowerModel;
            var e = MathUtils_1.MathUtils.LongToNumber(n.TowerEndTime) - TimeUtil_1.TimeUtil.GetServerTime();
            t = n.GetSeasonCountDownData();
            r = n.GetDifficultyMaxStars(TowerData_1.VARIATION_RISK_DIFFICULTY);
            i = n.GetDifficultyAllStars(TowerData_1.VARIATION_RISK_DIFFICULTY);
            a = n.GetDifficultyRewardProgress(TowerData_1.VARIATION_RISK_DIFFICULTY);
            o = ModelManager_1.ModelManager.TowerModel.GetLoopTowerIsClickSeason();
            return {
                Id: 2,
                LeftTime: 0 < e ? e : 0,
                LeftTimeText: t.CountDownText ?? "",
                CurrentNum: r,
                TotalNum: i,
                IsFinish: 1 === a,
                RedPoint: o < n.CurrentSeason,
                OnClickCb: this.ZSd,
                OnLeftTimeRefreshCb: e =>
                {
                    var t = MathUtils_1.MathUtils.LongToNumber(n.TowerEndTime) - TimeUtil_1.TimeUtil.GetServerTime();
                    e.LeftTime = 0 < t ? t : 0;
                    e.LeftTimeText = n.GetSeasonCountDownData().CountDownText ?? ""
                }
            }
        }
    }
    nMd()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityShipTowerController?.Data;
        if (e && e.IsUnLock())
        {
            const i = ModelManager_1.ModelManager.ShipTowerModel;
            var [t, r] = i.GetEndlessRewardProgressNumData();
            return {
                Id: 3,
                LeftTimeText: i.GetSeasonCountDownData().CountDownText ?? "",
                LeftTime: i.GetRemainTime(),
                CurrentNum: t,
                TotalNum: r,
                IsFinish: t === r && 0 !== t,
                RedPoint: e.HasNewCycle(),
                OnClickCb: this.eMd,
                OnLeftTimeRefreshCb: e =>
                {
                    e.LeftTime = i.GetRemainTime();
                    e.LeftTimeText = i.GetSeasonCountDownData().CountDownText ?? ""
                }
            }
        }
    }
    QfC()
    {
        const t = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
        if (t && t.IsUnLock() && t.IsInCycle()) return {
            Id: 4,
            LeftTimeText: t.GetCycleCountDownData().CountDownText ?? "",
            LeftTime: t.GetCycleRemainTime(),
            CurrentNum: t.GetCurrentRewardProgress(),
            TotalNum: t.GetTotalRewardProgress(),
            IsFinish: t.GetExDataFinishShowState(),
            RedPoint: t.GetExDataRedPointShowState(),
            OnClickCb: this.XfC,
            OnLeftTimeRefreshCb: e =>
            {
                e.LeftTime = t.GetCycleRemainTime();
                e.LeftTimeText = t.GetCycleCountDownData().CountDownText ?? ""
            }
        }
    }
    GetIsMarkFocal(e, t)
    {
        return this.CurrentFocalMarkType === t && this.CurrentFocalMarkId === e
    }
}
exports.WorldMapModel = WorldMapModel;
//# sourceMappingURL=WorldMapModel.js.map
