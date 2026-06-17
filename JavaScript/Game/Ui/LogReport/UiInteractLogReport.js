"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiInteractLogReport = void 0;
const Info_1 = require("../../../Core/Common/Info"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LogReportDefine_1 = require("../../Module/LogReport/LogReportDefine"),
    TsLguiEventSystemActor_1 = require("../LguiEventSystem/TsLguiEventSystemActor"),
    UiInteractChatData_1 = require("./UiInteractChatData"),
    UiInteractRouletteData_1 = require("./UiInteractRouletteData");
class UiInteractLogReport {
    static p7d() {
        return Info_1.Info.IsInGamepad()
    }
    static v7d() {
        return Info_1.Info.IsInKeyBoard() && TsLguiEventSystemActor_1.TsLguiEventSystemActor
            .IsInNavigationInputType()
    }
    static y7d() {
        return Info_1.Info.IsInKeyBoard() && TsLguiEventSystemActor_1.TsLguiEventSystemActor.IsInPointerInputType()
    }
    static ReportSpaceKeyInteract(e) {
        var t;
        Info_1.Info.IsInTouch() || (this.p7d() || this.y7d() ? ((t = new LogReportDefine_1
                .UiInteractSpaceKeyLogEvent)
            .i_type = e, t.i_status = 1, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(
                t)) : this.v7d() && ((t = new LogReportDefine_1.UiInteractSpaceKeyLogEvent)
            .i_type = e, t.i_status = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(
                t)))
    }
    static RecordRouletteOpen() {
        this.yam.IsStart || ModelManager_1.ModelManager.ShipTowerModel?.CheckInBattleShipTower() && this.yam
            .TriggerOpen()
    }
    static RecordRouletteClose() {
        var e;
        this.yam.IsStart && (this.yam.TriggerClose(), (e = new LogReportDefine_1.UiInteractRouletteLogEvent)
            .i_old_count = this.yam.OldRound, e.i_new_count = this.yam.NewRound, e.i_inst_id = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), e.i_cost_time = this.yam.DurationTime, e.i_skill_id =
            this.yam.UseSkillId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
    }
    static RecordChatOpen() {
        this.Sam.IsStart || ModelManager_1.ModelManager.ShipTowerModel?.CheckInBattleShipTower() && this.Sam
            .TriggerOpen()
    }
    static RecordChatClose() {
        var e;
        this.Sam.IsStart && (this.Sam.TriggerClose(), (e = new LogReportDefine_1.UiInteractChatLogEvent)
            .i_old_count = this.Sam.OldRound, e.i_new_count = this.Sam.NewRound, e.i_inst_id = ModelManager_1
            .ModelManager.CreatureModel.GetInstanceId(), e.i_cost_time = this.Sam.DurationTime, e.i_skill_id =
            this.Sam.UseSkillId, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
    }
}(exports.UiInteractLogReport = UiInteractLogReport)
.yam = new UiInteractRouletteData_1.UiInteractRouletteData, UiInteractLogReport.Sam = new UiInteractChatData_1
    .UiInteractChatData;
//# sourceMappingURL=UiInteractLogReport.js.map
