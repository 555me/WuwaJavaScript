"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballDailyConfigAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballDailyConfig_1 = require("../Config/PinballDailyConfig"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_关卡.xlsx",
    TABLE = "PinballDailyConfig",
    COMMAND = "select BinData from `PinballDailyConfig`",
    KEY_PREFIX = "PinballDailyConfigAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballDailyConfigAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPinballDailyConfigAll.GetConfigList");
exports.configPinballDailyConfigAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (i = !0) => {
        var n;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), n =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (i) {
                var o = KEY_PREFIX + ")";
                const a = ConfigCommon_1.ConfigCommon.GetConfig(o);
                if (a) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), a
            }
            const a = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([n, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !n)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = PinballDailyConfig_1.PinballDailyConfig.getRootAsPinballDailyConfig(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(t.buffer)));
                a.push(t)
            }
            return i && (o = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(o, a, a.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballDailyConfigAll.js.map
