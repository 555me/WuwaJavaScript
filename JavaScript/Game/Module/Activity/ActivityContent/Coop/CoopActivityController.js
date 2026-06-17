"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CoopActivityController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    UiModel_1 = require("../../../../Ui/UiModel"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    CoopActivityData_1 = require("./CoopActivityData"),
    CoopActivityView_1 = require("./CoopActivityView");
class CoopActivityController extends ActivityControllerBase_1.ActivityControllerBase {
        constructor() {
            super(...arguments), this.d2m = e => {
                var t, o, r = ModelManager_1.ModelManager.ActivityModel?.GetActivityById(e.w6n);
                e.wEm && r?.UpdateOneRoleData(e.wEm) && !UiManager_1.UiManager.IsViewOpen("CoopUpGrateView") &&
                    (o = e.wEm.TEm, t = r.GetRoleCurCoopLevel(o), o = {
                            ActivityData: r,
                            RoleId: o,
                            PreLevel: t - 1,
                            NextLevel: t,
                            IsMaxLevel: r.IsRoleCurCoopLevelMax(o),
                            IsNew: 1 === t
                        }, UiModel_1.UiModel.IsInMainView ? UiManager_1.UiManager.OpenView("CoopUpGrateView",
                        o) : CoopActivityController.szC = o), e.YvC && r?.UpdateOneRoleLevelSubConditionData(e
                        .YvC), e.zvC && r?.UpdatePreCompleteLevelIdSet([e.zvC]), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnCoopLevelUpdate), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.RefreshCommonActivityRedDot, r.Id)
            }
        }
        OnRegisterNetEvent() {
            Net_1.Net.Register(28865, this.d2m)
        }
        OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(28865)
        }
        OnOpenView(e) {
            UiManager_1.UiManager.OpenView("CoopEntranceView", e)
        }
        OnAddEvents() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, CoopActivityController
                .azC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ShowFloatTips,
                CoopActivityController.azC)
        }
        OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading,
                CoopActivityController.azC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .ShowFloatTips, CoopActivityController.azC)
        }
        OnGetActivityResource(e) {
            return "UiItem_ActivityCoopMain"
        }
        OnCreateSubPageComponent(e) {
            return new CoopActivityView_1.CoopActivityView
        }
        OnCreateActivityData(e) {
            return new CoopActivityData_1.CoopActivityData
        }
        OnGetIsOpeningActivityRelativeView() {
            return !1
        }
        RequestCoopRoleReward(t, o) {
            var e = Protocol_1.Aki.Protocol.CEm.create();
            e.REm = o, Net_1.Net.Call(21818, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27401) : (t.UpdateCoopRoleReward(
                        o), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnCoopLevelUpdate),
                        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                            .RefreshCommonActivityRedDot, t.Id)))
            })
        }
        RequestCoopSpReward(t) {
            var e = Protocol_1.Aki.Protocol.vEm.create();
            const o = [];
            for (const r of t.CoopSpRewardDataList) 1 === r.State && o.push(r.Id);
            e.cOl = o, Net_1.Net.Call(28234, e, e => {
                e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20929) : (t
                        .UpdateCoopSpRewardClaimed(o), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.OnCoopSpUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1
                            .EEventName.RefreshCommonActivityRedDot, t.Id)))
            })
        }
    }(exports.CoopActivityController = CoopActivityController)
    .szC = void 0, CoopActivityController.azC = () => {
        CoopActivityController.szC && (UiManager_1.UiManager.OpenView("CoopUpGrateView", CoopActivityController.szC),
            CoopActivityController.szC = void 0)
    };
//# sourceMappingURL=CoopActivityController.js.map
