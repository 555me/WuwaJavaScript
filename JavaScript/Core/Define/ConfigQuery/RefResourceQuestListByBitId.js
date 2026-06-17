"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRefResourceQuestListByBitId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RefResourceQuestList_1 = require("../Config/RefResourceQuestList"),
    DB = "db_refresourcequestlist.db",
    FILE = "UniverseEditor/QuestRefMapBlockConfig/RefResourceQuestList.csv",
    TABLE = "RefResourceQuestList",
    COMMAND = "select BinData from `RefResourceQuestList` where BitId=?",
    KEY_PREFIX = "RefResourceQuestListByBitId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRefResourceQuestListByBitId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRefResourceQuestListByBitId.GetConfig"),
    CONFIG_STAT_PREFIX = "configRefResourceQuestListByBitId.GetConfig(";
exports.configRefResourceQuestListByBitId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (o) {
                var n = KEY_PREFIX + `#${e})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (f) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["BitId", e])) {
                n = void 0;
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["BitId", e]), i) {
                    const f = RefResourceQuestList_1.RefResourceQuestList.getRootAsRefResourceQuestList(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                    return o && (i = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RefResourceQuestListByBitId.js.map
