"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configGuQinActivityParamById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
GuQinActivityParam_1 = require("../Config/GuQinActivityParam");
DB = "db_guqinactivity.db";
FILE = "q.清宵弹琴活动.xlsx";
TABLE = "GuQinActivityParam";
COMMAND = "select BinData from `GuQinActivityParam` where Id=?";
KEY_PREFIX = "GuQinActivityParamById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGuQinActivityParamById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configGuQinActivityParamById.GetConfig");
CONFIG_STAT_PREFIX = "configGuQinActivityParamById.GetConfig(";
exports.configGuQinActivityParamById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (i; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`);
        o = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (o)
        {
            if (n)
            {
                var a = KEY_PREFIX + `#${i})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            if (o = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i]))
            {
                a = void 0;
                if ([o, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), o)
                {
                    const e = GuQinActivityParam_1.GuQinActivityParam.getRootAsGuQinActivityParam(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return n && (o = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(o, e)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GuQinActivityParamById.js.map
