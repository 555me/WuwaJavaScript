"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportController = void 0;
const Info_1 = require("../../../../../Core/Common/Info"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    RewardItemData_1 = require("../../../ItemReward/RewardData/RewardItemData"),
    RoleUtils_1 = require("../../../RoleUi/RoleUtils"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    ActivityNewPlayerSupportData_1 = require("./ActivityNewPlayerSupportData"),
    ActivityNewPlayerSupportDefine_1 = require("./ActivityNewPlayerSupportDefine"),
    ActivityNewPlayerSupportSubView_1 = require("./ActivityNewPlayerSupportSubView"),
    NewPlayerSupportTrialRoleViewModel_1 = require("./View/NewPlayerSupportTrialRoleViewModel");
class ActivityNewPlayerSupportController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.X4c = void 0, this.Jca = new Map, this.Gqf = e => {
            this.X4c && (this.X4c.UpdateTaskData(e.nAu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.X4c.Id)), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActivityNewPlayerSupportTaskUpdate)
        }, this.lNf = e => {
            var t = e.HCf,
                r = e.h_g;
            for (const i of t) r && r.Q6n === i ? this._Nf(i, r) : this._Nf(i);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.X4c.Id)
        }, this.nye = () => {
            this.Jca.set(ActivityNewPlayerSupportDefine_1.ENewPlayerSupportStartCondition.WorldDone, !0), this.zca()
        }, this.Zzf = () => {
            var e = ModelManager_1.ModelManager.GameModeModel.WorldDone,
                e = (this.Jca.set(ActivityNewPlayerSupportDefine_1.ENewPlayerSupportStartCondition.WorldDone, e), this.X4c?.IsActivityFirstShow ?? !1);
            this.Jca.set(ActivityNewPlayerSupportDefine_1.ENewPlayerSupportStartCondition.FirstShow, e), this.zca()
        }
    }
    get ActivityData() {
        return this.X4c
    }
    OnInit() {
        let e = !1;
        return Info_1.Info.IsBuildShipping || (e = LocalStorage_1.LocalStorage.GetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.NewPlayerSupportForbidStartView, !1) ?? !1), this.Jca.set(ActivityNewPlayerSupportDefine_1.ENewPlayerSupportStartCondition.UnForbidStart, !e), !0
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityNewPlayerSupportInfoUpdate, this.Zzf)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityNewPlayerSupportInfoUpdate, this.Zzf)
    }
    OnClear() {
        return this.Jca.clear(), !0
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(16544, this.Gqf), Net_1.Net.Register(19100, this.lNf)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(16544), Net_1.Net.UnRegister(19100)
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_BeginnerSupportGuideView"
    }
    OnCreateSubPageComponent(e) {
        return new ActivityNewPlayerSupportSubView_1.ActivityNewPlayerSupportSubView
    }
    OnCreateActivityData(e) {
        return this.X4c = new ActivityNewPlayerSupportData_1.ActivityNewPlayerSupportData, this.X4c
    }
    OnGetIsOpeningActivityRelativeView() {
        for (const e of ["ActivityNewPlayerSupportTrialRoleView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    zca() {
        if (PublicUtil_1.PublicUtil.GetIsSilentLogin() || this.X4c?.AlreadyStartView) this.Xig();
        else {
            let e = !0;
            for (const i in ActivityNewPlayerSupportDefine_1.ENewPlayerSupportStartCondition) {
                var t = Number(i);
                if (!isNaN(t))
                    if (!(this.Jca.get(t) ?? !1)) {
                        e = !1;
                        break
                    }
            }
            var r;
            e ? (r = new SplashScreenTask_1.SplashScreenTask(6, 0, () => {
                UiManager_1.UiManager.OpenView("ActivityNewPlayerSupportStartupView")
            }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(r)) : this.Xig()
        }
    }
    Xig() {
        this.Jca.set(ActivityNewPlayerSupportDefine_1.ENewPlayerSupportStartCondition.WorldDone, !1)
    }
    RequestRewardTask(e, t = !1) {
        let v = [];
        t ? v = this.ActivityData?.GetCanReceiveTaskIdList() ?? [] : v.push(e), !v || v.length <= 0 || ((t = Protocol_1.Aki.Protocol.kCf.create()).B6n = v, Net_1.Net.Call(21594, t, e => {
            if (e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 19153);
            else {
                var t = new Map;
                for (const l of v) {
                    var r = this.X4c.GetTaskData(l),
                        r = (r.SetTaskStatus(Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken), r.GetRewardList());
                    for (const s of r) {
                        var i = s[0].ItemId,
                            o = s[1],
                            a = s[0].IncId;
                        t.has(i) ? t.get(i).Count += o : t.set(i, new RewardItemData_1.RewardItemData(i, o, a))
                    }
                }
                var n = Array.from(t.values()),
                    e = (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActivityNewPlayerSupportTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.X4c.Id), e.Q6n);
                for (const _ of e) this._Nf(_);
                this.OpenRewardView(n, e)
            }
        }))
    }
    RequestTrialRoleLvUp(e) {
        var t = Protocol_1.Aki.Protocol.OCf.create();
        t.HCf = e, Net_1.Net.Call(19425, t, e => {
            e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 22425) : (this._Nf(e.Q6n, e.h_g), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.ActivityData.Id))
        })
    }
    RequestSetCurUseTrialRole(e, r) {
        var t;
        2 === RoleUtils_1.RoleUtils.GetTrialRoleType(e) && ((t = Protocol_1.Aki.Protocol.wwf.create()).HCf = e, Net_1.Net.Call(28543, t, e => {
            var t;
            e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Cvs, 19934) : (t = e.Q6n, this.ActivityData?.UpdateCurUseTrialRole(t, e.h_g), r?.(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnActivityNewPlayerSupportCurTrialRoleChange, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.X4c.Id))
        }))
    }
    OpenTrialRoleView(e = void 0) {
        var e = new NewPlayerSupportTrialRoleViewModel_1.NewPlayerSupportTrialRoleViewModel(2, CommonParamById_1.configCommonParamById.GetStringConfig("NewPlayerSupportTrialRoleIcon"), CommonParamById_1.configCommonParamById.GetStringConfig("NewPlayerSupportTrialRoleTitle"), ActivityNewPlayerSupportDefine_1.TRAIL_ROLE_HELP_ID, e),
            t = (e.SetRequestTrialRoleLvUpFunc(e => {
                this.RequestTrialRoleLvUp(e)
            }), e.SetRequestSetCurUseTrialRoleFunc((e, t) => {
                this.RequestSetCurUseTrialRole(e, t)
            }), ConfigManager_1.ConfigManager.ActivityNewPlayerSupportConfig.GetTrialRoleUnlockDesc());
        e.SetTrialRoleGroupUnlockDesc(t), this.ActivityData.SaveTrailRoleEntranceRedDot(!1), UiManager_1.UiManager.OpenView("ActivityNewPlayerSupportTrialRoleView", e)
    }
    OpenRewardView(e, t) {
        var e = ModelManager_1.ModelManager.ItemRewardModel.RefreshCommonRewardDataFromConfig(1009, "ActivityNewPlayerSupportRewardView", e, void 0);
        e && (e = {
            RewardData: e,
            TrialRoleList: t
        }, UiManager_1.UiManager.OpenView("ActivityNewPlayerSupportRewardView", e))
    }
    _Nf(e, t) {
        var r = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleGroupId(e);
        ModelManager_1.ModelManager.TrialRoleModel.GetDataByGroupId(r).IsLocked() && this.ActivityData.SaveTrailRoleEntranceRedDot(!0), this.ActivityData.UpdateActivatedTrialRole(e, t)
    }
    NotifyRedDotRefresh() {
        this.X4c && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this.X4c.Id)
    }
    SetForbidActivityStart(e) {
        Info_1.Info.IsBuildShipping || (this.Jca.set(ActivityNewPlayerSupportDefine_1.ENewPlayerSupportStartCondition.UnForbidStart, !e), LocalStorage_1.LocalStorage.SetGlobal(LocalStorageDefine_1.ELocalStorageGlobalKey.NewPlayerSupportForbidStartView, e), e ? UiManager_1.UiManager.IsViewOpen("ActivityNewPlayerSupportStartupView") && UiManager_1.UiManager.CloseView("ActivityNewPlayerSupportStartupView") : this.zca())
    }
}
exports.ActivityNewPlayerSupportController = ActivityNewPlayerSupportController;
//# sourceMappingURL=ActivityNewPlayerSupportController.js.map