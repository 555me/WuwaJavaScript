"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRogueWeeklyBuffPoolByRelatedArtifactId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RogueWeeklyBuffPool_1 = require("../Config/RogueWeeklyBuffPool"),
    DB = "db_weeklyrogue.db",
    FILE = "r.肉鸽周常.xlsx",
    TABLE = "RogueWeeklyBuffPool",
    COMMAND = "select BinData from `RogueWeeklyBuffPool` where RelatedArtifactId=?",
    KEY_PREFIX = "RogueWeeklyBuffPoolByRelatedArtifactId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRogueWeeklyBuffPoolByRelatedArtifactId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configRogueWeeklyBuffPoolByRelatedArtifactId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configRogueWeeklyBuffPoolByRelatedArtifactId.GetConfigList(";
exports.configRogueWeeklyBuffPoolByRelatedArtifactId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (e) {
                var n = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (a) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RelatedArtifactId",
                            o])) break;
                    var f = void 0;
                    if ([i, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "RelatedArtifactId", o
                        ]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    f = RogueWeeklyBuffPool_1.RogueWeeklyBuffPool.getRootAsRogueWeeklyBuffPool(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(f.buffer)));
                    a.push(f)
                }
                return e && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RogueWeeklyBuffPoolByRelatedArtifactId.js.map
