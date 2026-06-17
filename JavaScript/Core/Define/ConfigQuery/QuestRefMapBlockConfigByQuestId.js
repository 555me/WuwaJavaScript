"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configQuestRefMapBlockConfigByQuestId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    QuestRefMapBlockConfig_1 = require("../Config/QuestRefMapBlockConfig"),
    DB = "db_questrefmapblock.db",
    FILE = "UniverseEditor/QuestRefMapBlockConfig/QuestRefMapBlock.csv",
    TABLE = "QuestRefMapBlockConfig",
    COMMAND = "select BinData from `QuestRefMapBlockConfig` where QuestId=?",
    KEY_PREFIX = "QuestRefMapBlockConfigByQuestId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configQuestRefMapBlockConfigByQuestId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configQuestRefMapBlockConfigByQuestId.GetConfig"),
    CONFIG_STAT_PREFIX = "configQuestRefMapBlockConfigByQuestId.GetConfig(";
exports.configQuestRefMapBlockConfigByQuestId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (f) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["QuestId", o])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QuestId", o]), t) {
                    const f = QuestRefMapBlockConfig_1.QuestRefMapBlockConfig.getRootAsQuestRefMapBlockConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return e && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=QuestRefMapBlockConfigByQuestId.js.map
