"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiViewStorage = void 0;
const Log_1 = require("../../Core/Common/Log");
class UiTsInfo
{
    constructor()
    {
        this.Ctor = void 0;
        this.ResourceId = "";
        this.SourceType = void 0;
        this.DynamicDataCtor = void 0
    }
}
class UiViewStorage
{
    static GetUiTsInfo(e)
    {
        return UiViewStorage.hgr.get(e)
    }
    static RegisterUiTsInfo(e)
    {
        for (const i of e)
        {
            var o = i[0];
            try
            {
                UiViewStorage.hgr.set(o,
                {
                    Ctor: i[1],
                    ResourceId: i[2],
                    SourceType: i[3] ?? 0
                })
            }
            catch (e)
            {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiCore", 16, "[RegisterUiTsInfo]流程执行异常 1", e, ["error", e.message], ["ViewName", o]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16, "[RegisterUiTsInfo]流程执行异常 2", ["ViewName", o], ["error", e]);
                continue
            }
        }
    }
    static RegisterUiViewInfoDynamicData(e)
    {
        for (const r of e)
        {
            var o = r[0];
            i = UiViewStorage.hgr.get(o);
            i ? i.DynamicDataCtor = r[1] : Log_1.Log.CheckError() && Log_1.Log.Error("UiCore", 16, "[RegisterUiViewAbilities]界面信息不存在", ["ViewName", o])
        }
    }
}(exports.UiViewStorage = UiViewStorage).hgr = new Map;
//# sourceMappingURL=UiViewStorage.js.map
