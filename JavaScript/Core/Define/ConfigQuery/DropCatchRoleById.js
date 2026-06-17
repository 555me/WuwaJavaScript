"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configDropCatchRoleById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    DropCatchRole_1 = require("../Config/DropCatchRole"),
    DB = "db_dropcatch.db",
    FILE = "j.接金币活动.xlsx",
    TABLE = "DropCatchRole",
    COMMAND = "select BinData from `DropCatchRole` where Id=?",
    KEY_PREFIX = "DropCatchRoleById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDropCatchRoleById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDropCatchRoleById.GetConfig"),
    CONFIG_STAT_PREFIX = "configDropCatchRoleById.GetConfig(";
exports.configDropCatchRoleById = {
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
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), e) {
                    const C = DropCatchRole_1.DropCatchRole.getRootAsDropCatchRole(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(i.buffer)));
                    return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DropCatchRoleById.js.map
