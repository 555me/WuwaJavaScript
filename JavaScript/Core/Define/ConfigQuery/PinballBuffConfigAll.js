"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballBuffConfigAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballBuffConfig_1 = require("../Config/PinballBuffConfig"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_通用.xlsx",
    TABLE = "PinballBuffConfig",
    COMMAND = "select BinData from `PinballBuffConfig`",
    KEY_PREFIX = "PinballBuffConfigAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballBuffConfigAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPinballBuffConfigAll.GetConfigList");
exports.configPinballBuffConfigAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n = !0) => {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), o =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (n) {
                var i = KEY_PREFIX + ")";
                const f = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (f) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), f
            }
            const f = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([o, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = PinballBuffConfig_1.PinballBuffConfig.getRootAsPinballBuffConfig(new byte_buffer_1
                    .ByteBuffer(new Uint8Array(t.buffer)));
                f.push(t)
            }
            return n && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, f, f.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballBuffConfigAll.js.map
