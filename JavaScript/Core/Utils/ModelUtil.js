"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ModelUtil = void 0;
const Log_1 = require("../Common/Log");
DataTableUtil_1 = require("./DataTableUtil");
class ModelUtil
{
    static GetModelConfig(t)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(0, t.toString())
    }
    static GetUiModelRotateSettings(t)
    {
        return DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(30, t)
    }
    static GetSoftSkeletalMesh(t)
    {
        var e = this.GetModelConfig(t);
        if (e) return e.网格体;
        Log_1.Log.CheckError() && Log_1.Log.Error("ModelUtil", 10, "加载模型配置数据失败", ["ModelId", t])
    }
}
exports.ModelUtil = ModelUtil;
//# sourceMappingURL=ModelUtil.js.map
