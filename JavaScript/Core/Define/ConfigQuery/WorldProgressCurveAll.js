"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configWorldProgressCurveAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    WorldProgressCurve_1 = require("../Config/WorldProgressCurve"),
    DB = "db_anniversaryt.db",
    FILE = "z.周年庆主题活动.xlsx",
    TABLE = "WorldProgressCurve",
    COMMAND = "select BinData from `WorldProgressCurve`",
    KEY_PREFIX = "WorldProgressCurveAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWorldProgressCurveAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configWorldProgressCurveAll.GetConfigList");
exports.configWorldProgressCurveAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var r;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), r =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var n = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([r, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !r)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = WorldProgressCurve_1.WorldProgressCurve.getRootAsWorldProgressCurve(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(t.buffer)));
                e.push(t)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WorldProgressCurveAll.js.map
