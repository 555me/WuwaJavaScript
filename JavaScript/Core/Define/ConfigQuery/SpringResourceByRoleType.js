"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configSpringResourceByRoleType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    SpringResource_1 = require("../Config/SpringResource"),
    DB = "db_sprintsign.db",
    FILE = "c.2.0春节签到.xlsx",
    TABLE = "SpringResource",
    COMMAND = "select BinData from `SpringResource` where RoleType=?",
    KEY_PREFIX = "SpringResourceByRoleType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSpringResourceByRoleType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSpringResourceByRoleType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configSpringResourceByRoleType.GetConfigList(";
exports.configSpringResourceByRoleType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (n) {
                var t = KEY_PREFIX + `#${o})`;
                const g = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (g) return e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), g
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const g = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleType", o]))
                break;
                    var r = void 0;
                    if ([i, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleType", o]),
                        !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    r = SpringResource_1.SpringResource.getRootAsSpringResource(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(r.buffer)));
                    g.push(r)
                }
                return n && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, g, g.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), g
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SpringResourceByRoleType.js.map
