"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballBuffConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballBuffConfig_1 = require("../Config/PinballBuffConfig"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_通用.xlsx",
    TABLE = "PinballBuffConfig",
    COMMAND = "select BinData from `PinballBuffConfig` where BuffId=?",
    KEY_PREFIX = "PinballBuffConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballBuffConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPinballBuffConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPinballBuffConfigById.GetConfig(";
exports.configPinballBuffConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            f = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (f) {
            if (o) {
                var t = KEY_PREFIX + `#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (C) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (f = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["BuffId", n])) {
                t = void 0;
                if ([f, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["BuffId", n]), f) {
                    const C = PinballBuffConfig_1.PinballBuffConfig.getRootAsPinballBuffConfig(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(t.buffer)));
                    return o && (f = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(f, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballBuffConfigById.js.map
