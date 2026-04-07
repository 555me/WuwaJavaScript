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
        }, this.teC = e => {
            var t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
            t && t.RoleUnlockList.push(...e.gxf)
        }, this.ieC = e => {
            var t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
            if (t)
                for (const o of e.Dzg) {
                    if (o.clu === Protocol_1.Aki.Protocol.eZg.Proto_Resident)
                        for (const r of o.vlu) t.TaskInfoMap.set(r.s5n, r);
                    if (o.clu === Protocol_1.Aki.Protocol.eZg.Proto_Limit)
                        for (const n of o.vlu) t.LimitTaskInfoMap.set(n.s5n, n);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipTaskRefresh);
                    for (const i of t.TaskTabList) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipTaskTabRefresh, i);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.RhythmShipModel.ActivityId)
                }
        }, this.reC = e => {
            for (const t of e.Uzg)(ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelActivityId(t.dPf) ? ModelManager_1.ModelManager.RhythmShipModel.ActivityData?.SubLevelInfoMap : ModelManager_1.ModelManager.RhythmShipModel.MainLineSubLevelInfoMap).set(t.dPf, t)
        }, this.oeC = e => {
            ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelRole = e.wzg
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
        return ModelManager_1.ModelManager.RhythmShipModel.ActivityId = e.s5n, new RhythmShipData_1.RhythmShipData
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
        Net_1.Net.Register(25436, this.teC), Net_1.Net.Register(17408, this.ieC), Net_1.Net.Register(23180, this.reC), Net_1.Net.Register(16403, this.oeC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(25436), Net_1.Net.UnRegister(17408), Net_1.Net.UnRegister(23180), Net_1.Net.UnRegister(16403)
    }
    static RhythmSetRedDotRequest(t, o, r) {
        let e = 0;
        o ? e = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelActivityId(o[0]) : t ? e = ModelManager_1.ModelManager.RhythmShipModel.GetPlanetActivityId(t[0]) : r && (e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData?.Id ?? 0);
        var n = new Protocol_1.Aki.Protocol.Mzg;
        n.w6n = e, n.qKc = {
            $zg: t || [],
            Wzg: o || [],
            Kzg: r || []
        }, Net_1.Net.Call(18258, n, e => {
            e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (t && e.RedDotInfo?.$zg.push(...t), o && e.RedDotInfo?.Wzg.push(...o), r && e.RedDotInfo?.Kzg.push(...r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, t, o, r), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, ModelManager_1.ModelManager.RhythmShipModel.ActivityId))
        })
    }
    static RhythmChangePartnerRoleRequest(t) {
        var e = new Protocol_1.Aki.Protocol.czg;
        e.wzg = t, Net_1.Net.Call(20837, e, e => {
            e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && ((e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (e.CurrentRole = t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnRhythmShipSelectRoleRefresh))
        })
    }
    static RhythmTaskOneKeyRewardRequest(e) {
        var t = new Protocol_1.Aki.Protocol.Izg,
            e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipTaskById(e);
        t.gps = ModelManager_1.ModelManager.RhythmShipModel.GetAllCanGetRewardTaskByType(e.TaskType, e.TaskTab), t.clu = e.TaskType, Net_1.Net.Call(26078, t, e => {})
    }
    static async RhythmRankListRequest() {
        var e, t;
        TimeUtil_1.TimeUtil.GetServerTime() <= this.AmC || (this.AmC = TimeUtil_1.TimeUtil.GetServerTime() + RhythmShipDefine_1.RHYTHMSHIP_RHYTHM_RANK_REQUEST_TIME, (e = new Protocol_1.Aki.Protocol.mzg).w6n = ModelManager_1.ModelManager.RhythmShipModel.ActivityId, (e = await Net_1.Net.CallAsync(25554, e))?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (t = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (t.FriendLevelRatingInfoList = e.mxf, t.SelfLevelRatingInfoList = e.f91?.Fzg))
    }
    static async RhythmRankListSelfDataRequest() {
        var e, t = new Protocol_1.Aki.Protocol.gzg,
            t = (t.w6n = ModelManager_1.ModelManager.RhythmShipModel.ActivityId, await Net_1.Net.CallAsync(22935, t));
        t?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs && (e = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && (e.SelfLevelRatingInfoList = t.f91?.Fzg)
    }
    static RhythmSettleRequest(t, o, r, n, e, i = !1) {
        const a = r.SMs,
            _ = r.cJ_;
        e && (r.SMs = 0, r.cJ_ = Protocol_1.Aki.Protocol.Zzg.Proto_B, r.Nzg = 0);
        e = new Protocol_1.Aki.Protocol.pzg;
        e.dPf = t, e.Pzg = o, e.YBs = r, Net_1.Net.Call(25532, e, e => {
            e?.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs || i || (r.SMs = a, r.cJ_ = _, e = {
                SubLevelId: t,
                Reason: o,
                Payload: r,
                SettlementItemMap: n
            }, UiManager_1.UiManager.OpenView("RhythmShipSettlementView", e))
        })
    }
    static StartRequest(t, o) {
        var e = new Protocol_1.Aki.Protocol.Qzg,
            e = (e.dPf = t, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.Qzg = e, ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipSubLevelById(t).InstId);
        ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, []).then(e => {
            e ? (ModelManager_1.ModelManager.RhythmShipModel.RhythmShipLevelId = o, ModelManager_1.ModelManager.RhythmShipModel.RhythmShipSubLevelId = t, this.StopLoopAudioEvent()) : ModelManager_1.ModelManager.LoadingModel.ClearSpecifiedLoadingConfig()
        })
    }
    static async RhythmMainLineInfoRequest() {
        var e = new Protocol_1.Aki.Protocol.rxC,
            e = await Net_1.Net.CallAsync(20656, e);
        if (e?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs) {
            e = e.nxC;
            if (e)
                for (const t of e.xzg ?? []) ModelManager_1.ModelManager.RhythmShipModel.InitMainLinePlanetInfo(t)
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
        StringUtils_1.StringUtils.IsEmpty(this.LastLoopAudio) ? (this.LastLoopAudio = e, AudioSystem_1.AudioSystem.PostEvent(e)) : e !== this.LastLoopAudio ? (AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio, 0), this.LastLoopAudio = e, AudioSystem_1.AudioSystem.PostEvent(e)) : (this.LastLoopAudio = e, AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio, 2))
    }
    static StopLoopAudioEvent() {
        StringUtils_1.StringUtils.IsEmpty(this.LastLoopAudio) || (AudioSystem_1.AudioSystem.ExecuteAction(this.LastLoopAudio, 0), this.LastLoopAudio = "")
    }
}(exports.RhythmShipController = RhythmShipController).AmC = 0, RhythmShipController.LastLoopAudio = "";
//# sourceMappingURL=RhythmShipController.js.map