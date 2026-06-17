"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomManagePlanConfigByType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomManagePlanConfig_1 = require("../Config/PhantomManagePlanConfig"),
    DB = "db_phantommanageplan.db",
    FILE = "s.声骸管理方案.xlsx",
    TABLE = "PhantomManagePlanConfig",
    COMMAND = "select BinData from `PhantomManagePlanConfig` where Type=?",
    KEY_PREFIX = "PhantomManagePlanConfigByType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanConfigByType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanConfigByType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configPhantomManagePlanConfigByType.GetConfigList(";
exports.configPhantomManagePlanConfigByType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${n})`),
            a = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (o) {
                var t = KEY_PREFIX + `#${n})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Type", n])) break;
                    var e = void 0;
                    if ([a, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Type", n]), !a)
                        return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                            getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                            .Stop();
                    e = PhantomManagePlanConfig_1.PhantomManagePlanConfig.getRootAsPhantomManagePlanConfig(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    g.push(e)
                }
                return o && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomManagePlanConfigByType.js.map
