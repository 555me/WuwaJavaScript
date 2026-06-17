"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomManagePlanV2ByFetterId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomManagePlanV2_1 = require("../Config/PhantomManagePlanV2"),
    DB = "db_phantommanageplan.db",
    FILE = "s.声骸管理方案.xlsx",
    TABLE = "PhantomManagePlanV2",
    COMMAND = "select BinData from `PhantomManagePlanV2` where FetterId=?",
    KEY_PREFIX = "PhantomManagePlanV2ByFetterId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanV2ByFetterId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanV2ByFetterId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configPhantomManagePlanV2ByFetterId.GetConfigList(";
exports.configPhantomManagePlanV2ByFetterId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${n})`),
            a = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (o) {
                var e = KEY_PREFIX + `#${n})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["FetterId", n]))
                break;
                    var i = void 0;
                    if ([a, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["FetterId", n]),
                        !a) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    i = PhantomManagePlanV2_1.PhantomManagePlanV2.getRootAsPhantomManagePlanV2(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(i.buffer)));
                    g.push(i)
                }
                return o && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomManagePlanV2ByFetterId.js.map
