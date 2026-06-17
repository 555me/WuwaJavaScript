"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSelectRoleItemPerformanceById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SelectRoleItemPerformance_1 = require("../Config/SelectRoleItemPerformance"),
    DB = "db_roleselectperformance.db",
    FILE = "z.自选道具表现.xlsx",
    TABLE = "SelectRoleItemPerformance",
    COMMAND = "select BinData from `SelectRoleItemPerformance` where Id=?",
    KEY_PREFIX = "SelectRoleItemPerformanceById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSelectRoleItemPerformanceById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSelectRoleItemPerformanceById.GetConfig"),
    CONFIG_STAT_PREFIX = "configSelectRoleItemPerformanceById.GetConfig(";
exports.configSelectRoleItemPerformanceById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var i = KEY_PREFIX + `#${e})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (r) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", e])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", e]), t) {
                    const r = SelectRoleItemPerformance_1.SelectRoleItemPerformance
                        .getRootAsSelectRoleItemPerformance(new byte_buffer_1.ByteBuffer(new Uint8Array(i
                            .buffer)));
                    return o && (t = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SelectRoleItemPerformanceById.js.map
