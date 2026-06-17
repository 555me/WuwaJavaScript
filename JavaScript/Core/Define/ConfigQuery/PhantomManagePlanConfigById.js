"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomManagePlanConfigById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomManagePlanConfig_1 = require("../Config/PhantomManagePlanConfig"),
    DB = "db_phantommanageplan.db",
    FILE = "s.声骸管理方案.xlsx",
    TABLE = "PhantomManagePlanConfig",
    COMMAND = "select BinData from `PhantomManagePlanConfig` where Id=?",
    KEY_PREFIX = "PhantomManagePlanConfigById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanConfigById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanConfigById.GetConfig"),
    CONFIG_STAT_PREFIX = "configPhantomManagePlanConfigById.GetConfig(";
exports.configPhantomManagePlanConfigById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var a = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            t = (a?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var i = KEY_PREFIX + `#${n})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (e) return a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                i = void 0;
                if ([t, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t) {
                    const e = PhantomManagePlanConfig_1.PhantomManagePlanConfig
                        .getRootAsPhantomManagePlanConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(i
                            .buffer)));
                    return o && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), a?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        a?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomManagePlanConfigById.js.map
