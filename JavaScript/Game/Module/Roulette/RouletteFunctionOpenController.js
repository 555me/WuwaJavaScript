"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteFunctionOpenController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    HonamiStoryUtil_1 = require("../HonamiStory/HonamiStoryUtil");
class RouletteFunctionOpenController {
    static OpenRelateView(e) {
        var o = this.Ucc.get(e);
        o ? o() : Log_1.Log.CheckError() && Log_1.Log.Error("Functional", 37,
            "[FunctionRoulette] 查找不到对应FuncId打开界面的实现方式,请在RouletteFunctionOpenController中注册", ["功能ID", e])
    }
}
exports.RouletteFunctionOpenController = RouletteFunctionOpenController, (_a = RouletteFunctionOpenController)
    .Dcc = () => {
        ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsInWeeklyRogue() && UiManager_1.UiManager.OpenView(
            "WeeklyRogueInfo")
    }, RouletteFunctionOpenController.Hw1 = () => {
        ControllerHolder_1.ControllerHolder.MapRogueController.CheckInMapRogueInstance() && UiManager_1.UiManager
            .OpenView("RogueBattleSummary")
    }, RouletteFunctionOpenController.BKd = () => {
        ControllerHolder_1.ControllerHolder.SurvivorsRogueController.CheckInSurvivorsRogueInstance() && UiManager_1
            .UiManager.OpenView("SurvivorsTabMainView")
    }, RouletteFunctionOpenController.Ggf = () => {
        HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryAreaDungeon() && UiManager_1.UiManager.OpenView(
            "HonamiStoryQuestView")
    }, RouletteFunctionOpenController.o6g = () => {
        ModelManager_1.ModelManager.SpringManorModel?.CheckInInstance() && UiManager_1.UiManager.OpenView(
            "Spring26AtmosphereLevelView")
    }, RouletteFunctionOpenController.n6g = () => {
        ModelManager_1.ModelManager.SpringManorModel?.CheckInInstance() && UiManager_1.UiManager.OpenView(
            "Spring26QuestView")
    }, RouletteFunctionOpenController.s6g = () => {
        ModelManager_1.ModelManager.SpringManorModel?.CheckInInstance() && UiManager_1.UiManager.OpenView(
            "Spring26RoleSelectView")
    }, RouletteFunctionOpenController.sbp = () => {
        ModelManager_1.ModelManager.RoguelikeModel.CheckInRoguelike() && ControllerHolder_1.ControllerHolder
            .RoguelikeController.OpenRogueInfoView()
    }, RouletteFunctionOpenController.Ucc = new Map([
        [20001, _a.Dcc],
        [20002, _a.Hw1],
        [20004, _a.BKd],
        [20007, _a.Ggf],
        [20008, _a.o6g],
        [20009, _a.n6g],
        [20011, _a.s6g],
        [20012, _a.sbp]
    ]);
//# sourceMappingURL=RouletteFunctionOpenController.js.map
