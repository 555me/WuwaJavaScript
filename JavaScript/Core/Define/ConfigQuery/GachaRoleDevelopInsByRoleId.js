"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configGachaRoleDevelopInsByRoleId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    GachaRoleDevelopIns_1 = require("../Config/GachaRoleDevelopIns"),
    DB = "db_gacharoledevelop.db",
    FILE = "d.当期卡池角色养成推荐.xlsx",
    TABLE = "GachaRoleDevelopIns",
    COMMAND = "select BinData from `GachaRoleDevelopIns` where RoleId=?",
    KEY_PREFIX = "GachaRoleDevelopInsByRoleId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configGachaRoleDevelopInsByRoleId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configGachaRoleDevelopInsByRoleId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configGachaRoleDevelopInsByRoleId.GetConfigList(";
exports.configGachaRoleDevelopInsByRoleId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (e) {
                var t = KEY_PREFIX + `#${o})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (l) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), l
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const l = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleId", o])) break;
                    var a = void 0;
                    if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", o]), !
                        i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = GachaRoleDevelopIns_1.GachaRoleDevelopIns.getRootAsGachaRoleDevelopIns(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(a.buffer)));
                    l.push(a)
                }
                return e && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, l, l.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GachaRoleDevelopInsByRoleId.js.map
