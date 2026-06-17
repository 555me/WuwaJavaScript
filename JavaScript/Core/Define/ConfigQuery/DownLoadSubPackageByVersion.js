"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDownLoadSubPackageByVersion = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DownLoadSubPackage_1 = require("../Config/DownLoadSubPackage"),
    DB = "db_download.db",
    FILE = "b.包体管理.xlsx",
    TABLE = "DownLoadSubPackage",
    COMMAND = "select BinData from `DownLoadSubPackage` where Version=?",
    KEY_PREFIX = "DownLoadSubPackageByVersion",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDownLoadSubPackageByVersion.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configDownLoadSubPackageByVersion.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configDownLoadSubPackageByVersion.GetConfigList(";
exports.configDownLoadSubPackageByVersion = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (g) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Version", o])) break;
                    var a = void 0;
                    if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Version", o]),
                        !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = DownLoadSubPackage_1.DownLoadSubPackage.getRootAsDownLoadSubPackage(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    g.push(a)
                }
                return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DownLoadSubPackageByVersion.js.map
