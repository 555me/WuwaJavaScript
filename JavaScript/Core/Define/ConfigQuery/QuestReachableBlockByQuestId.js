"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configQuestReachableBlockByQuestId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
QuestReachableBlock_1 = require("../Config/QuestReachableBlock");
DB = "db_questreachableblock.db";
FILE = "UniverseEditor/QuestRefMapBlockConfig/QuestReachableBlock.csv";
TABLE = "QuestReachableBlock";
COMMAND = "select BinData from `QuestReachableBlock` where QuestId=?";
KEY_PREFIX = "QuestReachableBlockByQuestId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configQuestReachableBlockByQuestId.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configQuestReachableBlockByQuestId.GetConfig");
CONFIG_STAT_PREFIX = "configQuestReachableBlockByQuestId.GetConfig(";
exports.configQuestReachableBlockByQuestId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (e; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`);
        n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var i = KEY_PREFIX + `#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["QuestId", e]))
            {
                i = void 0;
                if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QuestId", e]), n)
                {
                    const a = QuestReachableBlock_1.QuestReachableBlock.getRootAsQuestReachableBlock(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return o && (n = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=QuestReachableBlockByQuestId.js.map
