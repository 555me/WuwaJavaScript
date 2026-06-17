"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleDevPhantomJumpGroupByPhantomId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleDevPhantomJumpGroup_1 = require("../Config/RoleDevPhantomJumpGroup"),
    DB = "db_roledev.db",
    FILE = "g.共鸣者培养计划.xlsx",
    TABLE = "RoleDevPhantomJumpGroup",
    COMMAND = "select BinData from `RoleDevPhantomJumpGroup` where PhantomId=?",
    KEY_PREFIX = "RoleDevPhantomJumpGroupByPhantomId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleDevPhantomJumpGroupByPhantomId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRoleDevPhantomJumpGroupByPhantomId.GetConfig"),
    CONFIG_STAT_PREFIX = "configRoleDevPhantomJumpGroupByPhantomId.GetConfig(";
exports.configRoleDevPhantomJumpGroupByPhantomId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var i = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (m) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["PhantomId", o])) {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["PhantomId", o]),
                    e) {
                    const m = RoleDevPhantomJumpGroup_1.RoleDevPhantomJumpGroup
                        .getRootAsRoleDevPhantomJumpGroup(new byte_buffer_1.ByteBuffer(new Uint8Array(i
                            .buffer)));
                    return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, m)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleDevPhantomJumpGroupByPhantomId.js.map
