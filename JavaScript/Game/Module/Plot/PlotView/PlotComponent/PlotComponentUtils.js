"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotComponentUtils = void 0;
const CommonDefine_1 = require("../../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../Manager/ModelManager");
class PlotComponentUtils {
    static GetTalkWaitTime(e) {
        let t = e.WaitTime;
        return (t = void 0 === t ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.JumpWaitTime : t) <
            ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime && (t = ModelManager_1.ModelManager
                .PlotModel.PlotTemplate.MinWaitingTime), t = TimeUtil_1.TimeUtil.SetTimeMillisecond(t)
    }
    static GetContentTextNeedRefresh(e) {
        return "LevelD" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel
    }
    static GetTextWriterAnimSpeed(e) {
        let t = 1;
        return t = e ? ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.TextAnimSpeedInteraction :
            "LevelC" === ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel ? ModelManager_1.ModelManager
            .PlotModel.PlotGlobalConfig.TextAnimSpeedLevelC : ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig
            .TextAnimSpeedLevelD
    }
    static GetTextScrollDelayCharNum() {
        return CommonParamById_1.configCommonParamById.GetIntConfig("PlotAutoScrollDelayCharNum")
    }
    static GetTextWriterAnimDuration(e, t, a) {
        e = e.CaptionParams;
        return e && !e.StartTime ? e.TotalTime ?? 0 : t.GetDisplayCharLength() / a
    }
    static GetAutoPlayEndWaitTime(e) {
        let t = 1;
        return e ? t = ModelManager_1.ModelManager.PlotModel.PlotGlobalConfig.EndWaitTimeInteraction : "LevelC" ===
            ModelManager_1.ModelManager.PlotModel.PlotConfig.PlotLevel && (t = ModelManager_1.ModelManager.PlotModel
                .PlotGlobalConfig.EndWaitTimeLevelC), t < ModelManager_1.ModelManager.PlotModel.PlotTemplate
            .MinWaitingTime && (t = ModelManager_1.ModelManager.PlotModel.PlotTemplate.MinWaitingTime), t *=
            CommonDefine_1.MILLIONSECOND_PER_SECOND
    }
}
exports.PlotComponentUtils = PlotComponentUtils;
//# sourceMappingURL=PlotComponentUtils.js.map
