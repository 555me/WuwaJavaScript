"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../Core/Net/Net"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityControllerBase_1 = require("../../Activity/ActivityControllerBase"),
    GolemHackingActivityData_1 = require("./GolemHackingActivityData"),
    GolemHackingActivitySubView_1 = require("./View/GolemHackingActivitySubView");
class GolemHackingController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.CacheLevelId = 0, this.CacheBuffMap = void 0, this.CurTeamRole = []
    }
    OnOpenView(e) {}
    OnGetActivityResource(e) {
        return "UiItem_GolemHackingActivityMain"
    }
    OnCreateSubPageComponent(e) {
        return new GolemHackingActivitySubView_1.GolemHackingActivitySubView
    }
    OnCreateActivityData(e) {
        return this.ActivityId = e.s5n, new GolemHackingActivityData_1.GolemHackingActivityData
    }
    OnGetIsOpeningActivityRelativeView() {
        return !1
    }
    GetActivityData() {
        var e = ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.ActivityId);
        if (e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 77, "GolemHackingActivityData数据更新错误，没有活动数据:", ["ActivityId:", this.ActivityId])
    }
    OnUiGameplayFinish(e) {
        ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFinishUiGameplay(Protocol_1.Aki.Protocol.h3s.Proto_GolemCrack, "" + e)
    }
    OpenGameplayView(e, t, i) {
        return 0 === e.length ? 0 : (t = {
            ConfigId: e = MathUtils_1.MathUtils.GetRandomItem(e),
            CloseCb: t,
            IsMainLevel: i
        }, UiManager_1.UiManager.OpenView("GolemHackingGameView", t), e)
    }
    OpenGameplayViewByPlot(e, t, i) {
        return 0 === e.length ? 0 : (t = {
            ConfigId: e = MathUtils_1.MathUtils.GetRandomItem(e),
            CloseCb: t,
            IsMainLevel: i
        }, UiManager_1.UiManager.OpenViewByPlot("GolemHackingGameView", t), e)
    }
    async RequestGolemCrackUpdate(e) {
        if (this.GetActivityData().GetLevelInfo(e).State !== Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished) {
            var t = new Protocol_1.Aki.Protocol.TIp,
                t = (t.w6n = this.ActivityId, t.wIp = new Protocol_1.Aki.Protocol.wIp, t.wIp.s5n = e, await Net_1.Net.CallAsync(22436, t));
            if (!t) return !1;
            if (t.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.G9n, 23539), !1;
            this.GetActivityData().OnLevelClear(e)
        }
        return !0
    }
}
exports.GolemHackingController = GolemHackingController;
//# sourceMappingURL=GolemHackingController.js.map