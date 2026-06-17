"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configCalabashSkinAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    CalabashSkin_1 = require("../Config/CalabashSkin"),
    DB = "db_calabash.db",
    FILE = "h.葫芦.xlsx",
    TABLE = "CalabashSkin",
    COMMAND = "select BinData from `CalabashSkin`",
    KEY_PREFIX = "CalabashSkinAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configCalabashSkinAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configCalabashSkinAll.GetConfigList");
exports.configCalabashSkinAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var n;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), n =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var i = KEY_PREFIX + ")";
                const a = ConfigCommon_1.ConfigCommon.GetConfig(i);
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
                t = CalabashSkin_1.CalabashSkin.getRootAsCalabashSkin(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(t.buffer)));
                a.push(t)
            }
            return o && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, a, a.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=CalabashSkinAll.js.map
