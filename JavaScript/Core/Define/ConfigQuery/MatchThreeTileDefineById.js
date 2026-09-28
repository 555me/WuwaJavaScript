"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMatchThreeTileDefineById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MatchThreeTileDefine_1 = require("../Config/MatchThreeTileDefine");
DB = "db_matchthree.db";
FILE = "s.三消活动局内.xlsx";
TABLE = "MatchThreeTileDefine";
COMMAND = "select BinData from `MatchThreeTileDefine` where Id=?";
KEY_PREFIX = "MatchThreeTileDefineById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMatchThreeTileDefineById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMatchThreeTileDefineById.GetConfig");
CONFIG_STAT_PREFIX = "configMatchThreeTileDefineById.GetConfig(";
exports.configMatchThreeTileDefineById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (e; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`);
        i = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (n)
            {
                var t = KEY_PREFIX + `#${e})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (f) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e]))
            {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), i)
                {
                    const f = MatchThreeTileDefine_1.MatchThreeTileDefine.getRootAsMatchThreeTileDefine(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (i = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, f)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MatchThreeTileDefineById.js.map
