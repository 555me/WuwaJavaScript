"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestMultiLineConfig = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    QuestBranchComponentGroupById_1 = require("../../../Core/Define/ConfigQuery/QuestBranchComponentGroupById"),
    QuestBranchConfigById_1 = require("../../../Core/Define/ConfigQuery/QuestBranchConfigById"),
    QuestBranchPageConfigById_1 = require("../../../Core/Define/ConfigQuery/QuestBranchPageConfigById"),
    QuestComponentStatusTypeById_1 = require("../../../Core/Define/ConfigQuery/QuestComponentStatusTypeById"),
    QuestTimeComponentConfigById_1 = require("../../../Core/Define/ConfigQuery/QuestTimeComponentConfigById"),
    QuestTimePointConfigAll_1 = require("../../../Core/Define/ConfigQuery/QuestTimePointConfigAll"),
    QuestTimePointConfigById_1 = require("../../../Core/Define/ConfigQuery/QuestTimePointConfigById"),
    ConfigBase_1 = require("../../../Core/Framework/ConfigBase");
class QuestMultiLineConfig extends ConfigBase_1.ConfigBase {
    OnInit() {
        return !0
    }
    OnClear() {
        return !0
    }
    static GetTimePointConfigById(e) {
        var i = QuestTimePointConfigById_1.configQuestTimePointConfigById.GetConfig(e);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
            "QuestTimePointConfig表 无效id", ["id", e]), i
    }
    static GetComponentConfigById(e) {
        var i = QuestTimeComponentConfigById_1.configQuestTimeComponentConfigById.GetConfig(e);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
            "QuestTimeComponentConfig表 无效id", ["id", e]), i
    }
    static GetComponentStatusConfigById(e) {
        var i = QuestComponentStatusTypeById_1.configQuestComponentStatusTypeById.GetConfig(e);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
            "QuestComponentStatusType表 无效Id", ["id", e]), i
    }
    static GetBranchPageConfigById(e) {
        var i = QuestBranchPageConfigById_1.configQuestBranchPageConfigById.GetConfig(e);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
            "QuestBranchPageConfig表 无效id", ["id", e]), i
    }
    static GetQuestBranchConfig(e) {
        var i = QuestBranchConfigById_1.configQuestBranchConfigById.GetConfig(e);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
            "QuestBranchConfig表 无效id", ["id", e]), i
    }
    static GetAllTimePointConfigs() {
        var e = QuestTimePointConfigAll_1.configQuestTimePointConfigAll.GetConfigList();
        return void 0 === e && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
            "QuestTimePointConfig表无数据"), e
    }
    static GetBranchComponentGroupConfig(e) {
        var i = QuestBranchComponentGroupById_1.configQuestBranchComponentGroupById.GetConfig(e);
        return void 0 === i && Log_1.Log.CheckError() && Log_1.Log.Error("QuestMultiLine", 106,
            "QuestBranchComponentGroup表 无效id", ["id", e]), i
    }
}
exports.QuestMultiLineConfig = QuestMultiLineConfig;
//# sourceMappingURL=QuestMultiLineConfig.js.map
