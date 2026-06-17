"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configConsumptiveActivityAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ConsumptiveActivity_1 = require("../Config/ConsumptiveActivity"),
    DB = "db_consumptiveactivity.db",
    FILE = "l.累消活动.xlsx",
    TABLE = "ConsumptiveActivity",
    COMMAND = "select BinData from `ConsumptiveActivity`",
    KEY_PREFIX = "ConsumptiveActivityAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configConsumptiveActivityAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configConsumptiveActivityAll.GetConfigList");
exports.configConsumptiveActivityAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t = !0) => {
        var i;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), i =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (t) {
                var o = KEY_PREFIX + ")";
                const e = ConfigCommon_1.ConfigCommon.GetConfig(o);
                if (e) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), e
            }
            const e = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([i, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !i)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = ConsumptiveActivity_1.ConsumptiveActivity.getRootAsConsumptiveActivity(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(n.buffer)));
                e.push(n)
            }
            return t && (o = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(o, e, e.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ConsumptiveActivityAll.js.map
