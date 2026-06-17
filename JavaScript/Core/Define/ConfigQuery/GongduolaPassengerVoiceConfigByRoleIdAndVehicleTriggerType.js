"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configGongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    GongduolaPassengerVoiceConfig_1 = require("../Config/GongduolaPassengerVoiceConfig"),
    DB = "db_gongduolapassengervoiceconfig.db",
    FILE = "k.可视化编辑/c.Csv/g.贡多拉共乘角色语音配置/*.csv*",
    TABLE = "GongduolaPassengerVoiceConfig",
    COMMAND = "select BinData from `GongduolaPassengerVoiceConfig` where RoleId=? And TriggerType=? And VehicleType=?",
    KEY_PREFIX = "GongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph(
        "configGongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph(
        "configGongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configGongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType.GetConfigList(";
exports.configGongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, e, n, i = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var g = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${e}#${n})`),
            t = (g?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (i) {
                var r = KEY_PREFIX + `#${o}#${e}#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (C) return g?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, e, ...logPair) && ConfigCommon_1.ConfigCommon.BindString(
                    handleId, 3, n, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleId", o], [
                            "TriggerType", e
                        ], ["VehicleType", n])) break;
                    var a = void 0;
                    if ([t, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleId", o], [
                            "TriggerType", e
                        ], ["VehicleType", n]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...
                            logPair), g?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    a = GongduolaPassengerVoiceConfig_1.GongduolaPassengerVoiceConfig
                        .getRootAsGongduolaPassengerVoiceConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(a
                            .buffer)));
                    C.push(a)
                }
                return i && (r = KEY_PREFIX + `#${o}#${e}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, C, C
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), g?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        g?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=GongduolaPassengerVoiceConfigByRoleIdAndVehicleTriggerType.js.map
