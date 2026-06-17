"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configEdgeRunnerTagById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    EdgeRunnerTag_1 = require("../Config/EdgeRunnerTag"),
    DB = "db_edgerunner.db",
    FILE = "b.边缘行者联动.xlsx",
    TABLE = "EdgeRunnerTag",
    COMMAND = "select BinData from `EdgeRunnerTag` where Id=?",
    KEY_PREFIX = "EdgeRunnerTagById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configEdgeRunnerTagById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configEdgeRunnerTagById.GetConfig"),
    CONFIG_STAT_PREFIX = "configEdgeRunnerTagById.GetConfig(";
exports.configEdgeRunnerTagById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            g = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (g) {
            if (o) {
                var i = KEY_PREFIX + `#${n})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (g = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                i = void 0;
                if ([g, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), g) {
                    const t = EdgeRunnerTag_1.EdgeRunnerTag.getRootAsEdgeRunnerTag(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(i.buffer)));
                    return o && (g = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=EdgeRunnerTagById.js.map
