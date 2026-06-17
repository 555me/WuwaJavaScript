"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorConfig = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    MotorAttrAll_1 = require("../../../../Core/Define/ConfigQuery/MotorAttrAll"),
    MotorAttrById_1 = require("../../../../Core/Define/ConfigQuery/MotorAttrById"),
    MotorEffectById_1 = require("../../../../Core/Define/ConfigQuery/MotorEffectById"),
    MotorLevelHintAll_1 = require("../../../../Core/Define/ConfigQuery/MotorLevelHintAll"),
    MotorLvlAll_1 = require("../../../../Core/Define/ConfigQuery/MotorLvlAll"),
    MotorLvlByLevel_1 = require("../../../../Core/Define/ConfigQuery/MotorLvlByLevel"),
    MotorTaskById_1 = require("../../../../Core/Define/ConfigQuery/MotorTaskById"),
    MotorTaskByTreeType_1 = require("../../../../Core/Define/ConfigQuery/MotorTaskByTreeType"),
    MotorTechById_1 = require("../../../../Core/Define/ConfigQuery/MotorTechById"),
    MotorTechByTreeType_1 = require("../../../../Core/Define/ConfigQuery/MotorTechByTreeType"),
    MotorTechLvById_1 = require("../../../../Core/Define/ConfigQuery/MotorTechLvById"),
    MotorTechTagById_1 = require("../../../../Core/Define/ConfigQuery/MotorTechTagById"),
    MotorTechTreeAll_1 = require("../../../../Core/Define/ConfigQuery/MotorTechTreeAll"),
    MotorTechTreeById_1 = require("../../../../Core/Define/ConfigQuery/MotorTechTreeById"),
    TrialMotorById_1 = require("../../../../Core/Define/ConfigQuery/TrialMotorById"),
    ConfigBase_1 = require("../../../../Core/Framework/ConfigBase");
class MotorConfig extends ConfigBase_1.ConfigBase {
    GetAllMotorLevelList() {
        var o = MotorLvlAll_1.configMotorLvlAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorLevel表无效All"), []) :
            o
    }
    GetMotorLevelConfig(o) {
        var e = MotorLvlByLevel_1.configMotorLvlByLevel.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorLevel表无效Level", ["level", o])
    }
    GetAllMotorLevelHintList() {
        var o = MotorLevelHintAll_1.configMotorLevelHintAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorLevelHint表无效All"),
        []) : o
    }
    GetMotorTechTreeConfig(o) {
        var e = MotorTechTreeById_1.configMotorTechTreeById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTechTree表无效TreeType", ["treeType", o])
    }
    GetAllMotorTreeIds() {
        var o = [],
            e = MotorTechTreeAll_1.configMotorTechTreeAll.GetConfigList();
        if (void 0 === e) return Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTechTree表无效All"),
            [];
        for (const r of e) o.push(r.Id);
        return o
    }
    GetMotorTechConfigList(o) {
        var e = MotorTechByTreeType_1.configMotorTechByTreeType.GetConfigList(o);
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTech表无效TreeType", [
            "treeType", o
        ]), []) : e
    }
    GetMotorTechConfig(o) {
        var e = MotorTechById_1.configMotorTechById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTech表无效Id", ["id", o])
    }
    GetMotorTechTagConfig(o) {
        var e = MotorTechTagById_1.configMotorTechTagById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTechTag表无效Id", ["tagId", o])
    }
    GetMotorTechLvConfig(o) {
        var e = MotorTechLvById_1.configMotorTechLvById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTechLv表无效Id", ["id", o])
    }
    GetMotorEffectConfig(o) {
        var e = MotorEffectById_1.configMotorEffectById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorEffect表无效Id", ["id", o])
    }
    GetMotorTaskConfig(o) {
        var e = MotorTaskById_1.configMotorTaskById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTask表无效Id", ["taskId", o])
    }
    GetMotorTaskConfigList(o) {
        var e = MotorTaskByTreeType_1.configMotorTaskByTreeType.GetConfigList(o);
        return void 0 === e ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorTask表无效TreeType", [
            "treeType", o
        ]), []) : e
    }
    GetMotorAttrConfig(o) {
        var e = MotorAttrById_1.configMotorAttrById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorAttr表无效Id", ["id", o])
    }
    GetAllMotorAttrList() {
        var o = MotorAttrAll_1.configMotorAttrAll.GetConfigList();
        return void 0 === o ? (Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "MotorAttr表无效All"), []) :
            o
    }
    GetTrialMotorConfig(o) {
        var e = TrialMotorById_1.configTrialMotorById.GetConfig(o);
        if (void 0 !== e) return e;
        Log_1.Log.CheckError() && Log_1.Log.Error("Motor", 43, "TrialMotor表无效Id", ["Id", o])
    }
}
exports.MotorConfig = MotorConfig;
//# sourceMappingURL=MotorConfig.js.map
