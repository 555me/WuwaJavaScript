"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldMapModel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    TrimLru_1 = require("../../../Core/Container/TrimLru"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../Common/LocalStorageDefine"),
    TimeUtil_1 = require("../../Common/TimeUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder"),
    MapUtil_1 = require("../Map/MapUtil"),
    MapLogger_1 = require("../Map/Misc/MapLogger"),
    TowerData_1 = require("../TowerDetailUi/TowerData"),
    WorldMapAxisInteractValidation_1 = require("./WorldMapAxisInteractValidation");
class WorldMapModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.LevelEventDisableFlag = !1, this.CustomMarkSize = 0, this.MapScale = -0, this.MapScaleMin = -0, this.MapScaleMax = -0, this.zNl = !0, this.JNl = !0, this.p_d = 1, this.CurrentFocalMarkType = 0, this.CurrentFocalMarkId = 0, this.WorldMapId = void 0, this.WorldMapCurrentMultiMapId = void 0, this.LastBigSceneMiniMapInfo = void 0, this.IsBattleViewOpen = !1, this.WorldMapAxisInteractValidation = new WorldMapAxisInteractValidation_1.WorldMapAxisInteractValidation, this.NDl = new Map, this.FDl = new Map, this.sGl = 0, this.MapRangeInfo = void 0, this.NavigateMarkShowRangeInfo = void 0, this.EnableInstanceDungeonFilterMark = !1, this.jlc = new TrimLru_1.TrimLru(3e3), this.Ofc = void 0, this.PendingOpenWorldMapQuestId = void 0, this.HideQuickTransferConfirmBox = !1, this.LastWorldMapPointerWorldPosition = void 0, this.N61 = void 0, this.tMd = [], this.WorldExtraUiCount = 0, this.p3o = void 0, this.GEr = Info_1.Info.IsPlayInEditor, this.iMd = (e, t) => {
            var r = e.LeftTime,
                a = t.LeftTime;
            const i = CommonParamById_1.configCommonParamById.GetIntConfig("MapPeriodicActivityTime");
            var o = (e, t, r) => 0 < e && e <= i && t ? 1 : 0 < e && e <= i && !r ? 2 : t ? 3 : r ? 5 : 4,
                e = o(r, e.RedPoint, e.IsFinish),
                o = o(a, t.RedPoint, t.IsFinish);
            return e !== o ? e - o : r - a
        }, this.zSd = () => {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetMapPeriodicActivityConfig(1),
                t = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew;
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate, {
                MarkId: t?.GetCycleConfig()?.MapMark ?? 0,
                MarkType: ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId).ObjectType,
                Focal: !0
            })
        }, this.ZSd = () => {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetMapPeriodicActivityConfig(2);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate, {
                MarkId: e.MarkId,
                MarkType: ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId).ObjectType,
                Focal: !0
            })
        }, this.eMd = () => {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetMapPeriodicActivityConfig(3);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate, {
                MarkId: e.MarkId,
                MarkType: ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId).ObjectType,
                Focal: !0
            })
        }, this.RcC = () => {
            var e = ConfigManager_1.ConfigManager.MapConfig.GetMapPeriodicActivityConfig(4);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapNavigate, {
                MarkId: e.MarkId,
                MarkType: ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(e.MarkId).ObjectType,
                Focal: !0
            })
        }
    }
    get CustomMarksIsShow() {
        return this.zNl
    }
    get CompletedPlayPointMarkIsShow() {
        return this.JNl
    }
    get JoystickClickMultiplier() {
        return this.p_d
    }
    GetDebugMapPath() {
        return this.N61 || (this.N61 = UE.NewArray(UE.Vector2D)), this.N61
    }
    OnInit() {
        return this.CustomMarkSize = ConfigManager_1.ConfigManager.WorldMapConfig.GetCommonValue("custom_mark_size"), this.ResetMapScale(), this.WorldMapAxisInteractValidation.Init(), this.sGl = 1e3 * (CommonParamById_1.configCommonParamById.GetFloatConfig("SoundBoxSfxCoolTime") ?? 0), this.WorldMapId = void 0, this.LastBigSceneMiniMapInfo = void 0, this.JNl = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowFinishedPlayPointMark, !0), this.zNl = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowCustomMark, !0), this.p_d = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.JoystickClickMultiplier, 1), !0
    }
    OnClear() {
        return this.WorldMapAxisInteractValidation.Clear(), this.NDl.clear(), this.FDl.clear(), this.WorldExtraUiCount = 0, MapLogger_1.MapLogger.Clear(), !0
    }
    OnLeaveLevel() {
        return !0
    }
    ResetMapScale() {
        var e = this.WorldMapId ?? 1,
            t = ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e);
        t && (this.MapScaleMax = t.BigMapMaxScale / t.BigMapDefaultScale, this.MapScaleMin = t.BigMapMinScale / t.BigMapDefaultScale, t = (ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e)?.BigMapDefaultScale ?? 0) / 100, 0 === this.MapScale ? this.MapScale = t : this.MapScale = Math.max(this.MapScaleMin, Math.min(this.MapScaleMax, this.MapScale)))
    }
    GetEntityPosition(e, t) {
        var r = t + "_" + e;
        let a = this.jlc.Get(r);
        var i = Vector_1.Vector.Create();
        return a ? i.FromUeVector(a) : (t = ConfigManager_1.ConfigManager.MapConfig.GetEntityConfigByMapIdAndEntityId(t, e)?.Transform[0], a = t ? Vector_1.Vector.Create(t.X, t.Y, t.Z) : Vector_1.Vector.Create(0, 0, 0), this.jlc.Put(r, a), i.FromUeVector(a)), i
    }
    GetEntityAreaId(e, t) {
        return ModelManager_1.ModelManager.CreatureModel.GetEntityData(e, t)?.AreaId ?? 0
    }
    UpdateAreaExploreInfo(e) {
        if (e) {
            var t = new Array;
            for (const r of e.HVn) t.push({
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
    GetAreaExploreInfo() {
        return this.p3o
    }
    RecordPlaySoundMarkSfx(e) {
        var t = Time_1.Time.ServerStopTimeStamp;
        this.NDl.set(e, t)
    }
    SetPlaySoundMarkSfxForbidden(e, t) {
        this.FDl.set(e, t)
    }
    IsSoundMarkSfxCoolingDown(e) {
        var e = this.NDl.get(e) ?? 0,
            t = this.sGl;
        return Time_1.Time.ServerStopTimeStamp - e <= t
    }
    IsSoundMarkSfxForbidden(e) {
        return this.FDl.get(e) ?? !1
    }
    SetCompletedPlayPointMarkShow(e) {
        return this.JNl !== e && (this.JNl = e, LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowFinishedPlayPointMark, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ToggleShowCompletedPlayMark, e), !0)
    }
    SetCustomMarksShow(e) {
        return this.zNl !== e && (this.zNl = e, LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.IsShowCustomMark, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ToggleShowCustomMark, e), !0)
    }
    SetJoystickClickMultiplier(e) {
        this.p_d = Math.max(0, Math.min(CommonParamById_1.configCommonParamById.GetFloatConfig("MapJoystickClickMaxMultiplier"), e)), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.JoystickClickMultiplier, this.p_d)
    }
    GetPlayerPosition() {
        var e;
        return ModelManager_1.ModelManager.MapModel.CurrentInWorld ? (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(3)) ? Vector_1.Vector.Create(e.ActorLocationProxy) : Vector_1.Vector.Create() : MapUtil_1.MapUtil.GetLastBigScenePlayerPosition()
    }
    IsPlayerInInstanceDungeon() {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType,
            t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType;
        return !(e === Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance && 13 === t)
    }
    IsPlayerInWorldInstanceDungeon() {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType,
            t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType;
        return e === Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance && 12 === t
    }
    IsPlayerInBigWorldInstanceDungeon() {
        return ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType === Protocol_1.Aki.Protocol.i4s.Proto_BigWorldInstance
    }
    IsPlayerInStoryInstanceDungeon() {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstType,
            t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType,
            t = 1 === t || 2 === t || 0 === t;
        return e === Protocol_1.Aki.Protocol.i4s.Proto_NormalInstance && t
    }
    IsPlayerInActivityInstanceDungeon() {
        return !this.IsPlayerInBigWorldInstanceDungeon() && !this.IsPlayerInStoryInstanceDungeon()
    }
    InstIsType(e, t, r) {
        e = ConfigManager_1.ConfigManager.WorldMapConfig.GetDungeonConfig(e);
        return e?.InstType === t && e?.InstSubType === r
    }
    CheckGamePlayIsTracked(e) {
        var t, r;
        return !(!this.NavigateMarkShowRangeInfo || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("World", 69, "检查玩法是否需要追踪", ["playInfo-playId", e.Id], ["NavigateMarkShowRangeInfo", this.NavigateMarkShowRangeInfo]), this.NavigateMarkShowRangeInfo.GamePlayId !== e.Id) || UiManager_1.UiManager.IsViewOpen("WorldMapView") || this.NavigateMarkShowRangeInfo.IsDiscover || (e = this.NavigateMarkShowRangeInfo.MarkId, t = this.NavigateMarkShowRangeInfo.MarkType, r = this.NavigateMarkShowRangeInfo.ExploreTypeName, r = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(r, r), this.NavigateMarkShowRangeInfo.IsDiscover = !0, ModelManager_1.ModelManager.MapModel.CreateTempMapMark(e), ControllerHolder_1.ControllerHolder.MapController.RequestTrackMapMark({
            MarkType: t,
            MarkId: e,
            Track: !0
        }), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("PlayPointFind_Text", r), 0))
    }
    get CurrentWorldMapConfigId() {
        return this.WorldMapId ?? ModelManager_1.ModelManager.MapModel.CurrentMapConfigId
    }
    get CurrentWorldMapInstanceId() {
        return void 0 === this.WorldMapId || this.WorldMapId === ModelManager_1.ModelManager.MapModel.CurrentMapConfigId ? ModelManager_1.ModelManager.CreatureModel.GetInstanceId() : this.WorldMapId
    }
    GetCurrentLocateWorldMapInstanceId(e) {
        return void 0 === this.WorldMapId ? ModelManager_1.ModelManager.CreatureModel.GetInstanceId() : this.WorldMapId === ModelManager_1.ModelManager.MapModel.CurrentWorldMapConfigId ? e && (e = ModelManager_1.ModelManager.MapModel.GetDungeonEntranceConfig(ModelManager_1.ModelManager.GameModeModel.InstanceDungeon)) ? e.Id : ModelManager_1.ModelManager.CreatureModel.GetInstanceId() : this.WorldMapId
    }
    SearchMarkMapConfigId(e) {
        return ConfigManager_1.ConfigManager.MapConfig.SearchMarkConfig(e)?.MapId ?? ModelManager_1.ModelManager.WorldMapModel.CurrentWorldMapConfigId
    }
    get WorldMapGravity() {
        return this.Ofc ?? ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity
    }
    set WorldMapSelectGravity(e) {
        this.Ofc = e
    }
    get WorldMapSelectGravity() {
        return this.Ofc
    }
    SetWorldMapSelectedGravity(e, t) {
        return this.WorldMapSelectGravity = this.GetFinalWorldMapGravity(e, t), this.WorldMapSelectGravity
    }
    GetFinalWorldMapGravity(e, t) {
        return this.IsGravityMap(e) ? void 0 !== t && 0 !== t ? t : ModelManager_1.ModelManager.MapModel.CurrentPlayerGravity : 1
    }
    IsGravityMap(e) {
        return ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e, !1)?.IsGravityMap ?? !1
    }
    IsNeedCustomizedThumbnail(e) {
        return ConfigManager_1.ConfigManager.WorldMapConfig.GetAkiMapConfig(e, !1)?.IsNeedCustomizedThumbnail ?? !1
    }
    set EnableDebug(e) {
        this.GEr = e
    }
    get EnableDebug() {
        return !Info_1.Info.IsBuildShipping && this.GEr
    }
    get ActivityListData() {
        return this.tMd
    }
    UpdateActivityListItemData(e = !0) {
        var t = [],
            r = this.rMd(),
            r = (r && t.push(r), this.oMd()),
            r = (r && t.push(r), this.nMd()),
            r = (r && t.push(r), this.TcC());
        if (r && t.push(r), e) t.sort(this.iMd);
        else {
            const a = new Map;
            this.tMd.forEach((e, t) => {
                a.set(e.Id, t)
            }), t.sort((e, t) => {
                return (a.get(e.Id) ?? Number.MAX_SAFE_INTEGER) - (a.get(t.Id) ?? Number.MAX_SAFE_INTEGER)
            })
        }
        this.tMd.length = 0, this.tMd.push(...t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.WorldMapActivityListDataUpdate)
    }
    rMd() {
        const t = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew;
        var e, r;
        if (t && t.IsUnLock()) return e = t.Score ?? 0, r = t.GetCycleConfig()?.MaxScore ?? 0, {
            Id: 1,
            LeftTimeText: t.GetCycleCountDownData().CountDownText ?? "",
            LeftTime: t.GetCycleRemainTime() ?? 0,
            CurrentNum: e,
            TotalNum: r,
            IsFinish: t.IsScoreRewardAllReceive(),
            RedPoint: t.HasNewCycle(),
            OnClickCb: this.zSd,
            OnLeftTimeRefreshCb: e => {
                e.LeftTime = t.GetCycleRemainTime() ?? 0, e.LeftTimeText = t.GetCycleCountDownData().CountDownText ?? ""
            }
        }
    }
    oMd() {
        if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10055) && !(ModelManager_1.ModelManager.TowerModel.CurrentSeason < 0)) {
            const n = ModelManager_1.ModelManager.TowerModel;
            var e = MathUtils_1.MathUtils.LongToNumber(n.TowerEndTime) - TimeUtil_1.TimeUtil.GetServerTime(),
                t = n.GetSeasonCountDownData(),
                r = n.GetDifficultyMaxStars(TowerData_1.VARIATION_RISK_DIFFICULTY),
                a = n.GetDifficultyAllStars(TowerData_1.VARIATION_RISK_DIFFICULTY),
                i = n.GetDifficultyRewardProgress(TowerData_1.VARIATION_RISK_DIFFICULTY),
                o = ModelManager_1.ModelManager.TowerModel.GetLoopTowerIsClickSeason();
            return {
                Id: 2,
                LeftTime: 0 < e ? e : 0,
                LeftTimeText: t.CountDownText ?? "",
                CurrentNum: r,
                TotalNum: a,
                IsFinish: 1 === i,
                RedPoint: o < n.CurrentSeason,
                OnClickCb: this.ZSd,
                OnLeftTimeRefreshCb: e => {
                    var t = MathUtils_1.MathUtils.LongToNumber(n.TowerEndTime) - TimeUtil_1.TimeUtil.GetServerTime();
                    e.LeftTime = 0 < t ? t : 0, e.LeftTimeText = n.GetSeasonCountDownData().CountDownText ?? ""
                }
            }
        }
    }
    nMd() {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityShipTowerController?.Data;
        if (e && e.IsUnLock()) {
            const a = ModelManager_1.ModelManager.ShipTowerModel;
            var [t, r] = a.GetEndlessRewardProgressNumData();
            return {
                Id: 3,
                LeftTimeText: a.GetSeasonCountDownData().CountDownText ?? "",
                LeftTime: a.GetRemainTime(),
                CurrentNum: t,
                TotalNum: r,
                IsFinish: t === r && 0 !== t,
                RedPoint: e.HasNewCycle(),
                OnClickCb: this.eMd,
                OnLeftTimeRefreshCb: e => {
                    e.LeftTime = a.GetRemainTime(), e.LeftTimeText = a.GetSeasonCountDownData().CountDownText ?? ""
                }
            }
        }
    }
    TcC() {
        const t = ModelManager_1.ModelManager.WheelTowerModel.ActivityData;
        if (t && t.IsUnLock() && t.IsInCycle()) return {
            Id: 4,
            LeftTimeText: t.GetCycleCountDownData().CountDownText ?? "",
            LeftTime: t.GetCycleRemainTime(),
            CurrentNum: t.GetCurrentRewardProgress(),
            TotalNum: t.GetTotalRewardProgress(),
            IsFinish: t.GetExDataFinishShowState(),
            RedPoint: t.GetExDataRedPointShowState(),
            OnClickCb: this.RcC,
            OnLeftTimeRefreshCb: e => {
                e.LeftTime = t.GetCycleRemainTime(), e.LeftTimeText = t.GetCycleCountDownData().CountDownText ?? ""
            }
        }
    }
    GetIsMarkFocal(e, t) {
        return this.CurrentFocalMarkType === t && this.CurrentFocalMarkId === e
    }
}
exports.WorldMapModel = WorldMapModel;
//# sourceMappingURL=WorldMapModel.js.map