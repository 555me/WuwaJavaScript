"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleDevLevelLimitByProjectNum = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleDevLevelLimit_1 = require("../Config/RoleDevLevelLimit"),
    DB = "db_roledev.db",
    FILE = "g.共鸣者培养计划.xlsx",
    TABLE = "RoleDevLevelLimit",
    COMMAND = "select BinData from `RoleDevLevelLimit` where ProjectNum=?",
    KEY_PREFIX = "RoleDevLevelLimitByProjectNum",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleDevLevelLimitByProjectNum.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRoleDevLevelLimitByProjectNum.GetConfig"),
    CONFIG_STAT_PREFIX = "configRoleDevLevelLimitByProjectNum.GetConfig(";
exports.configRoleDevLevelLimitByProjectNum = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (e, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${e})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (o) {
                var n = KEY_PREFIX + `#${e})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (m) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, e, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ProjectNum", e])) {
                n = void 0;
                if ([t, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ProjectNum", e]),
                    t) {
                    const m = RoleDevLevelLimit_1.RoleDevLevelLimit.getRootAsRoleDevLevelLimit(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(n.buffer)));
                    return o && (t = KEY_PREFIX + `#${e})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleDevLevelLimitByProjectNum.js.map
