"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleSkinByRoleIdAndGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleSkin_1 = require("../Config/RoleSkin"),
    DB = "db_role.db",
    FILE = "j.角色.xlsx",
    TABLE = "RoleSkin",
    COMMAND = "select BinData from `RoleSkin` where RoleId=? AND GroupId=?",
    KEY_PREFIX = "RoleSkinByRoleIdAndGroupId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleSkinByRoleIdAndGroupId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRoleSkinByRoleIdAndGroupId.GetConfig"),
    CONFIG_STAT_PREFIX = "configRoleSkinByRoleIdAndGroupId.GetConfig(";
exports.configRoleSkinByRoleIdAndGroupId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o}#${n})`),
            t = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var C = KEY_PREFIX + `#${o}#${n})`;
                const d = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (d) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), d
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(
                    handleId, !0, ...logPair, ["RoleId", o], ["GroupId", n])) {
                C = void 0;
                if ([t, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", o], [
                        "GroupId", n
                    ]), t) {
                    const d = RoleSkin_1.RoleSkin.getRootAsRoleSkin(new byte_buffer_1.ByteBuffer(new Uint8Array(
                        C.buffer)));
                    return i && (t = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, d)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), d
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleSkinByRoleIdAndGroupId.js.map
