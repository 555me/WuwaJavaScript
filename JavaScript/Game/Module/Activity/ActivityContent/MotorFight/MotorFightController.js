"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorFightController = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../Core/Net/Net"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonController_1 = require("../../../InstanceDungeon/InstanceDungeonController"),
    SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask"),
    ActivityControllerBase_1 = require("../../ActivityControllerBase"),
    MotorFightActivityData_1 = require("./Data/MotorFightActivityData"),
    MotorFightActivitySubView_1 = require("./View/MotorFightActivitySubView");
class MotorFightController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.mcg = void 0, this.IsNeedShowMotorFightMainView = !1, this.B7g = 0, this.k7g =
            0, this.q7g = 0, this.fcg = e => {
                this.GetMotorFightActivityData()
                    ?.UpdateLevelDataList(e.axf, !0)
            }, this.gcg = e => {
                this.GetMotorFightActivityData()
                    ?.UpdateMotorFightItemDataList(e.lxf, !0)
            }, this.Ccg = e => {
                this.GetMotorFightActivityData()
                    ?.UpdateRoleData(e.gxf, !0)
            }, this.pcg = e => {
                this.GetMotorFightActivityData()
                    ?.UpdateTaskData(e.vlu, !0)
            }, this.vcg = e => {
                this.GetMotorFightActivityData()
                    ?.UpdateMotorFightTalentDataList(e._xf, !0)
            }, this.bCg = e => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("MotorFightActivity", 71, "摩托战斗结算通知", ["isWin", e.ulu]),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MotorArrowGameOver), e.ulu ?
                    UiManager_1.UiManager.OpenView("MotorFightSuccessView", e.j7n) : UiManager_1.UiManager
                    .OpenView("MotorFightFailView")
            }, this.nye = () => {
                this.IsNeedShowMotorFightMainView && this.tHu()
            }, this.g3e = e => {
                var t;
                this.mcg && e.has(this.mcg.Id) && this.CheckInMotorFightDungeon() && (e = () => {
                        this.LeaveInstanceDungeon()
                    }, (t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(461))
                    .FunctionMap.set(1, e), t.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
                    .ConfirmBoxController.ShowConfirmBoxNew(t))
            }
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(29914, this.fcg), Net_1.Net.Register(16760, this.gcg), Net_1.Net.Register(24025, this
                .Ccg), Net_1.Net.Register(25213, this.pcg), Net_1.Net.Register(29445, this.vcg), Net_1.Net
            .Register(17700, this.bCg)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(29914), Net_1.Net.UnRegister(16760), Net_1.Net.UnRegister(24025), Net_1.Net
            .UnRegister(25213), Net_1.Net.UnRegister(29445), Net_1.Net.UnRegister(17700)
    }
    OnAddEvents() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnOpenView(e) {
        throw new Error("Method not implemented.")
    }
    OnGetActivityResource(e) {
        return "UiItem_MotorcycleBattleMain"
    }
    OnCreateSubPageComponent(e) {
        return new MotorFightActivitySubView_1.MotorFightActivitySubView
    }
    OnCreateActivityData(e) {
        var t = new MotorFightActivityData_1.MotorFightActivityData;
        return this.mcg = t
    }
    OnGetIsOpeningActivityRelativeView() {
        for (const e of ["MotorFightMainView", "MotorFightLevelDetailView", "MotorFightRoleSelectView",
                "MotorFightTalentTreeView", "MotorFightHandBookView", "MotorFightRankView",
                "MotorFightRewardView"
            ])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    GetMotorFightActivityData() {
        if (this.mcg) return this.mcg;
        Log_1.Log.CheckError() && Log_1.Log.Error("MotorFightActivity", 71, "摩托战斗活动数据不存在")
    }
    async OnOpenSubView(e) {
        var t = this.GetMotorFightActivityData();
        return t && "MotorFightMainView" === e ? !!await UiManager_1.UiManager.OpenViewAsync(
            "MotorFightMainView", t) : Promise.resolve(!1)
    }
    RequestUnlockTalentNode(t, o) {
        var e = new Protocol_1.Aki.Protocol.jUf;
        e.P4d = t, Net_1.Net.Call(20691, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 15572) : (this
                    .GetMotorFightActivityData()
                    ?.UpdateMotorFightTalentData(t), o()))
        })
    }
    RequestTaskReward(t) {
        var e = new Protocol_1.Aki.Protocol.WUf;
        e.B6n = t, Net_1.Net.Call(21697, e, e => {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25117) : this
                .GetMotorFightActivityData()
                ?.GetTaskReward(t))
        })
    }
    async RequestRankDataList() {
        var e = new Protocol_1.Aki.Protocol.KUf,
            e = (e.w6n = this.GetMotorFightActivityData()
                .Id, await Net_1.Net.CallAsync(22934, e));
        e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_MotorFightRankListCd && (e.Q4n !== Protocol_1.Aki
            .Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController
            .OpenErrorCodeTipView(e.Q4n, 27915) : this.GetMotorFightActivityData()
            .UpdateFriendsRankList(e.mxf))
    }
    async RequestMyRankData() {
        var e = new Protocol_1.Aki.Protocol.KFg,
            e = (e.w6n = this.GetMotorFightActivityData()
                .Id, await Net_1.Net.CallAsync(27870, e));
        e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22069) : this.GetMotorFightActivityData()
            .UpdateMyRank(e.f91))
    }
    RequestSettlement(r, i) {
        var e = new Protocol_1.Aki.Protocol.ixf;
        Net_1.Net.Call(25389, e, e => {
            var t, o;
            e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(e.G9n, 22359) : (i?.(), this
                    .GetMotorFightActivityData()
                    .SetLastSavedLevelData(void 0), r && (t = e.j7n.bgg.gG_, o = e.j7n.bgg.Yma,
                        2 === this.GetMotorFightActivityData()
                        .GetLevelDataById(t)
                        ?.Type && 0 === o ? this.LeaveInstanceDungeon() : (e.ulu ? UiManager_1
                            .UiManager.OpenView("MotorFightSuccessView", e.j7n) : UiManager_1
                            .UiManager.OpenView("MotorFightFailView"), EventSystem_1.EventSystem
                            .Emit(EventDefine_1.EEventName.MotorArrowGameOver)))))
        })
    }
    async RequestLastSavedLevelData() {
        var e, t = new Protocol_1.Aki.Protocol.oxf,
            t = await Net_1.Net.CallAsync(15328, t);
        t && (t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder
            .ErrorCodeController.OpenErrorCodeTipView(t.G9n, 20303) : (e = this.GetMotorFightActivityData(),
                t.Tgg ? e?.SetLastSavedLevelData(t.fxf) : e?.SetLastSavedLevelData(void 0)))
    }
    EnterMotorFightDungeonDirectly(e, t, o = !1) {
        e = {
                gG_: this.B7g = e,
                Q6n: this.k7g = t,
                NId: o
            }, o = this.GetMotorFightActivityData()
            .GetMotorFightRoleData(t), t = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(o.TrialRoleId);
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.pxf = e, this.q7g = t
            .GetDataId(), InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(0, [this
                .q7g
            ], 0, 0)
    }
    ReChallengeMotorFightDungeon() {
        var e = {
            gG_: this.B7g,
            Q6n: this.k7g,
            NId: !1
        };
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.pxf = e,
            InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(0, [this.q7g], 0, 0)
    }
    LeaveInstanceDungeon() {
        this.mcg && !this.mcg.CheckIfClose() && (this.IsNeedShowMotorFightMainView = !0), ControllerHolder_1
            .ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
    }
    tHu() {
        const e = this.GetMotorFightActivityData();
        var t;
        e && (t = new SplashScreenTask_1.SplashScreenTask(0, 1, () => {
            UiManager_1.UiManager.OpenView("MotorFightMainView", e)
        }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(t))
    }
    CheckInMotorFightDungeon() {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), 44 === ConfigManager_1.ConfigManager
            .InstanceDungeonConfig.GetConfig(e)
            ?.InstSubType)
    }
}
exports.MotorFightController = MotorFightController;
//# sourceMappingURL=MotorFightController.js.map
