"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configHiddenQuestWhiteByQuestId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    HiddenQuestWhite_1 = require("../Config/HiddenQuestWhite"),
    DB = "db_download.db",
    FILE = "b.包体管理.xlsx",
    TABLE = "HiddenQuestWhite",
    COMMAND = "select BinData from `HiddenQuestWhite` where QuestId=?",
    KEY_PREFIX = "HiddenQuestWhiteByQuestId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configHiddenQuestWhiteByQuestId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configHiddenQuestWhiteByQuestId.GetConfig"),
    CONFIG_STAT_PREFIX = "configHiddenQuestWhiteByQuestId.GetConfig(";
exports.configHiddenQuestWhiteByQuestId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            n = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (t) {
                var i = KEY_PREFIX + `#${e})`;
                const d = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (d) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), d
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["QuestId", e])) {
                i = void 0;
                if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["QuestId", e]), n) {
                    const d = HiddenQuestWhite_1.HiddenQuestWhite.getRootAsHiddenQuestWhite(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(i.buffer)));
                    return t && (n = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, d)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), d
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=HiddenQuestWhiteByQuestId.js.map
