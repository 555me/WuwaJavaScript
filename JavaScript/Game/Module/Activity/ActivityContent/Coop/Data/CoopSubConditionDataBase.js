"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CoopSubConditionDataBase = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
class CoopSubConditionDataBase
{

    constructor(e, r)
    {

        this.Id = 0;
        this.Current = 0;
        this.Target = 0;
        this.TaskType = 0;
        this.Title = "";
        this.OnJumpClick = () =>
        {};
        this.Id = e;
        this.TaskType = r
    }
    IsShowJumpBtn()
    {

        return !1
    }
    IsTaskDone()
    {

        return !1
    }
    RefreshData(e)
    {}
    JumpMapMark(e, o)
    {

        const a = ConfigManager_1.ConfigManager.MapConfig.GetConfigMark(o);
        ControllerHolder_1.ControllerHolder.WorldMapController.OpenView(1, !1, void 0, (e, r) =>
        {

            e && (ModelManager_1.ModelManager.MapModel.CreateTempMapMark(o), ControllerHolder_1.ControllerHolder.WorldMapController.FocalMarkItem(a.ObjectType, o))
        })
    }
}
exports.CoopSubConditionDataBase = CoopSubConditionDataBase;
//# sourceMappingURL=CoopSubConditionDataBase.js.map
