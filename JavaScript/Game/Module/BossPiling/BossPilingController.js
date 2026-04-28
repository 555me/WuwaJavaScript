"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../Activity/ActivityControllerBase"),
    ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine"),
    BossPilingActivityData_1 = require("./BossPilingActivityData"),
    BossPilingSubView_1 = require("./View/BossPilingSubView");
class BossPilingController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.CacheLevelId = 0, this.CacheBuffMap = void 0, this.CurTeamRole = [], this.CurTeamTag = [], this.DqC = e => {
            ModelManager_1.ModelManager.BossPilingModel.GetActivityData().UpdateLevelData(e.gUC)
        }, this.xqC = e => {
            if (this.GetActivityData()) ModelManager_1.ModelManager.BossPilingModel.InstBuffAcquireCount = 0, ModelManager_1.ModelManager.BossPilingModel.GetActivityData().InitDungeon(e.fUC, e.CUC);
            else {
                this.CacheLevelId = e.fUC, this.CacheBuffMap = new Map;
                for (const t of Object.keys(e.CUC)) {
                    var i = e.CUC[t];
                    this.CacheBuffMap.set(Number(t), i)
                }
            }
        }, this.BqC = e => {
            this.f4u(e.CUC), ModelManager_1.ModelManager.BossPilingModel.GetActivityData().UpdateDungeonBuff(e.CUC)
        }, this.kqC = e => {
            UiManager_1.UiManager.OpenView("BossPilingSettleView", e)
        }, this.IJC = e => {
            ModelManager_1.ModelManager.BossPilingModel.GetActivityData().UpdateTaskData(e.nAu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBossPilingReward)
        }
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_BossPilingActivityMain"
    }
    async OnOpenSubView(e, i = 0) {
        return UiManager_1.UiManager.OpenView("BossPilingMainView"), Promise.resolve(!1)
    }
    OnCreateSubPageComponent(e) {
        return new BossPilingSubView_1.BossPilingSubView
    }
    OnCreateActivityData(e) {
        return this.ActivityId = e.s5n, new BossPilingActivityData_1.BossPilingActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    GetActivityData() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId);
        if (e) return e
    }
    OnRegisterNetEvent() {
        Net_1.Net.Register(29747, this.DqC), Net_1.Net.Register(15581, this.xqC), Net_1.Net.Register(17510, this.BqC), Net_1.Net.Register(15445, this.kqC), Net_1.Net.Register(23179, this.IJC)
    }
    OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(29747), Net_1.Net.UnRegister(15581), Net_1.Net.UnRegister(17510), Net_1.Net.UnRegister(15445), Net_1.Net.UnRegister(23179)
    }
    f4u(e) {
        for (const t of Object.keys(e)) {
            var i = Number(t);
            5 === ConfigManager_1.ConfigManager.BossPilingConfig.GetBuffInfo(i).Quality && ModelManager_1.ModelManager.BossPilingModel.InstKeyBuffList.push(i)
        }
        0 < ModelManager_1.ModelManager.BossPilingModel.InstKeyBuffList.length && !UiManager_1.UiManager.IsViewOpen("BossPilingKeyBuffFloatView") && UiManager_1.UiManager.OpenView("BossPilingKeyBuffFloatView")
    }
    async RequestBossPilingReward(e) {
        var i = ModelManager_1.ModelManager.BossPilingModel.GetActivityData(),
            e = i.GetBaseTaskGroupByLevel(e),
            t = [];
        for (const n of e) n.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish && t.push(n.Id);
        if (0 !== t.length) {
            var r = new Protocol_1.Aki.Protocol.lUC,
                i = (r.w6n = i.Id, r.vUC = t, await Net_1.Net.CallAsync(29160, r));
            if (ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(i, 25771)) return !1;
            for (const o of e) o.Status === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish && (o.Status = Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken);
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBossPilingReward)
        }
        return !0
    }
    RequestChallenge(e, i, t, r = !1) {
        var n = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(e),
            r = r ? n.InstIds[1] : n.InstIds[0],
            n = (ModelManager_1.ModelManager.BossPilingModel.GetActivityData().ClearDungeonInfo(), new Protocol_1.Aki.Protocol.yUC),
            o = (n.fUC = e, []);
        for (let e = 0; e < t.length; e++) {
            var a = t[e];
            0 === a && 0 === i[e] || o.push(a)
        }
        n.I8C = o, ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.yUC = n, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(r, i, 0, 0).then(e => {
            e && (this.CurTeamRole = i, this.CurTeamTag = t)
        })
    }
    async RequestBossPilingSettle() {
        var e = new Protocol_1.Aki.Protocol.NVC,
            e = await Net_1.Net.CallAsync(24650, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20663)
    }
    OpenPauseView() {
        var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon;
        if (e && ModelManager_1.ModelManager.BossPilingModel.CheckIsBossPiling()) {
            const [, t] = ModelManager_1.ModelManager.BossPilingModel.GetLevelIdAndHalfByInstId(e.Id);
            var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(479),
                i = (e.IsEscViewTriggerCallBack = !1, PublicUtil_1.PublicUtil.GetConfigTextByKey(t ? "BossPilingActivity_DungeonQuit05" : "BossPilingActivity_DungeonQuit06"));
            e.SetTextArgs(i), e.FunctionMap.set(1, () => {
                t ? UiManager_1.UiManager.OpenView("BossPilingMainView") : this.RequestBossPilingSettle()
            }), e.FunctionMap.set(2, () => {
                ControllerHolder_1.ControllerHolder.InstanceDungeonController.SingleInstReChallengeRequest()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
        }
    }
}
exports.BossPilingController = BossPilingController;
//# sourceMappingURL=BossPilingController.js.map