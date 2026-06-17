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
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    GolemHackingActivityData_1 = require("./GolemHackingActivityData"),
    GolemHackingActivitySubView_1 = require("./View/GolemHackingActivitySubView");
class GolemHackingController extends ActivityControllerBase_1.ActivityControllerBase {
    constructor() {
        super(...arguments), this.ActivityId = 0, this.IsActivityOpen = !1, this.ActivityOpenTime = 0, this
            .CacheLevelId = 0, this.CacheHardMode = !1, this.CacheRewardFocus = !1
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
        Log_1.Log.CheckError() && Log_1.Log.Error("Activity", 77, "GolemHackingActivityData数据更新错误，没有活动数据:", [
            "ActivityId:", this.ActivityId
        ])
    }
    OnUiGameplayFinish(e) {
        ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFinishUiGameplay(Protocol_1.Aki
            .Protocol.h3s.Proto_GolemCrack, "" + e)
    }
    OpenGameplayView(e, i, t, r) {
        return 0 === e.length ? 0 : (i = {
            ConfigId: e = MathUtils_1.MathUtils.GetRandomItem(e),
            CloseCb: i,
            IsMainLevel: t
        }, UiManager_1.UiManager.OpenView("GolemHackingGameView", i, r), e)
    }
    OpenGameplayViewByPlot(e, i, t) {
        return 0 === e.length ? 0 : (i = {
            ConfigId: e = MathUtils_1.MathUtils.GetRandomItem(e),
            CloseCb: i,
            IsMainLevel: t
        }, UiManager_1.UiManager.OpenViewByPlot("GolemHackingGameView", i), e)
    }
    async RequestGolemCrackUpdate(e) {
        if (this.GetActivityData()
            .GetLevelInfo(e)
            .State === Protocol_1.Aki.Protocol.bRp.Proto_GolemCrackFinished) Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("GolemHacking", 77, "已完成骇入活动玩法 - 重复挑战", ["LevelId", e]);
        else {
            var i = new Protocol_1.Aki.Protocol.ERp,
                i = (i.w6n = this.ActivityId, i.LRp = new Protocol_1.Aki.Protocol.LRp, i.LRp.s5n = e,
                    await Net_1.Net.CallAsync(22436, i));
            if (!i) return !1;
            if (i.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs) return ControllerHolder_1.ControllerHolder
                .ErrorCodeController.OpenErrorCodeTipView(i.G9n, 16579), !1;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("GolemHacking", 77, "已完成骇入活动玩法 - 首次挑战", ["LevelId", e]),
                this.GetActivityData()
                .OnLevelClear(e)
        }
        return !0
    }
    CloseActivityView(e, i = !1) {
        (e.has(this.ActivityId) || i) && (e = () => {
                UiManager_1.UiManager.ResetToBattleView()
            }, (i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115))
            .FunctionMap.set(1, e), i.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder
            .ConfirmBoxController.ShowConfirmBoxNew(i))
    }
}
exports.GolemHackingController = GolemHackingController;
//# sourceMappingURL=GolemHackingController.js.map
