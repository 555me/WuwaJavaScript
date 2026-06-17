"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSheriffCriminalById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SheriffCriminal_1 = require("../Config/SheriffCriminal"),
    DB = "db_sheriff.db",
    FILE = "m.明慎台系统.xlsx",
    TABLE = "SheriffCriminal",
    COMMAND = "select BinData from `SheriffCriminal` where Id=?",
    KEY_PREFIX = "SheriffCriminalById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffCriminalById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSheriffCriminalById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSheriffCriminalById.GetConfig(";
exports.configSheriffCriminalById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (i, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${i})`),
            f = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (n) {
                var e = KEY_PREFIX + `#${i})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (t) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, i, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", i])) {
                e = void 0;
                if ([f, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", i]), f) {
                    const t = SheriffCriminal_1.SheriffCriminal.getRootAsSheriffCriminal(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(e.buffer)));
                    return n && (f = KEY_PREFIX + `#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SheriffCriminalById.js.map
