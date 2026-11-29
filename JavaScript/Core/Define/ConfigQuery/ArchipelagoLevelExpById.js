"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configArchipelagoLevelExpById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ArchipelagoLevelExp_1 = require("../Config/ArchipelagoLevelExp");
DB = "db_archipelago.db";
FILE = "q.千岛路书4.0.xlsx";
TABLE = "ArchipelagoLevelExp";
COMMAND = "select BinData from `ArchipelagoLevelExp` where Id=?";
KEY_PREFIX = "ArchipelagoLevelExpById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoLevelExpById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoLevelExpById.GetConfig");
CONFIG_STAT_PREFIX = "configArchipelagoLevelExpById.GetConfig(";
exports.configArchipelagoLevelExpById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; e = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (e)
            {
                var t = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), n)
                {
                    const g = ArchipelagoLevelExp_1.ArchipelagoLevelExp.getRootAsArchipelagoLevelExp(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return e && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, g)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ArchipelagoLevelExpById.js.map
