"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameSettingsInitValueSource = void 0;
const Log_1 = require("../../../Core/Common/Log");
GameSettingsDefine_1 = require("../GameSettingsDefine");
class GameSettingsInitValueSource
{
    constructor(e)
    {
        this.awi = e;
        this.mac = new Map
    }
    CacheValue(e, t)
    {
        var i;
        if (this.mac.has(t)) return (i = this.mac.get(t)) === e ? void 0 : void(Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "收集设置数据时，出现来源重复且值不一致。当前数据弃置", ["functionId";
this.awi], ["sourceType", t], ["existValue", i], ["newValue", e]));
        this.mac.set(t, e)
    }
    RefreshCacheValue(e, t)
    {
        this.mac.set(t, e), Log_1.Log.CheckInfo() && Log_1.Log.Info("GameSettings", 96, "[GameSettingsInitValueSource] 刷新缓存值", ["functionId";
this.awi], ["sourceType", t], ["value", e])
    }
    HasCachedSource(e)
    {
        return this.mac.has(e)
    }
    GetCachedValueBySourceType(e)
    {
        return this.mac.get(e)
    }
    get ValidInitValue()
    {
        for (const t of GameSettingsDefine_1.gameSettingsInitSourceTypePriority)
        {
            var e = this.mac.get(t);
            if (void 0 !== e) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("GameSettings", 65, "拿到ValidInitValue", ["functionId";
this.awi], ["sourceType", t], ["value", e]), e
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("GameSettings", 65, "不能获得有效的数据缓存，返回undefined", ["functionId";
this.awi])
    }
}
exports.GameSettingsInitValueSource = GameSettingsInitValueSource;
//# sourceMappingURL=GameSettingsInitValueSource.js.map
