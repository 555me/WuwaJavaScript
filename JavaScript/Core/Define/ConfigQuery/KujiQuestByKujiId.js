"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configKujiQuestByKujiId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    KujiQuest_1 = require("../Config/KujiQuest"),
    DB = "db_wuwukuji.db",
    FILE = "w.呜呜一番赏.xlsx",
    TABLE = "KujiQuest",
    COMMAND = "select BinData from `KujiQuest` where KujiId=?",
    KEY_PREFIX = "KujiQuestByKujiId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configKujiQuestByKujiId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configKujiQuestByKujiId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configKujiQuestByKujiId.GetConfigList(";
exports.configKujiQuestByKujiId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${i})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (o) {
                var e = KEY_PREFIX + `#${i})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (f) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair)) {
                const f = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["KujiId", i])) break;
                    var C = void 0;
                    if ([n, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["KujiId", i]), !
                        n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    C = KujiQuest_1.KujiQuest.getRootAsKujiQuest(new byte_buffer_1.ByteBuffer(new Uint8Array(C
                        .buffer)));
                    f.push(C)
                }
                return o && (e = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, f, f.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=KujiQuestByKujiId.js.map
