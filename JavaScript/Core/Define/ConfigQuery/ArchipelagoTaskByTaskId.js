"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configArchipelagoTaskByTaskId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
ArchipelagoTask_1 = require("../Config/ArchipelagoTask");
DB = "db_archipelago.db";
FILE = "q.千岛路书4.0.xlsx";
TABLE = "ArchipelagoTask";
COMMAND = "select BinData from `ArchipelagoTask` where TaskId=?";
KEY_PREFIX = "ArchipelagoTaskByTaskId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoTaskByTaskId.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configArchipelagoTaskByTaskId.GetConfig");
CONFIG_STAT_PREFIX = "configArchipelagoTaskByTaskId.GetConfig(";
exports.configArchipelagoTaskByTaskId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        a = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a)
        {
            if (i)
            {
                var e = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["TaskId", o]))
            {
                e = void 0;
                if ([a, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["TaskId", o]), a)
                {
                    const t = ArchipelagoTask_1.ArchipelagoTask.getRootAsArchipelagoTask(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return i && (a = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, t)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ArchipelagoTaskByTaskId.js.map
