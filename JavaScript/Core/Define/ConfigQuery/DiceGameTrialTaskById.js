"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDiceGameTrialTaskById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DiceGameTrialTask_1 = require("../Config/DiceGameTrialTask");
DB = "db_dicegame.db";
FILE = "t.骰子玩法_局内效果.xlsx";
TABLE = "DiceGameTrialTask";
COMMAND = "select BinData from `DiceGameTrialTask` where Id=?";
KEY_PREFIX = "DiceGameTrialTaskById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDiceGameTrialTaskById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDiceGameTrialTaskById.GetConfig");
CONFIG_STAT_PREFIX = "configDiceGameTrialTaskById.GetConfig(";
exports.configDiceGameTrialTaskById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (i; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`);
        n = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var a = KEY_PREFIX + `#${i})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (t) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i]))
            {
                a = void 0;
                if ([n, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), n)
                {
                    const t = DiceGameTrialTask_1.DiceGameTrialTask.getRootAsDiceGameTrialTask(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return o && (n = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, t)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DiceGameTrialTaskById.js.map
