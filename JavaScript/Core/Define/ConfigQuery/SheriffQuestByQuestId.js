"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSheriffQuestByQuestId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SheriffQuest_1 = require("../Config/SheriffQuest"),
    DB = "db_sheriff.db",
    FILE = "m.明慎台系统.xlsx",
    TABLE = "SheriffQuest",
    COMMAND = "select BinData from `SheriffQuest` where QuestId=?",
    KEY_PREFIX = "SheriffQuestByQuestId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffQuestByQuestId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffQuestByQuestId.GetConfig"),
    CONFIG_STAT_PREFIX = "configSheriffQuestByQuestId.GetConfig(";
exports.configSheriffQuestByQuestId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (e) {
                var n = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (f) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["QuestId", o])) {
                n = void 0;
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QuestId", o]), i) {
                    const f = SheriffQuest_1.SheriffQuest.getRootAsSheriffQuest(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(n.buffer)));
                    return e && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SheriffQuestByQuestId.js.map
