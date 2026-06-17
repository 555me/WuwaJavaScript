"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configCoopRoleLevelAllLevelData = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    CoopRoleLevel_1 = require("../Config/CoopRoleLevel"),
    DB = "db_cooprolelevel.db",
    FILE = "c.3.2coop活动.xlsx",
    TABLE = "CoopRoleLevel",
    COMMAND = "select BinData from `CoopRoleLevel` where ActivityId=? AND CoopRoleId=?",
    KEY_PREFIX = "CoopRoleLevelAllLevelData",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configCoopRoleLevelAllLevelData.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configCoopRoleLevelAllLevelData.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configCoopRoleLevelAllLevelData.GetConfigList(";
exports.configCoopRoleLevelAllLevelData = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${e})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var C = KEY_PREFIX + `#${o}#${e})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (a) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, e, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o], [
                            "CoopRoleId", e
                        ])) break;
                    var l = void 0;
                    if ([n, l] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId",
                            o], ["CoopRoleId", e]), !n) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), t?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    l = CoopRoleLevel_1.CoopRoleLevel.getRootAsCoopRoleLevel(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(l.buffer)));
                    a.push(l)
                }
                return i && (C = KEY_PREFIX + `#${o}#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(C, a, a
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=CoopRoleLevelAllLevelData.js.map
