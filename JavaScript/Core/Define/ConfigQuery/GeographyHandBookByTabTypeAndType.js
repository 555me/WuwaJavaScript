"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configGeographyHandBookByTabTypeAndType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    GeographyHandBook_1 = require("../Config/GeographyHandBook"),
    DB = "db_handbook.db",
    FILE = "t.图鉴系统.xlsx",
    TABLE = "GeographyHandBook",
    COMMAND = "select BinData from `GeographyHandBook` where GeographyTabType=? and Type=?",
    KEY_PREFIX = "GeographyHandBookByTabTypeAndType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGeographyHandBookByTabTypeAndType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configGeographyHandBookByTabTypeAndType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configGeographyHandBookByTabTypeAndType.GetConfigList(";
exports.configGeographyHandBookByTabTypeAndType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n})`),
            a = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (e) {
                var t = KEY_PREFIX + `#${o}#${n})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (r) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair)) {
                const r = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["GeographyTabType",
                            o], ["Type", n])) break;
                    var g = void 0;
                    if ([a, g] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "GeographyTabType", o
                        ], ["Type", n]), !a) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i
                        ?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    g = GeographyHandBook_1.GeographyHandBook.getRootAsGeographyHandBook(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(g.buffer)));
                    r.push(g)
                }
                return e && (t = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, r, r
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GeographyHandBookByTabTypeAndType.js.map
