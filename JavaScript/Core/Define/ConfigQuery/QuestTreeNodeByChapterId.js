"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configQuestTreeNodeByChapterId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    QuestTreeNode_1 = require("../Config/QuestTreeNode"),
    DB = "db_questtree.db",
    FILE = "r.任务树.xlsx",
    TABLE = "QuestTreeNode",
    COMMAND = "select BinData from `QuestTreeNode` where ChapterId=?",
    KEY_PREFIX = "QuestTreeNodeByChapterId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configQuestTreeNodeByChapterId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configQuestTreeNodeByChapterId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configQuestTreeNodeByChapterId.GetConfigList(";
exports.configQuestTreeNodeByChapterId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${e})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var i = KEY_PREFIX + `#${e})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ChapterId", e]))
                        break;
                    var r = void 0;
                    if ([n, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ChapterId",
                        e]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = QuestTreeNode_1.QuestTreeNode.getRootAsQuestTreeNode(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(r.buffer)));
                    C.push(r)
                }
                return o && (i = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=QuestTreeNodeByChapterId.js.map
