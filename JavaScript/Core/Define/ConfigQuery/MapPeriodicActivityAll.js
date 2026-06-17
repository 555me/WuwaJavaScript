"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMapPeriodicActivityAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MapPeriodicActivity_1 = require("../Config/MapPeriodicActivity"),
    DB = "db_map.db",
    FILE = "d.地图.xlsx",
    TABLE = "MapPeriodicActivity",
    COMMAND = "select BinData from `MapPeriodicActivity`",
    KEY_PREFIX = "MapPeriodicActivityAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMapPeriodicActivityAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMapPeriodicActivityAll.GetConfigList");
exports.configMapPeriodicActivityAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i = !0) => {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), o =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (i) {
                var t = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([o, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = MapPeriodicActivity_1.MapPeriodicActivity.getRootAsMapPeriodicActivity(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(n.buffer)));
                e.push(n)
            }
            return i && (t = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(t, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MapPeriodicActivityAll.js.map
