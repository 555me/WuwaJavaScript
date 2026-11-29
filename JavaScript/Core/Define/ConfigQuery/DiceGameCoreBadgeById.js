"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDiceGameCoreBadgeById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DiceGameCoreBadge_1 = require("../Config/DiceGameCoreBadge");
DB = "db_dicegame.db";
FILE = "t.骰子玩法_局外.xlsx";
TABLE = "DiceGameCoreBadge";
COMMAND = "select BinData from `DiceGameCoreBadge` where Id=?";
KEY_PREFIX = "DiceGameCoreBadgeById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDiceGameCoreBadgeById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDiceGameCoreBadgeById.GetConfig");
CONFIG_STAT_PREFIX = "configDiceGameCoreBadgeById.GetConfig(";
exports.configDiceGameCoreBadgeById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (e; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`);
        n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var t = KEY_PREFIX + `#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e]))
            {
                t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), n)
                {
                    const a = DiceGameCoreBadge_1.DiceGameCoreBadge.getRootAsDiceGameCoreBadge(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (n = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DiceGameCoreBadgeById.js.map
