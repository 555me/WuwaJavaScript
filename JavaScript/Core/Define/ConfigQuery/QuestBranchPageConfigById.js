"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configQuestBranchPageConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    QuestBranchPageConfig_1 = require("../Config/QuestBranchPageConfig"),
    DB = "db_questmultiline.db",
    FILE = "r.任务分线.xlsx",
    TABLE = "QuestBranchPageConfig",
    COMMAND = "select BinData from `QuestBranchPageConfig` where Id=?",
    KEY_PREFIX = "QuestBranchPageConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configQuestBranchPageConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configQuestBranchPageConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configQuestBranchPageConfigById.GetConfig(";
exports.configQuestBranchPageConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var t = KEY_PREFIX + `#${n})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                t = void 0;
                if ([i, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), i) {
                    const g = QuestBranchPageConfig_1.QuestBranchPageConfig.getRootAsQuestBranchPageConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (i = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, g)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=QuestBranchPageConfigById.js.map
