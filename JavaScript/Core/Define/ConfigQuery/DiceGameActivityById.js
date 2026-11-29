"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDiceGameActivityById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DiceGameActivity_1 = require("../Config/DiceGameActivity");
DB = "db_dicegame.db";
FILE = "t.骰子玩法_局外.xlsx";
TABLE = "DiceGameActivity";
COMMAND = "select BinData from `DiceGameActivity` where Id=?";
KEY_PREFIX = "DiceGameActivityById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDiceGameActivityById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDiceGameActivityById.GetConfig");
CONFIG_STAT_PREFIX = "configDiceGameActivityById.GetConfig(";
exports.configDiceGameActivityById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (i; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`);
        e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (o)
            {
                var n = KEY_PREFIX + `#${i})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i]))
            {
                n = void 0;
                if ([e, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), e)
                {
                    const a = DiceGameActivity_1.DiceGameActivity.getRootAsDiceGameActivity(new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                    return o && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DiceGameActivityById.js.map
