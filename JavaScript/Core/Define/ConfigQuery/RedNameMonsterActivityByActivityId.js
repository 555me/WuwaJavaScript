"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configRedNameMonsterActivityByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
RedNameMonsterActivity_1 = require("../Config/RedNameMonsterActivity");
DB = "db_rednamemonster.db";
FILE = "h.红名战斗.xlsx";
TABLE = "RedNameMonsterActivity";
COMMAND = "select BinData from `RedNameMonsterActivity` where ActivityId=?";
KEY_PREFIX = "RedNameMonsterActivityByActivityId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRedNameMonsterActivityByActivityId.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRedNameMonsterActivityByActivityId.GetConfig");
CONFIG_STAT_PREFIX = "configRedNameMonsterActivityByActivityId.GetConfig(";
exports.configRedNameMonsterActivityByActivityId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (t; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`);
        e = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (i)
            {
                var n = KEY_PREFIX + `#${t})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (a) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", t]))
            {
                n = void 0;
                if ([e, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", t]), e)
                {
                    const a = RedNameMonsterActivity_1.RedNameMonsterActivity.getRootAsRedNameMonsterActivity(new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                    return i && (e = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RedNameMonsterActivityByActivityId.js.map
