"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configTrialRoleInfoByType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    TrialRoleInfo_1 = require("../Config/TrialRoleInfo"),
    DB = "db_trial_role.db",
    FILE = "s.试用角色.xlsx",
    TABLE = "TrialRoleInfo",
    COMMAND = "select BinData from `TrialRoleInfo` where Type = ?",
    KEY_PREFIX = "TrialRoleInfoByType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configTrialRoleInfoByType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configTrialRoleInfoByType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configTrialRoleInfoByType.GetConfigList(";
exports.configTrialRoleInfoByType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (n) {
                var e = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Type", o])) break;
                    var f = void 0;
                    if ([t, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Type", o]), !t)
                        return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(),
                            getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                            .Stop();
                    f = TrialRoleInfo_1.TrialRoleInfo.getRootAsTrialRoleInfo(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(f.buffer)));
                    a.push(f)
                }
                return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=TrialRoleInfoByType.js.map
