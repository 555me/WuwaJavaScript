"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComboTimelineStorage = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
IGlobal_1 = require("../../../../UniverseEditor/Interface/IGlobal");
class ComboTimelineStorage
{
    static XAv(e)
    {
        return UE.KismetSystemLibrary.ConvertToAbsolutePath("" + UE.KismetSystemLibrary.GetProjectDirectory() + IGlobal_1.globalConfig.CombatOperationCaptureDir) + `/${e}.json`
    }
    static WriteConfig(e)
    {
        var o = this.XAv(e.Id);
        e = JSON.stringify(e);
        e = UE.KuroStaticLibrary.SaveStringToFile(e, o);
        return e ? Log_1.Log.CheckInfo() && Log_1.Log.Info("ComboTimeline", 96, "[ComboTimeline] 写文件成功", ["Path", o]) : Log_1.Log.CheckError() && Log_1.Log.Error("ComboTimeline", 96, "[ComboTimeline] 写文件失败", ["Path", o]), e
    }
    static ReadConfig(o)
    {
        var o = this.XAv(o);
        e = (0, puerts_1.$ref)("");
        if (UE.KuroStaticLibrary.LoadFileToString(e, o))
        {
            e = (0, puerts_1.$unref)(e);
            try
            {
                return JSON.parse(e)
            }
            catch (e)
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("ComboTimeline", 96, "[ComboTimeline] 解析配置失败", ["Path", o], ["Error", String(e)])
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("ComboTimeline", 96, "[ComboTimeline] 读文件失败", ["Path", o])
    }
}
exports.ComboTimelineStorage = ComboTimelineStorage;
//# sourceMappingURL=ComboTimelineStorage.js.map
