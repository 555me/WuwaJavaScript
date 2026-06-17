"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdamSmasherController = void 0;
const Log_1 = require("../../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ItemRewardController_1 = require("../../../../ItemReward/ItemRewardController"),
    ItemRewardDefine_1 = require("../../../../ItemReward/ItemRewardDefine"),
    RewardItemData_1 = require("../../../../ItemReward/RewardData/RewardItemData"),
    ActivityRoleTrialController_1 = require("../../RoleTrial/ActivityRoleTrialController"),
    CyberPunkController_1 = require("../CyberPunkController"),
    LOG_TAG = "[AdamSmasher]",
    ADAM_SMASHER_ACTIVITY_UID = 0,
    SECONDS_PER_MINUTE = 60;
class AdamSmasherController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return this.OnRegisterNetEvent(), this.OnAddEvents(), !0
    }
    static OnClear() {
        return this.OnUnRegisterNetEvent(), this.OnRemoveEvents(), this.Q9p(), !0
    }
    static Q9p() {
        this.X9p.length = 0
    }
    static OnRegisterNetEvent() {
        Net_1.Net.Register(28270, this.Y9p)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(28270)
    }
    static OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    static async OpenAdamSmasherSelectView() {
        return await UiManager_1.UiManager.OpenViewAsync("AdamSmasherSelectView"), !0
    }
    static IsStageUnlocked(e) {
        var t = this.z9p();
        return 0 !== t.length && (t[0].Id === e || this.IsStageCleared(e - 1))
    }
    static IsStageCleared(e) {
        e = this.m_0()
            ?.GetAdamSmasherData(e);
        return void 0 !== e && 0 < e.Qxs
    }
    static async RequestStartChallenge(e, t) {
        if (e <= 0) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 99, LOG_TAG + " 未选择关卡"), !1;
        if (0 === t.length) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Activity", 99, LOG_TAG + " 编队为空"), !
            1;
        var r = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetStageConfig(e);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 99, LOG_TAG + " 关卡配置不存在 stageId=" +
            e), !1;
        this.X9p = [...t], Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 99,
                `${LOG_TAG} 提交编队 stageId=${e} roles=[${t.join(",")}]`), ModelManager_1.ModelManager
            .InstanceDungeonModel.ClearInstanceEnterContentText();
        t = new Protocol_1.Aki.Protocol.d8p;
        return t.c8p = e, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.d8p = t,
            this.EnterAdamSmasherDungeon(r.InstId)
    }
    static async ReChallenge(e) {
        return ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
    }
    static GetSelectedRoleIdList() {
        return this.X9p
    }
    static async EnterAdamSmasherDungeon(e) {
        return ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, this.X9p,
            0, 0)
    }
    static GetStageDetailInfo(e) {
        var t = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetStageConfig(e);
        if (t) return e = this.m_0()
            ?.GetAdamSmasherData(e), {
                RecommendLevel: t.Level,
                BuffDesc: t.BuffDesc ?? "",
                BestScore: 0,
                BestTime: e?.Qxs ?? 0,
                HasFirstClearReward: 0 < (t.RewardId ?? 0),
                FirstClearRewardClaimed: void 0 !== e
            }
    }
    static GetSelectedStageRewardPreview(e) {
        var t = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetFirstRewardPreview(e) ?? 0;
        return t <= 0 ? [] : ConfigManager_1.ConfigManager.ExchangeRewardConfig
            .GetExchangeRewardPreviewRewardList(t) || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 99,
                "找不到奖励配置", ["stageId", e.toString()]), [])
    }
    static GetStageRecordText(e) {
        var t, e = this.m_0()
            ?.GetAdamSmasherData(e);
        if (e && !(e.Qxs <= 0)) return t = Math.floor(e.Qxs / SECONDS_PER_MINUTE), e = e.Qxs %
            SECONDS_PER_MINUTE, t.toString()
            .padStart(2, "0") + ":" + e.toString()
            .padStart(2, "0")
    }
    static GetTrialRoleIds(e) {
        return (ConfigManager_1.ConfigManager.CyberPunkConfig?.GetStageConfig(e))
            ?.TrialRole ?? []
    }
    static GetUpRoleIds(e) {
        return (ConfigManager_1.ConfigManager.CyberPunkConfig?.GetStageConfig(e))
            ?.UpRole ?? []
    }
    static IsInAdamSmasherDungeon() {
        var e = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon;
        return !!e && 56 === e.InstSubType
    }
    static KW0() {
        var e = CyberPunkController_1.CyberPunkController.CurrentActivityId;
        return !(e <= 0 || (e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e)) && e
            .CheckIfInOpenTime())
    }
    static QW0(e) {
        e = {
            StageId: 0 !== e.E7_ ? e.E7_ : e.Jxs?.y7n ?? 0,
            IsActivityEnded: !0
        };
        UiManager_1.UiManager.OpenView("AdamSmasherChallengeFailView", e)
    }
    static m_0() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks
            .Proto_EdgeRunnerActivity);
        if (e) return e[0]
    }
    static z9p() {
        var e = CyberPunkController_1.CyberPunkController.CurrentActivityId ?? 0;
        return ConfigManager_1.ConfigManager.CyberPunkConfig?.GetStageConfigList(e) ?? []
    }
    static Z9p(t) {
        var e = this.z9p(),
            r = e.findIndex(e => e.Id === t);
        return r < 0 || r >= e.length - 1 ? 0 : e[r + 1].Id
    }
}
exports.AdamSmasherController = AdamSmasherController, (_a = AdamSmasherController)
    .X9p = [], AdamSmasherController.Y9p = t => {
        if (_a.KW0()) _a.QW0(t);
        else {
            var r = t.Jxs;
            if (t.Mws) {
                if (r) {
                    var a = _a.m_0();
                    if (a) {
                        a.UpdateAdamSmasherPassRecord(r);
                        var i = [];
                        for (const l of t.zxs) {
                            var o = new RewardItemData_1.RewardItemData(l.L8n, l.m9n, 0 !== l.Xxs ? l.Xxs : void 0);
                            i.push(o)
                        }
                        let e = void 0;
                        a = {
                            ButtonTextId: "ConfirmBox_505_ButtonText_0",
                            DescriptionTextId: void 0,
                            IsTimeDownCloseView: !1,
                            IsClickedCloseView: !0,
                            OnClickedCallback: () => {
                                UiManager_1.UiManager.OpenView("AdamSmasherSelectView")
                            }
                        };
                        const n = _a.Z9p(r.y7n);
                        e = 0 < n && _a.IsStageUnlocked(n) ? [a, {
                            ButtonTextId: "Text_GymContinueChallenge_Text",
                            DescriptionTextId: void 0,
                            IsTimeDownCloseView: !1,
                            IsClickedCloseView: !0,
                            OnClickedCallback: () => {
                                _a.RequestStartChallenge(n, [..._a.X9p])
                            }
                        }] : [a, {
                            ButtonTextId: "Text_GymReturnToWorld_Text",
                            DescriptionTextId: void 0,
                            IsTimeDownCloseView: !1,
                            IsClickedCloseView: !0,
                            OnClickedCallback: () => {
                                ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                                    .LeaveInstanceDungeon()
                            }
                        }];
                        var r = {
                                TitleTextId: "LordGym_TimeTitle",
                                Record: TimeUtil_1.TimeUtil.GetTimeString(t.Qxs),
                                IsNewRecord: t.Yxs
                            },
                            a = {
                                ConfigId: ItemRewardDefine_1.LORD_GYM_RESULT,
                                IsSuccess: !0,
                                RewardItemDataList: i,
                                ExploreRecordInfo: r,
                                ButtonInfoList: e,
                                IsBagFull: t.vlc
                            };
                        ItemRewardController_1.ItemRewardController.OpenExploreRewardViewNew(a), EventSystem_1
                            .EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot,
                                ADAM_SMASHER_ACTIVITY_UID)
                    }
                }
            } else r = {
                StageId: t.E7_
            }, UiManager_1.UiManager.OpenView("AdamSmasherChallengeFailView", r)
        }
    }, AdamSmasherController.FWe = () => {
        if (!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance())
            for (const r of ActivityRoleTrialController_1.ActivityRoleTrialController.CurrentActivityIdList) {
                var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(r);
                if (e && e.IsRoleInstanceOn()) {
                    var t = CyberPunkController_1.CyberPunkController.CurrentActivityId;
                    if ((ConfigManager_1.ConfigManager.CyberPunkConfig?.GetTrialRoleListByCyberPunkActivityId(t) ?? [])
                        .some(e => e.ActivityId === r)) return e.SetRoleTrialState(1), _a.m_0() ?
                        void ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(t, void 0,
                            void 0, () => {
                                _a.m_0() && UiManager_1.UiManager.OpenView("CyberPunkTrialRoleView")
                            }) : void 0
                }
            }
    };
//# sourceMappingURL=AdamSmasherController.js.map
