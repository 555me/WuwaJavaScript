"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckCameraParam = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckCameraParam extends LevelGeneralBase_1.LevelConditionBase {
    CheckNew(e, a) {
        if (!e) return !1;
        const r = ModelManager_1.ModelManager.FightPhotoModel;
        var n = e.CameraParam.map(e => {
            var a;
            return 0 === e.Type ? (a = r.GetFightPhotoExtraOption(0), e.TemplateId === a) : 1 === e
                .Type ? (a = r.GetFightPhotoExtraOption(1), e.AspectRatioTypeId === a) : 2 === e.Type &&
                (a = r.GetFightPhotoSetupOption(2) ?? 0) >= e.MinBlurIntensity && a <= e
                .MaxBlurIntensity
        });
        return 0 === e.CheckType ? n.every(Boolean) : 2 === e.CheckType ? n.every(e => !e) : n.some(Boolean)
    }
}
exports.LevelConditionCheckCameraParam = LevelConditionCheckCameraParam;
//# sourceMappingURL=LevelConditionCheckCameraParam.js.map
