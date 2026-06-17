"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipController = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    RhythmShipData_1 = require("./RhythmShipData"),
    RhythmShipDefine_1 = require("./RhythmShipDefine"),
    RhythmShipSubView_1 = require("./View/RhythmShipSubView");
class RhythmShipController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.nye = () => {
                ModelManager_1.ModelManager.RhythmShipModel.InitLocalCalibrationValue()
            }, this.utC = e => {
                var t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
                t && t.RoleUnlockList.push(...e.gxf)
            }, this.ctC = e => {
                var t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
                if (t)
                    for (const o of e.VZg) {
                        if (o.clu === Protocol_1.Aki.Protocol._eC.Proto_Resident)
                            for (const r of o.vlu) t.TaskInfoMap.set(r.s5n, r);
                        if (o.clu === Protocol_1.Aki.Protocol._eC.zx0)
                            for (const n of o.vlu) t.LimitTaskInfoMap.set(n.s5n, n);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipTaskRefresh);
                        for (const i of t.TaskTabList) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .OnRhythmShipTaskTabRefresh, i);
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                            ModelManager_1.ModelManager.RhythmShipModel.ActivityId)
                    }
            }, this.dtC = e => {
                for (const t of e.HZg)(ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelActivityId(t
                        .dPf) ? ModelManager_1.ModelManager.RhythmShipModel.ActivityData?.SubLevelInfoMap :
                        ModelManager_1.ModelManager.RhythmShipModel.MainLineSubLevelInfoMap)
                    .set(t.dPf, t)
            }, this.mtC = e => {
                ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelRole = e.GZg
            }
        }
        OnOpenView(e) {}
        OnGetActivityResource(e) {
            return "UiItem_RhythmShipActivityMain"
        }
        OnCreateSubPageComponent(e) {
            return new RhythmShipSubView_1.RhythmShipSubView
        }
        OnCreateActivityData(e) {
            return ModelManager_1.ModelManager.RhythmShipModel.ActivityId = e.s5n, new RhythmShipData_1
                .RhythmShipData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye)
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(19047, this.utC), Net_1.Net.Register(22623, this.ctC), Net_1.Net.Register(19741, this
                .dtC), Net_1.Net.Register(21012, this.mtC)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(19047), Net_1.Net.UnRegister(22623), Net_1.Net.UnRegister(19741), Net_1.Net
                .UnRegister(21012)
        }
        static RhythmSetRedDotRequest(t, o, r) {
            let e = 0;
            o ? e = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelActivityId(o[0]) : t ? e = ModelManager_1
                .ModelManager.RhythmShipModel.GetPlanetActivityId(t[0]) : r && (e = ModelManager_1.ModelManager
                    .RhythmShipModel.ActivityData?.Id ?? 0);
            var n = new Protocol_1.Aki.Protocol.DZg;
            n.w6n = e, n.qKc = {
                teC: t || [],
                ieC: o || [],
                reC: r || []
            }, Net_1.Net.Call(17283, n, e => {
                e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e = ModelManager_1.ModelManager
                    .RhythmShipModel.ActivityData) && (t && e.RedDotInfo?.teC.push(...t), o && e
                    .RedDotInfo?.ieC.push(...o), r && e.RedDotInfo?.reC.push(...r), EventSystem_1
                    .EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, t, o, r),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                        ModelManager_1.ModelManager.RhythmShipModel.ActivityId))
            })
        }
        static RhythmChangePartnerRoleRequest(t) {
            var e = new Protocol_1.Aki.Protocol.MZg;
            e.GZg = t, Net_1.Net.Call(25824, e, e => {
                e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && ((e = ModelManager_1.ModelManager
                        .RhythmShipModel.ActivityData) && (e.CurrentRole = t), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh))
            })
        }
        static RhythmTaskOneKeyRewardRequest(e) {
            var t = new Protocol_1.Aki.Protocol.xZg,
                e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskById(e);
            t.gps = ModelManager_1.ModelManager.RhythmShipModel.GetAllCanGetRewardTaskByType(e.TaskType, e.TaskTab),
                t.clu = e.TaskType, Net_1.Net.Call(17373, t, e => {})
        }
        static async RhythmRankListRequest() {
            var e, t;
            TimeUtil_1.TimeUtil.GetServerTime() <= this.r0C || (this.r0C = TimeUtil_1.TimeUtil.GetServerTime() +
                RhythmShipDefine_1.RHYTHMSHIP_RHYTHM_RANK_REQUEST_TIME, (e = new Protocol_1.Aki.Protocol.IZg)
                .w6n = ModelManager_1.ModelManager.RhythmShipModel.ActivityId, (e = await Net_1.Net.CallAsync(
                    21023, e))
                ?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (t = ModelManager_1.ModelManager.RhythmShipModel
                    .ActivityData) && (t.FriendLevelRatingInfoList = e.mxf, t.SelfLevelRatingInfoList = e.f91
                    ?.YZg))
        }
        static async RhythmRankListSelfDataRequest() {
            var e, t = new Protocol_1.Aki.Protocol.RZg,
                t = (t.w6n = ModelManager_1.ModelManager.RhythmShipModel.ActivityId, await Net_1.Net.CallAsync(
                    22053, t));
            t?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e = ModelManager_1.ModelManager.RhythmShipModel
                .ActivityData) && (e.SelfLevelRatingInfoList = t.f91?.YZg)
        }
        static RhythmSettleRequest(t, o, r, n, e, i = !1) {
            const a = r.SMs,
                _ = r.cJ_;
            e && (r.SMs = 0, r.cJ_ = Protocol_1.Aki.Protocol.leC.Proto_B, r.JZg = 0);
            e = new Protocol_1.Aki.Protocol.LZg;
            e.dPf = t, e.FZg = o, e.YBs = r, Net_1.Net.Call(27891, e, e => {
                e?.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs || i || (r.SMs = a, r.cJ_ = _, e = {
                    SubLevelId: t,
                    Reason: o,
                    Payload: r,
                    SettlementItemMap: n
                }, UiManager_1.UiManager.OpenView("RhythmShipSettlementView", e))
            })
        }
        static StartRequest(t, o) {
            var e = new Protocol_1.Aki.Protocol.oeC,
                e = (e.dPf = t, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.oeC = e,
                    ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(t)
                    .InstId);
            ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, [])
                .then(e => {
                    e ? (ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelId = o, ModelManager_1
                            .ModelManager.RhythmShipModel.RhythmShipSubLevelId = t, this.StopLoopAudioEvent()) :
                        ModelManager_1.ModelManager.LoadingModel.ClearSpecifiedLoadingConfig()
                })
        }
        static async RhythmMainLineInfoRequest() {
            var e = new Protocol_1.Aki.Protocol.aqC,
                e = await Net_1.Net.CallAsync(28983, e);
            if (e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
                e = e.lqC;
                if (e)
                    for (const t of e.jZg ?? []) ModelManager_1.ModelManager.RhythmShipModel.InitMainLinePlanetInfo(
                        t)
            }
        }
        async OnOpenSubView(e, t) {
            const o = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
            if (!o) return Promise.resolve(!1);
            if ("RhythmShipChoseLevelView" !== e) return Promise.resolve(!1);
            {
                const o = {
                    OpenShowType: 1
                };
                return !!await UiManager_1.UiManager.OpenViewAsync("RhythmShipChoseLevelView", o)
            }
        }
        static PlayLoopAudioEvent(e) {
            StringUtils_1.StringUtils.IsEmpty(this.LastLoopAudio) ? (this.LastLoopAudio = e, AudioSystem_1
                .AudioSystem.PostEvent(e)) : e !== this.LastLoopAudio ? (AudioSystem_1.AudioSystem
                .ExecuteAction(this.LastLoopAudio, 0), this.LastLoopAudio = e, AudioSystem_1.AudioSystem
                .PostEvent(e)) : (this.LastLoopAudio = e, AudioSystem_1.AudioSystem.ExecuteAction(this
                .LastLoopAudio, 2))
        }
        static StopLoopAudioEvent() {
            StringUtils_1.StringUtils.IsEmpty(this.LastLoopAudio) || (AudioSystem_1.AudioSystem.ExecuteAction(this
                .LastLoopAudio, 0), this.LastLoopAudio = "")
        }
    }(exports.RhythmShipController = RhythmShipController)
    .r0C = 0, RhythmShipController.LastLoopAudio = "";
//# sourceMappingURL=RhythmShipController.js.map
