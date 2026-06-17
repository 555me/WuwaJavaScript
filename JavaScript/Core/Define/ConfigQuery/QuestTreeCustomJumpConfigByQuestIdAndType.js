"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configQuestTreeCustomJumpConfigByQuestIdAndType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    QuestTreeCustomJumpConfig_1 = require("../Config/QuestTreeCustomJumpConfig"),
    DB = "db_questtreecustomjumpconfig.db",
    FILE = "k.可视化编辑/c.Csv/r.任务树定制跳转/*.csv*",
    TABLE = "QuestTreeCustomJumpConfig",
    COMMAND = "select BinData from `QuestTreeCustomJumpConfig` where QuestId=? AND PreConditionType=?",
    KEY_PREFIX = "QuestTreeCustomJumpConfigByQuestIdAndType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configQuestTreeCustomJumpConfigByQuestIdAndType.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configQuestTreeCustomJumpConfigByQuestIdAndType.GetConfig"),
    CONFIG_STAT_PREFIX = "configQuestTreeCustomJumpConfigByQuestIdAndType.GetConfig(";
exports.configQuestTreeCustomJumpConfigByQuestIdAndType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${e})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var C = KEY_PREFIX + `#${o}#${e})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (m) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindString(handleId, 2, e, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["QuestId", o], ["PreConditionType", e])) {
                C = void 0;
                if ([i, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QuestId", o], [
                        "PreConditionType", e
                    ]), i) {
                    const m = QuestTreeCustomJumpConfig_1.QuestTreeCustomJumpConfig
                        .getRootAsQuestTreeCustomJumpConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                            .buffer)));
                    return n && (i = KEY_PREFIX + `#${o}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=QuestTreeCustomJumpConfigByQuestIdAndType.js.map
