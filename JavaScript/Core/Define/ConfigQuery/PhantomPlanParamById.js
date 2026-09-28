"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configPhantomPlanParamById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
PhantomPlanParam_1 = require("../Config/PhantomPlanParam");
DB = "db_visionrecommend.db";
FILE = "h.幻象推荐.xlsx";
TABLE = "PhantomPlanParam";
COMMAND = "select BinData from `PhantomPlanParam` where Id=?";
KEY_PREFIX = "PhantomPlanParamById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomPlanParamById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomPlanParamById.GetConfig");
CONFIG_STAT_PREFIX = "configPhantomPlanParamById.GetConfig(";
exports.configPhantomPlanParamById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        t = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (o)
            {
                var i = KEY_PREFIX + `#${n})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (m) return a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t)
                {
                    const m = PhantomPlanParam_1.PhantomPlanParam.getRootAsPhantomPlanParam(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return o && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, m)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomPlanParamById.js.map
