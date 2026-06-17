"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTeleportInterceptByEntityConfigId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TeleportIntercept_1 = require("../Config/TeleportIntercept"),
    DB = "db_download.db",
    FILE = "b.包体管理.xlsx",
    TABLE = "TeleportIntercept",
    COMMAND = "select BinData from `TeleportIntercept` where EntityConfigId = ?",
    KEY_PREFIX = "TeleportInterceptByEntityConfigId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTeleportInterceptByEntityConfigId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configTeleportInterceptByEntityConfigId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configTeleportInterceptByEntityConfigId.GetConfigList(";
exports.configTeleportInterceptByEntityConfigId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${t})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var i = KEY_PREFIX + `#${t})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["EntityConfigId", t]))
                        break;
                    var r = void 0;
                    if ([e, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "EntityConfigId", t
                        ]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = TeleportIntercept_1.TeleportIntercept.getRootAsTeleportIntercept(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(r.buffer)));
                    C.push(r)
                }
                return o && (i = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C, C.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TeleportInterceptByEntityConfigId.js.map
