"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PlotAvgUtils = void 0;
const AvgTalkerConfigById_1 = require("../../../../Core/Define/ConfigQuery/AvgTalkerConfigById"),
    SpeakerById_1 = require("../../../../Core/Define/ConfigQuery/SpeakerById"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LoginDefine_1 = require("../../Login/Data/LoginDefine"),
    PlotDefine_1 = require("../PlotDefine"),
    PlotAvgDefine_1 = require("./PlotAvgDefine");
class PlotAvgUtils {
    static GetSpineDirectionByPosition(e) {
        switch (e) {
            case "Left1":
            case "Left2":
            case "Center":
                return 1;
            case "Right1":
            case "Right2":
                return 0
        }
        return 0
    }
    static GetAvgTalkerConfigByTalkerId(e) {
        if (e === PlotDefine_1.PLOT_SELF_SPEAKER_ID) switch (ModelManager_1.ModelManager.WorldLevelModel.Sex) {
            case LoginDefine_1.ELoginSex.Girl:
                return AvgTalkerConfigById_1.configAvgTalkerConfigById.GetConfig(PlotAvgDefine_1
                    .AVG_PLOT_SELF_TALKER_FEMALE_ID);
            case LoginDefine_1.ELoginSex.Boy:
                return AvgTalkerConfigById_1.configAvgTalkerConfigById.GetConfig(PlotAvgDefine_1
                    .AVG_PLOT_SELF_TALKER_MALE_ID)
        }
        e = SpeakerById_1.configSpeakerById.GetConfig(e);
        if (e) {
            e = e.AvgTalkerConfig;
            if (0 !== e) return AvgTalkerConfigById_1.configAvgTalkerConfigById.GetConfig(e)
        }
    }
    static GetAvgTalkerIdBySpeakerId(e) {
        e = SpeakerById_1.configSpeakerById.GetConfig(e);
        return e ? e.AvgTalkerConfig : 0
    }
}
exports.PlotAvgUtils = PlotAvgUtils;
//# sourceMappingURL=PlotAvgUtils.js.map
