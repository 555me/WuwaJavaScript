"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeExitTips = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityRogueController_1 = require("../../Activity/ActivityContent/RougeActivity/ActivityRogueController"),
    ActivityManager_1 = require("../../Activity/ActivityManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoguelikeController_1 = require("../RoguelikeController");
class RoguelikeExitTips extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.xYd = void 0, this.BYd = void 0, this.kYd = void 0, this.OYd = void 0, this.qYd = void 0, this.Vho = () => {
            this.xYd ? UiManager_1.UiManager.CloseView(this.Info.Name) : ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() ? UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly)?.InstanceSettleRequest()
            }) : UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                RoguelikeController_1.RoguelikeController.RoguelikeResultRequest(0)
            })
        }, this.Hho = () => {
            this.xYd ? UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly)?.InstanceSettleRequest()
            }) : ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() ? UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
            }) : UiManager_1.UiManager.CloseView(this.Info.Name, e => {
                var t = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData();
                void 0 === t || 0 === t.GetRogueActivityState() ? RoguelikeController_1.RoguelikeController.RoguelikeQuitRequest() : RoguelikeController_1.RoguelikeController.RoguelikeResultRequest(0)
            })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    OnBeforeCreate() {
        this.xYd = this.OpenParam?.IsLastLayer ?? !1, this.BYd = this.OpenParam?.CurrentInGameScore ?? 0, this.kYd = this.OpenParam?.MaxInGameScore ?? 0
    }
    async OnBeforeStartAsync() {
        return this.OYd = new ButtonItem_1.ButtonItem(this.GetItem(1)), this.qYd = new ButtonItem_1.ButtonItem(this.GetItem(2)), this.OYd.SetFunction(this.Vho), this.qYd.SetFunction(this.Hho), this.xYd && (this.OYd.SetLocalTextNew("WeRougeEndButtonBack"), this.qYd.SetLocalTextNew("WeRougeEndButtonQuit")), Promise.resolve()
    }
    OnStart() {
        var e, t, i, o;
        ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() ? (e = ModelManager_1.ModelManager.WeeklyRogueModel.CurrentLayer, t = ModelManager_1.ModelManager.WeeklyRogueModel.MaxLayer, this.xYd ? (i = this.BYd, o = this.kYd, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "WeRouge_ExitCopyPopup", i, o)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoguelikeExitTipsCurRoom", e, t)) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoguelikeExitTipsCurRoom", ModelManager_1.ModelManager.RoguelikeModel.CurRoomCount, ModelManager_1.ModelManager.RoguelikeModel.TotalRoomCount), this.OYd.GetBtn().RootUIComp.SetUIActive(!ModelManager_1.ModelManager.RoguelikeModel?.CheckIsGuideDungeon())
    }
}
exports.RoguelikeExitTips = RoguelikeExitTips;
//# sourceMappingURL=RoguelikeExitTips.js.map