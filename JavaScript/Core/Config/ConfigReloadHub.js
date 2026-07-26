"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ConfigReloadHub = void 0;
const Log_1 = require("../Common/Log");
class ConfigReloadHub
{
    static RegisterReloadCallback(e, g)
    {
        if (e && "string" == typeof e && "" !== e.trim())
        {
            let o = this.Dto.get(e);
            o || (o = new Set; this.Dto.set(e, o)), o.add(g), Log_1.Log.CheckInfo() && Log_1.Log.Info("Config", 103, "[热更] 已注册热更回调", ["db", e], ["当前回调数量", o.size])
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Config", 103, "[ConfigReloadHub] RegisterReloadCallback dbName 无效", ["dbName", e])
    }
    static UnregisterReloadCallback(o, e)
    {
        var g = this.Dto.get(o);
        g && g.delete(e), Log_1.Log.CheckInfo() && Log_1.Log.Info("Config", 103, "[热更] 已注销热更回调", ["db", o], ["剩余回调数量", g ? g.size : -1])
    }
    static EmitReload(e)
    {
        var o = this.Dto.get(e);
        if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Config", 103, "[热更] 开始触发热更回调", ["db", e], ["待执行回调数量", o ? o.size : 0]), o && 0 !== o.size)
        {
            for (const g of o) try
            {
                g()
            }
            catch (o)
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("Config", 103, "[ConfigReloadHub] 重载回调执行失败", ["dbName", e], ["error", o instanceof Error ? o.stack ?? o.message : String(o)])
            }
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Config", 103, "[ConfigReloadHub] 已触发重载回调", ["dbName", e])
        }
    }
}(exports.ConfigReloadHub = ConfigReloadHub).Dto = new Map;
//# sourceMappingURL=ConfigReloadHub.js.map
