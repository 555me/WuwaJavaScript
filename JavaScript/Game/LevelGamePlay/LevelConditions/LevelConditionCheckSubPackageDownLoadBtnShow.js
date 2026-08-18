"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelConditionCheckSubPackageDownLoadBtnShow = void 0;
const ModelManager_1 = require("../../Manager/ModelManager");
LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckSubPackageDownLoadBtnShow extends LevelGeneralBase_1.LevelConditionBase
{
    Check(e, a)
    {
        return !0 === ModelManager_1.ModelManager.SubPackageDownLoadModel?.NeedShowBattleViewButton()
    }
}
exports.LevelConditionCheckSubPackageDownLoadBtnShow = LevelConditionCheckSubPackageDownLoadBtnShow;
//# sourceMappingURL=LevelConditionCheckSubPackageDownLoadBtnShow.js.map
