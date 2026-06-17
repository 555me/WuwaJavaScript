"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTrapDefenseBatchConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TrapDefenseBatchConfig_1 = require("../Config/TrapDefenseBatchConfig"),
    DB = "db_trapdefensebatchconfig.db",
    FILE = "k.可视化编辑/c.Csv/t.塔防波次配置/*.csv*",
    TABLE = "TrapDefenseBatchConfig",
    COMMAND = "select BinData from `TrapDefenseBatchConfig` where Id=?",
    KEY_PREFIX = "TrapDefenseBatchConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseBatchConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configTrapDefenseBatchConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configTrapDefenseBatchConfigById.GetConfig(";
exports.configTrapDefenseBatchConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            t = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var i = KEY_PREFIX + `#${n})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (f) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), f
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t) {
                    const f = TrapDefenseBatchConfig_1.TrapDefenseBatchConfig.getRootAsTrapDefenseBatchConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return o && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, f)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TrapDefenseBatchConfigById.js.map
