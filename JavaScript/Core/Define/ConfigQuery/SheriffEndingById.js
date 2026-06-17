"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSheriffEndingById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SheriffEnding_1 = require("../Config/SheriffEnding"),
    DB = "db_sheriff.db",
    FILE = "m.明慎台系统.xlsx",
    TABLE = "SheriffEnding",
    COMMAND = "select BinData from `SheriffEnding` where Id=?",
    KEY_PREFIX = "SheriffEndingById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffEndingById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffEndingById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSheriffEndingById.GetConfig(";
exports.configSheriffEndingById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            f = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (i) {
                var e = KEY_PREFIX + `#${n})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                e = void 0;
                if ([f, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), f) {
                    const t = SheriffEnding_1.SheriffEnding.getRootAsSheriffEnding(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(e.buffer)));
                    return i && (f = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SheriffEndingById.js.map
