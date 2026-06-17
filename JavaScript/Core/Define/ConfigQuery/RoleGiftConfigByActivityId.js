"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configRoleGiftConfigByActivityId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    RoleGiftConfig_1 = require("../Config/RoleGiftConfig"),
    DB = "db_rolegift.db",
    FILE = "j.角色赠礼活动.xlsx",
    TABLE = "RoleGiftConfig",
    COMMAND = "select BinData from `RoleGiftConfig` where ActivityId=?",
    KEY_PREFIX = "RoleGiftConfigByActivityId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRoleGiftConfigByActivityId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRoleGiftConfigByActivityId.GetConfig"),
    CONFIG_STAT_PREFIX = "configRoleGiftConfigByActivityId.GetConfig(";
exports.configRoleGiftConfigByActivityId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (i) {
                var f = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(f);
                if (e) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ActivityId", o])) {
                f = void 0;
                if ([n, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o]),
                    n) {
                    const e = RoleGiftConfig_1.RoleGiftConfig.getRootAsRoleGiftConfig(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(f.buffer)));
                    return i && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, e)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RoleGiftConfigByActivityId.js.map
