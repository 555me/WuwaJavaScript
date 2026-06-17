"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomManagePlanV2All = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomManagePlanV2_1 = require("../Config/PhantomManagePlanV2"),
    DB = "db_phantommanageplan.db",
    FILE = "s.声骸管理方案.xlsx",
    TABLE = "PhantomManagePlanV2",
    COMMAND = "select BinData from `PhantomManagePlanV2`",
    KEY_PREFIX = "PhantomManagePlanV2All",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanV2All.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomManagePlanV2All.GetConfigList");
exports.configPhantomManagePlanV2All = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n = !0) => {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), o =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (n) {
                var t = KEY_PREFIX + ")";
                const i = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (i) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), i
            }
            const i = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var a = void 0;
                if ([o, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                a = PhantomManagePlanV2_1.PhantomManagePlanV2.getRootAsPhantomManagePlanV2(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(a.buffer)));
                i.push(a)
            }
            return n && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, i, i.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomManagePlanV2All.js.map
