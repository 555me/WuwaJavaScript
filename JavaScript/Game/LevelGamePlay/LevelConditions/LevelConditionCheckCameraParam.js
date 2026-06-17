"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelConditionCheckCameraParam = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckCameraParam extends LevelGeneralBase_1.LevelConditionBase
{

    CheckNew(e, a)
    {

        var r;
        return !!e && (r = ModelManager_1.ModelManager.PhotographModel.SelectedFightPhotoOptionId; 0 === (e = e.CameraParam[0]).Type) && e.TemplateId === r
    }
}
exports.LevelConditionCheckCameraParam = LevelConditionCheckCameraParam;
//# sourceMappingURL=LevelConditionCheckCameraParam.js.map
