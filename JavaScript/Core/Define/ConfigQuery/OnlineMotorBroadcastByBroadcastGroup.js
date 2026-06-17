"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configOnlineMotorBroadcastByBroadcastGroup = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    OnlineMotorBroadcast_1 = require("../Config/OnlineMotorBroadcast"),
    DB = "db.onlinemotor.db",
    FILE = "l.联机摩托跑酷.xlsx",
    TABLE = "OnlineMotorBroadcast",
    COMMAND = "select BinData from `OnlineMotorBroadcast` where BroadcastGroup=?",
    KEY_PREFIX = "OnlineMotorBroadcastByBroadcastGroup",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configOnlineMotorBroadcastByBroadcastGroup.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configOnlineMotorBroadcastByBroadcastGroup.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configOnlineMotorBroadcastByBroadcastGroup.GetConfigList(";
exports.configOnlineMotorBroadcastByBroadcastGroup = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var a = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (e) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const e = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["BroadcastGroup", o]))
                        break;
                    var r = void 0;
                    if ([i, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "BroadcastGroup", o
                        ]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = OnlineMotorBroadcast_1.OnlineMotorBroadcast.getRootAsOnlineMotorBroadcast(
                        new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    e.push(r)
                }
                return t && (a = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, e, e.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=OnlineMotorBroadcastByBroadcastGroup.js.map
