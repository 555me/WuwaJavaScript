"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPinballDamageAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PinballDamage_1 = require("../Config/PinballDamage"),
    DB = "db_pinballbattle.db",
    FILE = "x.星弹奇游_局内.xlsx",
    TABLE = "PinballDamage",
    COMMAND = "select BinData from `PinballDamage`",
    KEY_PREFIX = "PinballDamageAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPinballDamageAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPinballDamageAll.GetConfigList");
exports.configPinballDamageAll = {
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
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (a) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), a
            }
            const a = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([o, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = PinballDamage_1.PinballDamage.getRootAsPinballDamage(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(t.buffer)));
                a.push(t)
            }
            return n && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, a, a.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PinballDamageAll.js.map
